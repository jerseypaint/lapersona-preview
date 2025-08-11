import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Switch } from '@/components/ui/switch';
import { 
  Crown, Gavel, Star, Clock, Eye, Heart, Share, TrendingUp, Flame,
  Camera, Video, Sparkles, Gift, Timer, DollarSign, Users, Zap,
  Shield, CheckCircle, AlertCircle, Play, Pause, Volume2, VolumeX,
  Maximize2, MessageCircle, Award, Target, Globe, Filter, Search,
  Calendar, MapPin, ExternalLink, ChevronRight, ArrowRight, Plus,
  Verified, Diamond, Scissors, Shirt, Watch, Gem, Palette, Lock,
  Bell, Settings, Bookmark, TrendingDown, BarChart3, Rocket,
  Trophy, Coins, Handshake, Building, Phone, Mail, Instagram,
  Twitter, Facebook, Youtube, Linkedin, CreditCard, RefreshCw,
  Upload, Download, Edit, Trash2, Archive, Share2, Copy, Link,
  Smartphone, Tablet, Monitor, Headphones, Music, Mic, Radio,
  Database, Server, Cloud, Wifi, Signal, Battery, BluetoothIcon,
  Layers, Grid, List, Hash, AtSign, UserPlus, UserMinus, UserCheck,
  BellOff, LockIcon, Unlock, Key, ShieldCheck, AlertTriangle,
  Info, HelpCircle, BookOpen, FileText, Send, Truck,
  Image, FileImage, Film, FileVideo, Folder, File, Save, Printer
} from 'lucide-react';

// Enhanced interfaces with more comprehensive details
interface Celebrity {
  id: string;
  name: string;
  username: string;
  avatar: string;
  verified: boolean;
  followers: number;
  following: number;
  posts: number;
  category: 'actor' | 'musician' | 'athlete' | 'influencer' | 'model' | 'designer' | 'entrepreneur';
  tier: 'A-list' | 'rising' | 'icon' | 'legend';
  bio: string;
  location: string;
  joinedDate: string;
  totalItemsSold: number;
  averagePrice: number;
  rating: number;
  reviews: number;
  specialties: string[];
  achievements: string[];
  charityWork: string[];
  upcomingEvents: string[];
  socialLinks: {
    instagram?: string;
    twitter?: string;
    tiktok?: string;
    youtube?: string;
    website?: string;
  };
  auctionStats: {
    totalEarned: number;
    highestSale: number;
    completedAuctions: number;
    averageRating: number;
    responseTime: string;
  };
}

interface Bid {
  id: string;
  bidder: {
    username: string;
    avatar?: string;
    verified: boolean;
    reputation: number;
    bidHistory: number;
    location: string;
    memberSince: string;
  };
  amount: number;
  timestamp: Date;
  autobid?: boolean;
  maxBid?: number;
  bidType: 'manual' | 'auto' | 'proxy';
  status: 'active' | 'outbid' | 'winning' | 'lost';
}

interface AuctionItem {
  id: string;
  celebrity: Celebrity;
  title: string;
  description: string;
  detailedDescription: string;
  category: 'clothing' | 'accessories' | 'shoes' | 'jewelry' | 'bags' | 'watches' | 'collectibles' | 'art';
  subcategory: string;
  brand: string;
  designer?: string;
  condition: 'new' | 'excellent' | 'good' | 'fair' | 'vintage';
  size?: string;
  color: string;
  material: string;
  year?: number;
  images: string[];
  video?: string;
  story: string;
  occasion: string;
  significance: string;
  startingBid: number;
  currentBid: number;
  buyNowPrice?: number;
  reservePrice?: number;
  minimumIncrement: number;
  endTime: Date;
  totalBids: number;
  watchers: number;
  authenticated: boolean;
  charity?: string;
  charityPercentage?: number;
  featured: boolean;
  exclusive: boolean;
  liveAuction: boolean;
  estimatedValue: number;
  appraisalValue: number;
  bidHistory: Bid[];
  tags: string[];
  measurements?: {
    length?: string;
    width?: string;
    height?: string;
    weight?: string;
  };
  provenance: string[];
  certifications: string[];
  shipping: {
    cost: number;
    timeframe: string;
    international: boolean;
    insurance: boolean;
  };
  returnPolicy: string;
  paymentMethods: string[];
  metrics: {
    viewCount: number;
    shareCount: number;
    saveCount: number;
    clickThroughRate: number;
    engagementRate: number;
  };
  relatedItems: string[];
  expertOpinion?: {
    expert: string;
    rating: number;
    comment: string;
    valuation: number;
  };
}

interface LiveAuction {
  id: string;
  title: string;
  host: Celebrity;
  scheduledTime: Date;
  duration: number;
  items: AuctionItem[];
  currentItem?: string;
  viewers: number;
  chatEnabled: boolean;
  status: 'upcoming' | 'live' | 'ended';
  previewAvailable: boolean;
  recordingAvailable: boolean;
  specialGuests: Celebrity[];
}

interface AuctionEvent {
  id: string;
  title: string;
  description: string;
  date: Date;
  type: 'gala' | 'charity' | 'exclusive' | 'fashion-week' | 'red-carpet';
  celebrities: Celebrity[];
  totalItems: number;
  estimatedValue: number;
  beneficiary?: string;
  location: string;
  dresscode: string;
  tickets: {
    available: boolean;
    price: number;
    perks: string[];
  };
  liveStream: {
    available: boolean;
    price: number;
    features: string[];
  };
}

