import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { 
  Users, Star, MapPin, Calendar, Heart, Eye, Send, Filter, Search,
  Camera, Briefcase, Award, TrendingUp, Clock, DollarSign, Globe,
  Instagram, Mail, Phone, User, Sparkles, Crown, Zap, Target,
  MessageCircle, Video, Image as ImageIcon, CheckCircle, AlertCircle,
  Settings, BarChart3, PieChart, Activity, Layers, Shield, Verified,
  Archive, FileText, Calculator, Truck, Package, Gem, Wallet, Grid,
  List, Download, BookmarkPlus, Home, Lightbulb, Rocket, Code, Brain,
  Cpu, Database, Monitor, Smartphone, Play, Upload, Palette, Wand2,
  Building, ChevronRight, ExternalLink, Linkedin, Youtube, ThumbsUp,
  Gift, ArrowRight, Plus, Bell, X, Bookmark, Share2, Flame, Lightning,
  Trophy, Megaphone, ShoppingBag, Store, CreditCard, Coins, Music,
  Film, Radio, Headphones, Shirt, Scissors, Edit, Copy, Hash, Percent
} from 'lucide-react';
import { SiInstagram, SiLinkedin, SiYoutube, SiTiktok, SiTwitter } from "react-icons/si";

interface Creator {
  id: string;
  name: string;
  username: string;
  profileImage: string;
  coverImage: string;
  bio: string;
  location: string;
  followers: number;
  engagement: number;
  categories: string[];
  platforms: {
    instagram?: { followers: number; engagement: number };
    tiktok?: { followers: number; engagement: number };
    youtube?: { followers: number; engagement: number };
    twitter?: { followers: number; engagement: number };
  };
  rating: number;
  totalCampaigns: number;
  averagePrice: number;
  responseTime: string;
  languages: string[];
  verified: boolean;
  featured: boolean;
  tier: 'rising' | 'established' | 'elite' | 'superstar';
  specialties: string[];
  recentWork: string[];
  collaborationRate: number;
  audience: {
    ageGroups: { [key: string]: number };
    topCountries: string[];
    genderSplit: { male: number; female: number; other: number };
  };
  contentTypes: string[];
  brandPartnerships: string[];
  achievements: string[];
  rates: {
    post: number;
    story: number;
    reel: number;
    video: number;
  };
  availability: 'available' | 'busy' | 'unavailable';
  portfolio: PortfolioItem[];
}

interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  brand?: string;
  category: string;
  metrics: {
    views?: number;
    likes?: number;
    shares?: number;
    comments?: number;
  };
  date: string;
  featured: boolean;
}

interface Campaign {
  id: string;
  title: string;
  brand: string;
  brandLogo: string;
  description: string;
  budget: string;
  duration: string;
  deadline: string;
  requirements: string[];
  deliverables: string[];
  category: string;
  targetAudience: string;
  platforms: string[];
  status: 'open' | 'closed' | 'in-progress';
  applicants: number;
  featured: boolean;
  urgent: boolean;
  brandTier: 'startup' | 'growth' | 'enterprise' | 'luxury';
}

interface MarketplaceAnalytics {
  totalCreators: number;
  activeCampaigns: number;
  monthlyRevenue: number;
  successRate: number;
  averageEngagement: number;
  topCategories: string[];
  growthRate: number;
  brandsSatisfaction: number;
}