export default function CelebrityAuctions() {
  const [activeTab, setActiveTab] = useState('live');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showBidModal, setShowBidModal] = useState(false);
  const [showWatchlistModal, setShowWatchlistModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [showExpertModal, setShowExpertModal] = useState(false);
  const [showLiveStreamModal, setShowLiveStreamModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<AuctionItem | null>(null);
  const [bidAmount, setBidAmount] = useState('');
  const [maxBidAmount, setMaxBidAmount] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState([0, 500000]);
  const [sortBy, setSortBy] = useState('ending-soon');
  const [viewMode, setViewMode] = useState('grid');
  const [isLive, setIsLive] = useState(false);
  const [timeLeft, setTimeLeft] = useState<{[key: string]: string}>({});
  const [showBidHistory, setShowBidHistory] = useState<{[key: string]: boolean}>({});
  const [liveViewers, setLiveViewers] = useState(12847);
  const [totalAuctionValue, setTotalAuctionValue] = useState(2456789);
  const [activeAuctions, setActiveAuctions] = useState(347);
  const [recentSales, setRecentSales] = useState(89);
  const [enableNotifications, setEnableNotifications] = useState(false);
  const [autobidEnabled, setAutobidEnabled] = useState(false);
  const [showLiveAuctionModal, setShowLiveAuctionModal] = useState(false);
  const [selectedLiveAuction, setSelectedLiveAuction] = useState<any>(null);
  const [liveChatMessage, setLiveChatMessage] = useState('');
  const [liveBidAmount, setLiveBidAmount] = useState('');
  const [showMarketStatsModal, setShowMarketStatsModal] = useState(false);
  
  const { toast } = useToast();

  // Real-time simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveViewers(prev => prev + Math.floor(Math.random() * 100) - 50);
      setTotalAuctionValue(prev => prev + Math.floor(Math.random() * 10000));
      setActiveAuctions(prev => prev + Math.floor(Math.random() * 10) - 5);
      setRecentSales(prev => prev + Math.floor(Math.random() * 5));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Enhanced celebrity data with comprehensive profiles
  const enhancedCelebrities: Celebrity[] = [
    {
      id: 'zendaya',
      name: 'Zendaya',
      username: '@zendaya',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
      verified: true,
      followers: 151000000,
      following: 289,
      posts: 1456,
      category: 'actor',
      tier: 'A-list',
      bio: 'Actress, singer, and fashion icon. Using my platform to create positive change and support emerging artists.',
      location: 'Los Angeles, CA',
      joinedDate: '2019-03-15',
      totalItemsSold: 89,
      averagePrice: 45000,
      rating: 4.9,
      reviews: 234,
      specialties: ['Red Carpet Fashion', 'Designer Collaborations', 'Sustainable Fashion', 'Vintage Pieces'],
      achievements: ['Emmy Winner', 'Fashion Icon Award', 'Young Artist Award', 'Teen Choice Awards'],
      charityWork: ['Fashion Revolution', 'Girls Education', 'Environmental Protection', 'Youth Empowerment'],
      upcomingEvents: ['Dune: Part Two Premiere', 'Met Gala 2024', 'Charity Fashion Show'],
      socialLinks: {
        instagram: '@zendaya',
        twitter: '@zendaya',
        tiktok: '@zendaya_official',
        website: 'zendaya.com'
      },
      auctionStats: {
        totalEarned: 2340000,
        highestSale: 185000,
        completedAuctions: 89,
        averageRating: 4.9,
        responseTime: '< 2 hours'
      }
    },
    {
      id: 'rihanna',
      name: 'Rihanna',
      username: '@badgalriri',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      verified: true,
      followers: 107000000,
      following: 1678,
      posts: 2890,
      category: 'musician',
      tier: 'icon',
      bio: 'Musician, entrepreneur, and philanthropist. Fenty Beauty & Savage X Fenty founder. Changing the game one auction at a time.',
      location: 'Barbados / Los Angeles',
      joinedDate: '2018-11-20',
      totalItemsSold: 145,
      averagePrice: 28000,
      rating: 4.8,
      reviews: 456,
      specialties: ['Music Memorabilia', 'Fenty Exclusives', 'Vintage Designer', 'One-of-a-Kind Pieces'],
      achievements: ['Grammy Winner', 'Billionaire Entrepreneur', 'Harvard Humanitarian Award', 'Fashion Icon'],
      charityWork: ['Clara Lionel Foundation', 'Education Fund', 'Disaster Relief', 'Health Initiatives'],
      upcomingEvents: ['Fenty Launch Event', 'Charity Gala', 'Music Awards'],
      socialLinks: {
        instagram: '@badgalriri',
        twitter: '@rihanna',
        website: 'fentybeauty.com'
      },
      auctionStats: {
        totalEarned: 3890000,
        highestSale: 225000,
        completedAuctions: 145,
        averageRating: 4.8,
        responseTime: '< 4 hours'
      }
    },
    {
      id: 'bella_hadid',
      name: 'Bella Hadid',
      username: '@bellahadid',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      verified: true,
      followers: 59000000,
      following: 567,
      posts: 1234,
      category: 'model',
      tier: 'A-list',
      bio: 'International model and fashion advocate. Passionate about mental health awareness and Palestinian rights.',
      location: 'New York, NY',
      joinedDate: '2020-07-10',
      totalItemsSold: 67,
      averagePrice: 15000,
      rating: 4.7,
      reviews: 189,
      specialties: ['Runway Fashion', 'Street Style', 'Vintage Finds', 'Emerging Designers'],
      achievements: ['Model of the Year', 'Fashion Week Icon', 'Activism Award', 'Youth Ambassador'],
      charityWork: ['Mental Health Awareness', 'Palestinian Relief', 'Fashion Sustainability', 'Youth Support'],
      upcomingEvents: ['Paris Fashion Week', 'Mental Health Gala', 'Designer Collaboration Launch'],
      socialLinks: {
        instagram: '@bellahadid',
        twitter: '@bellahadid',
        tiktok: '@bellahadid'
      },
      auctionStats: {
        totalEarned: 1560000,
        highestSale: 95000,
        completedAuctions: 67,
        averageRating: 4.7,
        responseTime: '< 6 hours'
      }
    }
  ];

  // Enhanced auction items with comprehensive details
  const enhancedAuctionItems: AuctionItem[] = [
    {
      id: '1',
      celebrity: enhancedCelebrities[0],
      title: 'Custom Versace Met Gala 2024 Masterpiece',
      description: 'The iconic custom Versace gown that stole the show at Met Gala 2024. A true work of art with over 10,000 hand-placed crystals.',
      detailedDescription: 'This extraordinary piece represents months of collaboration between Zendaya, her stylist Law Roach, and the legendary house of Versace. The gown features hand-beaded crystals that create a stunning light-catching effect, with a silhouette that perfectly embodies the Met Gala theme. Every crystal was individually placed by master craftsmen in Milan, taking over 400 hours to complete. The piece includes the original sketches, fitting notes, and a personal video message from Donatella Versace.',
      category: 'clothing',
      subcategory: 'Evening Gown',
      brand: 'Versace',
      designer: 'Donatella Versace',
      condition: 'excellent',
      size: 'Custom (Size 2)',
      color: 'Midnight Blue with Crystal Accents',
      material: 'Silk, Satin, Swarovski Crystals, Italian Lace',
      year: 2024,
      images: [
        'https://images.unsplash.com/photo-1566479179817-c5b2d01ba59e?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&h=600&fit=crop'
      ],
      video: 'met_gala_behind_scenes.mp4',
      story: 'This dress holds such special memories from one of fashion\'s biggest nights. The theme was perfect for this Versace masterpiece, and wearing it felt like stepping into a fairy tale. I hope whoever wins this will feel that same magic.',
      occasion: 'Met Gala 2024 - "Sleeping Beauties: Reawakening Fashion"',
      significance: 'Red carpet debut, featured in Vogue, viral social media moment',
      startingBid: 25000,
      currentBid: 147500,
      buyNowPrice: 250000,
      reservePrice: 150000,
      minimumIncrement: 2500,
      endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      totalBids: 347,
      watchers: 12934,
      authenticated: true,
      charity: 'Fashion Revolution',
      charityPercentage: 30,
      featured: true,
      exclusive: true,
      liveAuction: true,
      estimatedValue: 220000,
      appraisalValue: 280000,
      tags: ['Met Gala', 'Versace', 'Custom', 'Red Carpet', 'Iconic', 'Crystals', 'Evening Wear'],
      measurements: {
        length: '72 inches',
        width: '24 inches bust',
        weight: '8.5 lbs'
      },
      provenance: ['Versace Atelier Milan', 'Met Gala 2024', 'Zendaya Personal Collection'],
      certifications: ['Versace Certificate of Authenticity', 'Met Gala Archive Documentation', 'Professional Appraisal'],
      shipping: {
        cost: 500,
        timeframe: '7-14 business days',
        international: true,
        insurance: true
      },
      returnPolicy: 'No returns - final sale',
      paymentMethods: ['Credit Card', 'Wire Transfer', 'Cryptocurrency', 'Installment Plans'],
      metrics: {
        viewCount: 89234,
        shareCount: 2456,
        saveCount: 5678,
        clickThroughRate: 12.5,
        engagementRate: 18.7
      },
      relatedItems: ['2', '3'],
      expertOpinion: {
        expert: 'Sarah Mower, Fashion Critic',
        rating: 5,
        comment: 'This piece represents the pinnacle of red carpet fashion. A true collector\'s item that will only appreciate in value.',
        valuation: 300000
      },
      bidHistory: [
        {
          id: 'b1',
          bidder: { 
            username: 'fashion_collector_elite', 
            verified: true, 
            reputation: 98,
            bidHistory: 234,
            location: 'New York, NY',
            memberSince: '2019'
          },
          amount: 147500,
          timestamp: new Date(Date.now() - 5 * 60 * 1000),
          bidType: 'manual',
          status: 'winning'
        },
        {
          id: 'b2',
          bidder: { 
            username: 'met_gala_maven', 
            verified: true, 
            reputation: 94,
            bidHistory: 156,
            location: 'London, UK',
            memberSince: '2020'
          },
          amount: 145000,
          timestamp: new Date(Date.now() - 15 * 60 * 1000),
          bidType: 'auto',
          maxBid: 150000,
          status: 'outbid'
        },
        {
          id: 'b3',
          bidder: { 
            username: 'versace_vault', 
            verified: true, 
            reputation: 97,
            bidHistory: 89,
            location: 'Milan, Italy',
            memberSince: '2018'
          },
          amount: 140000,
          timestamp: new Date(Date.now() - 45 * 60 * 1000),
          bidType: 'proxy',
          status: 'outbid'
        }
      ]
    },
    {
      id: '2',
      celebrity: enhancedCelebrities[1],
      title: 'Exclusive Fenty x Puma Archive Prototype Collection',
      description: 'Rare collection of original Fenty x Puma prototypes that never made it to production. A glimpse into the creative process.',
      detailedDescription: 'This unprecedented collection offers a unique insight into the creative genius behind the Fenty x Puma collaboration. Each prototype represents hours of design iteration, featuring innovative silhouettes and colorways that pushed the boundaries of sneaker design. The collection includes original design sketches, material samples, and a personal note from Rihanna explaining the inspiration behind each piece. These prototypes were created in the Puma Innovation Lab and represent the evolution of ideas that would eventually influence the entire industry.',
      category: 'shoes',
      subcategory: 'Sneaker Prototypes',
      brand: 'Fenty x Puma',
      designer: 'Rihanna',
      condition: 'new',
      size: 'US 8.5 / EU 39',
      color: 'Multiple Colorways',
      material: 'Premium Leather, Suede, Innovative Synthetics',
      year: 2017,
      images: [
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop'
      ],
      story: 'These prototypes represent countless hours of creative exploration. Each one tells the story of pushing boundaries and reimagining what footwear could be. I\'m excited to share this journey with someone who appreciates the art of design.',
      occasion: 'Design Development Process',
      significance: 'Unreleased designs, creative process documentation, industry influence',
      startingBid: 5000,
      currentBid: 28750,
      buyNowPrice: 50000,
      minimumIncrement: 500,
      endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      totalBids: 156,
      watchers: 3891,
      authenticated: true,
      charity: 'Clara Lionel Foundation',
      charityPercentage: 25,
      featured: true,
      exclusive: true,
      liveAuction: false,
      estimatedValue: 45000,
      appraisalValue: 55000,
      tags: ['Fenty', 'Puma', 'Prototype', 'Rihanna', 'Exclusive', 'Design', 'Sneakers', 'Archive'],
      measurements: {
        length: '11.5 inches',
        width: '4.2 inches',
        height: '5.1 inches'
      },
      provenance: ['Puma Innovation Lab', 'Fenty Design Studio', 'Rihanna Personal Archive'],
      certifications: ['Puma Authentication', 'Fenty Design Documentation', 'Prototype Verification'],
      shipping: {
        cost: 150,
        timeframe: '5-10 business days',
        international: true,
        insurance: true
      },
      returnPolicy: '7-day inspection period',
      paymentMethods: ['Credit Card', 'Wire Transfer', 'PayPal', 'Cryptocurrency'],
      metrics: {
        viewCount: 23456,
        shareCount: 891,
        saveCount: 2345,
        clickThroughRate: 8.9,
        engagementRate: 15.2
      },
      relatedItems: ['1', '3'],
      expertOpinion: {
        expert: 'Elizabeth Semmelhack, Sneaker Historian',
        rating: 5,
        comment: 'These prototypes offer unprecedented insight into contemporary sneaker design evolution. Historically significant.',
        valuation: 60000
      },
      bidHistory: [
        {
          id: 'b4',
          bidder: { 
            username: 'sneaker_archive_king', 
            verified: true, 
            reputation: 96,
            bidHistory: 445,
            location: 'Tokyo, Japan',
            memberSince: '2017'
          },
          amount: 28750,
          timestamp: new Date(Date.now() - 30 * 60 * 1000),
          bidType: 'manual',
          status: 'winning'
        },
        {
          id: 'b5',
          bidder: { 
            username: 'fenty_fanatic', 
            verified: false, 
            reputation: 87,
            bidHistory: 67,
            location: 'Los Angeles, CA',
            memberSince: '2021'
          },
          amount: 28250,
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          bidType: 'auto',
          maxBid: 35000,
          status: 'outbid'
        }
      ]
    },
    {
      id: '3',
      celebrity: enhancedCelebrities[2],
      title: 'Vintage Chrome Hearts Leather Jacket - Runway Heritage',
      description: 'Iconic Chrome Hearts leather jacket worn during multiple fashion weeks. A signature piece that defined an era of street luxury.',
      detailedDescription: 'This legendary Chrome Hearts leather jacket represents the pinnacle of luxury streetwear craftsmanship. Handcrafted in Los Angeles using premium leather and sterling silver hardware, this piece has been Bella\'s go-to for major fashion events worldwide. The jacket features custom embellishments unique to this piece, including hand-engraved silver details and a personalized lining. It has been photographed by the world\'s top fashion photographers and has appeared in countless editorials. The jacket comes with documentation of its appearances and a custom garment bag.',
      category: 'clothing',
      subcategory: 'Leather Jacket',
      brand: 'Chrome Hearts',
      designer: 'Richard Stark',
      condition: 'good',
      size: 'XS (Custom Fit)',
      color: 'Black with Silver Hardware',
      material: 'Premium Lambskin Leather, Sterling Silver',
      year: 2019,
      images: [
        'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=600&fit=crop'
      ],
      story: 'This jacket has been with me through so many incredible moments in my career. From fashion weeks to red carpets, it\'s literally become part of my signature style. I hope the new owner creates amazing memories wearing it too.',
      occasion: 'Multiple Fashion Weeks, Editorial Shoots, Street Style',
      significance: 'Signature style piece, editorial appearances, fashion week moments',
      startingBid: 8500,
      currentBid: 24800,
      buyNowPrice: 35000,
      minimumIncrement: 500,
      endTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      totalBids: 89,
      watchers: 2456,
      authenticated: true,
      featured: false,
      exclusive: true,
      liveAuction: false,
      estimatedValue: 30000,
      appraisalValue: 32000,
      tags: ['Chrome Hearts', 'Leather Jacket', 'Fashion Week', 'Street Style', 'Luxury', 'Signature'],
      measurements: {
        length: '22 inches',
        width: '18 inches chest',
        height: '26 inches sleeve'
      },
      provenance: ['Chrome Hearts Beverly Hills', 'Bella Hadid Personal Collection', 'Multiple Editorial Features'],
      certifications: ['Chrome Hearts Authentication', 'Fashion Archive Documentation'],
      shipping: {
        cost: 100,
        timeframe: '3-7 business days',
        international: true,
        insurance: true
      },
      returnPolicy: '3-day inspection period',
      paymentMethods: ['Credit Card', 'Wire Transfer', 'PayPal'],
      metrics: {
        viewCount: 15678,
        shareCount: 567,
        saveCount: 1234,
        clickThroughRate: 7.8,
        engagementRate: 12.3
      },
      relatedItems: ['1', '2'],
      bidHistory: [
        {
          id: 'b6',
          bidder: { 
            username: 'chrome_collector_nyc', 
            verified: true, 
            reputation: 93,
            bidHistory: 156,
            location: 'New York, NY',
            memberSince: '2020'
          },
          amount: 24800,
          timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
          bidType: 'manual',
          status: 'winning'
        },
        {
          id: 'b7',
          bidder: { 
            username: 'fashion_week_fan', 
            verified: false, 
            reputation: 78,
            bidHistory: 23,
            location: 'Paris, France',
            memberSince: '2022'
          },
          amount: 24300,
          timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
          bidType: 'auto',
          maxBid: 30000,
          status: 'outbid'
        }
      ]
    }
  ];

  // Live auctions data
  const liveAuctions: LiveAuction[] = [
    {
      id: 'live1',
      title: 'Zendaya\'s Met Gala Collection Live Auction',
      host: enhancedCelebrities[0],
      scheduledTime: new Date(Date.now() + 4 * 60 * 60 * 1000),
      duration: 120,
      items: [enhancedAuctionItems[0]],
      viewers: 15847,
      chatEnabled: true,
      status: 'upcoming',
      previewAvailable: true,
      recordingAvailable: false,
      specialGuests: [enhancedCelebrities[1], enhancedCelebrities[2]]
    }
  ];

  // Auction events data
  const upcomingEvents: AuctionEvent[] = [
    {
      id: 'event1',
      title: 'Fashion Week Finale Gala Auction',
      description: 'An exclusive auction featuring pieces from the biggest names in fashion, celebrating the end of Fashion Week.',
      date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      type: 'gala',
      celebrities: enhancedCelebrities,
      totalItems: 47,
      estimatedValue: 1200000,
      beneficiary: 'Fashion Education Fund',
      location: 'The Metropolitan Museum of Art, NYC',
      dresscode: 'Black Tie',
      tickets: {
        available: true,
        price: 2500,
        perks: ['VIP Preview', 'Meet & Greet', 'Champagne Reception', 'Catalog Signed']
      },
      liveStream: {
        available: true,
        price: 89,
        features: ['HD Stream', 'Expert Commentary', 'Behind-the-Scenes', 'Replay Access']
      }
    }
  ];

  // Categories with enhanced data
  const categories = [
    { id: 'all', label: 'All Items', icon: Globe, count: 247, trend: '+12%' },
    { id: 'clothing', label: 'Clothing', icon: Shirt, count: 89, trend: '+18%' },
    { id: 'accessories', label: 'Accessories', icon: Watch, count: 67, trend: '+5%' },
    { id: 'shoes', label: 'Shoes', icon: Diamond, count: 45, trend: '+25%' },
    { id: 'jewelry', label: 'Jewelry', icon: Gem, count: 34, trend: '+8%' },
    { id: 'bags', label: 'Bags', icon: Gift, count: 28, trend: '+15%' },
    { id: 'collectibles', label: 'Collectibles', icon: Trophy, count: 19, trend: '+35%' },
    { id: 'art', label: 'Art & Decor', icon: Palette, count: 12, trend: '+42%' }
  ];

  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft: {[key: string]: string} = {};
      enhancedAuctionItems.forEach(item => {
        const now = new Date().getTime();
        const end = item.endTime.getTime();
        const distance = end - now;

        if (distance > 0) {
          const days = Math.floor(distance / (1000 * 60 * 60 * 24));
          const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((distance % (1000 * 60)) / 1000);

          newTimeLeft[item.id] = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        } else {
          newTimeLeft[item.id] = 'Ended';
        }
      });
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleBid = (item: AuctionItem) => {
    setSelectedItem(item);
    setBidAmount((item.currentBid + item.minimumIncrement).toString());
    setShowBidModal(true);
  };

  const toggleBidHistory = (itemId: string) => {
    setShowBidHistory(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const submitBid = () => {
    if (selectedItem && bidAmount) {
      toast({
        title: "Bid Placed Successfully!",
        description: `Your bid of $${parseInt(bidAmount).toLocaleString()} has been placed.`,
      });
      setShowBidModal(false);
      setBidAmount('');
      setSelectedItem(null);
    }
  };

  const EnhancedAuctionCard = ({ item }: { item: AuctionItem }) => (
    <Card className="overflow-hidden cursor-pointer bg-white border-2 border-black relative">
      {item.featured && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-black z-10"></div>
      )}
      
      <div className="relative">
        <div className="aspect-[4/5] overflow-hidden">
          <img 
            src={item.images[0]} 
            alt={item.title}
            className="w-full h-full object-cover"
          />
          
          {/* Status Badges - Always Visible */}
          <div className="absolute top-3 left-3 space-y-2">
            {item.liveAuction && (
              <Badge className="bg-red-600 text-white shadow-lg">
                <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                LIVE
              </Badge>
            )}
            {item.exclusive && (
              <Badge className="bg-purple-600 text-white shadow-lg">
                <Crown className="h-3 w-3 mr-1" />
                Exclusive
              </Badge>
            )}
            {item.authenticated && (
              <Badge className="bg-green-600 text-white shadow-lg">
                <Shield className="h-3 w-3 mr-1" />
                Verified
              </Badge>
            )}
            {item.charity && (
              <Badge className="bg-blue-600 text-white shadow-lg">
                <Heart className="h-3 w-3 mr-1" />
                Charity
              </Badge>
            )}
          </div>

          {/* Celebrity Badge - Always Visible */}
          <div className="absolute top-3 right-3">
            <div className="bg-black backdrop-blur-sm rounded-full p-2 flex items-center gap-2 shadow-lg">
              <img 
                src={item.celebrity.avatar} 
                alt={item.celebrity.name}
                className="w-8 h-8 rounded-full border-2 border-white"
              />
              {item.celebrity.verified && (
                <CheckCircle className="h-4 w-4 text-blue-400 fill-current" />
              )}
            </div>
          </div>

          {/* Fixed Auction Info Overlay - Always Visible */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent">
            <div className="p-4 text-white">
              {/* Timer and Stats Row */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Timer className="h-4 w-4 text-red-400" />
                  <span className="text-sm font-medium">
                    {timeLeft[item.id] || 'Loading...'}
                  </span>
                </div>
                <div className="flex items-center space-x-3 text-xs">
                  <span className="flex items-center">
                    <Eye className="h-3 w-3 mr-1" />
                    {item.metrics.viewCount.toLocaleString()}
                  </span>
                  <span className="flex items-center">
                    <Users className="h-3 w-3 mr-1" />
                    {item.watchers.toLocaleString()}
                  </span>
                  <span className="flex items-center">
                    <Gavel className="h-3 w-3 mr-1" />
                    {item.totalBids}
                  </span>
                </div>
              </div>

              {/* Price and Action Row */}
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-xs opacity-75">Current Bid</div>
                  <div className="text-xl font-bold text-green-400">
                    ${item.currentBid.toLocaleString()}
                  </div>
                  {item.buyNowPrice && (
                    <div className="text-xs text-yellow-400">
                      Buy Now: ${item.buyNowPrice.toLocaleString()}
                    </div>
                  )}
                </div>
                <Button 
                  size="sm" 
                  className="bg-green-600 text-white px-4 py-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleBid(item);
                  }}
                >
                  <Gavel className="h-3 w-3 mr-1" />
                  Bid Now
                </Button>
              </div>
              
              {/* Action Buttons Row */}
              <div className="flex space-x-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex-1 border-white text-white bg-black/20"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedItem(item);
                    setShowWatchlistModal(true);
                  }}
                >
                  <Heart className="h-3 w-3 mr-1" />
                  Watch
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex-1 border-white text-white bg-black/20"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedItem(item);
                    setShowAnalyticsModal(true);
                  }}
                >
                  <BarChart3 className="h-3 w-3 mr-1" />
                  Stats
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="border-white text-white bg-black/20"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigator.share?.({ 
                      title: item.title, 
                      text: `Check out this auction: ${item.title} by ${item.celebrity.name}`,
                      url: window.location.href 
                    }) || toast({ title: "Link copied to clipboard!" });
                  }}
                >
                  <Share className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CardContent className="p-6">
        {/* Enhanced celebrity info */}
        <div className="flex items-center gap-3 mb-4">
          <img 
            src={item.celebrity.avatar} 
            alt={item.celebrity.name}
            className="w-12 h-12 rounded-full border-2 border-gray-200"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-black">
                {item.celebrity.name}
              </h4>
              {item.celebrity.verified && (
                <CheckCircle className="h-4 w-4 text-blue-500 fill-current" />
              )}
              <Badge className={`text-xs ${
                item.celebrity.tier === 'legend' ? 'bg-gold-100 text-gold-800 border-gold-300' :
                item.celebrity.tier === 'icon' ? 'bg-purple-100 text-purple-800 border-purple-300' :
                item.celebrity.tier === 'A-list' ? 'bg-blue-100 text-blue-800 border-blue-300' :
                'bg-green-100 text-green-800 border-green-300'
              }`}>
                {item.celebrity.tier}
              </Badge>
            </div>
            <div className="flex items-center space-x-3 text-xs text-gray-600">
              <span>{item.celebrity.followers.toLocaleString()} followers</span>
              <span className="flex items-center">
                <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                {item.celebrity.rating}
              </span>
              <span>{item.celebrity.auctionStats.completedAuctions} auctions</span>
            </div>
          </div>
          <Button variant="outline" size="sm" className="border-black text-black">
            Follow
          </Button>
        </div>

        {/* Enhanced item info */}
        <h3 className="font-bold text-lg text-black mb-2 line-clamp-2">
          {item.title}
        </h3>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {item.description}
        </p>

        {/* Enhanced details */}
        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-black">Brand:</span>
            <span className="font-medium text-black">{item.brand}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-black">Condition:</span>
            <Badge variant="outline" className="border-black text-black">
              {item.condition}
            </Badge>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-black">Estimated Value:</span>
            <span className="font-medium text-green-600">${item.estimatedValue.toLocaleString()}</span>
          </div>
          {item.size && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-black">Size:</span>
              <span className="text-black">{item.size}</span>
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {item.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs border-black text-black cursor-pointer">
              #{tag}
            </Badge>
          ))}
        </div>

        {/* Special features */}
        {item.charity && (
          <div className="bg-blue-50 rounded-lg p-3 mb-4 border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <Heart className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Supporting Charity</span>
            </div>
            <div className="text-xs text-blue-700">
              <p>{item.charityPercentage}% of proceeds go to {item.charity}</p>
            </div>
          </div>
        )}

        {item.expertOpinion && (
          <div className="bg-purple-50 rounded-lg p-3 mb-4 border border-purple-200">
            <div className="flex items-center gap-2 mb-2">
              <Award className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-900">Expert Opinion</span>
            </div>
            <div className="text-xs text-purple-700">
              <p>"{item.expertOpinion.comment}" - {item.expertOpinion.expert}</p>
              <div className="flex items-center mt-1">
                {[...Array(item.expertOpinion.rating)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Bidding info */}
        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-black">Current Bid:</span>
            <span className="text-lg font-bold text-green-600">${item.currentBid.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-black">Min. Increment:</span>
            <span className="text-black">${item.minimumIncrement.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-black">Total Bids:</span>
            <span className="text-black">{item.totalBids}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-black">Watchers:</span>
            <span className="text-black">{item.watchers.toLocaleString()}</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="space-y-2">
          <div className="flex space-x-2">
            <Button 
              className="flex-1 bg-black text-white"
              onClick={() => handleBid(item)}
            >
              <Gavel className="h-4 w-4 mr-2" />
              Place Bid
            </Button>
            {item.buyNowPrice && (
              <Button 
                variant="outline" 
                className="flex-1 border-black text-black"
                onClick={() => {
                  toast({
                    title: "Buy Now Selected!",
                    description: `Purchasing ${item.title} for $${item.buyNowPrice?.toLocaleString()}`,
                  });
                }}
              >
                <Zap className="h-4 w-4 mr-2" />
                Buy Now
              </Button>
            )}
          </div>
          
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1 border-black text-black"
              onClick={() => toggleBidHistory(item.id)}
            >
              <Clock className="h-4 w-4 mr-1" />
              Bid History
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="border-black text-black"
              onClick={() => {
                setSelectedItem(item);
                setShowWatchlistModal(true);
              }}
            >
              <Heart className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="border-black text-black"
              onClick={() => {
                navigator.share?.({ 
                  title: item.title, 
                  text: `Check out this auction: ${item.title} by ${item.celebrity.name}`,
                  url: window.location.href 
                }) || toast({ title: "Link copied to clipboard!" });
              }}
            >
              <Share className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="border-black text-black"
              onClick={() => {
                setSelectedItem(item);
                setShowAnalyticsModal(true);
              }}
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Bid history */}
        {showBidHistory[item.id] && (
          <div className="mt-4 border-t pt-4">
            <h4 className="font-medium text-black mb-3">Recent Bids</h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {item.bidHistory.slice(0, 5).map((bid) => (
                <div key={bid.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-black">
                        {bid.bidder.username.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-black">{bid.bidder.username}</p>
                      <p className="text-xs text-gray-600">
                        {formatTimeAgo(bid.timestamp)}
                        {bid.autobid && ' (Auto)'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-black">${bid.amount.toLocaleString()}</p>
                    <div className="flex items-center space-x-1">
                      {bid.bidder.verified && (
                        <CheckCircle className="h-3 w-3 text-green-500" />
                      )}
                      <span className="text-xs text-gray-600">
                        Rep: {bid.bidder.reputation}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Sophisticated Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-white">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(0,0,0,0.02) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">
            {/* Left Content - Enhanced */}
            <div className="lg:col-span-3 space-y-10">
              <div className="space-y-8">
                {/* Status Badge */}
                <div className="inline-flex items-center gap-3 px-6 py-3 bg-black text-white rounded-full text-sm font-semibold shadow-lg">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  LIVE AUCTIONS NOW
                  <Badge className="bg-red-600 text-white ml-2">ACTIVE</Badge>
                </div>
                
                {/* Main Heading with Enhanced Typography */}
                <div className="space-y-6">
                  <h1 className="text-7xl lg:text-8xl font-bold text-black leading-[0.9] tracking-tight">
                    Celebrity
                    <span className="block bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                      Fashion
                    </span>
                    <span className="block text-gray-900">Auctions</span>
                  </h1>
                  
                  <div className="w-24 h-1 bg-black"></div>
                  
                  <p className="text-2xl text-gray-700 leading-relaxed max-w-2xl font-light">
                    Bid on authenticated pieces from A-list celebrities and fashion icons. 
                    <span className="block mt-3 text-xl text-gray-600">
                      Every item comes with verified provenance and professional authentication.
                    </span>
                  </p>
                </div>
                
                {/* Enhanced Trust Indicators */}
                <div className="flex items-center gap-8 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                      <Shield className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-black">100% Authenticated</p>
                      <p className="text-sm text-gray-600">Expert verified</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-black">Celebrity Owned</p>
                      <p className="text-sm text-gray-600">Direct from celebrities</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                      <Truck className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-black">Global Shipping</p>
                      <p className="text-sm text-gray-600">Insured delivery</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Enhanced Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 pt-8">
                <Dialog open={showLiveStreamModal} onOpenChange={setShowLiveStreamModal}>
                  <DialogTrigger asChild>
                    <Button 
                      size="lg" 
                      className="bg-gradient-to-r from-black to-gray-800 text-white px-12 py-6 text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 group rounded-2xl"
                    >
                      <Radio className="h-6 w-6 mr-4 group-hover:animate-pulse text-red-400" />
                      Join Live Stream
                      <ArrowRight className="h-5 w-5 ml-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-7xl bg-white border-2 border-black">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold text-black flex items-center">
                        <Radio className="h-6 w-6 mr-3 text-red-500" />
                        Live Celebrity Auction Stream
                        <Badge className="ml-auto bg-red-100 text-red-800">🔴 LIVE</Badge>
                      </DialogTitle>
                    </DialogHeader>
                    
                    <div className="space-y-6">
                      <Tabs defaultValue="stream" className="w-full">
                        <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black">
                          <TabsTrigger value="stream" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                            Live Stream
                          </TabsTrigger>
                          <TabsTrigger value="auction-room" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                            Auction Room
                          </TabsTrigger>
                          <TabsTrigger value="bidding" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                            Live Bidding
                          </TabsTrigger>
                          <TabsTrigger value="chat" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                            Live Chat
                          </TabsTrigger>
                          <TabsTrigger value="schedule" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                            Schedule
                          </TabsTrigger>
                          <TabsTrigger value="history" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                            Live History
                          </TabsTrigger>
                        </TabsList>

                        {/* Live Stream Tab */}
                        <TabsContent value="stream" className="space-y-6">
                          <div className="grid grid-cols-3 gap-6">
                            {/* Main Video Stream */}
                            <div className="col-span-2 space-y-4">
                              <div className="aspect-video bg-black rounded-lg flex items-center justify-center relative overflow-hidden">
                                <div className="absolute top-4 left-4 flex items-center space-x-3">
                                  <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
                                  <span className="text-white font-bold">LIVE</span>
                                  <span className="text-white">{liveViewers.toLocaleString()} viewers</span>
                                  <Badge className="bg-red-600 text-white">HD</Badge>
                                </div>
                                
                                <div className="text-center text-white">
                                  <Play className="h-20 w-20 mx-auto mb-4 opacity-70" />
                                  <p className="text-2xl font-bold">Celebrity Auction Studio</p>
                                  <p className="text-gray-300">Broadcasting live from Beverly Hills</p>
                                  <p className="text-sm text-gray-400 mt-2">Next: Rihanna's Met Gala Collection</p>
                                </div>

                                <div className="absolute bottom-4 right-4 flex space-x-2">
                                  <Button size="sm" className="bg-black/50 text-white border-white">
                                    <Volume2 className="h-4 w-4" />
                                  </Button>
                                  <Button size="sm" className="bg-black/50 text-white border-white">
                                    <Settings className="h-4 w-4" />
                                  </Button>
                                  <Button size="sm" className="bg-black/50 text-white border-white">
                                    <Maximize2 className="h-4 w-4" />
                                  </Button>
                                </div>

                                <div className="absolute bottom-4 left-4 text-white text-sm">
                                  <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span>Audio: Clear • Video: 1080p</span>
                                  </div>
                                </div>
                              </div>

                              {/* Stream Controls */}
                              <Card className="border-2 border-black">
                                <CardContent className="p-4">
                                  <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-bold text-black">Stream Controls</h3>
                                    <div className="flex items-center space-x-2">
                                      <Button size="sm" variant="outline" className="border-black text-black">
                                        <Camera className="h-4 w-4 mr-2" />
                                        Multi-Angle
                                      </Button>
                                      <Button size="sm" variant="outline" className="border-black text-black">
                                        <Mic className="h-4 w-4 mr-2" />
                                        Audio Only
                                      </Button>
                                    </div>
                                  </div>
                                  <div className="grid grid-cols-4 gap-3">
                                    <Button variant="outline" className="border-black text-black">
                                      <Eye className="h-4 w-4 mr-2" />
                                      Close-up View
                                    </Button>
                                    <Button variant="outline" className="border-black text-black">
                                      <Users className="h-4 w-4 mr-2" />
                                      Audience View
                                    </Button>
                                    <Button variant="outline" className="border-black text-black">
                                      <Zap className="h-4 w-4 mr-2" />
                                      Backstage
                                    </Button>
                                    <Button variant="outline" className="border-black text-black">
                                      <Star className="h-4 w-4 mr-2" />
                                      Celebrity Cam
                                    </Button>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>

                            {/* Live Stats & Current Item */}
                            <div className="space-y-4">
                              {/* Current Auction Item */}
                              <Card className="border-2 border-black">
                                <CardHeader>
                                  <CardTitle className="text-black flex items-center">
                                    <Gavel className="h-5 w-5 mr-2" />
                                    Now Live
                                  </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                  <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                                    <img 
                                      src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=300&fit=crop" 
                                      alt="Current auction item" 
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-black">Versace Met Gala Gown</h4>
                                    <p className="text-sm text-gray-600">Owned by Bella Hadid</p>
                                    <div className="mt-2">
                                      <p className="text-2xl font-bold text-green-600">${liveBidAmount || '52,750'}</p>
                                      <p className="text-sm text-gray-600">Current Bid</p>
                                    </div>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                      <span className="text-gray-600">Time Left:</span>
                                      <span className="text-black font-medium">00:03:42</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                      <span className="text-gray-600">Total Bids:</span>
                                      <span className="text-black font-medium">127</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                      <span className="text-gray-600">Watching:</span>
                                      <span className="text-black font-medium">2,847</span>
                                    </div>
                                  </div>
                                  <Button className="w-full bg-black text-white">
                                    <Gavel className="h-4 w-4 mr-2" />
                                    Place Bid - $53,000
                                  </Button>
                                </CardContent>
                              </Card>

                              {/* Live Bidders */}
                              <Card className="border-2 border-black">
                                <CardHeader>
                                  <CardTitle className="text-black flex items-center">
                                    <Users className="h-5 w-5 mr-2" />
                                    Active Bidders
                                  </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                  {[
                                    { name: 'StyleCollector', bid: '$52,750', status: 'leading' },
                                    { name: 'FashionElite', bid: '$52,000', status: 'active' },
                                    { name: 'LuxuryHunter', bid: '$51,500', status: 'active' },
                                    { name: 'CelebFan92', bid: '$51,000', status: 'watching' }
                                  ].map((bidder, index) => (
                                    <div key={index} className="flex items-center justify-between p-2 rounded border border-gray-200">
                                      <div className="flex items-center space-x-2">
                                        <div className={`w-3 h-3 rounded-full ${
                                          bidder.status === 'leading' ? 'bg-green-500' : 
                                          bidder.status === 'active' ? 'bg-blue-500' : 'bg-gray-400'
                                        }`}></div>
                                        <span className="text-sm font-medium text-black">{bidder.name}</span>
                                      </div>
                                      <span className="text-sm text-gray-600">{bidder.bid}</span>
                                    </div>
                                  ))}
                                </CardContent>
                              </Card>
                            </div>
                          </div>
                        </TabsContent>

                        {/* Auction Room Tab */}
                        <TabsContent value="auction-room" className="space-y-6">
                          <div className="grid grid-cols-4 gap-6">
                            <Card className="border-2 border-black">
                              <CardContent className="p-4 text-center">
                                <div className="text-3xl font-bold text-black">847</div>
                                <div className="text-sm text-gray-600">Live Participants</div>
                                <div className="text-green-600 text-sm font-medium">↑ 23 joining/min</div>
                              </CardContent>
                            </Card>
                            <Card className="border-2 border-black">
                              <CardContent className="p-4 text-center">
                                <div className="text-3xl font-bold text-black">$2.4M</div>
                                <div className="text-sm text-gray-600">Session Total</div>
                                <div className="text-blue-600 text-sm font-medium">↑ $45K/min</div>
                              </CardContent>
                            </Card>
                            <Card className="border-2 border-black">
                              <CardContent className="p-4 text-center">
                                <div className="text-3xl font-bold text-black">12</div>
                                <div className="text-sm text-gray-600">Items Sold</div>
                                <div className="text-purple-600 text-sm font-medium">3 remaining</div>
                              </CardContent>
                            </Card>
                            <Card className="border-2 border-black">
                              <CardContent className="p-4 text-center">
                                <div className="text-3xl font-bold text-black">98.5%</div>
                                <div className="text-sm text-gray-600">Sale Rate</div>
                                <div className="text-green-600 text-sm font-medium">Above average</div>
                              </CardContent>
                            </Card>
                          </div>

                          <div className="grid grid-cols-2 gap-6">
                            {/* Auction House Information */}
                            <Card className="border-2 border-black">
                              <CardHeader>
                                <CardTitle className="text-black">Live Auction Details</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-4">
                                <div>
                                  <h4 className="font-bold text-black mb-2">Celebrity Fashion Gala 2024</h4>
                                  <p className="text-sm text-gray-600 mb-4">Featuring authenticated pieces from A-list celebrities, with all proceeds supporting fashion education initiatives.</p>
                                  
                                  <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Auctioneer:</span>
                                      <span className="text-black font-medium">Sarah Mitchell</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Location:</span>
                                      <span className="text-black">Beverly Hills Auction House</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Started:</span>
                                      <span className="text-black">8:00 PM PST</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-600">Estimated End:</span>
                                      <span className="text-black">11:30 PM PST</span>
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>

                            {/* Room Rules & Guidelines */}
                            <Card className="border-2 border-black">
                              <CardHeader>
                                <CardTitle className="text-black">Auction Room Guidelines</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-3 text-sm">
                                  <div className="p-3 border border-blue-200 rounded bg-blue-50">
                                    <h5 className="font-medium text-blue-800 mb-1">Bidding Rules</h5>
                                    <ul className="text-blue-700 space-y-1">
                                      <li>• Minimum bid increments: $250</li>
                                      <li>• Auto-bid limits: Up to $100,000</li>
                                      <li>• Payment due within 24 hours</li>
                                    </ul>
                                  </div>
                                  
                                  <div className="p-3 border border-green-200 rounded bg-green-50">
                                    <h5 className="font-medium text-green-800 mb-1">Authentication</h5>
                                    <ul className="text-green-700 space-y-1">
                                      <li>• All items certified by brand experts</li>
                                      <li>• Condition reports available</li>
                                      <li>• Provenance documentation included</li>
                                    </ul>
                                  </div>
                                  
                                  <div className="p-3 border border-purple-200 rounded bg-purple-50">
                                    <h5 className="font-medium text-purple-800 mb-1">Shipping & Handling</h5>
                                    <ul className="text-purple-700 space-y-1">
                                      <li>• Worldwide shipping available</li>
                                      <li>• Insurance included in final price</li>
                                      <li>• White-glove delivery for $10K+ items</li>
                                    </ul>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </TabsContent>

                        {/* Live Bidding Tab */}
                        <TabsContent value="bidding" className="space-y-6">
                          <div className="grid grid-cols-3 gap-6">
                            {/* Quick Bid Panel */}
                            <Card className="border-2 border-black">
                              <CardHeader>
                                <CardTitle className="text-black">Quick Bidding</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-4">
                                <div className="grid grid-cols-2 gap-2">
                                  {['$53,000', '$54,000', '$55,000', '$60,000'].map((amount) => (
                                    <Button 
                                      key={amount} 
                                      variant="outline" 
                                      className="border-2 border-black text-black"
                                      onClick={() => setLiveBidAmount(amount)}
                                    >
                                      {amount}
                                    </Button>
                                  ))}
                                </div>
                                <div className="space-y-2">
                                  <Label className="text-black">Custom Bid Amount</Label>
                                  <Input
                                    placeholder="Enter amount..."
                                    value={liveBidAmount}
                                    onChange={(e) => setLiveBidAmount(e.target.value)}
                                    className="border-2 border-black"
                                  />
                                </div>
                                <Button className="w-full bg-black text-white">
                                  <Gavel className="h-4 w-4 mr-2" />
                                  Place Bid
                                </Button>
                              </CardContent>
                            </Card>

                            {/* Auto-Bid Settings */}
                            <Card className="border-2 border-black">
                              <CardHeader>
                                <CardTitle className="text-black">Auto-Bid Settings</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                  <Label className="text-black">Enable Auto-Bid</Label>
                                  <Switch 
                                    checked={autobidEnabled} 
                                    onCheckedChange={setAutobidEnabled}
                                  />
                                </div>
                                {autobidEnabled && (
                                  <div className="space-y-3">
                                    <div>
                                      <Label className="text-black">Maximum Bid</Label>
                                      <Input
                                        placeholder="$100,000"
                                        className="border-2 border-black mt-1"
                                      />
                                    </div>
                                    <div>
                                      <Label className="text-black">Bid Increment</Label>
                                      <Select>
                                        <SelectTrigger className="border-2 border-black">
                                          <SelectValue placeholder="$250" />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="250">$250</SelectItem>
                                          <SelectItem value="500">$500</SelectItem>
                                          <SelectItem value="1000">$1,000</SelectItem>
                                          <SelectItem value="2500">$2,500</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                  </div>
                                )}
                              </CardContent>
                            </Card>

                            {/* Bid History */}
                            <Card className="border-2 border-black">
                              <CardHeader>
                                <CardTitle className="text-black">Recent Bids</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-3 max-h-64 overflow-y-auto">
                                  {[
                                    { bidder: 'StyleCollector', amount: '$52,750', time: '2s ago', winning: true },
                                    { bidder: 'FashionElite', amount: '$52,000', time: '15s ago', winning: false },
                                    { bidder: 'LuxuryHunter', amount: '$51,500', time: '45s ago', winning: false },
                                    { bidder: 'CelebFan92', amount: '$51,000', time: '1m ago', winning: false },
                                    { bidder: 'StyleIcon', amount: '$50,500', time: '2m ago', winning: false }
                                  ].map((bid, index) => (
                                    <div key={index} className="flex items-center justify-between p-2 rounded border border-gray-200">
                                      <div>
                                        <p className="text-sm font-medium text-black">{bid.bidder}</p>
                                        <p className="text-xs text-gray-600">{bid.time}</p>
                                      </div>
                                      <div className="text-right">
                                        <p className={`text-sm font-bold ${bid.winning ? 'text-green-600' : 'text-black'}`}>
                                          {bid.amount}
                                        </p>
                                        {bid.winning && (
                                          <Badge className="bg-green-100 text-green-800 text-xs">Leading</Badge>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </TabsContent>

                        {/* Live Chat Tab */}
                        <TabsContent value="chat" className="space-y-6">
                          <div className="grid grid-cols-4 gap-6">
                            {/* Main Chat */}
                            <div className="col-span-3">
                              <Card className="border-2 border-black h-96">
                                <CardHeader>
                                  <CardTitle className="text-black flex items-center">
                                    <MessageCircle className="h-5 w-5 mr-2" />
                                    Live Chat ({liveViewers.toLocaleString()} participants)
                                  </CardTitle>
                                </CardHeader>
                                <CardContent className="flex flex-col h-80">
                                  <div className="flex-1 space-y-2 overflow-y-auto mb-4">
                                    {[
                                      { user: 'FashionLover', message: 'This gown is absolutely stunning!', time: '2s', type: 'chat' },
                                      { user: 'StyleExpert', message: 'Placed bid for $52,750', time: '5s', type: 'bid' },
                                      { user: 'CelebWatcher', message: 'Bella looked amazing in this at the Met Gala', time: '12s', type: 'chat' },
                                      { user: 'AuctionMod', message: 'Remember to authenticate before bidding', time: '25s', type: 'mod' },
                                      { user: 'VintageCollector', message: 'What\'s the condition report?', time: '30s', type: 'chat' },
                                      { user: 'FashionGuru', message: 'Bidding is heating up! 🔥', time: '45s', type: 'chat' }
                                    ].map((msg, index) => (
                                      <div key={index} className={`p-2 rounded text-sm ${
                                        msg.type === 'bid' ? 'bg-green-50 border border-green-200' :
                                        msg.type === 'mod' ? 'bg-blue-50 border border-blue-200' :
                                        'bg-gray-50 border border-gray-200'
                                      }`}>
                                        <div className="flex items-center justify-between mb-1">
                                          <span className={`font-medium ${
                                            msg.type === 'bid' ? 'text-green-800' :
                                            msg.type === 'mod' ? 'text-blue-800' :
                                            'text-black'
                                          }`}>{msg.user}</span>
                                          <span className="text-xs text-gray-500">{msg.time}</span>
                                        </div>
                                        <p className="text-gray-700">{msg.message}</p>
                                      </div>
                                    ))}
                                  </div>
                                  <div className="flex space-x-2">
                                    <Input
                                      placeholder="Type your message..."
                                      value={liveChatMessage}
                                      onChange={(e) => setLiveChatMessage(e.target.value)}
                                      className="border-2 border-black"
                                    />
                                    <Button className="bg-black text-white">
                                      <Send className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>

                            {/* Chat Statistics */}
                            <div className="space-y-4">
                              <Card className="border-2 border-black">
                                <CardHeader>
                                  <CardTitle className="text-black text-sm">Chat Stats</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                  <div className="text-center">
                                    <div className="text-2xl font-bold text-black">2.4K</div>
                                    <div className="text-xs text-gray-600">Messages/hour</div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-2xl font-bold text-black">847</div>
                                    <div className="text-xs text-gray-600">Active chatters</div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-2xl font-bold text-black">96%</div>
                                    <div className="text-xs text-gray-600">Positive sentiment</div>
                                  </div>
                                </CardContent>
                              </Card>

                              <Card className="border-2 border-black">
                                <CardHeader>
                                  <CardTitle className="text-black text-sm">Top Chatters</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-2">
                                  {[
                                    { name: 'FashionGuru', messages: 47 },
                                    { name: 'StyleExpert', messages: 39 },
                                    { name: 'CelebWatcher', messages: 31 },
                                    { name: 'VintageCollector', messages: 28 }
                                  ].map((chatter, index) => (
                                    <div key={index} className="flex justify-between text-xs">
                                      <span className="text-black font-medium">{chatter.name}</span>
                                      <span className="text-gray-600">{chatter.messages}</span>
                                    </div>
                                  ))}
                                </CardContent>
                              </Card>
                            </div>
                          </div>
                        </TabsContent>

                        {/* Schedule Tab */}
                        <TabsContent value="schedule" className="space-y-6">
                          <div className="grid grid-cols-2 gap-6">
                            <Card className="border-2 border-black">
                              <CardHeader>
                                <CardTitle className="text-black">Today's Schedule</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-4">
                                  {[
                                    { time: '8:00 PM', item: 'Bella Hadid Met Gala Collection', status: 'live', price: '$52,750' },
                                    { time: '8:30 PM', item: 'Rihanna Red Carpet Ensembles', status: 'next', price: '$75,000 est.' },
                                    { time: '9:15 PM', item: 'Kim Kardashian Vintage Pieces', status: 'upcoming', price: '$45,000 est.' },
                                    { time: '10:00 PM', item: 'Taylor Swift Concert Outfits', status: 'upcoming', price: '$30,000 est.' },
                                    { time: '10:45 PM', item: 'Zendaya Fashion Week Collection', status: 'upcoming', price: '$60,000 est.' }
                                  ].map((item, index) => (
                                    <div key={index} className={`p-3 rounded border-2 ${
                                      item.status === 'live' ? 'border-red-500 bg-red-50' :
                                      item.status === 'next' ? 'border-blue-500 bg-blue-50' :
                                      'border-gray-200 bg-gray-50'
                                    }`}>
                                      <div className="flex items-center justify-between">
                                        <div>
                                          <p className="font-medium text-black">{item.item}</p>
                                          <p className="text-sm text-gray-600">{item.time}</p>
                                        </div>
                                        <div className="text-right">
                                          <p className="text-sm font-bold text-black">{item.price}</p>
                                          <Badge className={`text-xs ${
                                            item.status === 'live' ? 'bg-red-100 text-red-800' :
                                            item.status === 'next' ? 'bg-blue-100 text-blue-800' :
                                            'bg-gray-100 text-gray-800'
                                          }`}>
                                            {item.status === 'live' ? 'LIVE NOW' : 
                                             item.status === 'next' ? 'UP NEXT' : 'UPCOMING'}
                                          </Badge>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>

                            <Card className="border-2 border-black">
                              <CardHeader>
                                <CardTitle className="text-black">Upcoming Auctions</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-4">
                                  {[
                                    { date: 'Tomorrow', title: 'Designer Shoe Extravaganza', items: 45, preview: '6:00 PM PST' },
                                    { date: 'This Weekend', title: 'Vintage Couture Collection', items: 78, preview: 'Saturday 2:00 PM' },
                                    { date: 'Next Week', title: 'Red Carpet Jewelry Auction', items: 32, preview: 'Monday 7:00 PM' },
                                    { date: 'Dec 15', title: 'Holiday Gala Fashion Event', items: 120, preview: 'Dec 14 5:00 PM' }
                                  ].map((auction, index) => (
                                    <div key={index} className="p-3 border border-gray-200 rounded">
                                      <h4 className="font-medium text-black">{auction.title}</h4>
                                      <div className="mt-2 space-y-1 text-sm">
                                        <div className="flex justify-between">
                                          <span className="text-gray-600">Date:</span>
                                          <span className="text-black">{auction.date}</span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span className="text-gray-600">Items:</span>
                                          <span className="text-black">{auction.items}</span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span className="text-gray-600">Preview:</span>
                                          <span className="text-black">{auction.preview}</span>
                                        </div>
                                      </div>
                                      <Button size="sm" variant="outline" className="w-full mt-2 border-black text-black">
                                        Set Reminder
                                      </Button>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </TabsContent>

                        {/* Live History Tab */}
                        <TabsContent value="history" className="space-y-6">
                          <div className="grid grid-cols-2 gap-6">
                            <Card className="border-2 border-black">
                              <CardHeader>
                                <CardTitle className="text-black">Items Sold Today</CardTitle>
                              </CardHeader>
                              <CardContent>
                                <div className="space-y-3 max-h-80 overflow-y-auto">
                                  {[
                                    { item: 'Chanel Vintage Handbag', seller: 'Rihanna', price: '$45,600', time: '45 min ago' },
                                    { item: 'Versace Red Carpet Gown', seller: 'Lady Gaga', price: '$38,200', time: '1h 12m ago' },
                                    { item: 'Louboutin Crystal Heels', seller: 'Kim K', price: '$12,800', time: '1h 45m ago' },
                                    { item: 'Hermès Birkin Bag', seller: 'Jennifer Lopez', price: '$67,500', time: '2h 15m ago' },
                                    { item: 'Tom Ford Evening Suit', seller: 'Ryan Gosling', price: '$28,900', time: '2h 30m ago' }
                                  ].map((sale, index) => (
                                    <div key={index} className="p-3 border border-gray-200 rounded">
                                      <div className="flex justify-between items-start">
                                        <div>
                                          <h4 className="font-medium text-black">{sale.item}</h4>
                                          <p className="text-sm text-gray-600">by {sale.seller}</p>
                                          <p className="text-xs text-gray-500">{sale.time}</p>
                                        </div>
                                        <div className="text-right">
                                          <p className="font-bold text-green-600">{sale.price}</p>
                                          <Badge className="bg-green-100 text-green-800 text-xs">SOLD</Badge>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>

                            <Card className="border-2 border-black">
                              <CardHeader>
                                <CardTitle className="text-black">Session Statistics</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="text-center p-3 border border-gray-200 rounded">
                                    <div className="text-2xl font-bold text-black">$2.4M</div>
                                    <div className="text-sm text-gray-600">Total Sales</div>
                                  </div>
                                  <div className="text-center p-3 border border-gray-200 rounded">
                                    <div className="text-2xl font-bold text-black">12</div>
                                    <div className="text-sm text-gray-600">Items Sold</div>
                                  </div>
                                  <div className="text-center p-3 border border-gray-200 rounded">
                                    <div className="text-2xl font-bold text-black">$200K</div>
                                    <div className="text-sm text-gray-600">Avg. Sale Price</div>
                                  </div>
                                  <div className="text-center p-3 border border-gray-200 rounded">
                                    <div className="text-2xl font-bold text-black">98.5%</div>
                                    <div className="text-sm text-gray-600">Sale Success</div>
                                  </div>
                                </div>

                                <div className="space-y-3">
                                  <h4 className="font-medium text-black">Top Performers</h4>
                                  {[
                                    { category: 'Designer Gowns', revenue: '$890K', count: 4 },
                                    { category: 'Luxury Accessories', revenue: '$670K', count: 5 },
                                    { category: 'Designer Shoes', revenue: '$450K', count: 3 }
                                  ].map((perf, index) => (
                                    <div key={index} className="flex justify-between text-sm">
                                      <span className="text-black">{perf.category}</span>
                                      <div className="text-right">
                                        <div className="text-black font-medium">{perf.revenue}</div>
                                        <div className="text-gray-600">{perf.count} items</div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </TabsContent>
                      </Tabs>

                      <div className="flex justify-between items-center pt-4 border-t-2 border-black">
                        <div className="flex items-center space-x-4">
                          <div className="text-sm text-gray-600">Live since: 8:00 PM PST</div>
                          <Badge variant="outline" className="border-red-500 text-red-600">🔴 BROADCASTING</Badge>
                        </div>
                        <div className="flex space-x-3">
                          <Button variant="outline" onClick={() => setShowLiveStreamModal(false)} className="border-black text-black">
                            Leave Stream
                          </Button>
                          <Button className="bg-black text-white">
                            <Share2 className="h-4 w-4 mr-2" />
                            Share Stream
                          </Button>
                          <Button className="bg-black text-white">
                            <Bell className="h-4 w-4 mr-2" />
                            Set Alerts
                          </Button>
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
                
                <Dialog open={showAnalyticsModal} onOpenChange={setShowAnalyticsModal}>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="border-3 border-black text-black bg-white px-12 py-6 text-xl font-bold hover:bg-gray-50 transition-all duration-300 rounded-2xl group"
                    >
                      <BarChart3 className="h-6 w-6 mr-4 group-hover:text-blue-600 transition-colors" />
                      Market Analytics
                    </Button>
                  </DialogTrigger>
                </Dialog>
              </div>
              
              {/* Secondary Actions - Enhanced */}
              <div className="flex items-center justify-between pt-12 border-t-2 border-gray-100">
                <div className="flex items-center gap-12">
                  <Dialog open={showWatchlistModal} onOpenChange={setShowWatchlistModal}>
                    <DialogTrigger asChild>
                      <Button variant="ghost" className="text-gray-800 hover:text-black px-0 text-lg group">
                        <Heart className="h-6 w-6 mr-3 group-hover:text-red-500 transition-colors" />
                        My Watchlist
                      </Button>
                    </DialogTrigger>
                  </Dialog>
                  
                  <Button variant="ghost" className="text-gray-800 hover:text-black px-0 text-lg group">
                    <Shield className="h-6 w-6 mr-3 group-hover:text-blue-500 transition-colors" />
                    Authentication Guide
                  </Button>
                  
                  <Button variant="ghost" className="text-gray-800 hover:text-black px-0 text-lg group">
                    <HelpCircle className="h-6 w-6 mr-3 group-hover:text-green-500 transition-colors" />
                    How it Works
                  </Button>
                </div>
                
                {/* Trust Indicators */}
                <div className="flex items-center gap-8 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>500+ Verified Celebrities</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>$50M+ in Sales</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span>99.8% Authentic Items</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Side - Premium Stats Dashboard */}
            <div className="lg:col-span-2 space-y-8">
              {/* Main Stats Card */}
              <Card className="border-4 border-black bg-white shadow-2xl hover:shadow-3xl transition-all duration-500 rounded-3xl overflow-hidden">
                <div className="bg-gradient-to-r from-black via-gray-800 to-black text-white px-8 py-6">
                  <CardTitle className="text-3xl font-black flex items-center gap-4">
                    <TrendingUp className="h-8 w-8" />
                    Live Market Command Center
                    <Badge className="bg-red-600 text-white ml-auto animate-pulse text-sm px-3 py-1">
                      <div className="w-2 h-2 bg-white rounded-full animate-ping mr-2"></div>
                      LIVE
                    </Badge>
                  </CardTitle>
                </div>
                
                <CardContent className="p-8 space-y-10">
                  {/* Premium Stats Grid */}
                  <div className="space-y-6">
                    <div className="text-center p-8 bg-gradient-to-br from-red-50 via-red-100 to-red-200 rounded-3xl border-3 border-red-300 shadow-lg">
                      <div className="text-5xl font-black text-red-800 mb-3">{liveViewers.toLocaleString()}</div>
                      <div className="text-lg font-bold text-red-700 mb-2">Live Viewers</div>
                      <div className="text-sm font-bold bg-green-200 text-green-800 px-4 py-2 rounded-full inline-block">
                        ↗️ +1,247 in last hour
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border-3 border-blue-200">
                        <div className="text-3xl font-black text-blue-800 mb-2">345</div>
                        <div className="text-sm font-bold text-blue-700">Active Auctions</div>
                        <div className="text-xs text-orange-800 font-bold bg-orange-100 px-3 py-1 rounded-full mt-2">87 ending soon</div>
                      </div>
                      
                      <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl border-3 border-green-200">
                        <div className="text-3xl font-black text-green-800 mb-2">$2.4M</div>
                        <div className="text-sm font-bold text-green-700">Total Value</div>
                        <div className="text-xs text-green-800 font-bold bg-green-200 px-3 py-1 rounded-full mt-2">+23% today</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Featured Live Auction - Enhanced */}
                  <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 border-3 border-gray-300 shadow-inner">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-6 h-6 bg-red-500 rounded-full animate-pulse shadow-lg"></div>
                      <span className="text-2xl font-black text-black">🔥 HOTTEST AUCTION NOW</span>
                      <Badge className="bg-red-500 text-white animate-bounce text-lg px-4 py-2 font-bold">LIVE</Badge>
                    </div>
                    
                    <div className="flex items-center gap-8">
                      <div className="w-28 h-28 bg-gray-300 rounded-3xl overflow-hidden shadow-2xl border-4 border-black">
                        <img 
                          src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=150&h=150&fit=crop" 
                          alt="Featured auction" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-2xl font-black text-black mb-2">Versace Met Gala Gown</h4>
                        <p className="text-lg text-gray-700 font-semibold mb-4">From Bella Hadid's Personal Archive</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-4xl font-black text-green-700">${liveBidAmount || '52,750'}</span>
                            <span className="text-lg text-gray-600 ml-2 font-semibold">current bid</span>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-black text-red-600">03:42</div>
                            <div className="text-sm text-red-500 font-bold">TIME LEFT</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-6 pt-4 border-t-2 border-gray-300">
                      <div className="text-sm text-gray-600">
                        <span className="font-bold">47 bids</span> • <span className="font-bold">1.2k watching</span>
                      </div>
                      <Button size="sm" className="bg-black text-white px-6 py-2 font-bold rounded-full">
                        🎯 Place Bid
                      </Button>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="space-y-4">
                    <Button className="w-full bg-gradient-to-r from-black via-gray-800 to-black text-white py-6 text-2xl font-black rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-300 group">
                      <Eye className="h-7 w-7 mr-4 group-hover:scale-110 transition-transform" />
                      View All Live Auctions
                      <ArrowRight className="h-6 w-6 ml-4 group-hover:translate-x-2 transition-transform" />
                    </Button>
                    
                    <Button variant="outline" className="w-full border-3 border-black text-black py-4 text-lg font-bold rounded-2xl hover:bg-gray-50 transition-all duration-300">
                      <Bell className="h-5 w-5 mr-3" />
                      Set Price Alert
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              {/* Quick Stats Mini Cards */}
              <div className="grid grid-cols-2 gap-6">
                <Card className="border-3 border-black bg-white p-6 text-center hover:shadow-xl transition-all duration-300 rounded-2xl">
                  <div className="text-3xl font-black text-purple-700 mb-1">89</div>
                  <div className="text-sm font-bold text-gray-700">Sales Today</div>
                  <div className="text-xs text-purple-700 font-bold mt-2 bg-purple-100 px-2 py-1 rounded-full">Record High 🚀</div>
                </Card>
                <Card className="border-3 border-black bg-white p-6 text-center hover:shadow-xl transition-all duration-300 rounded-2xl">
                  <div className="text-3xl font-black text-indigo-700 mb-1">98.7%</div>
                  <div className="text-sm font-bold text-gray-700">Success Rate</div>
                  <div className="text-xs text-indigo-700 font-bold mt-2 bg-indigo-100 px-2 py-1 rounded-full">This Month ⭐</div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Real-time Stats Bar */}
      <div className="max-w-7xl mx-auto px-8 py-8">
            <Card className="mb-8 bg-white border-2 border-black">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="grid grid-cols-4 gap-8">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                      <div>
                        <p className="text-2xl font-bold text-black">{liveViewers.toLocaleString()}</p>
                        <p className="text-sm text-gray-600">Live Viewers</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Gavel className="h-6 w-6 text-black" />
                      <div>
                        <p className="text-2xl font-bold text-black">{activeAuctions}</p>
                        <p className="text-sm text-gray-600">Active Auctions</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <DollarSign className="h-6 w-6 text-black" />
                      <div>
                        <p className="text-2xl font-bold text-black">${totalAuctionValue.toLocaleString()}</p>
                        <p className="text-sm text-gray-600">Total Value</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Trophy className="h-6 w-6 text-black" />
                      <div>
                        <p className="text-2xl font-bold text-black">{recentSales}</p>
                        <p className="text-sm text-gray-600">Sales Today</p>
                      </div>
                    </div>
                  </div>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-2 border-black text-black bg-white px-6"
                    onClick={() => setShowMarketStatsModal(true)}
                  >
                    <TrendingUp className="h-5 w-5 mr-2" />
                    View Detailed Market Stats
                  </Button>
                </div>
              </CardContent>
            </Card>
      </div>

      {/* Enhanced Navigation */}
      <div className="max-w-7xl mx-auto px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
            <div className="flex items-center justify-between">
              <TabsList className="grid w-full max-w-5xl grid-cols-6 bg-white border-2 border-black h-14">
                <TabsTrigger value="live" className="text-black data-[state=active]:bg-black data-[state=active]:text-white px-6 py-3 text-base font-medium">
                  <Radio className="h-5 w-5 mr-2" />
                  Live Auctions
                </TabsTrigger>
                <TabsTrigger value="featured" className="text-black data-[state=active]:bg-black data-[state=active]:text-white px-6 py-3 text-base font-medium">
                  <Crown className="h-5 w-5 mr-2" />
                  Featured Items
                </TabsTrigger>
                <TabsTrigger value="ending-soon" className="text-black data-[state=active]:bg-black data-[state=active]:text-white px-6 py-3 text-base font-medium">
                  <Timer className="h-5 w-5 mr-2" />
                  Ending Soon
                </TabsTrigger>
                <TabsTrigger value="celebrities" className="text-black data-[state=active]:bg-black data-[state=active]:text-white px-6 py-3 text-base font-medium">
                  <Star className="h-5 w-5 mr-2" />
                  Celebrities
                </TabsTrigger>
                <TabsTrigger value="events" className="text-black data-[state=active]:bg-black data-[state=active]:text-white px-6 py-3 text-base font-medium">
                  <Calendar className="h-5 w-5 mr-2" />
                  Special Events
                </TabsTrigger>
                <TabsTrigger value="charity" className="text-black data-[state=active]:bg-black data-[state=active]:text-white px-6 py-3 text-base font-medium">
                  <Heart className="h-5 w-5 mr-2" />
                  Charity
                </TabsTrigger>
              </TabsList>
              
              <div className="flex items-center space-x-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48 border-2 border-black h-12 text-base">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ending-soon">Ending Soon</SelectItem>
                    <SelectItem value="newest">Newest Listed</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="most-watched">Most Watched</SelectItem>
                    <SelectItem value="most-bids">Most Bids</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" className="border-2 border-black text-black bg-white px-4 py-3 h-12" onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}>
                  {viewMode === 'grid' ? <List className="h-5 w-5 mr-2" /> : <Grid className="h-5 w-5 mr-2" />}
                  {viewMode === 'grid' ? 'List View' : 'Grid View'}
                </Button>

                <Button variant="outline" className="border-2 border-black text-black bg-white px-4 py-3 h-12">
                  <Filter className="h-5 w-5 mr-2" />
                  Advanced Filters
                </Button>
              </div>
            </div>

            {/* Live Tab - Premium Visual Design */}
            <TabsContent value="live" className="space-y-16">
              {/* Hero Section with Visual Impact */}
              <div className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100 border-2 border-black overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                  }} />
                </div>
                
                <div className="relative z-10 p-12">
                  <div className="space-y-8">
                    {/* Header with Real-time Stats */}
                    <div className="flex items-center justify-between mb-8">
                      <div className="space-y-2">
                        <h2 className="text-5xl font-black text-black tracking-tight">Live Celebrity Auctions</h2>
                        <p className="text-xl text-gray-600 font-medium">Exclusive fashion pieces from your favorite stars</p>
                      </div>
                      <div className="flex items-center space-x-6">
                        <div className="bg-white border-2 border-black rounded-2xl p-6 text-center shadow-lg">
                          <div className="flex items-center justify-center mb-2">
                            <div className="w-3 h-3 bg-red-500 rounded-full mr-3 animate-pulse"></div>
                            <Radio className="h-6 w-6 text-red-500" />
                          </div>
                          <div className="text-3xl font-black text-black">247</div>
                          <div className="text-sm text-gray-600 font-semibold">Live Auctions</div>
                        </div>
                        <div className="bg-white border-2 border-black rounded-2xl p-6 text-center shadow-lg">
                          <div className="flex items-center justify-center mb-2">
                            <Users className="h-6 w-6 text-green-600" />
                          </div>
                          <div className="text-3xl font-black text-black">42.8K</div>
                          <div className="text-sm text-gray-600 font-semibold">Active Bidders</div>
                        </div>
                        <div className="bg-white border-2 border-black rounded-2xl p-6 text-center shadow-lg">
                          <div className="flex items-center justify-center mb-2">
                            <DollarSign className="h-6 w-6 text-blue-600" />
                          </div>
                          <div className="text-3xl font-black text-black">$2.4M</div>
                          <div className="text-sm text-gray-600 font-semibold">Today's Volume</div>
                        </div>
                      </div>
                    </div>

                    {/* Premium Search Interface */}
                    <div className="bg-white border-2 border-black rounded-2xl p-8 shadow-2xl">
                      <div className="space-y-6">
                        <div className="flex gap-8">
                          <div className="relative flex-1">
                            <Search className="absolute left-8 top-1/2 transform -translate-y-1/2 h-7 w-7 text-gray-400" />
                            <Input
                              placeholder="Search celebrity auctions, designer pieces, or luxury items..."
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              className="pl-20 pr-8 border-3 border-gray-300 h-20 text-xl bg-gray-50 rounded-2xl font-semibold shadow-inner focus:border-black focus:bg-white transition-all duration-300"
                            />
                          </div>
                          <Select>
                            <SelectTrigger className="w-72 border-3 border-gray-300 h-20 text-xl rounded-2xl bg-gray-50 font-semibold shadow-inner">
                              <SelectValue placeholder="💰 Price Range" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">All Price Ranges</SelectItem>
                              <SelectItem value="under-1k">💎 Under $1,000</SelectItem>
                              <SelectItem value="1k-10k">💍 $1,000 - $10,000</SelectItem>
                              <SelectItem value="10k-50k">👑 $10,000 - $50,000</SelectItem>
                              <SelectItem value="over-50k">🏆 Over $50,000</SelectItem>
                            </SelectContent>
                          </Select>
                          <Select>
                            <SelectTrigger className="w-64 border-3 border-gray-300 h-20 text-xl rounded-2xl bg-gray-50 font-semibold shadow-inner">
                              <SelectValue placeholder="⭐ Celebrity" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">All Celebrities</SelectItem>
                              <SelectItem value="bella-hadid">🌟 Bella Hadid</SelectItem>
                              <SelectItem value="rihanna">👑 Rihanna</SelectItem>
                              <SelectItem value="kim-kardashian">💄 Kim Kardashian</SelectItem>
                              <SelectItem value="taylor-swift">🎤 Taylor Swift</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Sophisticated Filter Tags */}
                        <div className="flex flex-wrap gap-4">
                          {[
                            { label: 'Live Now', icon: '🔴', color: 'bg-red-50 border-red-200 text-red-800' },
                            { label: 'Ending Today', icon: '⏰', color: 'bg-orange-50 border-orange-200 text-orange-800' },
                            { label: 'No Reserve', icon: '🚀', color: 'bg-blue-50 border-blue-200 text-blue-800' },
                            { label: 'Charity Auction', icon: '❤️', color: 'bg-pink-50 border-pink-200 text-pink-800' },
                            { label: 'Authenticated Items', icon: '✅', color: 'bg-green-50 border-green-200 text-green-800' },
                            { label: 'Buy Now Available', icon: '⚡', color: 'bg-yellow-50 border-yellow-200 text-yellow-800' },
                            { label: 'Featured Auctions', icon: '⭐', color: 'bg-purple-50 border-purple-200 text-purple-800' },
                            { label: 'VIP Access', icon: '👑', color: 'bg-indigo-50 border-indigo-200 text-indigo-800' }
                          ].map((filter) => (
                            <Badge key={filter.label} variant="outline" className={`cursor-pointer border-2 ${filter.color} px-6 py-3 text-lg font-bold rounded-xl shadow-md`}>
                              <span className="mr-2">{filter.icon}</span>
                              {filter.label}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Premium Content Grid Layout */}
              <div className="grid grid-cols-12 gap-16">
                {/* Left Sidebar - Enhanced Categories & Live Streams */}
                <div className="col-span-3 space-y-10">
                  {/* Sophisticated Auction Categories */}
                  <Card className="border-2 border-black bg-white shadow-2xl rounded-3xl overflow-hidden">
                    <div className="bg-gradient-to-r from-gray-900 to-black text-white p-8">
                      <CardTitle className="text-2xl font-black flex items-center">
                        <Layers className="h-8 w-8 mr-4" />
                        Auction Categories
                      </CardTitle>
                      <p className="text-gray-300 mt-2">Browse by item type</p>
                    </div>
                    <CardContent className="p-8 space-y-5">
                      {categories.map((category) => {
                        const IconComponent = category.icon;
                        const isSelected = selectedCategory === category.id;
                        return (
                          <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.id)}
                            className={`group w-full flex items-center justify-between p-6 rounded-2xl border-2 transition-all duration-300 shadow-lg ${
                              isSelected
                                ? 'bg-black text-white border-black shadow-2xl scale-105'
                                : 'bg-gray-50 text-black border-gray-200 shadow-md'
                            }`}
                          >
                            <div className="flex items-center">
                              <div className={`p-3 rounded-xl mr-4 ${isSelected ? 'bg-white' : 'bg-white'}`}>
                                <IconComponent className={`h-7 w-7 ${isSelected ? 'text-black' : 'text-gray-700'}`} />
                              </div>
                              <span className="font-bold text-xl">{category.label}</span>
                            </div>
                            <div className="flex flex-col items-end space-y-2">
                              <Badge variant="outline" className={`text-lg font-bold px-4 py-2 rounded-xl ${
                                isSelected ? 'border-white text-white bg-gray-800' : 'border-black text-black bg-white'
                              }`}>
                                {category.count}
                              </Badge>
                              <span className={`text-lg font-bold ${
                                isSelected ? 'text-green-300' : 'text-green-600'
                              }`}>
                                {category.trend}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </CardContent>
                  </Card>

                  {/* Premium Live Streams Widget */}
                  <Card className="border-2 border-black bg-white shadow-2xl rounded-3xl overflow-hidden">
                    <div className="bg-gradient-to-r from-red-600 to-red-500 text-white p-8">
                      <CardTitle className="text-2xl font-black flex items-center">
                        <Radio className="h-8 w-8 mr-4 animate-pulse" />
                        Live Streams
                      </CardTitle>
                      <p className="text-red-100 mt-2">Join exclusive auctions now</p>
                    </div>
                    <CardContent className="p-8 space-y-8">
                      {liveAuctions.map((auction) => (
                        <div key={auction.id} className="relative bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl border-2 border-gray-200 shadow-lg">
                          {/* Live Badge */}
                          <div className="absolute -top-3 -right-3 bg-red-500 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-lg">
                            🔴 LIVE
                          </div>
                          
                          <div className="flex items-center space-x-6 mb-6">
                            <div className="relative">
                              <img src={auction.host.avatar} alt="" className="w-20 h-20 rounded-2xl border-3 border-black shadow-lg" />
                              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 border-2 border-white rounded-full"></div>
                            </div>
                            <div className="flex-1">
                              <p className="font-black text-black text-2xl">{auction.host.name}</p>
                              <div className="flex items-center mt-2">
                                <div className="w-4 h-4 bg-red-500 rounded-full mr-3 animate-pulse"></div>
                                <p className="text-red-600 font-bold text-lg">{auction.viewers.toLocaleString()} watching</p>
                              </div>
                            </div>
                          </div>
                          
                          <p className="text-black font-bold mb-6 text-xl leading-relaxed">{auction.title}</p>
                          
                          <Button 
                            size="lg" 
                            className="w-full bg-gradient-to-r from-black to-gray-800 text-white py-6 text-xl font-black rounded-2xl shadow-2xl"
                            onClick={() => {
                              setSelectedLiveAuction(auction);
                              setShowLiveAuctionModal(true);
                            }}
                          >
                            <Play className="h-6 w-6 mr-4" />
                            Join Live Auction
                          </Button>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                {/* Main Content Area - Enhanced */}
                <div className="col-span-6">
                  {/* Premium Featured Auction Showcase */}
                  <div className="mb-16">
                    <Card className="border-2 border-black bg-white shadow-2xl rounded-3xl overflow-hidden">
                      <div className="relative bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-12">
                        {/* Premium Badge */}
                        <div className="absolute top-8 right-8">
                          <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 px-6 py-3 text-xl font-black rounded-2xl shadow-2xl">
                            <Crown className="h-6 w-6 mr-3" />
                            ✨ FEATURED AUCTION
                          </Badge>
                        </div>
                        
                        {/* Luxury Content */}
                        <div className="space-y-8">
                          <div className="space-y-4">
                            <h3 className="text-5xl font-black text-black tracking-tight bg-gradient-to-r from-black to-gray-700 bg-clip-text">
                              Zendaya's Met Gala Collection
                            </h3>
                            <p className="text-2xl text-gray-700 font-semibold leading-relaxed max-w-2xl">
                              Exclusive auction featuring iconic red carpet pieces worn at fashion's biggest night
                            </p>
                          </div>
                          
                          {/* Premium Stats Display */}
                          <div className="grid grid-cols-3 gap-8">
                            <div className="bg-white border-2 border-black rounded-2xl p-6 text-center shadow-xl">
                              <div className="flex items-center justify-center mb-3">
                                <DollarSign className="h-8 w-8 text-green-600" />
                              </div>
                              <p className="text-4xl font-black text-black">$125,400</p>
                              <p className="text-gray-600 font-bold text-lg">Current Bid</p>
                              <div className="mt-2 text-sm text-green-600 font-semibold">+$15,200 (last hour)</div>
                            </div>
                            <div className="bg-white border-2 border-black rounded-2xl p-6 text-center shadow-xl">
                              <div className="flex items-center justify-center mb-3">
                                <Users className="h-8 w-8 text-blue-600" />
                              </div>
                              <p className="text-4xl font-black text-black">47</p>
                              <p className="text-gray-600 font-bold text-lg">Total Bids</p>
                              <div className="mt-2 text-sm text-blue-600 font-semibold">+12 (last 10min)</div>
                            </div>
                            <div className="bg-white border-2 border-black rounded-2xl p-6 text-center shadow-xl">
                              <div className="flex items-center justify-center mb-3">
                                <Clock className="h-8 w-8 text-red-600" />
                              </div>
                              <p className="text-4xl font-black text-black">2h 34m</p>
                              <p className="text-gray-600 font-bold text-lg">Time Left</p>
                              <div className="mt-2 text-sm text-red-600 font-semibold animate-pulse">Ending soon!</div>
                            </div>
                          </div>
                          
                          {/* Premium Action Buttons */}
                          <div className="flex gap-6">
                            <Button size="lg" className="bg-gradient-to-r from-black to-gray-800 text-white px-12 py-6 text-2xl font-black rounded-2xl shadow-2xl flex-1">
                              <Eye className="h-6 w-6 mr-4" />
                              View Full Details
                            </Button>
                            <Button size="lg" variant="outline" className="border-2 border-black text-black px-8 py-6 text-xl font-bold rounded-2xl">
                              <Heart className="h-6 w-6 mr-3" />
                              Add to Watchlist
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>

                  {/* Enhanced Auction Grid Section */}
                  <div className="space-y-10">
                    {/* Premium Section Header */}
                    <div className="bg-white border-2 border-black rounded-2xl p-8 shadow-lg">
                      <div className="flex items-center justify-between">
                        <div className="space-y-2">
                          <h3 className="text-4xl font-black text-black">Active Celebrity Auctions</h3>
                          <p className="text-xl text-gray-600 font-semibold">Discover exclusive fashion pieces from your favorite stars</p>
                        </div>
                        <div className="flex items-center space-x-6">
                          <div className="flex items-center space-x-3">
                            <span className="text-lg text-gray-600 font-semibold">View Mode:</span>
                            <div className="bg-gray-100 border-2 border-black rounded-xl p-2 flex">
                              <Button 
                                variant={viewMode === 'grid' ? 'default' : 'ghost'} 
                                size="sm" 
                                onClick={() => setViewMode('grid')}
                                className={`px-6 py-3 font-bold rounded-lg ${viewMode === 'grid' ? 'bg-black text-white' : 'text-black'}`}
                              >
                                <Grid className="h-5 w-5 mr-2" />
                                Grid
                              </Button>
                              <Button 
                                variant={viewMode === 'list' ? 'default' : 'ghost'} 
                                size="sm"
                                onClick={() => setViewMode('list')}
                                className={`px-6 py-3 font-bold rounded-lg ${viewMode === 'list' ? 'bg-black text-white' : 'text-black'}`}
                              >
                                <List className="h-5 w-5 mr-2" />
                                List
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Premium Auction Cards Grid */}
                    <div className={`grid gap-10 ${viewMode === 'grid' ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
                      {enhancedAuctionItems.map((item) => (
                        <EnhancedAuctionCard key={item.id} item={item} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Sidebar - Premium Features */}
                <div className="col-span-3 space-y-10">
                  {/* Elite Top Bidders Leaderboard */}
                  <Card className="border-2 border-black bg-white shadow-2xl rounded-3xl overflow-hidden">
                    <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white p-8">
                      <CardTitle className="text-2xl font-black flex items-center">
                        <Trophy className="h-8 w-8 mr-4" />
                        🏆 Top Bidders Today
                      </CardTitle>
                      <p className="text-yellow-100 mt-2">Elite collectors & fashion enthusiasts</p>
                    </div>
                    <CardContent className="p-8 space-y-6">
                      {enhancedAuctionItems.flatMap(item => item.bidHistory.slice(0, 1)).slice(0, 5).map((bid, index) => {
                        const rankings = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];
                        const bgColors = ['bg-gradient-to-r from-yellow-100 to-yellow-50', 'bg-gradient-to-r from-gray-100 to-gray-50', 'bg-gradient-to-r from-orange-100 to-orange-50', 'bg-blue-50', 'bg-purple-50'];
                        return (
                          <div key={bid.id} className={`flex items-center space-x-6 p-6 rounded-2xl border-2 border-gray-200 ${bgColors[index]} shadow-lg`}>
                            <div className="text-3xl">
                              {rankings[index]}
                            </div>
                            <div className="relative">
                              <div className="w-16 h-16 bg-gradient-to-br from-gray-400 to-gray-600 rounded-2xl flex items-center justify-center border-3 border-black shadow-xl">
                                <span className="text-2xl font-black text-white">
                                  {bid.bidder.username.charAt(0).toUpperCase()}
                                </span>
                              </div>
                              {index === 0 && (
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-500 border-2 border-white rounded-full flex items-center justify-center">
                                  <Crown className="h-3 w-3 text-white" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-black text-black truncate text-xl">{bid.bidder.username}</p>
                              <p className="text-gray-700 font-bold text-lg">${bid.amount.toLocaleString()}</p>
                              <div className="flex items-center mt-1">
                                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                                <span className="text-sm text-gray-600 font-semibold">VIP Member</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge className={`${index === 0 ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-black'} px-3 py-2 text-sm font-bold rounded-xl`}>
                                #{index + 1}
                              </Badge>
                            </div>
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>

                  {/* Premium Market Intelligence Dashboard */}
                  <Card className="border-2 border-black bg-white shadow-2xl rounded-3xl overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8">
                      <CardTitle className="text-2xl font-black flex items-center">
                        <TrendingUp className="h-8 w-8 mr-4" />
                        📊 Market Intelligence
                      </CardTitle>
                      <p className="text-blue-100 mt-2">Real-time auction analytics</p>
                    </div>
                    <CardContent className="p-8 space-y-8">
                      <div className="space-y-6">
                        {[
                          { label: 'Total Volume (24h)', value: '$2.4M', change: '+18.2%', icon: DollarSign, color: 'text-green-600' },
                          { label: 'Average Sale Price', value: '$8,640', change: '+5.8%', icon: TrendingUp, color: 'text-blue-600' },
                          { label: 'Success Rate', value: '96.4%', change: '+1.2%', icon: Target, color: 'text-purple-600' },
                          { label: 'Active Bidders', value: '42.3K', change: '+23.1%', icon: Users, color: 'text-orange-600' }
                        ].map((stat, index) => (
                          <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-200">
                            <div className="flex items-center space-x-4">
                              <div className={`p-3 rounded-xl bg-white shadow-md`}>
                                <stat.icon className={`h-6 w-6 ${stat.color}`} />
                              </div>
                              <div>
                                <p className="text-gray-600 font-semibold text-base">{stat.label}</p>
                                <p className="font-black text-black text-2xl">{stat.value}</p>
                              </div>
                            </div>
                            <Badge className="bg-green-100 text-green-800 px-3 py-1 text-sm font-bold rounded-lg">
                              {stat.change}
                            </Badge>
                          </div>
                        ))}
                      </div>
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-6 text-xl font-black rounded-2xl shadow-2xl">
                        <BarChart3 className="h-6 w-6 mr-3" />
                        View Full Analytics Dashboard
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Premium Quick Actions Center */}
                  <Card className="border-2 border-black bg-white shadow-2xl rounded-3xl overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8">
                      <CardTitle className="text-2xl font-black">⚡ Quick Actions</CardTitle>
                      <p className="text-purple-100 mt-2">Manage your auction experience</p>
                    </div>
                    <CardContent className="p-8 space-y-6">
                      <Button className="w-full bg-gradient-to-r from-black to-gray-800 text-white py-6 text-xl font-black rounded-2xl shadow-2xl">
                        <Bell className="h-6 w-6 mr-4" />
                        🔔 Set Price Alerts
                      </Button>
                      <Button variant="outline" className="w-full border-2 border-black text-black py-6 text-xl font-bold rounded-2xl">
                        <Heart className="h-6 w-6 mr-4" />
                        ❤️ View My Watchlist
                      </Button>
                      <Button variant="outline" className="w-full border-2 border-black text-black py-6 text-xl font-bold rounded-2xl">
                        <Calendar className="h-6 w-6 mr-4" />
                        📅 Upcoming Auctions
                      </Button>
                      <div className="pt-4 border-t border-gray-200">
                        <Button variant="outline" className="w-full border-2 border-purple-500 text-purple-600 py-4 text-lg font-bold rounded-xl">
                          <Star className="h-5 w-5 mr-3" />
                          Upgrade to VIP Access
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Comprehensive Market Analytics Modal */}
            <Dialog open={showAnalyticsModal} onOpenChange={setShowAnalyticsModal}>
              <DialogContent className="max-w-7xl bg-white border-2 border-black">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-black flex items-center">
                    <BarChart3 className="h-6 w-6 mr-3" />
                    Advanced Market Analytics Dashboard
                    <Badge className="ml-auto bg-blue-100 text-blue-800">Real-Time Analytics</Badge>
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black">
                      <TabsTrigger value="overview" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Overview
                      </TabsTrigger>
                      <TabsTrigger value="price-trends" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Price Trends
                      </TabsTrigger>
                      <TabsTrigger value="celebrity-stats" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Celebrity Stats
                      </TabsTrigger>
                      <TabsTrigger value="bidding-patterns" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Bidding Patterns
                      </TabsTrigger>
                      <TabsTrigger value="ai-predictions" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        AI Predictions
                      </TabsTrigger>
                      <TabsTrigger value="market-insights" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Market Insights
                      </TabsTrigger>
                    </TabsList>

                    {/* Overview Tab */}
                    <TabsContent value="overview" className="space-y-6">
                      <div className="grid grid-cols-5 gap-4">
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-black">$2.4M</div>
                            <div className="text-sm text-gray-600">Total Sales (24h)</div>
                            <div className="text-green-600 text-sm font-medium">↑ 18.2%</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-black">847</div>
                            <div className="text-sm text-gray-600">Active Auctions</div>
                            <div className="text-blue-600 text-sm font-medium">↑ 12.5%</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-black">$8,640</div>
                            <div className="text-sm text-gray-600">Average Sale Price</div>
                            <div className="text-green-600 text-sm font-medium">↑ 5.8%</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-black">42.3K</div>
                            <div className="text-sm text-gray-600">Total Bidders</div>
                            <div className="text-green-600 text-sm font-medium">↑ 23.1%</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-black">96.4%</div>
                            <div className="text-sm text-gray-600">Success Rate</div>
                            <div className="text-green-600 text-sm font-medium">↑ 1.8%</div>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        {/* Category Performance */}
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Category Performance (Last 30 Days)</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {[
                                { name: 'Designer Clothing', sales: '$890K', growth: '+24%', items: 234, percentage: 85 },
                                { name: 'Luxury Accessories', sales: '$670K', growth: '+18%', items: 189, percentage: 65 },
                                { name: 'Jewelry & Watches', sales: '$520K', growth: '+31%', items: 156, percentage: 50 },
                                { name: 'Footwear', sales: '$340K', growth: '+15%', items: 98, percentage: 35 }
                              ].map((category) => (
                                <div key={category.name} className="space-y-2">
                                  <div className="flex items-center justify-between">
                                    <span className="font-medium text-black">{category.name}</span>
                                    <div className="text-right">
                                      <span className="font-bold text-black">{category.sales}</span>
                                      <span className="text-green-600 text-sm ml-2">{category.growth}</span>
                                    </div>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div 
                                      className="bg-black h-2 rounded-full" 
                                      style={{ width: `${category.percentage}%` }}
                                    ></div>
                                  </div>
                                  <div className="text-xs text-gray-600">{category.items} items sold</div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        {/* Platform Performance */}
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Platform Performance Metrics</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="space-y-3">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Daily Active Users:</span>
                                  <span className="font-bold text-black">127K</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Average Session Time:</span>
                                  <span className="font-bold text-black">18.4 min</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Mobile Usage:</span>
                                  <span className="font-bold text-black">72.8%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Conversion Rate:</span>
                                  <span className="font-bold text-black">8.7%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Repeat Buyers:</span>
                                  <span className="font-bold text-black">64.3%</span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    {/* Price Trends Tab */}
                    <TabsContent value="price-trends" className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Price Movement Analysis (90 Days)</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {[
                                { category: 'Vintage Chanel', change: '+47.2%', avgPrice: '$12,450', trend: 'up', volume: 234 },
                                { category: 'Hermès Collection', change: '+23.8%', avgPrice: '$28,900', trend: 'up', volume: 189 },
                                { category: 'Designer Sneakers', change: '+18.4%', avgPrice: '$2,340', trend: 'up', volume: 456 },
                                { category: 'Luxury Watches', change: '+15.7%', avgPrice: '$45,600', trend: 'up', volume: 87 },
                                { category: 'Contemporary Art', change: '-8.3%', avgPrice: '$15,800', trend: 'down', volume: 67 }
                              ].map((item, index) => (
                                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                                  <div className="flex items-center space-x-3">
                                    <div className={`w-3 h-3 rounded-full ${item.trend === 'up' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                    <div>
                                      <p className="font-medium text-black">{item.category}</p>
                                      <p className="text-sm text-gray-600">Avg. Price: {item.avgPrice} • {item.volume} sales</p>
                                    </div>
                                  </div>
                                  <div className={`font-bold ${item.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                                    {item.change}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Market Trends by Time Period</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="p-4 border-2 border-green-200 rounded-lg bg-green-50">
                                <h4 className="font-bold text-green-800 mb-2">Weekly Trend</h4>
                                <p className="text-sm text-green-700 mb-2">Fashion items are 23% higher on weekends</p>
                                <div className="text-xs text-green-600">Peak activity: Saturday 2-6 PM</div>
                              </div>
                              
                              <div className="p-4 border-2 border-blue-200 rounded-lg bg-blue-50">
                                <h4 className="font-bold text-blue-800 mb-2">Monthly Pattern</h4>
                                <p className="text-sm text-blue-700 mb-2">Holiday seasons drive 340% increase in luxury sales</p>
                                <div className="text-xs text-blue-600">December is consistently highest performing month</div>
                              </div>
                              
                              <div className="p-4 border-2 border-purple-200 rounded-lg bg-purple-50">
                                <h4 className="font-bold text-purple-800 mb-2">Seasonal Impact</h4>
                                <p className="text-sm text-purple-700 mb-2">Awards season drives 280% surge in red carpet fashion</p>
                                <div className="text-xs text-purple-600">Fashion Week periods show 190% increase</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    {/* Celebrity Stats Tab */}
                    <TabsContent value="celebrity-stats" className="space-y-6">
                      <div className="grid grid-cols-3 gap-6">
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Top Celebrity Performers (30 Days)</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {[
                                { name: 'Rihanna', revenue: '$420K', items: 23, avgPrice: '$18,260', growth: '+34%' },
                                { name: 'Kim Kardashian', revenue: '$380K', items: 31, avgPrice: '$12,258', growth: '+28%' },
                                { name: 'Bella Hadid', revenue: '$340K', items: 19, avgPrice: '$17,894', growth: '+42%' },
                                { name: 'Zendaya', revenue: '$290K', items: 15, avgPrice: '$19,333', growth: '+55%' },
                                { name: 'Taylor Swift', revenue: '$265K', items: 12, avgPrice: '$22,083', growth: '+67%' }
                              ].map((celeb, index) => (
                                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                                  <div>
                                    <p className="font-medium text-black">{celeb.name}</p>
                                    <p className="text-sm text-gray-600">{celeb.items} items • Avg {celeb.avgPrice}</p>
                                  </div>
                                  <div className="text-right">
                                    <p className="font-bold text-black">{celeb.revenue}</p>
                                    <p className="text-green-600 text-sm">{celeb.growth}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Celebrity Impact Analysis</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="space-y-3">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">A-List Celebrity Premium:</span>
                                  <span className="font-bold text-black">340%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Red Carpet Impact:</span>
                                  <span className="font-bold text-black">280%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Social Media Boost:</span>
                                  <span className="font-bold text-black">167%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Music Video Appearance:</span>
                                  <span className="font-bold text-black">145%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Magazine Cover Effect:</span>
                                  <span className="font-bold text-black">123%</span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Celebrity Category Preference</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {[
                                { category: 'Designer Dresses', percentage: 78, celebrities: 'Zendaya, Bella Hadid' },
                                { category: 'Luxury Handbags', percentage: 65, celebrities: 'Kim K, Rihanna' },
                                { category: 'Jewelry Collection', percentage: 58, celebrities: 'Taylor Swift, Rihanna' },
                                { category: 'Sneaker Drops', percentage: 42, celebrities: 'A$AP Rocky, Travis Scott' },
                                { category: 'Vintage Pieces', percentage: 35, celebrities: 'Emma Stone, Saoirse' }
                              ].map((pref, index) => (
                                <div key={index} className="space-y-2">
                                  <div className="flex justify-between items-center">
                                    <span className="text-sm font-medium text-black">{pref.category}</span>
                                    <span className="text-xs text-gray-600">{pref.percentage}%</span>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                                    <div 
                                      className="bg-black h-1.5 rounded-full" 
                                      style={{ width: `${pref.percentage}%` }}
                                    ></div>
                                  </div>
                                  <div className="text-xs text-gray-500">{pref.celebrities}</div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    {/* Bidding Patterns Tab */}
                    <TabsContent value="bidding-patterns" className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Bidding Behavior Analytics</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="space-y-3">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Average Bids per Auction:</span>
                                  <span className="font-bold text-black">12.4</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Last-Minute Bidding:</span>
                                  <span className="font-bold text-black">67.8%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Auto-Bid Usage:</span>
                                  <span className="font-bold text-black">34.2%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Winning Margin:</span>
                                  <span className="font-bold text-black">18.7%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Reserve Price Met:</span>
                                  <span className="font-bold text-black">94.1%</span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Optimal Bidding Times</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="p-3 border border-green-200 rounded bg-green-50">
                                <h4 className="font-medium text-green-800 mb-1">Peak Activity</h4>
                                <p className="text-sm text-green-700">Sunday evenings 7-9 PM EST see highest bidding activity</p>
                                <div className="text-xs text-green-600 mt-1">23% more bids than average</div>
                              </div>
                              
                              <div className="p-3 border border-blue-200 rounded bg-blue-50">
                                <h4 className="font-medium text-blue-800 mb-1">Strategic Window</h4>
                                <p className="text-sm text-blue-700">Tuesday-Thursday mornings have 15% fewer competing bids</p>
                                <div className="text-xs text-blue-600 mt-1">Optimal for strategic positioning</div>
                              </div>
                              
                              <div className="p-3 border border-orange-200 rounded bg-orange-50">
                                <h4 className="font-medium text-orange-800 mb-1">Final Rush</h4>
                                <p className="text-sm text-orange-700">78% of final bids occur in last 10 minutes</p>
                                <div className="text-xs text-orange-600 mt-1">Price increases average 47% in final hour</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    {/* AI Predictions Tab */}
                    <TabsContent value="ai-predictions" className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">AI Price Predictions (Next 30 Days)</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {[
                                { item: 'Hermès Birkin Collection', prediction: '+15-22%', confidence: 94, driver: 'Supply scarcity' },
                                { item: 'Vintage Chanel Suits', prediction: '+8-15%', confidence: 89, driver: 'Fashion cycle return' },
                                { item: 'Limited Sneaker Drops', prediction: '+5-12%', confidence: 87, driver: 'Celebrity collaborations' },
                                { item: 'Designer Jewelry', prediction: '+3-8%', confidence: 82, driver: 'Awards season boost' },
                                { item: 'Contemporary Pieces', prediction: '-2-5%', confidence: 76, driver: 'Market saturation' }
                              ].map((forecast, index) => (
                                <div key={index} className="p-4 border-2 border-gray-200 rounded-lg">
                                  <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-medium text-black">{forecast.item}</h4>
                                    <Badge className={`${
                                      forecast.prediction.startsWith('+') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                    }`}>
                                      {forecast.prediction}
                                    </Badge>
                                  </div>
                                  <div className="space-y-1">
                                    <div className="flex justify-between text-sm">
                                      <span className="text-gray-600">AI Confidence:</span>
                                      <span className="text-black font-medium">{forecast.confidence}%</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                      <span className="text-gray-600">Key Driver:</span>
                                      <span className="text-black">{forecast.driver}</span>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Market Opportunities</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="p-4 border-2 border-green-200 rounded-lg bg-green-50">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-bold text-green-800">High Growth Potential</h4>
                                  <Badge className="bg-green-200 text-green-800">AI Score: 92%</Badge>
                                </div>
                                <p className="text-sm text-green-700 mb-2">90s fashion revival showing strong momentum across all categories</p>
                                <div className="text-xs text-green-600">Expected 25-40% appreciation over next quarter</div>
                              </div>
                              
                              <div className="p-4 border-2 border-blue-200 rounded-lg bg-blue-50">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-bold text-blue-800">Emerging Trend</h4>
                                  <Badge className="bg-blue-200 text-blue-800">AI Score: 87%</Badge>
                                </div>
                                <p className="text-sm text-blue-700 mb-2">Sustainable fashion from celebrity collections gaining significant traction</p>
                                <div className="text-xs text-blue-600">15-30% growth as eco-consciousness rises</div>
                              </div>
                              
                              <div className="p-4 border-2 border-yellow-200 rounded-lg bg-yellow-50">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-bold text-yellow-800">Caution Zone</h4>
                                  <Badge className="bg-yellow-200 text-yellow-800">AI Score: 79%</Badge>
                                </div>
                                <p className="text-sm text-yellow-700 mb-2">Luxury handbag market showing signs of overvaluation</p>
                                <div className="text-xs text-yellow-600">Consider strategic profit-taking on premium positions</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    {/* Market Insights Tab */}
                    <TabsContent value="market-insights" className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Market Intelligence Reports</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="p-4 border-2 border-gray-200 rounded-lg">
                                <h4 className="font-bold text-black mb-2">Celebrity Influence Impact</h4>
                                <p className="text-sm text-gray-700 mb-2">Items worn by A-list celebrities at major events see average 340% price increase within 48 hours.</p>
                                <div className="text-xs text-gray-600">Analysis based on 15,000+ celebrity fashion moments</div>
                              </div>
                              
                              <div className="p-4 border-2 border-gray-200 rounded-lg">
                                <h4 className="font-bold text-black mb-2">Social Media Correlation</h4>
                                <p className="text-sm text-gray-700 mb-2">Fashion items with 100K+ social mentions achieve 67% higher final sale prices.</p>
                                <div className="text-xs text-gray-600">Instagram drives 45% more engagement than other platforms</div>
                              </div>
                              
                              <div className="p-4 border-2 border-gray-200 rounded-lg">
                                <h4 className="font-bold text-black mb-2">Timing Optimization</h4>
                                <p className="text-sm text-gray-700 mb-2">Auctions ending Sunday evenings see 23% higher participation rates.</p>
                                <div className="text-xs text-gray-600">Peak bidding activity occurs in final 10 minutes</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Strategic Recommendations</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="p-4 border-l-4 border-green-500 bg-green-50">
                                <h4 className="font-bold text-green-800 mb-1">Immediate Actions</h4>
                                <ul className="text-sm text-green-700 space-y-1">
                                  <li>• Focus on 90s/Y2K fashion acquisitions</li>
                                  <li>• Strengthen emerging celebrity partnerships</li>
                                  <li>• Expand authentication to jewelry market</li>
                                </ul>
                              </div>
                              
                              <div className="p-4 border-l-4 border-blue-500 bg-blue-50">
                                <h4 className="font-bold text-blue-800 mb-1">Growth Opportunities</h4>
                                <ul className="text-sm text-blue-700 space-y-1">
                                  <li>• Develop sustainable fashion vertical</li>
                                  <li>• Launch celebrity incubator program</li>
                                  <li>• Expand to European luxury markets</li>
                                </ul>
                              </div>
                              
                              <div className="p-4 border-l-4 border-purple-500 bg-purple-50">
                                <h4 className="font-bold text-purple-800 mb-1">Innovation Focus</h4>
                                <ul className="text-sm text-purple-700 space-y-1">
                                  <li>• AR try-on experiences for auctions</li>
                                  <li>• Blockchain authenticity certificates</li>
                                  <li>• AI-powered style recommendations</li>
                                </ul>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="flex justify-between items-center pt-4 border-t-2 border-black">
                    <div className="flex items-center space-x-4">
                      <div className="text-sm text-gray-600">Last updated: {new Date().toLocaleString()}</div>
                      <Badge variant="outline" className="border-green-500 text-green-600">Live Analytics</Badge>
                    </div>
                    <div className="flex space-x-3">
                      <Button variant="outline" onClick={() => setShowAnalyticsModal(false)} className="border-black text-black">
                        Close
                      </Button>
                      <Button className="bg-black text-white">
                        <Download className="h-4 w-4 mr-2" />
                        Export Analytics
                      </Button>
                      <Button className="bg-black text-white">
                        <Bell className="h-4 w-4 mr-2" />
                        Set Alerts
                      </Button>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* Watchlist Modal */}
            <Dialog open={showWatchlistModal} onOpenChange={setShowWatchlistModal}>
              <DialogContent className="max-w-4xl bg-white border-2 border-black">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-black flex items-center">
                    <Heart className="h-6 w-6 mr-3" />
                    My Watchlist
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-gray-600">You're watching 12 auctions</p>
                    <Button variant="outline" className="border-2 border-black text-black">
                      <Bell className="h-4 w-4 mr-2" />
                      Notification Settings
                    </Button>
                  </div>

                  <div className="grid gap-4">
                    {[
                      { 
                        title: 'Versace Met Gala Gown', 
                        celebrity: 'Bella Hadid', 
                        currentBid: '$45,000', 
                        timeLeft: '2h 15m',
                        image: 'https://images.unsplash.com/photo-1566479179817-c75d2e8b8b7c?w=100&h=100&fit=crop',
                        status: 'Outbid'
                      },
                      { 
                        title: 'Custom AWGE Track Suit', 
                        celebrity: 'A$AP Rocky', 
                        currentBid: '$12,000', 
                        timeLeft: '5h 42m',
                        image: 'https://images.unsplash.com/photo-1593030103066-0093718efeb9?w=100&h=100&fit=crop',
                        status: 'Winning'
                      },
                      { 
                        title: 'Euphoria Wardrobe Set', 
                        celebrity: 'Zendaya', 
                        currentBid: '$25,000', 
                        timeLeft: '1d 8h',
                        image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=100&h=100&fit=crop',
                        status: 'Watching'
                      }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 border-2 border-gray-200 rounded-lg">
                        <img src={item.image} alt="" className="w-16 h-16 object-cover rounded border-2 border-black" />
                        <div className="flex-1">
                          <h3 className="font-bold text-black">{item.title}</h3>
                          <p className="text-gray-600">by {item.celebrity}</p>
                          <p className="text-sm text-gray-600">Current bid: <span className="font-medium">{item.currentBid}</span></p>
                        </div>
                        <div className="text-center">
                          <Badge className={`mb-2 ${
                            item.status === 'Winning' ? 'bg-green-100 text-green-800' :
                            item.status === 'Outbid' ? 'bg-red-100 text-red-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {item.status}
                          </Badge>
                          <p className="text-sm font-medium text-black">{item.timeLeft}</p>
                        </div>
                        <div className="flex flex-col space-y-2">
                          <Button size="sm" className="bg-black text-white">Place Bid</Button>
                          <Button size="sm" variant="outline" className="border-black text-black">Remove</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* Live Stream Modal */}
            <Dialog open={showLiveStreamModal} onOpenChange={setShowLiveStreamModal}>
              <DialogContent className="max-w-5xl bg-white border-2 border-black">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-black flex items-center">
                    <Radio className="h-6 w-6 mr-3 text-red-500" />
                    Live Auction Stream
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-4">
                  {/* Live Video Player Mock */}
                  <div className="aspect-video bg-black rounded-lg flex items-center justify-center relative">
                    <div className="absolute top-4 left-4 flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span className="text-white font-medium">LIVE</span>
                      <span className="text-white">12,847 viewers</span>
                    </div>
                    
                    <div className="text-center text-white">
                      <Play className="h-20 w-20 mx-auto mb-4 opacity-70" />
                      <p className="text-xl font-bold">Celebrity Auction Studio</p>
                      <p className="text-gray-300">Live from Beverly Hills</p>
                    </div>

                    <div className="absolute bottom-4 right-4 flex space-x-2">
                      <Button size="sm" variant="outline" className="border-white text-white">
                        <Volume2 className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="border-white text-white">
                        <Maximize2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Current Auction Info */}
                  <Card className="border-2 border-black">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-black">Now Auctioning: Versace Met Gala Gown</h3>
                          <p className="text-gray-600">Owned by Bella Hadid • Authenticated by Versace</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-green-600">$45,250</p>
                          <p className="text-sm text-gray-600">Current Bid</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Live Chat */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2 space-y-4">
                      <div className="flex space-x-4">
                        <Button className="flex-1 bg-black text-white text-lg py-3">
                          <Gavel className="h-5 w-5 mr-2" />
                          Place Bid - $46,000
                        </Button>
                        <Button variant="outline" className="border-2 border-black text-black px-6">
                          <Heart className="h-5 w-5 mr-2" />
                          Watch
                        </Button>
                      </div>
                    </div>
                    
                    <Card className="border-2 border-black">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm text-black">Live Chat</CardTitle>
                      </CardHeader>
                      <CardContent className="p-2">
                        <div className="space-y-2 text-sm max-h-40 overflow-y-auto">
                          <div><span className="font-medium">FashionLover23:</span> This gown is stunning! 😍</div>
                          <div><span className="font-medium">BidderPro:</span> Going for $50K minimum</div>
                          <div><span className="font-medium">CelebWatch:</span> Bella looked amazing in this</div>
                          <div><span className="font-medium">LuxuryHunter:</span> Authentic Versace piece</div>
                        </div>
                        <div className="mt-2">
                          <Input placeholder="Type a message..." className="text-sm border-gray-300" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* Comprehensive Live Auction Modal */}
            <Dialog open={showLiveAuctionModal} onOpenChange={setShowLiveAuctionModal}>
              <DialogContent className="max-w-7xl bg-white border-2 border-black">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-black flex items-center">
                    <Radio className="h-6 w-6 mr-3 text-red-500" />
                    Live Auction Room - {selectedLiveAuction?.title}
                    <div className="flex items-center ml-auto space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-red-600 font-medium">LIVE</span>
                      <span className="text-gray-600">{selectedLiveAuction?.viewers?.toLocaleString()} viewers</span>
                    </div>
                  </DialogTitle>
                </DialogHeader>
                
                <div className="grid grid-cols-4 gap-6 h-[600px]">
                  {/* Main Video Stream */}
                  <div className="col-span-2 space-y-4">
                    <div className="aspect-video bg-black rounded-lg flex items-center justify-center relative">
                      {/* Live Stream Video Player */}
                      <div className="absolute top-4 left-4 flex items-center space-x-3">
                        <div className="flex items-center space-x-2 bg-red-600 px-3 py-1 rounded-full">
                          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                          <span className="text-white text-sm font-bold">LIVE</span>
                        </div>
                        <div className="bg-black bg-opacity-60 px-3 py-1 rounded-full text-white text-sm">
                          {selectedLiveAuction?.viewers?.toLocaleString()} watching
                        </div>
                      </div>
                      
                      <div className="text-center text-white">
                        <Play className="h-16 w-16 mx-auto mb-3 opacity-80" />
                        <p className="text-lg font-bold">{selectedLiveAuction?.host?.name || 'Auction Host'}</p>
                        <p className="text-gray-300">Live from Beverly Hills Auction House</p>
                      </div>

                      {/* Stream Controls */}
                      <div className="absolute bottom-4 right-4 flex space-x-2">
                        <Button size="sm" variant="outline" className="border-white text-white bg-black bg-opacity-40">
                          <Volume2 className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-white text-white bg-black bg-opacity-40">
                          <Settings className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-white text-white bg-black bg-opacity-40">
                          <Maximize2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Current Item on Auction */}
                    <Card className="border-2 border-black">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-black flex items-center justify-between">
                          <span>Now Auctioning</span>
                          <Badge className="bg-green-100 text-green-800">Lot #47</Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center space-x-4">
                          <img 
                            src="https://images.unsplash.com/photo-1566479179817-c75d2e8b8b7c?w=100&h=100&fit=crop" 
                            alt="" 
                            className="w-20 h-20 object-cover rounded border-2 border-black" 
                          />
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-black">Versace Met Gala Gown 2023</h3>
                            <p className="text-gray-600">Worn by Bella Hadid at Met Gala</p>
                            <p className="text-sm text-gray-500">Authenticated by Versace • Size 2 • Excellent Condition</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-green-600">$45,250</p>
                            <p className="text-sm text-gray-600">Current Bid</p>
                            <p className="text-sm text-red-600 font-medium">Ending in 02:47</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Live Bidding Panel */}
                    <Card className="border-2 border-black">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-black">Place Your Bid</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex space-x-4 mb-4">
                          <div className="flex-1">
                            <Input 
                              type="number" 
                              value={liveBidAmount} 
                              onChange={(e) => setLiveBidAmount(e.target.value)}
                              placeholder="Minimum: $46,000"
                              className="border-2 border-black h-12 text-lg"
                            />
                          </div>
                          <Button 
                            className="bg-black text-white px-8 h-12 text-lg"
                            onClick={() => {
                              if (liveBidAmount) {
                                toast({
                                  title: "Bid Placed!",
                                  description: `Your bid of $${parseInt(liveBidAmount).toLocaleString()} has been placed.`,
                                });
                                setLiveBidAmount('');
                              }
                            }}
                          >
                            <Gavel className="h-5 w-5 mr-2" />
                            Place Bid
                          </Button>
                        </div>
                        
                        {/* Quick Bid Buttons */}
                        <div className="grid grid-cols-3 gap-2">
                          <Button 
                            variant="outline" 
                            className="border-black text-black"
                            onClick={() => setLiveBidAmount('46000')}
                          >
                            $46,000
                          </Button>
                          <Button 
                            variant="outline" 
                            className="border-black text-black"
                            onClick={() => setLiveBidAmount('50000')}
                          >
                            $50,000
                          </Button>
                          <Button 
                            variant="outline" 
                            className="border-black text-black"
                            onClick={() => setLiveBidAmount('55000')}
                          >
                            $55,000
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Auction Details Panel */}
                  <div className="space-y-4">
                    {/* Auction Information */}
                    <Card className="border-2 border-black">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-black text-lg">Auction Details</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Starting Bid:</span>
                          <span className="font-medium text-black">$25,000</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Reserve Price:</span>
                          <span className="font-medium text-black">Met</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Estimate:</span>
                          <span className="font-medium text-black">$40K - $60K</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Bidding Increment:</span>
                          <span className="font-medium text-black">$1,000</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Total Bids:</span>
                          <span className="font-medium text-black">23</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Time Remaining:</span>
                          <span className="font-medium text-red-600">02:47</span>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Condition Report */}
                    <Card className="border-2 border-black">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-black text-lg">Condition Report</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className="text-sm text-black">Excellent Overall Condition</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className="text-sm text-black">No visible wear or damage</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                            <span className="text-sm text-black">Minor alteration (tailored)</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className="text-sm text-black">All original accessories included</span>
                          </div>
                        </div>
                        <Button variant="outline" className="w-full mt-3 border-black text-black">
                          <FileText className="h-4 w-4 mr-2" />
                          View Full Report
                        </Button>
                      </CardContent>
                    </Card>

                    {/* Bidding History */}
                    <Card className="border-2 border-black">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-black text-lg">Live Bidding Activity</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2 max-h-32 overflow-y-auto">
                          {[
                            { bidder: 'FashionCollector47', amount: '$45,250', time: '2 seconds ago' },
                            { bidder: 'Anonymous Bidder', amount: '$44,250', time: '15 seconds ago' },
                            { bidder: 'VintageVogue', amount: '$43,250', time: '32 seconds ago' },
                            { bidder: 'CoutureFan', amount: '$42,250', time: '1 minute ago' },
                            { bidder: 'Anonymous Bidder', amount: '$41,250', time: '1 minute ago' }
                          ].map((bid, index) => (
                            <div key={index} className="flex justify-between items-center text-sm">
                              <span className="text-black truncate">{bid.bidder}</span>
                              <div className="text-right">
                                <div className="font-medium text-black">{bid.amount}</div>
                                <div className="text-gray-500 text-xs">{bid.time}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Live Chat & Community */}
                  <div className="space-y-4">
                    {/* Live Chat */}
                    <Card className="border-2 border-black">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-black text-lg flex items-center">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Live Chat
                          <Badge variant="outline" className="ml-auto border-black text-black">
                            847 active
                          </Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2 text-sm max-h-40 overflow-y-auto mb-3">
                          <div className="text-black"><span className="font-medium text-blue-600">FashionExpert:</span> This piece is iconic!</div>
                          <div className="text-black"><span className="font-medium text-purple-600">VersaceLover:</span> Bella looked stunning in this</div>
                          <div className="text-black"><span className="font-medium text-green-600">BidderPro:</span> Price going up fast! 📈</div>
                          <div className="text-black"><span className="font-medium text-orange-600">MetGalaFan:</span> Historical piece</div>
                          <div className="text-black"><span className="font-medium text-pink-600">CoutureCrazy:</span> Worth every penny</div>
                          <div className="text-black"><span className="font-medium text-red-600">AuctionKing:</span> Competition is fierce!</div>
                        </div>
                        <div className="flex space-x-2">
                          <Input 
                            placeholder="Type a message..."
                            value={liveChatMessage}
                            onChange={(e) => setLiveChatMessage(e.target.value)}
                            className="text-sm border-black"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter' && liveChatMessage.trim()) {
                                toast({
                                  title: "Message Sent",
                                  description: "Your message has been posted to the live chat.",
                                });
                                setLiveChatMessage('');
                              }
                            }}
                          />
                          <Button 
                            size="sm" 
                            className="bg-black text-white"
                            onClick={() => {
                              if (liveChatMessage.trim()) {
                                toast({
                                  title: "Message Sent",
                                  description: "Your message has been posted to the live chat.",
                                });
                                setLiveChatMessage('');
                              }
                            }}
                          >
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Active Bidders */}
                    <Card className="border-2 border-black">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-black text-lg">Active Bidders</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {[
                            { name: 'FashionCollector47', status: 'Leading', badge: 'VIP' },
                            { name: 'Anonymous Bidder', status: 'Active', badge: 'Premium' },
                            { name: 'VintageVogue', status: 'Watching', badge: 'Regular' },
                            { name: 'CoutureFan', status: 'Active', badge: 'VIP' }
                          ].map((bidder, index) => (
                            <div key={index} className="flex items-center justify-between text-sm">
                              <div className="flex items-center space-x-2">
                                <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                                  <span className="text-xs font-bold text-black">
                                    {bidder.name.charAt(0)}
                                  </span>
                                </div>
                                <span className="text-black truncate">{bidder.name}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Badge className={`text-xs ${
                                  bidder.status === 'Leading' ? 'bg-green-100 text-green-800' :
                                  bidder.status === 'Active' ? 'bg-blue-100 text-blue-800' :
                                  'bg-gray-100 text-gray-800'
                                }`}>
                                  {bidder.status}
                                </Badge>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Quick Actions */}
                    <Card className="border-2 border-black">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-black text-lg">Quick Actions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <Button variant="outline" className="w-full border-black text-black justify-start">
                          <Heart className="h-4 w-4 mr-2" />
                          Add to Watchlist
                        </Button>
                        <Button variant="outline" className="w-full border-black text-black justify-start">
                          <Share2 className="h-4 w-4 mr-2" />
                          Share Stream
                        </Button>
                        <Button variant="outline" className="w-full border-black text-black justify-start">
                          <Bell className="h-4 w-4 mr-2" />
                          Notify When Ending
                        </Button>
                        <Button variant="outline" className="w-full border-black text-black justify-start">
                          <Camera className="h-4 w-4 mr-2" />
                          Request Close-up
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="flex justify-between items-center pt-4 border-t-2 border-black">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-black">Connection: Excellent</span>
                    </div>
                    <div className="text-sm text-gray-600">Quality: HD</div>
                  </div>
                  <div className="flex space-x-3">
                    <Button variant="outline" onClick={() => setShowLiveAuctionModal(false)} className="border-black text-black">
                      Leave Auction
                    </Button>
                    <Button className="bg-black text-white">
                      <Settings className="h-4 w-4 mr-2" />
                      Auction Settings
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* Enhanced Bid Modal */}
            <Dialog open={showBidModal} onOpenChange={setShowBidModal}>
              <DialogContent className="max-w-2xl bg-white border-2 border-black">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-black">Place Your Bid</DialogTitle>
                </DialogHeader>
                
                {selectedItem && (
                  <div className="space-y-8">
                    <div className="flex items-center space-x-6 p-4 border-2 border-black rounded-lg bg-gray-50">
                      <img 
                        src={selectedItem.images[0]} 
                        alt="" 
                        className="w-24 h-24 object-cover rounded-lg border-2 border-black"
                      />
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-black mb-2">{selectedItem.title}</h3>
                        <p className="text-gray-600 mb-2">Owned by {selectedItem.celebrity.name}</p>
                        <div className="flex items-center space-x-4">
                          <p className="text-lg">Current Bid: <span className="font-bold text-green-600">${selectedItem.currentBid.toLocaleString()}</span></p>
                          <Badge className="bg-red-100 text-red-800">Ending in 2h 15m</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <Label className="text-black font-medium">Your Bid Amount</Label>
                        <Input 
                          type="number" 
                          value={bidAmount} 
                          onChange={(e) => setBidAmount(e.target.value)}
                          placeholder={`Minimum: $${(selectedItem.currentBid + selectedItem.minimumIncrement).toLocaleString()}`}
                          className="border-2 border-black h-12 text-lg"
                        />
                        <p className="text-sm text-gray-600">
                          Minimum increment: ${selectedItem.minimumIncrement.toLocaleString()}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <Label className="text-black font-medium">Maximum Auto-Bid (Optional)</Label>
                        <Input 
                          type="number" 
                          value={maxBidAmount} 
                          onChange={(e) => setMaxBidAmount(e.target.value)}
                          placeholder="Set maximum amount"
                          className="border-2 border-black h-12 text-lg"
                        />
                        <p className="text-sm text-gray-600">
                          We'll bid incrementally up to this amount
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 p-4 border-2 border-gray-200 rounded-lg">
                      <h4 className="font-medium text-black">Bidding Options</h4>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <input type="checkbox" id="autobid" checked={autobidEnabled} onChange={(e) => setAutobidEnabled(e.target.checked)} className="w-4 h-4" />
                          <label htmlFor="autobid" className="text-black">Enable automatic bidding</label>
                        </div>
                        <div className="flex items-center space-x-3">
                          <input type="checkbox" id="notifications" checked={enableNotifications} onChange={(e) => setEnableNotifications(e.target.checked)} className="w-4 h-4" />
                          <label htmlFor="notifications" className="text-black">Send me notifications when outbid</label>
                        </div>
                        <div className="flex items-center space-x-3">
                          <input type="checkbox" id="watchlist" className="w-4 h-4" />
                          <label htmlFor="watchlist" className="text-black">Add to my watchlist</label>
                        </div>
                      </div>
                    </div>

                    <Card className="border-2 border-black bg-gray-50">
                      <CardHeader>
                        <CardTitle className="text-black">Bid Summary</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex justify-between text-lg">
                            <span className="text-black">Your Bid:</span>
                            <span className="font-bold text-black">${bidAmount ? parseInt(bidAmount).toLocaleString() : '0'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-black">Buyer's Premium (15%):</span>
                            <span className="text-black">${bidAmount ? (parseInt(bidAmount) * 0.15).toLocaleString() : '0'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-black">Processing Fee:</span>
                            <span className="text-black">$25</span>
                          </div>
                          <hr className="border-black" />
                          <div className="flex justify-between text-xl font-bold">
                            <span className="text-black">Total if You Win:</span>
                            <span className="text-black">${bidAmount ? (parseInt(bidAmount) * 1.15 + 25).toLocaleString() : '25'}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="flex space-x-4">
                      <Button variant="outline" onClick={() => setShowBidModal(false)} className="flex-1 border-2 border-black text-black h-12 text-lg">
                        Cancel
                      </Button>
                      <Button onClick={submitBid} className="flex-1 bg-black text-white h-12 text-lg">
                        <Gavel className="h-5 w-5 mr-2" />
                        Confirm Bid
                      </Button>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>

            {/* Comprehensive Watchlist Modal */}
            <Dialog open={showWatchlistModal} onOpenChange={setShowWatchlistModal}>
              <DialogContent className="max-w-4xl bg-white border-2 border-black">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-black">My Auction Watchlist</DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  {/* Watchlist Management Tabs */}
                  <Tabs defaultValue="current" className="w-full">
                    <TabsList className="grid w-full grid-cols-4 bg-white border-2 border-black">
                      <TabsTrigger value="current" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Current Watches
                      </TabsTrigger>
                      <TabsTrigger value="collections" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Collections
                      </TabsTrigger>
                      <TabsTrigger value="alerts" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Price Alerts
                      </TabsTrigger>
                      <TabsTrigger value="settings" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Settings
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="current" className="space-y-4">
                      <div className="flex items-center justify-between p-4 border-2 border-black rounded-lg">
                        <div className="flex items-center space-x-4">
                          <Heart className="h-6 w-6 text-red-600" />
                          <div>
                            <h3 className="text-lg font-bold text-black">24 Items Being Watched</h3>
                            <p className="text-gray-600">3 ending within 24 hours</p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" className="border-black text-black">
                            <Bell className="h-4 w-4 mr-2" />
                            Notify All
                          </Button>
                          <Button className="bg-black text-white">
                            <Plus className="h-4 w-4 mr-2" />
                            Add Collection
                          </Button>
                        </div>
                      </div>

                      {selectedItem && (
                        <Card className="border-2 border-black">
                          <CardContent className="p-4">
                            <div className="flex items-center space-x-4">
                              <img 
                                src={selectedItem.images[0]} 
                                alt="" 
                                className="w-20 h-20 object-cover rounded-lg border-2 border-black"
                              />
                              <div className="flex-1">
                                <h4 className="font-bold text-black">{selectedItem.title}</h4>
                                <p className="text-gray-600">{selectedItem.celebrity.name}</p>
                                <div className="flex items-center space-x-4 mt-2">
                                  <span className="text-green-600 font-bold">${selectedItem.currentBid.toLocaleString()}</span>
                                  <Badge className="bg-red-100 text-red-800">2h 15m left</Badge>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <Button size="sm" className="bg-black text-white w-full">
                                  <Gavel className="h-4 w-4 mr-2" />
                                  Quick Bid
                                </Button>
                                <Button size="sm" variant="outline" className="border-black text-black w-full">
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Remove
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      <div className="grid grid-cols-2 gap-4">
                        {Array.from({ length: 6 }, (_, i) => (
                          <Card key={i} className="border border-gray-200">
                            <CardContent className="p-3">
                              <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-gray-200 rounded border"></div>
                                <div className="flex-1">
                                  <p className="font-medium text-black text-sm">Vintage Chanel Bag #{i + 1}</p>
                                  <p className="text-xs text-gray-600">Current: $2,{(500 + i * 100).toLocaleString()}</p>
                                  <p className="text-xs text-gray-500">{3 + i}h left</p>
                                </div>
                                <Button size="sm" variant="outline" className="border-gray-300 text-black">
                                  <Eye className="h-3 w-3" />
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="collections" className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        {[
                          { name: "Designer Handbags", count: 12, icon: "👜" },
                          { name: "Celebrity Jewelry", count: 8, icon: "💎" },
                          { name: "Vintage Fashion", count: 15, icon: "👗" },
                          { name: "High-End Shoes", count: 6, icon: "👠" },
                          { name: "Red Carpet Items", count: 4, icon: "🌟" },
                          { name: "Charity Auctions", count: 9, icon: "❤️" }
                        ].map((collection, i) => (
                          <Card key={i} className="border-2 border-black cursor-pointer">
                            <CardContent className="p-4 text-center">
                              <div className="text-2xl mb-2">{collection.icon}</div>
                              <h3 className="font-bold text-black mb-1">{collection.name}</h3>
                              <p className="text-gray-600 text-sm">{collection.count} items</p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="alerts" className="space-y-4">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Price Alert Settings</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label className="text-black">Alert Threshold</Label>
                              <Select>
                                <SelectTrigger className="border-black">
                                  <SelectValue placeholder="Select threshold" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="5">5% price change</SelectItem>
                                  <SelectItem value="10">10% price change</SelectItem>
                                  <SelectItem value="25">25% price change</SelectItem>
                                  <SelectItem value="50">50% price change</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label className="text-black">Notification Method</Label>
                              <div className="space-y-2">
                                <div className="flex items-center space-x-2">
                                  <input type="checkbox" id="email" className="w-4 h-4" />
                                  <label htmlFor="email" className="text-black">Email notifications</label>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <input type="checkbox" id="push" className="w-4 h-4" />
                                  <label htmlFor="push" className="text-black">Push notifications</label>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <input type="checkbox" id="sms" className="w-4 h-4" />
                                  <label htmlFor="sms" className="text-black">SMS alerts</label>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="settings" className="space-y-4">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Watchlist Preferences</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <Label className="text-black">Auto-add bid items to watchlist</Label>
                              <input type="checkbox" className="w-4 h-4" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                              <Label className="text-black">Daily watchlist summary email</Label>
                              <input type="checkbox" className="w-4 h-4" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                              <Label className="text-black">Share watchlist publicly</Label>
                              <input type="checkbox" className="w-4 h-4" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>

                  <div className="flex justify-end space-x-4">
                    <Button variant="outline" onClick={() => setShowWatchlistModal(false)} className="border-black text-black">
                      Close
                    </Button>
                    <Button className="bg-black text-white">
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* Comprehensive Analytics Modal */}
            <Dialog open={showAnalyticsModal} onOpenChange={setShowAnalyticsModal}>
              <DialogContent className="max-w-6xl bg-white border-2 border-black">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-black">Auction Market Analytics</DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black">
                      <TabsTrigger value="overview" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Overview
                      </TabsTrigger>
                      <TabsTrigger value="trends" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Price Trends
                      </TabsTrigger>
                      <TabsTrigger value="celebrity" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Celebrity Stats
                      </TabsTrigger>
                      <TabsTrigger value="bidding" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Bidding Patterns
                      </TabsTrigger>
                      <TabsTrigger value="predictions" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        AI Predictions
                      </TabsTrigger>
                      <TabsTrigger value="insights" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Market Insights
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-4">
                      <div className="grid grid-cols-4 gap-4">
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-black">$2.4M</div>
                            <div className="text-sm text-gray-600">Total Sales (30 days)</div>
                            <div className="text-xs text-green-600 mt-1">↑ 23% vs last month</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-black">847</div>
                            <div className="text-sm text-gray-600">Items Sold</div>
                            <div className="text-xs text-green-600 mt-1">↑ 15% vs last month</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-black">$2,835</div>
                            <div className="text-sm text-gray-600">Avg Sale Price</div>
                            <div className="text-xs text-red-600 mt-1">↓ 5% vs last month</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-black">89%</div>
                            <div className="text-sm text-gray-600">Success Rate</div>
                            <div className="text-xs text-green-600 mt-1">↑ 7% vs last month</div>
                          </CardContent>
                        </Card>
                      </div>

                      {selectedItem && (
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Item Analysis: {selectedItem.title}</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="grid grid-cols-3 gap-4">
                              <div className="space-y-2">
                                <Label className="text-black">Current Market Position</Label>
                                <div className="text-2xl font-bold text-green-600">${selectedItem.currentBid.toLocaleString()}</div>
                                <div className="text-sm text-gray-600">
                                  {Math.round((selectedItem.currentBid / selectedItem.estimatedValue) * 100)}% of estimated value
                                </div>
                              </div>
                              <div className="space-y-2">
                                <Label className="text-black">Bidding Activity</Label>
                                <div className="text-2xl font-bold text-blue-600">{selectedItem.totalBids}</div>
                                <div className="text-sm text-gray-600">
                                  {selectedItem.watchers} watchers
                                </div>
                              </div>
                              <div className="space-y-2">
                                <Label className="text-black">AI Prediction</Label>
                                <div className="text-2xl font-bold text-purple-600">
                                  ${Math.round(selectedItem.currentBid * 1.3).toLocaleString()}
                                </div>
                                <div className="text-sm text-gray-600">
                                  Final sale estimate
                                </div>
                              </div>
                            </div>

                            <div className="p-4 border border-gray-200 rounded-lg">
                              <h4 className="font-medium text-black mb-2">Market Comparison</h4>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Similar items (last 30 days):</span>
                                  <span className="text-black">$1,800 - $4,200</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Celebrity premium factor:</span>
                                  <span className="text-black">+{selectedItem.celebrity.tier === 'legend' ? '45' : selectedItem.celebrity.tier === 'icon' ? '35' : '25'}%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Condition adjustment:</span>
                                  <span className="text-black">+{selectedItem.condition === 'excellent' ? '20' : selectedItem.condition === 'good' ? '10' : '0'}%</span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </TabsContent>

                    <TabsContent value="trends" className="space-y-4">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Price Performance Trends</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="h-64 bg-gray-50 border rounded-lg flex items-center justify-center">
                            <div className="text-center">
                              <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                              <p className="text-gray-600">Interactive price trend chart would be displayed here</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="celebrity" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          { name: "Rihanna", sales: "$340K", items: 23, avgPrice: "$14,783" },
                          { name: "Kim Kardashian", sales: "$280K", items: 18, avgPrice: "$15,556" },
                          { name: "Beyoncé", sales: "$420K", items: 12, avgPrice: "$35,000" },
                          { name: "Taylor Swift", sales: "$190K", items: 15, avgPrice: "$12,667" }
                        ].map((celeb, i) => (
                          <Card key={i} className="border border-gray-200">
                            <CardContent className="p-4">
                              <h3 className="font-bold text-black mb-2">{celeb.name}</h3>
                              <div className="grid grid-cols-3 gap-2 text-sm">
                                <div>
                                  <div className="text-gray-600">Total Sales</div>
                                  <div className="font-medium text-black">{celeb.sales}</div>
                                </div>
                                <div>
                                  <div className="text-gray-600">Items</div>
                                  <div className="font-medium text-black">{celeb.items}</div>
                                </div>
                                <div>
                                  <div className="text-gray-600">Avg Price</div>
                                  <div className="font-medium text-black">{celeb.avgPrice}</div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="bidding" className="space-y-4">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Bidding Pattern Analysis</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label className="text-black">Peak Bidding Hours</Label>
                              <div className="text-lg text-black">6 PM - 10 PM EST</div>
                              <div className="text-sm text-gray-600">67% of winning bids placed during this window</div>
                            </div>
                            <div className="space-y-2">
                              <Label className="text-black">Average Bid Increments</Label>
                              <div className="text-lg text-black">$125 - $300</div>
                              <div className="text-sm text-gray-600">Varies by item category and price range</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="predictions" className="space-y-4">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">AI-Powered Market Predictions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="p-4 border border-blue-200 rounded-lg bg-blue-50">
                            <h4 className="font-medium text-black mb-2">Trending Categories</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-black">Vintage Chanel</span>
                                <span className="text-green-600 font-medium">↑ 34% predicted growth</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-black">Designer Shoes</span>
                                <span className="text-green-600 font-medium">↑ 28% predicted growth</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-black">Celebrity Jewelry</span>
                                <span className="text-green-600 font-medium">↑ 22% predicted growth</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="insights" className="space-y-4">
                      <div className="grid grid-cols-1 gap-4">
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Market Intelligence Report</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div className="p-3 border border-green-200 rounded bg-green-50">
                              <h4 className="font-medium text-green-800 mb-1">Opportunity Alert</h4>
                              <p className="text-sm text-green-700">90s designer pieces are trending 40% above market average</p>
                            </div>
                            <div className="p-3 border border-yellow-200 rounded bg-yellow-50">
                              <h4 className="font-medium text-yellow-800 mb-1">Price Warning</h4>
                              <p className="text-sm text-yellow-700">Current luxury handbag prices may be 15% overvalued</p>
                            </div>
                            <div className="p-3 border border-blue-200 rounded bg-blue-50">
                              <h4 className="font-medium text-blue-800 mb-1">Market Insight</h4>
                              <p className="text-sm text-blue-700">Charity auction items show 25% higher completion rates</p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="flex justify-end space-x-4">
                    <Button variant="outline" onClick={() => setShowAnalyticsModal(false)} className="border-black text-black">
                      Close
                    </Button>
                    <Button className="bg-black text-white">
                      <Download className="h-4 w-4 mr-2" />
                      Export Report
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* Comprehensive Market Statistics Modal */}
            <Dialog open={showMarketStatsModal} onOpenChange={setShowMarketStatsModal}>
              <DialogContent className="max-w-7xl bg-white border-2 border-black">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-black flex items-center">
                    <BarChart3 className="h-6 w-6 mr-3" />
                    Detailed Market Statistics Dashboard
                    <Badge className="ml-auto bg-green-100 text-green-800">Live Data</Badge>
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="grid w-full grid-cols-7 bg-white border-2 border-black">
                      <TabsTrigger value="overview" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Market Overview
                      </TabsTrigger>
                      <TabsTrigger value="performance" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Performance Metrics
                      </TabsTrigger>
                      <TabsTrigger value="trends" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Price Trends
                      </TabsTrigger>
                      <TabsTrigger value="demographics" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Demographics
                      </TabsTrigger>
                      <TabsTrigger value="forecasting" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        AI Forecasting
                      </TabsTrigger>
                      <TabsTrigger value="competition" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Competition
                      </TabsTrigger>
                      <TabsTrigger value="insights" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        Market Insights
                      </TabsTrigger>
                    </TabsList>

                    {/* Market Overview Tab */}
                    <TabsContent value="overview" className="space-y-6">
                      <div className="grid grid-cols-5 gap-4">
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-3xl font-bold text-black">$4.2B</div>
                            <div className="text-sm text-gray-600">Total Market Volume</div>
                            <div className="text-green-600 text-sm font-medium">↑ 34.2% YoY</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-3xl font-bold text-black">2.7M</div>
                            <div className="text-sm text-gray-600">Total Transactions</div>
                            <div className="text-green-600 text-sm font-medium">↑ 28.1% YoY</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-3xl font-bold text-black">$1,556</div>
                            <div className="text-sm text-gray-600">Average Sale Price</div>
                            <div className="text-blue-600 text-sm font-medium">↑ 4.8% YoY</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-3xl font-bold text-black">847K</div>
                            <div className="text-sm text-gray-600">Active Bidders</div>
                            <div className="text-green-600 text-sm font-medium">↑ 42.3% YoY</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-3xl font-bold text-black">96.7%</div>
                            <div className="text-sm text-gray-600">Sale Success Rate</div>
                            <div className="text-green-600 text-sm font-medium">↑ 2.1% YoY</div>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        {/* Top Categories by Revenue */}
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Top Categories by Revenue (Last 30 Days)</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {[
                                { category: 'Designer Dresses', revenue: '$890M', growth: '+24%', percentage: 85, items: 45234 },
                                { category: 'Luxury Handbags', revenue: '$670M', growth: '+18%', percentage: 65, items: 34567 },
                                { category: 'High-End Jewelry', revenue: '$520M', growth: '+31%', percentage: 50, items: 23456 },
                                { category: 'Designer Shoes', revenue: '$340M', growth: '+15%', percentage: 35, items: 18945 },
                                { category: 'Vintage Accessories', revenue: '$290M', growth: '+28%', percentage: 28, items: 15678 }
                              ].map((item, index) => (
                                <div key={index} className="space-y-2">
                                  <div className="flex justify-between items-center">
                                    <span className="font-medium text-black">{item.category}</span>
                                    <div className="text-right">
                                      <span className="font-bold text-black">{item.revenue}</span>
                                      <span className="text-green-600 text-sm ml-2">{item.growth}</span>
                                    </div>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div 
                                      className="bg-black h-2 rounded-full" 
                                      style={{ width: `${item.percentage}%` }}
                                    ></div>
                                  </div>
                                  <div className="text-xs text-gray-600">{item.items.toLocaleString()} items sold</div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        {/* Geographic Distribution */}
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Geographic Distribution</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {[
                                { region: 'North America', percentage: 42, revenue: '$1.76B', growth: '+32%' },
                                { region: 'Europe', percentage: 28, revenue: '$1.18B', growth: '+28%' },
                                { region: 'Asia Pacific', percentage: 18, revenue: '$756M', growth: '+48%' },
                                { region: 'Middle East', percentage: 8, revenue: '$336M', growth: '+35%' },
                                { region: 'Latin America', percentage: 4, revenue: '$168M', growth: '+25%' }
                              ].map((region, index) => (
                                <div key={index} className="space-y-2">
                                  <div className="flex justify-between items-center">
                                    <span className="font-medium text-black">{region.region}</span>
                                    <div className="text-right">
                                      <span className="font-bold text-black">{region.revenue}</span>
                                      <span className="text-green-600 text-sm ml-2">{region.growth}</span>
                                    </div>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div 
                                      className="bg-black h-2 rounded-full" 
                                      style={{ width: `${region.percentage}%` }}
                                    ></div>
                                  </div>
                                  <div className="text-xs text-gray-600">{region.percentage}% of total volume</div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    {/* Performance Metrics Tab */}
                    <TabsContent value="performance" className="space-y-6">
                      <div className="grid grid-cols-3 gap-6">
                        {/* Bidding Performance */}
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Bidding Performance</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="space-y-3">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Average Bids per Item:</span>
                                <span className="font-bold text-black">12.4</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Winning Bid Margin:</span>
                                <span className="font-bold text-black">18.7%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Auto-Bid Usage:</span>
                                <span className="font-bold text-black">34.2%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Last-Minute Bids:</span>
                                <span className="font-bold text-black">67.8%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Reserve Met Rate:</span>
                                <span className="font-bold text-black">94.1%</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        {/* Celebrity Performance */}
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Celebrity Performance</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            {[
                              { name: 'Rihanna', sales: '$2.4M', items: 47, rate: '98.7%' },
                              { name: 'Kim Kardashian', sales: '$2.1M', items: 52, rate: '96.2%' },
                              { name: 'Bella Hadid', sales: '$1.8M', items: 34, rate: '97.1%' },
                              { name: 'Zendaya', sales: '$1.6M', items: 29, rate: '99.1%' },
                              { name: 'Taylor Swift', sales: '$1.4M', items: 23, rate: '95.8%' }
                            ].map((celeb, index) => (
                              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                                <div>
                                  <p className="font-medium text-black">{celeb.name}</p>
                                  <p className="text-sm text-gray-600">{celeb.items} items • {celeb.rate} success</p>
                                </div>
                                <div className="text-right">
                                  <p className="font-bold text-black">{celeb.sales}</p>
                                </div>
                              </div>
                            ))}
                          </CardContent>
                        </Card>

                        {/* Platform Metrics */}
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Platform Metrics</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="space-y-3">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Daily Active Users:</span>
                                <span className="font-bold text-black">847K</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Session Duration:</span>
                                <span className="font-bold text-black">24.6 min</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Mobile Traffic:</span>
                                <span className="font-bold text-black">68.4%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Repeat Bidders:</span>
                                <span className="font-bold text-black">73.2%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">User Retention (30d):</span>
                                <span className="font-bold text-black">82.7%</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    {/* Price Trends Tab */}
                    <TabsContent value="trends" className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Price Movement by Category (90 Days)</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {[
                                { category: 'Vintage Chanel', change: '+47.2%', avgPrice: '$12,450', trend: 'up' },
                                { category: 'Hermès Bags', change: '+23.8%', avgPrice: '$28,900', trend: 'up' },
                                { category: 'Designer Sneakers', change: '+18.4%', avgPrice: '$2,340', trend: 'up' },
                                { category: 'Luxury Watches', change: '+15.7%', avgPrice: '$45,600', trend: 'up' },
                                { category: 'Contemporary Art', change: '-8.3%', avgPrice: '$15,800', trend: 'down' }
                              ].map((item, index) => (
                                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                                  <div className="flex items-center space-x-3">
                                    <div className={`w-3 h-3 rounded-full ${item.trend === 'up' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                    <div>
                                      <p className="font-medium text-black">{item.category}</p>
                                      <p className="text-sm text-gray-600">Avg. Price: {item.avgPrice}</p>
                                    </div>
                                  </div>
                                  <div className={`font-bold ${item.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                                    {item.change}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Seasonal Trends Analysis</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="p-4 border-2 border-green-200 rounded-lg bg-green-50">
                                <h4 className="font-bold text-green-800 mb-2">Peak Season: December</h4>
                                <p className="text-sm text-green-700 mb-2">Average 340% increase in luxury item sales</p>
                                <div className="text-xs text-green-600">Holiday gifting drives premium purchases</div>
                              </div>
                              
                              <div className="p-4 border-2 border-blue-200 rounded-lg bg-blue-50">
                                <h4 className="font-bold text-blue-800 mb-2">Awards Season: Feb-Mar</h4>
                                <p className="text-sm text-blue-700 mb-2">Red carpet fashion items see 280% price surge</p>
                                <div className="text-xs text-blue-600">Celebrity endorsement effect peaks</div>
                              </div>
                              
                              <div className="p-4 border-2 border-purple-200 rounded-lg bg-purple-50">
                                <h4 className="font-bold text-purple-800 mb-2">Fashion Week: Sep-Oct</h4>
                                <p className="text-sm text-purple-700 mb-2">Designer pieces increase 190% in value</p>
                                <div className="text-xs text-purple-600">Runway influence drives demand</div>
                              </div>
                              
                              <div className="p-4 border-2 border-orange-200 rounded-lg bg-orange-50">
                                <h4 className="font-bold text-orange-800 mb-2">Summer Lull: Jun-Aug</h4>
                                <p className="text-sm text-orange-700 mb-2">Market activity decreases by 25%</p>
                                <div className="text-xs text-orange-600">Opportunity for strategic acquisitions</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    {/* Demographics Tab */}
                    <TabsContent value="demographics" className="space-y-6">
                      <div className="grid grid-cols-3 gap-6">
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Age Demographics</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {[
                                { age: '18-24', percentage: 15, spending: '$890' },
                                { age: '25-34', percentage: 32, spending: '$2,340' },
                                { age: '35-44', percentage: 28, spending: '$4,670' },
                                { age: '45-54', percentage: 18, spending: '$6,890' },
                                { age: '55+', percentage: 7, spending: '$12,450' }
                              ].map((demo, index) => (
                                <div key={index} className="space-y-1">
                                  <div className="flex justify-between">
                                    <span className="text-black font-medium">{demo.age}</span>
                                    <span className="text-black">{demo.percentage}%</span>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div 
                                      className="bg-black h-2 rounded-full" 
                                      style={{ width: `${demo.percentage * 3}%` }}
                                    ></div>
                                  </div>
                                  <div className="text-xs text-gray-600">Avg. spending: {demo.spending}</div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Income Brackets</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {[
                                { bracket: '$50K-$100K', percentage: 22, volume: '$450M' },
                                { bracket: '$100K-$250K', percentage: 35, volume: '$1.2B' },
                                { bracket: '$250K-$500K', percentage: 28, volume: '$1.8B' },
                                { bracket: '$500K-$1M', percentage: 12, volume: '$890M' },
                                { bracket: '$1M+', percentage: 3, volume: '$340M' }
                              ].map((income, index) => (
                                <div key={index} className="space-y-1">
                                  <div className="flex justify-between">
                                    <span className="text-black font-medium">{income.bracket}</span>
                                    <span className="text-black">{income.percentage}%</span>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div 
                                      className="bg-black h-2 rounded-full" 
                                      style={{ width: `${income.percentage * 2.8}%` }}
                                    ></div>
                                  </div>
                                  <div className="text-xs text-gray-600">Volume: {income.volume}</div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Buyer Preferences</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div>
                                <h4 className="font-medium text-black mb-2">Top Categories by Interest</h4>
                                <div className="space-y-2">
                                  {[
                                    { category: 'Designer Handbags', interest: 78 },
                                    { category: 'Vintage Jewelry', interest: 65 },
                                    { category: 'Red Carpet Dresses', interest: 58 },
                                    { category: 'Limited Sneakers', interest: 42 },
                                    { category: 'Luxury Watches', interest: 35 }
                                  ].map((pref, index) => (
                                    <div key={index} className="flex justify-between items-center">
                                      <span className="text-sm text-black">{pref.category}</span>
                                      <div className="flex items-center space-x-2">
                                        <div className="w-20 bg-gray-200 rounded-full h-1.5">
                                          <div 
                                            className="bg-black h-1.5 rounded-full" 
                                            style={{ width: `${pref.interest}%` }}
                                          ></div>
                                        </div>
                                        <span className="text-xs text-gray-600">{pref.interest}%</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              
                              <div>
                                <h4 className="font-medium text-black mb-2">Purchase Motivations</h4>
                                <div className="text-sm space-y-1">
                                  <div className="flex justify-between">
                                    <span className="text-black">Investment Value</span>
                                    <span className="text-gray-600">67%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Celebrity Association</span>
                                    <span className="text-gray-600">54%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Rarity/Exclusivity</span>
                                    <span className="text-gray-600">48%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-black">Fashion Statement</span>
                                    <span className="text-gray-600">41%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    {/* AI Forecasting Tab */}
                    <TabsContent value="forecasting" className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">AI Price Predictions (Next 90 Days)</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {[
                                { item: 'Hermès Birkin Bags', prediction: '+12-18%', confidence: 94, driver: 'Supply scarcity' },
                                { item: 'Vintage Chanel Suits', prediction: '+8-15%', confidence: 89, driver: 'Fashion cycle return' },
                                { item: 'Limited Edition Sneakers', prediction: '+5-12%', confidence: 87, driver: 'Celebrity endorsements' },
                                { item: 'Designer Jewelry', prediction: '+3-8%', confidence: 82, driver: 'Economic stability' },
                                { item: 'Contemporary Art', prediction: '-2-5%', confidence: 76, driver: 'Market correction' }
                              ].map((forecast, index) => (
                                <div key={index} className="p-4 border-2 border-gray-200 rounded-lg">
                                  <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-medium text-black">{forecast.item}</h4>
                                    <Badge className={`${
                                      forecast.prediction.startsWith('+') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                    }`}>
                                      {forecast.prediction}
                                    </Badge>
                                  </div>
                                  <div className="space-y-1">
                                    <div className="flex justify-between text-sm">
                                      <span className="text-gray-600">Confidence Level:</span>
                                      <span className="text-black font-medium">{forecast.confidence}%</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                      <span className="text-gray-600">Key Driver:</span>
                                      <span className="text-black">{forecast.driver}</span>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Market Opportunities</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="p-4 border-2 border-green-200 rounded-lg bg-green-50">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-bold text-green-800">High Growth Potential</h4>
                                  <Badge className="bg-green-200 text-green-800">AI Confidence: 92%</Badge>
                                </div>
                                <p className="text-sm text-green-700 mb-2">90s and Y2K fashion items show strongest upward momentum</p>
                                <div className="text-xs text-green-600">Expected 25-40% appreciation over next 6 months</div>
                              </div>
                              
                              <div className="p-4 border-2 border-blue-200 rounded-lg bg-blue-50">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-bold text-blue-800">Emerging Category</h4>
                                  <Badge className="bg-blue-200 text-blue-800">AI Confidence: 87%</Badge>
                                </div>
                                <p className="text-sm text-blue-700 mb-2">Sustainable fashion from celebrity closets gaining traction</p>
                                <div className="text-xs text-blue-600">15-30% price growth expected as eco-consciousness rises</div>
                              </div>
                              
                              <div className="p-4 border-2 border-purple-200 rounded-lg bg-purple-50">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-bold text-purple-800">Undervalued Assets</h4>
                                  <Badge className="bg-purple-200 text-purple-800">AI Confidence: 84%</Badge>
                                </div>
                                <p className="text-sm text-purple-700 mb-2">Designer pieces from emerging markets showing strong potential</p>
                                <div className="text-xs text-purple-600">Strategic acquisition window open for next 60 days</div>
                              </div>
                              
                              <div className="p-4 border-2 border-yellow-200 rounded-lg bg-yellow-50">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-bold text-yellow-800">Caution Zone</h4>
                                  <Badge className="bg-yellow-200 text-yellow-800">AI Confidence: 79%</Badge>
                                </div>
                                <p className="text-sm text-yellow-700 mb-2">Luxury handbag market may be approaching saturation point</p>
                                <div className="text-xs text-yellow-600">Consider profit-taking on premium positions</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    {/* Competition Tab */}
                    <TabsContent value="competition" className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Competitive Landscape</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {[
                                { platform: 'Our Platform', share: 34, volume: '$4.2B', growth: '+42%' },
                                { platform: 'Heritage Auctions', share: 28, volume: '$3.4B', growth: '+18%' },
                                { platform: 'Celebrity Closets', share: 18, volume: '$2.2B', growth: '+25%' },
                                { platform: 'Fashion Vault', share: 12, volume: '$1.5B', growth: '+12%' },
                                { platform: 'Others', share: 8, volume: '$980M', growth: '+8%' }
                              ].map((comp, index) => (
                                <div key={index} className="space-y-2">
                                  <div className="flex justify-between items-center">
                                    <span className={`font-medium ${comp.platform === 'Our Platform' ? 'text-green-600' : 'text-black'}`}>
                                      {comp.platform}
                                    </span>
                                    <div className="text-right">
                                      <span className="font-bold text-black">{comp.share}%</span>
                                      <span className="text-green-600 text-sm ml-2">{comp.growth}</span>
                                    </div>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div 
                                      className={`h-2 rounded-full ${comp.platform === 'Our Platform' ? 'bg-green-500' : 'bg-gray-400'}`}
                                      style={{ width: `${comp.share * 2.5}%` }}
                                    ></div>
                                  </div>
                                  <div className="text-xs text-gray-600">Volume: {comp.volume}</div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Competitive Advantages</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="p-3 border border-green-200 rounded bg-green-50">
                                <h4 className="font-medium text-green-800 mb-1">Celebrity Partnerships</h4>
                                <p className="text-sm text-green-700">Exclusive access to A-list celebrity wardrobes</p>
                                <div className="text-xs text-green-600 mt-1">47% more exclusive items than competitors</div>
                              </div>
                              
                              <div className="p-3 border border-blue-200 rounded bg-blue-50">
                                <h4 className="font-medium text-blue-800 mb-1">Authentication Technology</h4>
                                <p className="text-sm text-blue-700">AI-powered authentication with 99.7% accuracy</p>
                                <div className="text-xs text-blue-600 mt-1">Industry-leading fraud prevention</div>
                              </div>
                              
                              <div className="p-3 border border-purple-200 rounded bg-purple-50">
                                <h4 className="font-medium text-purple-800 mb-1">Live Streaming Capability</h4>
                                <p className="text-sm text-purple-700">Interactive live auction experiences</p>
                                <div className="text-xs text-purple-600 mt-1">340% higher engagement than static auctions</div>
                              </div>
                              
                              <div className="p-3 border border-orange-200 rounded bg-orange-50">
                                <h4 className="font-medium text-orange-800 mb-1">Mobile-First Design</h4>
                                <p className="text-sm text-orange-700">68% of transactions happen on mobile</p>
                                <div className="text-xs text-orange-600 mt-1">Best-in-class mobile user experience</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    {/* Market Insights Tab */}
                    <TabsContent value="insights" className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Key Market Insights</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="p-4 border-2 border-gray-200 rounded-lg">
                                <h4 className="font-bold text-black mb-2">Celebrity Influence Impact</h4>
                                <p className="text-sm text-gray-700 mb-2">Items worn by A-list celebrities at major events see average 340% price increase within 48 hours of media coverage.</p>
                                <div className="text-xs text-gray-600">Based on analysis of 12,000+ celebrity fashion moments</div>
                              </div>
                              
                              <div className="p-4 border-2 border-gray-200 rounded-lg">
                                <h4 className="font-bold text-black mb-2">Social Media Correlation</h4>
                                <p className="text-sm text-gray-700 mb-2">Items with 100K+ social media mentions during auction period achieve 67% higher final sale prices.</p>
                                <div className="text-xs text-gray-600">Instagram posts drive 45% more engagement than other platforms</div>
                              </div>
                              
                              <div className="p-4 border-2 border-gray-200 rounded-lg">
                                <h4 className="font-bold text-black mb-2">Timing Optimization</h4>
                                <p className="text-sm text-gray-700 mb-2">Auctions ending on Sunday evenings (7-9 PM EST) see 23% higher participation rates.</p>
                                <div className="text-xs text-gray-600">Peak bidding activity occurs in final 10 minutes</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="border-2 border-black">
                          <CardHeader>
                            <CardTitle className="text-black">Strategic Recommendations</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="p-4 border-l-4 border-green-500 bg-green-50">
                                <h4 className="font-bold text-green-800 mb-1">Immediate Actions</h4>
                                <ul className="text-sm text-green-700 space-y-1">
                                  <li>• Focus acquisition on 90s/Y2K fashion pieces</li>
                                  <li>• Strengthen partnerships with emerging celebrities</li>
                                  <li>• Expand authentication technology to jewelry</li>
                                </ul>
                              </div>
                              
                              <div className="p-4 border-l-4 border-blue-500 bg-blue-50">
                                <h4 className="font-bold text-blue-800 mb-1">Medium-term Strategy</h4>
                                <ul className="text-sm text-blue-700 space-y-1">
                                  <li>• Develop sustainable fashion marketplace</li>
                                  <li>• Launch celebrity fashion incubator program</li>
                                  <li>• Expand to Asian and European markets</li>
                                </ul>
                              </div>
                              
                              <div className="p-4 border-l-4 border-purple-500 bg-purple-50">
                                <h4 className="font-bold text-purple-800 mb-1">Long-term Vision</h4>
                                <ul className="text-sm text-purple-700 space-y-1">
                                  <li>• Create metaverse fashion auction experiences</li>
                                  <li>• Launch celebrity fashion investment funds</li>
                                  <li>• Establish global fashion authentication standards</li>
                                </ul>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="flex justify-between items-center pt-4 border-t-2 border-black">
                    <div className="flex items-center space-x-4">
                      <div className="text-sm text-gray-600">Last updated: {new Date().toLocaleString()}</div>
                      <Badge variant="outline" className="border-green-500 text-green-600">Real-time data</Badge>
                    </div>
                    <div className="flex space-x-3">
                      <Button variant="outline" onClick={() => setShowMarketStatsModal(false)} className="border-black text-black">
                        Close
                      </Button>
                      <Button className="bg-black text-white">
                        <Download className="h-4 w-4 mr-2" />
                        Export Full Report
                      </Button>
                      <Button className="bg-black text-white">
                        <Bell className="h-4 w-4 mr-2" />
                        Subscribe to Updates
                      </Button>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </Tabs>
      </div>
    </div>
  );
}