export default function BrandCreatorMarketplace() {
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);
  const [showCollaborationModal, setShowCollaborationModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterLocation, setFilterLocation] = useState('all');
  const [filterBudget, setFilterBudget] = useState([0, 50000]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [savedCreators, setSavedCreators] = useState<string[]>([]);
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Mock analytics data
  const marketplaceAnalytics: MarketplaceAnalytics = {
    totalCreators: 2847,
    activeCampaigns: 156,
    monthlyRevenue: 8450000,
    successRate: 94,
    averageEngagement: 6.8,
    topCategories: ['Fashion', 'Beauty', 'Lifestyle', 'Tech'],
    growthRate: 34,
    brandsSatisfaction: 96
  };

  const creators: Creator[] = [
    {
      id: '1',
      name: 'Sophia Martinez',
      username: '@sophiastyle',
      profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b515?w=150&h=150&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=400&fit=crop',
      bio: 'Fashion influencer & style curator. Creating authentic content that inspires confidence and self-expression through fashion.',
      location: 'New York, NY',
      followers: 2400000,
      engagement: 8.4,
      categories: ['Fashion', 'Lifestyle', 'Beauty'],
      platforms: {
        instagram: { followers: 1800000, engagement: 7.2 },
        tiktok: { followers: 600000, engagement: 12.1 },
        youtube: { followers: 450000, engagement: 6.8 }
      },
      rating: 4.9,
      totalCampaigns: 89,
      averagePrice: 25000,
      responseTime: '< 2 hours',
      languages: ['English', 'Spanish'],
      verified: true,
      featured: true,
      tier: 'superstar',
      specialties: ['High Fashion', 'Street Style', 'Sustainable Fashion'],
      recentWork: ['Chanel Beauty', 'Zara Campaign', 'Vogue Feature'],
      collaborationRate: 98,
      audience: {
        ageGroups: { '18-24': 35, '25-34': 45, '35-44': 15, '45+': 5 },
        topCountries: ['USA', 'UK', 'Canada', 'Australia'],
        genderSplit: { male: 15, female: 82, other: 3 }
      },
      contentTypes: ['Photos', 'Reels', 'Stories', 'IGTV'],
      brandPartnerships: ['Dior', 'Gucci', 'Saint Laurent', 'Balenciaga'],
      achievements: ['Top Fashion Influencer 2024', 'Best Style Content Creator', 'Sustainable Fashion Advocate'],
      rates: {
        post: 15000,
        story: 5000,
        reel: 20000,
        video: 30000
      },
      availability: 'available',
      portfolio: [
        {
          id: '1',
          title: 'Chanel Spring Collection',
          description: 'Exclusive campaign featuring Chanel\'s new spring collection',
          imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=300&fit=crop',
          brand: 'Chanel',
          category: 'Fashion',
          metrics: { views: 890000, likes: 125000, shares: 8400, comments: 15600 },
          date: '2024-07-15',
          featured: true
        }
      ]
    },
    {
      id: '2',
      name: 'Marcus Johnson',
      username: '@marcusstyle',
      profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&h=400&fit=crop',
      bio: 'Lifestyle content creator passionate about fitness, fashion, and authentic living. Building community through genuine connections.',
      location: 'Los Angeles, CA',
      followers: 1800000,
      engagement: 9.2,
      categories: ['Lifestyle', 'Fitness', 'Fashion'],
      platforms: {
        instagram: { followers: 1200000, engagement: 8.1 },
        tiktok: { followers: 400000, engagement: 15.3 },
        youtube: { followers: 200000, engagement: 7.4 }
      },
      rating: 4.8,
      totalCampaigns: 67,
      averagePrice: 18000,
      responseTime: '< 4 hours',
      languages: ['English'],
      verified: true,
      featured: true,
      tier: 'elite',
      specialties: ['Athleisure', 'Lifestyle', 'Health & Wellness'],
      recentWork: ['Nike Campaign', 'Lululemon Partnership', 'GQ Feature'],
      collaborationRate: 94,
      audience: {
        ageGroups: { '18-24': 28, '25-34': 52, '35-44': 18, '45+': 2 },
        topCountries: ['USA', 'Canada', 'UK', 'Germany'],
        genderSplit: { male: 45, female: 52, other: 3 }
      },
      contentTypes: ['Photos', 'Reels', 'Stories', 'Live'],
      brandPartnerships: ['Nike', 'Adidas', 'Lululemon', 'Apple'],
      achievements: ['Fitness Influencer of the Year', 'Top Lifestyle Creator', 'Brand Ambassador Excellence'],
      rates: {
        post: 12000,
        story: 4000,
        reel: 16000,
        video: 22000
      },
      availability: 'available',
      portfolio: [
        {
          id: '2',
          title: 'Nike Training Series',
          description: 'Multi-part fitness series showcasing Nike training gear',
          imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
          brand: 'Nike',
          category: 'Fitness',
          metrics: { views: 1200000, likes: 180000, shares: 12000, comments: 22000 },
          date: '2024-07-20',
          featured: true
        }
      ]
    },
    {
      id: '3',
      name: 'Aria Chen',
      username: '@ariabeauty',
      profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=400&fit=crop',
      bio: 'Beauty guru and makeup artist sharing tutorials, reviews, and the latest beauty trends. Empowering confidence through beauty.',
      location: 'San Francisco, CA',
      followers: 1200000,
      engagement: 11.7,
      categories: ['Beauty', 'Skincare', 'Makeup'],
      platforms: {
        instagram: { followers: 800000, engagement: 9.8 },
        tiktok: { followers: 300000, engagement: 18.2 },
        youtube: { followers: 100000, engagement: 8.9 }
      },
      rating: 4.9,
      totalCampaigns: 45,
      averagePrice: 12000,
      responseTime: '< 1 hour',
      languages: ['English', 'Mandarin'],
      verified: true,
      featured: false,
      tier: 'established',
      specialties: ['Makeup Tutorials', 'Skincare', 'Product Reviews'],
      recentWork: ['Sephora Partnership', 'Fenty Beauty', 'Glossier Campaign'],
      collaborationRate: 96,
      audience: {
        ageGroups: { '18-24': 42, '25-34': 38, '35-44': 15, '45+': 5 },
        topCountries: ['USA', 'Canada', 'Australia', 'UK'],
        genderSplit: { male: 8, female: 89, other: 3 }
      },
      contentTypes: ['Tutorials', 'Reviews', 'Get Ready With Me', 'Live'],
      brandPartnerships: ['Sephora', 'Fenty Beauty', 'Glossier', 'The Ordinary'],
      achievements: ['Beauty Creator of the Year', 'Top Tutorial Creator', 'Authentic Voice Award'],
      rates: {
        post: 8000,
        story: 3000,
        reel: 12000,
        video: 18000
      },
      availability: 'busy',
      portfolio: [
        {
          id: '3',
          title: 'Fenty Beauty Launch',
          description: 'Exclusive launch campaign for new Fenty Beauty products',
          imageUrl: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&h=300&fit=crop',
          brand: 'Fenty Beauty',
          category: 'Beauty',
          metrics: { views: 650000, likes: 98000, shares: 5400, comments: 12800 },
          date: '2024-07-25',
          featured: true
        }
      ]
    },
    {
      id: '4',
      name: 'David Kim',
      username: '@davidtech',
      profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=400&fit=crop',
      bio: 'Tech reviewer and innovation enthusiast. Bridging the gap between cutting-edge technology and everyday consumers.',
      location: 'Seattle, WA',
      followers: 950000,
      engagement: 7.9,
      categories: ['Technology', 'Gadgets', 'Innovation'],
      platforms: {
        instagram: { followers: 400000, engagement: 6.2 },
        tiktok: { followers: 250000, engagement: 14.1 },
        youtube: { followers: 300000, engagement: 8.5 }
      },
      rating: 4.7,
      totalCampaigns: 52,
      averagePrice: 15000,
      responseTime: '< 6 hours',
      languages: ['English', 'Korean'],
      verified: true,
      featured: true,
      tier: 'established',
      specialties: ['Tech Reviews', 'Product Launches', 'Innovation'],
      recentWork: ['Apple iPhone Campaign', 'Samsung Partnership', 'Tesla Feature'],
      collaborationRate: 91,
      audience: {
        ageGroups: { '18-24': 32, '25-34': 48, '35-44': 18, '45+': 2 },
        topCountries: ['USA', 'Canada', 'South Korea', 'Japan'],
        genderSplit: { male: 72, female: 26, other: 2 }
      },
      contentTypes: ['Reviews', 'Unboxings', 'Comparisons', 'Tutorials'],
      brandPartnerships: ['Apple', 'Samsung', 'Tesla', 'Microsoft'],
      achievements: ['Tech Reviewer of the Year', 'Innovation Advocate', 'Best Product Analysis'],
      rates: {
        post: 10000,
        story: 3500,
        reel: 14000,
        video: 20000
      },
      availability: 'available',
      portfolio: [
        {
          id: '4',
          title: 'iPhone 15 Pro Review',
          description: 'Comprehensive review of Apple\'s latest flagship smartphone',
          imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop',
          brand: 'Apple',
          category: 'Technology',
          metrics: { views: 2100000, likes: 156000, shares: 18000, comments: 34000 },
          date: '2024-08-01',
          featured: true
        }
      ]
    },
    {
      id: '5',
      name: 'Luna Rodriguez',
      username: '@lunatravel',
      profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop',
      bio: 'Travel content creator sharing hidden gems and authentic experiences. Inspiring wanderlust and conscious travel.',
      location: 'Miami, FL',
      followers: 850000,
      engagement: 10.3,
      categories: ['Travel', 'Lifestyle', 'Photography'],
      platforms: {
        instagram: { followers: 600000, engagement: 8.9 },
        tiktok: { followers: 150000, engagement: 16.7 },
        youtube: { followers: 100000, engagement: 9.2 }
      },
      rating: 4.8,
      totalCampaigns: 38,
      averagePrice: 11000,
      responseTime: '< 8 hours',
      languages: ['English', 'Spanish', 'Portuguese'],
      verified: true,
      featured: false,
      tier: 'established',
      specialties: ['Destination Photography', 'Travel Guides', 'Cultural Content'],
      recentWork: ['Airbnb Partnership', 'Tourism Board Campaigns', 'Hotel Collaborations'],
      collaborationRate: 93,
      audience: {
        ageGroups: { '18-24': 25, '25-34': 45, '35-44': 25, '45+': 5 },
        topCountries: ['USA', 'Brazil', 'Spain', 'Mexico'],
        genderSplit: { male: 35, female: 62, other: 3 }
      },
      contentTypes: ['Travel Vlogs', 'Photography', 'Destination Guides', 'Stories'],
      brandPartnerships: ['Airbnb', 'Booking.com', 'American Express', 'Samsonite'],
      achievements: ['Travel Creator of the Year', 'Best Photography Content', 'Cultural Ambassador'],
      rates: {
        post: 7000,
        story: 2500,
        reel: 10000,
        video: 15000
      },
      availability: 'available',
      portfolio: [
        {
          id: '5',
          title: 'Hidden Gems of Bali',
          description: 'Showcasing lesser-known destinations in Bali',
          imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop',
          brand: 'Visit Bali',
          category: 'Travel',
          metrics: { views: 780000, likes: 89000, shares: 6700, comments: 18500 },
          date: '2024-07-30',
          featured: false
        }
      ]
    },
    {
      id: '6',
      name: 'Alex Thompson',
      username: '@alexfitness',
      profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=400&fit=crop',
      bio: 'Fitness coach and wellness advocate. Helping people transform their lives through sustainable fitness and nutrition.',
      location: 'Austin, TX',
      followers: 720000,
      engagement: 9.8,
      categories: ['Fitness', 'Health', 'Nutrition'],
      platforms: {
        instagram: { followers: 500000, engagement: 8.4 },
        tiktok: { followers: 120000, engagement: 18.9 },
        youtube: { followers: 100000, engagement: 7.6 }
      },
      rating: 4.6,
      totalCampaigns: 29,
      averagePrice: 9000,
      responseTime: '< 12 hours',
      languages: ['English'],
      verified: true,
      featured: false,
      tier: 'rising',
      specialties: ['Workout Routines', 'Nutrition Tips', 'Transformation Stories'],
      recentWork: ['MyFitnessPal', 'Protein Brand Partnerships', 'Gym Equipment Reviews'],
      collaborationRate: 89,
      audience: {
        ageGroups: { '18-24': 30, '25-34': 50, '35-44': 18, '45+': 2 },
        topCountries: ['USA', 'Canada', 'UK', 'Australia'],
        genderSplit: { male: 55, female: 43, other: 2 }
      },
      contentTypes: ['Workout Videos', 'Nutrition Tips', 'Progress Updates', 'Live Workouts'],
      brandPartnerships: ['MyFitnessPal', 'Optimum Nutrition', 'Under Armour', 'Gold\'s Gym'],
      achievements: ['Rising Fitness Influencer', 'Authentic Content Creator', 'Community Builder'],
      rates: {
        post: 6000,
        story: 2000,
        reel: 8000,
        video: 12000
      },
      availability: 'available',
      portfolio: [
        {
          id: '6',
          title: '30-Day Transformation Challenge',
          description: 'Complete fitness transformation program',
          imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
          category: 'Fitness',
          metrics: { views: 450000, likes: 67000, shares: 4200, comments: 12000 },
          date: '2024-08-05',
          featured: false
        }
      ]
    }
  ];

  const campaigns: Campaign[] = [
    {
      id: '1',
      title: 'Luxury Watch Campaign',
      brand: 'Rolex',
      brandLogo: 'R',
      description: 'Showcase the elegance and precision of our new luxury timepiece collection through authentic lifestyle content.',
      budget: '$75,000 - $150,000',
      duration: '3 months',
      deadline: '2024-08-20',
      requirements: ['Luxury lifestyle content', '1M+ followers', 'High engagement rate', 'Premium brand experience'],
      deliverables: ['5 Instagram posts', '10 Instagram stories', '2 IGTV videos', '1 YouTube video'],
      category: 'Luxury',
      targetAudience: 'Affluent professionals aged 25-45',
      platforms: ['Instagram', 'YouTube', 'TikTok'],
      status: 'open',
      applicants: 23,
      featured: true,
      urgent: true,
      brandTier: 'luxury'
    },
    {
      id: '2',
      title: 'Sustainable Fashion Collection Launch',
      brand: 'Stella McCartney',
      brandLogo: 'SM',
      description: 'Promote our new eco-friendly fashion line with authentic storytelling about sustainability and conscious fashion.',
      budget: '$40,000 - $80,000',
      duration: '2 months',
      deadline: '2024-09-15',
      requirements: ['Sustainability advocacy', 'Fashion content expertise', '500K+ followers', 'Authentic storytelling'],
      deliverables: ['8 Instagram posts', '15 Instagram stories', '3 Reels', '2 IGTV videos'],
      category: 'Fashion',
      targetAudience: 'Eco-conscious fashion enthusiasts aged 18-35',
      platforms: ['Instagram', 'TikTok'],
      status: 'open',
      applicants: 67,
      featured: true,
      urgent: false,
      brandTier: 'luxury'
    },
    {
      id: '3',
      title: 'Tech Innovation Showcase',
      brand: 'Apple',
      brandLogo: '🍎',
      description: 'Create engaging content showcasing our latest iPhone features and how they enhance daily productivity and creativity.',
      budget: '$60,000 - $120,000',
      duration: '6 weeks',
      deadline: '2024-08-30',
      requirements: ['Tech expertise', 'Creative content', '750K+ followers', 'High production quality'],
      deliverables: ['6 Instagram posts', '12 Instagram stories', '4 Reels', '2 YouTube videos'],
      category: 'Technology',
      targetAudience: 'Tech enthusiasts and professionals aged 20-40',
      platforms: ['Instagram', 'YouTube', 'TikTok'],
      status: 'open',
      applicants: 89,
      featured: true,
      urgent: true,
      brandTier: 'enterprise'
    },
    {
      id: '4',
      title: 'Beauty Product Launch',
      brand: 'Fenty Beauty',
      brandLogo: 'FB',
      description: 'Launch our new makeup collection with diverse, inclusive content that celebrates beauty in all its forms.',
      budget: '$25,000 - $50,000',
      duration: '4 weeks',
      deadline: '2024-09-01',
      requirements: ['Beauty expertise', 'Inclusive content', '300K+ followers', 'Authentic reviews'],
      deliverables: ['6 Instagram posts', '10 Instagram stories', '5 Reels', '3 TikTok videos'],
      category: 'Beauty',
      targetAudience: 'Beauty enthusiasts aged 16-35',
      platforms: ['Instagram', 'TikTok', 'YouTube'],
      status: 'open',
      applicants: 156,
      featured: false,
      urgent: false,
      brandTier: 'enterprise'
    },
    {
      id: '5',
      title: 'Fitness Equipment Campaign',
      brand: 'Nike Training',
      brandLogo: '✓',
      description: 'Demonstrate our new training equipment through authentic workout content and fitness inspiration.',
      budget: '$30,000 - $60,000',
      duration: '8 weeks',
      deadline: '2024-09-10',
      requirements: ['Fitness expertise', 'Workout content', '400K+ followers', 'Active lifestyle'],
      deliverables: ['8 Instagram posts', '16 Instagram stories', '6 Reels', '4 workout videos'],
      category: 'Fitness',
      targetAudience: 'Fitness enthusiasts aged 18-40',
      platforms: ['Instagram', 'TikTok', 'YouTube'],
      status: 'open',
      applicants: 78,
      featured: false,
      urgent: false,
      brandTier: 'enterprise'
    },
    {
      id: '6',
      title: 'Travel Destination Campaign',
      brand: 'Visit Dubai',
      brandLogo: 'VD',
      description: 'Showcase Dubai as the ultimate luxury travel destination through immersive travel content and experiences.',
      budget: '$50,000 - $100,000',
      duration: '3 months',
      deadline: '2024-10-01',
      requirements: ['Travel content expertise', 'Luxury lifestyle', '600K+ followers', 'International audience'],
      deliverables: ['10 Instagram posts', '20 Instagram stories', '8 Reels', '4 travel vlogs'],
      category: 'Travel',
      targetAudience: 'Luxury travelers aged 25-50',
      platforms: ['Instagram', 'YouTube', 'TikTok'],
      status: 'open',
      applicants: 34,
      featured: true,
      urgent: false,
      brandTier: 'luxury'
    }
  ];

  const handleCollaborate = (creator: Creator) => {
    setSelectedCreator(creator);
    setShowCollaborationModal(true);
  };

  const handleSaveCreator = (creatorId: string) => {
    setSavedCreators(prev => 
      prev.includes(creatorId) 
        ? prev.filter(id => id !== creatorId)
        : [...prev, creatorId]
    );
    toast({
      title: savedCreators.includes(creatorId) ? "Creator Removed" : "Creator Saved",
      description: savedCreators.includes(creatorId) ? "Removed from saved creators" : "Added to your saved creators",
    });
  };

  const filteredCreators = creators.filter(creator => {
    const matchesSearch = creator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         creator.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         creator.categories.some(cat => cat.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || creator.categories.some(cat => cat.toLowerCase().includes(filterCategory.toLowerCase()));
    const matchesLocation = filterLocation === 'all' || creator.location.includes(filterLocation);
    const matchesBudget = creator.averagePrice >= filterBudget[0] && creator.averagePrice <= filterBudget[1];
    return matchesSearch && matchesCategory && matchesLocation && matchesBudget;
  });

  const filteredCampaigns = campaigns.filter(campaign => 
    campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campaign.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campaign.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white">
      {/* LAPERSONA Header */}
      <div className="border-b border-gray-800 bg-gradient-to-r from-purple-900/30 to-pink-900/30">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                LAPERSONA Creator Marketplace
              </h1>
              <p className="text-gray-400 text-lg mt-2">
                Connect brands with elite creators for authentic, high-impact collaborations
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-purple-500/20 text-purple-400 px-4 py-2">
                <Sparkles className="h-4 w-4 mr-2" />
                {creators.filter(creator => creator.featured).length} Featured Creators
              </Badge>
              <Badge className="bg-green-500/20 text-green-400 px-4 py-2">
                <TrendingUp className="h-4 w-4 mr-2" />
                {campaigns.filter(campaign => campaign.status === 'open').length} Active Campaigns
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs defaultValue="creators" className="space-y-8">
          {/* Enhanced Navigation */}
          <TabsList className="grid w-full grid-cols-8 bg-gray-900/50 border border-gray-800 rounded-xl p-2">
            <TabsTrigger value="creators" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Users className="h-4 w-4 mr-2" />
              Creators
            </TabsTrigger>
            <TabsTrigger value="campaigns" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Megaphone className="h-4 w-4 mr-2" />
              Campaigns
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="brands" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Building className="h-4 w-4 mr-2" />
              Brands
            </TabsTrigger>
            <TabsTrigger value="performance" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Trophy className="h-4 w-4 mr-2" />
              Performance
            </TabsTrigger>
            <TabsTrigger value="partnerships" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Gem className="h-4 w-4 mr-2" />
              Partnerships
            </TabsTrigger>
            <TabsTrigger value="revenue" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <DollarSign className="h-4 w-4 mr-2" />
              Revenue
            </TabsTrigger>
            <TabsTrigger value="marketplace-hub" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Store className="h-4 w-4 mr-2" />
              Hub
            </TabsTrigger>
          </TabsList>

          {/* Creators Discovery Tab */}
          <TabsContent value="creators" className="space-y-8">
            {/* Advanced Search & Filters */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Search className="h-5 w-5 mr-2 text-purple-400" />
                  Advanced Creator Search
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label className="text-gray-300">Search Creators</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Name, category, platform..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-gray-800 border-gray-700 text-white"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-gray-300">Category</Label>
                    <Select value={filterCategory} onValueChange={setFilterCategory}>
                      <SelectTrigger className="bg-gray-800 border-gray-700">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="fashion">Fashion</SelectItem>
                        <SelectItem value="beauty">Beauty</SelectItem>
                        <SelectItem value="lifestyle">Lifestyle</SelectItem>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="fitness">Fitness</SelectItem>
                        <SelectItem value="travel">Travel</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-gray-300">Location</Label>
                    <Select value={filterLocation} onValueChange={setFilterLocation}>
                      <SelectTrigger className="bg-gray-800 border-gray-700">
                        <SelectValue placeholder="All Locations" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Locations</SelectItem>
                        <SelectItem value="New York">New York</SelectItem>
                        <SelectItem value="Los Angeles">Los Angeles</SelectItem>
                        <SelectItem value="San Francisco">San Francisco</SelectItem>
                        <SelectItem value="Miami">Miami</SelectItem>
                        <SelectItem value="Austin">Austin</SelectItem>
                        <SelectItem value="Seattle">Seattle</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                      className="border-gray-600 text-gray-300 hover:bg-gray-800"
                    >
                      {viewMode === 'grid' ? <List className="h-4 w-4" /> : <Grid className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-gray-600 text-gray-300 hover:bg-gray-800"
                    >
                      <Filter className="h-4 w-4 mr-2" />
                      Filters
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-300">Budget Range: ${filterBudget[0].toLocaleString()} - ${filterBudget[1].toLocaleString()}</Label>
                  <Slider
                    value={filterBudget}
                    onValueChange={setFilterBudget}
                    max={50000}
                    min={0}
                    step={1000}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Creator Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-300 text-sm font-medium">Total Creators</p>
                      <p className="text-3xl font-bold text-white">{filteredCreators.length}</p>
                    </div>
                    <Users className="h-10 w-10 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm font-medium">Available Now</p>
                      <p className="text-3xl font-bold text-white">{filteredCreators.filter(creator => creator.availability === 'available').length}</p>
                    </div>
                    <CheckCircle className="h-10 w-10 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-300 text-sm font-medium">Avg Engagement</p>
                      <p className="text-3xl font-bold text-white">
                        {(filteredCreators.reduce((sum, creator) => sum + creator.engagement, 0) / filteredCreators.length).toFixed(1)}%
                      </p>
                    </div>
                    <TrendingUp className="h-10 w-10 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-pink-900/50 to-pink-800/50 border-pink-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-pink-300 text-sm font-medium">Elite Creators</p>
                      <p className="text-3xl font-bold text-white">{filteredCreators.filter(creator => creator.tier === 'elite' || creator.tier === 'superstar').length}</p>
                    </div>
                    <Crown className="h-10 w-10 text-pink-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Creator Grid */}
            <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
              {filteredCreators.map((creator) => (
                <Card 
                  key={creator.id} 
                  className={`group bg-gray-900/50 border-gray-800 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 ${
                    creator.featured ? 'ring-2 ring-purple-500/30' : ''
                  }`}
                >
                  <div className="relative">
                    {creator.featured && (
                      <div className="absolute -top-2 -right-2 z-10">
                        <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                          <Crown className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      </div>
                    )}
                    {creator.tier === 'superstar' && (
                      <div className="absolute -top-2 -left-2 z-10">
                        <Badge className="bg-yellow-500 text-black animate-pulse">
                          <Star className="h-3 w-3 mr-1" />
                          Superstar
                        </Badge>
                      </div>
                    )}
                    
                    <div className="relative">
                      <img 
                        src={creator.coverImage} 
                        alt={`${creator.name} cover`}
                        className="w-full h-32 object-cover rounded-t-lg"
                      />
                      <div className="absolute -bottom-8 left-4">
                        <img 
                          src={creator.profileImage} 
                          alt={creator.name}
                          className="w-16 h-16 rounded-full border-4 border-gray-900 object-cover"
                        />
                      </div>
                      <div className="absolute top-4 right-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSaveCreator(creator.id)}
                          className="p-2 h-8 w-8 text-white hover:text-pink-400 bg-black/50 hover:bg-black/70"
                        >
                          <Bookmark className={`h-4 w-4 ${savedCreators.includes(creator.id) ? 'fill-current text-pink-400' : ''}`} />
                        </Button>
                      </div>
                    </div>

                    <CardContent className="pt-12 p-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-semibold text-white group-hover:text-purple-400 transition-colors">
                            {creator.name}
                          </h3>
                          <p className="text-purple-400 text-sm">{creator.username}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <MapPin className="h-3 w-3 text-gray-400" />
                            <span className="text-gray-400 text-sm">{creator.location}</span>
                            {creator.verified && (
                              <CheckCircle className="h-4 w-4 text-blue-400" />
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-green-400 font-bold text-lg">${creator.averagePrice.toLocaleString()}</div>
                          <div className="flex items-center gap-1 mt-1">
                            <Star className="h-3 w-3 text-yellow-400 fill-current" />
                            <span className="text-white text-sm">{creator.rating}</span>
                            <span className="text-gray-500 text-xs">({creator.totalCampaigns})</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-300 text-sm line-clamp-2 leading-relaxed">
                        {creator.bio}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {creator.categories.slice(0, 3).map((category) => (
                          <Badge key={category} className="bg-purple-500/20 text-purple-400 hover:bg-purple-500/30">
                            {category}
                          </Badge>
                        ))}
                        {creator.categories.length > 3 && (
                          <Badge className="bg-gray-500/20 text-gray-400">
                            +{creator.categories.length - 3} more
                          </Badge>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-4 p-4 bg-gray-800/50 rounded-lg">
                        <div className="text-center">
                          <div className="text-gray-500 text-xs mb-1">Followers</div>
                          <div className="text-white text-sm font-medium">
                            {creator.followers >= 1000000 ? `${(creator.followers / 1000000).toFixed(1)}M` : `${Math.floor(creator.followers / 1000)}K`}
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-500 text-xs mb-1">Engagement</div>
                          <div className="text-white text-sm font-medium">{creator.engagement}%</div>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-500 text-xs mb-1">Response</div>
                          <div className="text-white text-sm font-medium">{creator.responseTime}</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Badge className={`${
                            creator.availability === 'available' ? 'bg-green-500/20 text-green-400' :
                            creator.availability === 'busy' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {creator.availability.charAt(0).toUpperCase() + creator.availability.slice(1)}
                          </Badge>
                          <Badge className={`${
                            creator.tier === 'superstar' ? 'bg-yellow-500/20 text-yellow-400' :
                            creator.tier === 'elite' ? 'bg-purple-500/20 text-purple-400' :
                            creator.tier === 'established' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-green-500/20 text-green-400'
                          }`}>
                            {creator.tier.charAt(0).toUpperCase() + creator.tier.slice(1)}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          {creator.platforms.instagram && (
                            <SiInstagram className="h-4 w-4 text-pink-400" />
                          )}
                          {creator.platforms.tiktok && (
                            <SiTiktok className="h-4 w-4 text-purple-400" />
                          )}
                          {creator.platforms.youtube && (
                            <SiYoutube className="h-4 w-4 text-red-400" />
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 pt-4 border-t border-gray-800">
                        <Button 
                          variant="outline"
                          size="sm"
                          className="flex-1 border-gray-600 text-gray-300 hover:border-purple-500 hover:text-purple-400"
                          onClick={() => setSelectedCreator(creator)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Profile
                        </Button>
                        <Button 
                          size="sm" 
                          onClick={() => handleCollaborate(creator)}
                          className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0"
                          disabled={creator.availability === 'unavailable'}
                        >
                          <Send className="h-4 w-4 mr-2" />
                          Collaborate
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Active Campaigns Tab */}
          <TabsContent value="campaigns" className="space-y-6">
            <Card className="bg-gradient-to-r from-orange-900/50 to-red-900/50 border-orange-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Megaphone className="h-8 w-8 mr-3 text-orange-400" />
                  Active Brand Campaigns
                </CardTitle>
                <CardDescription className="text-orange-200 text-lg">
                  Discover high-value collaboration opportunities with premium brands
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {filteredCampaigns.map((campaign) => (
                    <Card key={campaign.id} className={`bg-gray-900/50 border-gray-800 hover:border-orange-500/50 transition-all duration-300 ${
                      campaign.featured ? 'ring-2 ring-orange-500/30' : ''
                    }`}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 flex items-center justify-center text-white font-bold text-lg">
                              {campaign.brandLogo}
                            </div>
                            <div>
                              <h3 className="text-xl font-semibold text-white">{campaign.title}</h3>
                              <p className="text-orange-400 font-medium">{campaign.brand}</p>
                            </div>
                          </div>
                          <div className="flex flex-col gap-2">
                            {campaign.urgent && (
                              <Badge className="bg-red-500 text-white animate-pulse">
                                <Zap className="h-3 w-3 mr-1" />
                                Urgent
                              </Badge>
                            )}
                            {campaign.featured && (
                              <Badge className="bg-gradient-to-r from-orange-600 to-red-600 text-white">
                                <Crown className="h-3 w-3 mr-1" />
                                Featured
                              </Badge>
                            )}
                          </div>
                        </div>

                        <p className="text-gray-300 text-sm leading-relaxed mb-4">
                          {campaign.description}
                        </p>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <div className="text-gray-500 text-xs mb-1">Budget</div>
                            <div className="text-green-400 font-semibold">{campaign.budget}</div>
                          </div>
                          <div>
                            <div className="text-gray-500 text-xs mb-1">Duration</div>
                            <div className="text-white font-medium">{campaign.duration}</div>
                          </div>
                          <div>
                            <div className="text-gray-500 text-xs mb-1">Deadline</div>
                            <div className="text-white font-medium">{campaign.deadline}</div>
                          </div>
                          <div>
                            <div className="text-gray-500 text-xs mb-1">Category</div>
                            <div className="text-purple-400 font-medium">{campaign.category}</div>
                          </div>
                        </div>

                        <div className="space-y-3 mb-4">
                          <div>
                            <h4 className="text-white font-medium text-sm mb-2">Requirements:</h4>
                            <div className="space-y-1">
                              {campaign.requirements.slice(0, 3).map((req, index) => (
                                <div key={index} className="flex items-center gap-2">
                                  <CheckCircle className="h-3 w-3 text-green-400 flex-shrink-0" />
                                  <span className="text-gray-300 text-sm">{req}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="text-white font-medium text-sm mb-2">Platforms:</h4>
                            <div className="flex flex-wrap gap-2">
                              {campaign.platforms.map((platform) => (
                                <Badge key={platform} className="bg-blue-500/20 text-blue-400">
                                  {platform}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              {campaign.applicants} applied
                            </span>
                            <Badge className={`${
                              campaign.status === 'open' ? 'bg-green-500/20 text-green-400' :
                              campaign.status === 'closed' ? 'bg-red-500/20 text-red-400' :
                              'bg-blue-500/20 text-blue-400'
                            }`}>
                              {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                            </Badge>
                          </div>
                          <Button 
                            size="sm" 
                            className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white"
                            disabled={campaign.status !== 'open'}
                          >
                            <Send className="h-4 w-4 mr-2" />
                            Apply Now
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-300 text-sm font-medium">Total Creators</p>
                      <p className="text-3xl font-bold text-white">{marketplaceAnalytics.totalCreators}</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-3 w-3 text-green-400 mr-1" />
                        <span className="text-xs text-green-400">+{marketplaceAnalytics.growthRate}% this month</span>
                      </div>
                    </div>
                    <Users className="h-10 w-10 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm font-medium">Active Campaigns</p>
                      <p className="text-3xl font-bold text-white">{marketplaceAnalytics.activeCampaigns}</p>
                      <div className="flex items-center mt-2">
                        <Megaphone className="h-3 w-3 text-green-400 mr-1" />
                        <span className="text-xs text-green-400">High demand</span>
                      </div>
                    </div>
                    <Megaphone className="h-10 w-10 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-300 text-sm font-medium">Monthly Revenue</p>
                      <p className="text-3xl font-bold text-white">${(marketplaceAnalytics.monthlyRevenue / 1000000).toFixed(1)}M</p>
                      <div className="flex items-center mt-2">
                        <DollarSign className="h-3 w-3 text-yellow-400 mr-1" />
                        <span className="text-xs text-yellow-400">+22% vs last month</span>
                      </div>
                    </div>
                    <DollarSign className="h-10 w-10 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-pink-900/50 to-pink-800/50 border-pink-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-pink-300 text-sm font-medium">Success Rate</p>
                      <p className="text-3xl font-bold text-white">{marketplaceAnalytics.successRate}%</p>
                      <div className="flex items-center mt-2">
                        <CheckCircle className="h-3 w-3 text-green-400 mr-1" />
                        <span className="text-xs text-green-400">Industry leading</span>
                      </div>
                    </div>
                    <Trophy className="h-10 w-10 text-pink-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-purple-400" />
                    Top Performing Categories
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {marketplaceAnalytics.topCategories.map((category, index) => (
                    <div key={category} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                          index === 0 ? 'bg-yellow-500' :
                          index === 1 ? 'bg-gray-400' : 
                          index === 2 ? 'bg-amber-600' : 'bg-blue-500'
                        }`}>
                          {index + 1}
                        </div>
                        <div>
                          <p className="text-white font-medium">{category}</p>
                          <p className="text-gray-400 text-sm">{Math.floor(Math.random() * 500) + 200} creators</p>
                        </div>
                      </div>
                      <div className="text-green-400 font-semibold">
                        {(Math.random() * 5 + 5).toFixed(1)}% engagement
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-pink-400" />
                    Platform Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300 flex items-center gap-2">
                        <SiInstagram className="h-4 w-4 text-pink-400" />
                        Instagram
                      </span>
                      <span className="text-white font-semibold">8.4% avg engagement</span>
                    </div>
                    <Progress value={84} className="h-2" />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300 flex items-center gap-2">
                        <SiTiktok className="h-4 w-4 text-purple-400" />
                        TikTok
                      </span>
                      <span className="text-white font-semibold">12.7% avg engagement</span>
                    </div>
                    <Progress value={95} className="h-2" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300 flex items-center gap-2">
                        <SiYoutube className="h-4 w-4 text-red-400" />
                        YouTube
                      </span>
                      <span className="text-white font-semibold">6.8% avg engagement</span>
                    </div>
                    <Progress value={68} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Brands Tab */}
          <TabsContent value="brands" className="space-y-6">
            <Card className="bg-gradient-to-r from-indigo-900/50 to-blue-900/50 border-indigo-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Building className="h-8 w-8 mr-3 text-indigo-400" />
                  Premium Brand Partners
                </CardTitle>
                <CardDescription className="text-indigo-200 text-lg">
                  Elite brands seeking authentic creator partnerships
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { name: "Rolex", tier: "Luxury", campaigns: 8, budget: "$2M+", satisfaction: 98 },
                    { name: "Apple", tier: "Enterprise", campaigns: 15, budget: "$5M+", satisfaction: 96 },
                    { name: "Chanel", tier: "Luxury", campaigns: 6, budget: "$1.5M+", satisfaction: 99 },
                    { name: "Nike", tier: "Enterprise", campaigns: 22, budget: "$3M+", satisfaction: 94 },
                    { name: "Tesla", tier: "Enterprise", campaigns: 12, budget: "$2.5M+", satisfaction: 97 },
                    { name: "Dior", tier: "Luxury", campaigns: 9, budget: "$1.8M+", satisfaction: 98 }
                  ].map((brand) => (
                    <Card key={brand.name} className="bg-gray-900/50 border-gray-800 hover:border-indigo-500/50 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-white font-semibold text-lg">{brand.name}</h3>
                            <Badge className={`${
                              brand.tier === 'Luxury' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-blue-500/20 text-blue-400'
                            }`}>
                              {brand.tier}
                            </Badge>
                          </div>
                          <div className="text-center">
                            <div className="text-indigo-400 font-bold text-2xl">{brand.campaigns}</div>
                            <div className="text-gray-400 text-xs">Active Campaigns</div>
                          </div>
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Budget</span>
                            <span className="text-green-400 font-semibold">{brand.budget}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Satisfaction</span>
                            <span className="text-yellow-400 font-semibold">{brand.satisfaction}%</span>
                          </div>
                        </div>

                        <Button size="sm" className="w-full mt-4 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700">
                          View Campaigns
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <Card className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 border-yellow-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Trophy className="h-8 w-8 mr-3 text-yellow-400" />
                  Creator Performance Insights
                </CardTitle>
                <CardDescription className="text-yellow-200 text-lg">
                  Comprehensive analytics and performance benchmarks
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-black/30 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-yellow-400">{marketplaceAnalytics.averageEngagement}%</div>
                    <div className="text-yellow-300 text-sm">Average Engagement</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-green-400">{marketplaceAnalytics.brandsSatisfaction}%</div>
                    <div className="text-yellow-300 text-sm">Brand Satisfaction</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-blue-400">4.7</div>
                    <div className="text-yellow-300 text-sm">Average Rating</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Partnerships Tab */}
          <TabsContent value="partnerships" className="space-y-6">
            <Card className="bg-gradient-to-r from-emerald-900/50 to-teal-900/50 border-emerald-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Gem className="h-8 w-8 mr-3 text-emerald-400" />
                  Strategic Partnerships
                </CardTitle>
                <CardDescription className="text-emerald-200 text-lg">
                  Exclusive collaboration opportunities and partnership tiers
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { type: "Exclusive Partnerships", count: 23, value: "$12M", color: "from-emerald-600 to-emerald-800" },
                    { type: "Long-term Collaborations", count: 67, value: "$28M", color: "from-blue-600 to-blue-800" },
                    { type: "Campaign Partnerships", count: 156, value: "$45M", color: "from-purple-600 to-purple-800" },
                    { type: "Influencer Ambassadorships", count: 89, value: "$18M", color: "from-pink-600 to-pink-800" }
                  ].map((partnership) => (
                    <Card key={partnership.type} className="border border-gray-700 bg-gray-900/30">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-white font-semibold">{partnership.type}</h4>
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${partnership.color} flex items-center justify-center`}>
                            <Gem className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Active Count</span>
                            <span className="text-white font-medium">{partnership.count}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Total Value</span>
                            <span className="text-emerald-400 font-semibold">{partnership.value}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Revenue Tab */}
          <TabsContent value="revenue" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-green-900/50 to-emerald-800/50 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm font-medium">Monthly Revenue</p>
                      <p className="text-3xl font-bold text-white">${(marketplaceAnalytics.monthlyRevenue / 1000000).toFixed(1)}M</p>
                    </div>
                    <DollarSign className="h-10 w-10 text-green-400" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-300 text-sm font-medium">Commission Rate</p>
                      <p className="text-3xl font-bold text-white">15%</p>
                    </div>
                    <Percent className="h-10 w-10 text-blue-400" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-300 text-sm font-medium">Avg Deal Size</p>
                      <p className="text-3xl font-bold text-white">$18K</p>
                    </div>
                    <Calculator className="h-10 w-10 text-purple-400" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-pink-900/50 to-pink-800/50 border-pink-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-pink-300 text-sm font-medium">Growth Rate</p>
                      <p className="text-3xl font-bold text-white">+{marketplaceAnalytics.growthRate}%</p>
                    </div>
                    <TrendingUp className="h-10 w-10 text-pink-400" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Marketplace Hub Tab */}
          <TabsContent value="marketplace-hub" className="space-y-6">
            <Card className="bg-gradient-to-r from-slate-900/50 to-gray-900/50 border-slate-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Store className="h-8 w-8 mr-3 text-slate-400" />
                  LAPERSONA Marketplace Command Center
                </CardTitle>
                <CardDescription className="text-slate-200 text-lg">
                  Comprehensive marketplace management and optimization tools
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: 'Creator Acquisition', value: '+156', trend: 'up', color: 'text-green-400' },
                    { label: 'Campaign Success', value: '94%', trend: 'stable', color: 'text-blue-400' },
                    { label: 'Revenue Growth', value: '+34%', trend: 'up', color: 'text-purple-400' },
                    { label: 'Brand Retention', value: '96%', trend: 'up', color: 'text-yellow-400' }
                  ].map((metric) => (
                    <Card key={metric.label} className="bg-gray-800/50 border-gray-700">
                      <CardContent className="p-4">
                        <div className="text-center">
                          <div className={`text-2xl font-bold ${metric.color}`}>{metric.value}</div>
                          <div className="text-gray-400 text-sm">{metric.label}</div>
                          <div className="flex items-center justify-center mt-2">
                            <TrendingUp className={`h-3 w-3 ${metric.color}`} />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Collaboration Modal */}
      {showCollaborationModal && selectedCreator && (
        <Dialog open={showCollaborationModal} onOpenChange={setShowCollaborationModal}>
          <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <img 
                  src={selectedCreator.profileImage} 
                  alt={selectedCreator.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                Collaborate with {selectedCreator.name}
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                {selectedCreator.categories.join(', ')} • {selectedCreator.followers >= 1000000 ? `${(selectedCreator.followers / 1000000).toFixed(1)}M` : `${Math.floor(selectedCreator.followers / 1000)}K`} followers
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-300">Campaign Type</Label>
                  <Select>
                    <SelectTrigger className="bg-gray-800 border-gray-700">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="post">Instagram Post</SelectItem>
                      <SelectItem value="story">Instagram Story</SelectItem>
                      <SelectItem value="reel">Instagram Reel</SelectItem>
                      <SelectItem value="video">YouTube Video</SelectItem>
                      <SelectItem value="package">Content Package</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-gray-300">Budget Range</Label>
                  <Select>
                    <SelectTrigger className="bg-gray-800 border-gray-700">
                      <SelectValue placeholder="Select budget" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5k-10k">$5K - $10K</SelectItem>
                      <SelectItem value="10k-25k">$10K - $25K</SelectItem>
                      <SelectItem value="25k-50k">$25K - $50K</SelectItem>
                      <SelectItem value="50k+">$50K+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label className="text-gray-300">Campaign Brief</Label>
                <Textarea
                  placeholder="Describe your campaign goals, brand message, and creative direction..."
                  className="bg-gray-800 border-gray-700 min-h-[100px]"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowCollaborationModal(false)}
                  className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setShowCollaborationModal(false);
                    toast({
                      title: "Collaboration Request Sent!",
                      description: `Your collaboration request has been sent to ${selectedCreator.name}.`,
                    });
                  }}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Send Proposal
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}