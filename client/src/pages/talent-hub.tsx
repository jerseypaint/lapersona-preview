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
import { 
  Heart, MessageCircle, Share, Bookmark, Eye, ThumbsUp, Send, X, Play,
  Camera, Video, Upload, Palette, Wand2, Zap, Crown, Target, Globe,
  TrendingUp, Award, Filter, Search, Users, Star, Plus, Settings,
  Grid, List, Calendar, MapPin, Clock, ExternalLink, ChevronRight,
  Sparkles, Gift, ArrowRight, Building, Scissors, Shirt, PaintBucket,
  Mic, Radio, Coffee, Flame, DollarSign, ShoppingBag, Monitor, Wifi,
  CreditCard, Repeat, Tag, Package, Timer, CheckCircle, AlertCircle,
  Bot, Trophy, Coins, Handshake, Briefcase, GraduationCap, Lightbulb,
  Rocket, BarChart3, TrendingDown, Megaphone, Headphones, Music,
  Phone, VideoIcon, FileText, Download, Upload as UploadIcon,
  BookOpen, MessageSquare, Shield, Verified, PlusCircle, MinusCircle,
  Edit, Trash2, Share2, Copy, Link, QrCode, Smartphone, Tablet,
  Laptop, Wifi as WifiIcon, Signal, Battery, Volume2, VolumeX,
  Maximize2, Minimize2, RefreshCw, RotateCcw, Archive, FolderOpen,
  Hash, AtSign, UserPlus, UserMinus, UserCheck, Bell, BellOff,
  Lock, Unlock, Key, Mail, MailOpen, Image, FileImage, Film,
  FileVideo, Folder, File, Save, Printer, ScanLine, Code,
  Terminal, Database, Server, Cloud, CloudUpload, CloudDownload,
  MoreHorizontal
} from 'lucide-react';

// Enhanced interfaces with more detailed properties
interface TalentProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  location: string;
  specialty: string;
  verified: boolean;
  followers: number;
  following: number;
  posts: number;
  rating: number;
  bio: string;
  skills: string[];
  joinedDate: string;
  portfolioUrl?: string;
  instagramUrl?: string;
  level: 'Emerging' | 'Rising' | 'Established' | 'Elite' | 'Legend';
  badges: string[];
  completedProjects: number;
  responseTime: string;
  languages: string[];
  timezone: string;
  availability: 'Available' | 'Busy' | 'Booked';
  hourlyRate?: number;
  totalEarnings: number;
  successRate: number;
  repeatClients: number;
  certifications: string[];
  education: string[];
  awards: string[];
  socialLinks: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
    tiktok?: string;
    youtube?: string;
  };
}

interface TalentPost {
  id: string;
  authorId: string;
  author: TalentProfile;
  type: 'design' | 'outfit' | 'edit' | 'sketch' | 'video' | 'tutorial' | 'live' | 'challenge' | 'review';
  title: string;
  description: string;
  images: string[];
  video?: string;
  tags: string[];
  likes: number;
  comments: number;
  shares: number;
  views: number;
  saves: number;
  timeAgo: string;
  featured: boolean;
  trending: boolean;
  collaboration?: {
    lookingFor: string[];
    budget?: string;
    timeline: string;
    skills: string[];
    level: string;
    remote: boolean;
  };
  challenge?: {
    title: string;
    prize: string;
    deadline: string;
    participants: number;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
    sponsor?: string;
  };
  tutorial?: {
    duration: string;
    difficulty: string;
    tools: string[];
    materials: string[];
    steps: number;
  };
  liveSession?: {
    scheduledTime: string;
    duration: string;
    maxParticipants: number;
    currentParticipants: number;
    price: number;
    category: string;
  };
  metrics: {
    engagementRate: number;
    completionRate?: number;
    shareability: number;
    trendScore: number;
  };
}

interface TalentService {
  id: string;
  creatorId: string;
  creator: TalentProfile;
  title: string;
  description: string;
  category: string;
  type: 'sell' | 'barter' | 'subscription' | 'course' | 'mentorship';
  price?: number;
  subscriptionPrice?: {
    monthly: number;
    yearly: number;
  };
  barterFor?: string[];
  deliveryTime: string;
  images: string[];
  tags: string[];
  rating: number;
  reviews: number;
  completed: number;
  featured: boolean;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  includes: string[];
  requirements: string[];
  revisions: number;
  guarantee: string;
  portfolio: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

interface Mentorship {
  id: string;
  mentorId: string;
  mentor: TalentProfile;
  title: string;
  description: string;
  specialties: string[];
  sessionTypes: ('1-on-1' | 'group' | 'workshop' | 'portfolio-review')[];
  pricing: {
    perHour: number;
    packageDeals: Array<{
      sessions: number;
      price: number;
      discount: number;
    }>;
  };
  availability: string[];
  experience: string;
  successStories: number;
  languages: string[];
  certifications: string[];
  testimonials: Array<{
    client: string;
    rating: number;
    text: string;
    date: string;
  }>;
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  sponsor: string;
  category: string;
  prize: {
    first: string;
    second: string;
    third: string;
    honorableMentions: string;
  };
  deadline: string;
  requirements: string[];
  judgesCriteria: string[];
  participants: number;
  maxParticipants: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  tags: string[];
  featured: boolean;
  status: 'upcoming' | 'active' | 'judging' | 'completed';
  startDate: string;
  submissionFormat: string[];
  judges: Array<{
    name: string;
    title: string;
    company: string;
    avatar: string;
  }>;
  winners?: Array<{
    position: number;
    participant: string;
    submission: string;
    prize: string;
  }>;
}

export default function TalentHub() {
  const [activeTab, setActiveTab] = useState('explore');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showLiveModal, setShowLiveModal] = useState(false);
  const [showMentorshipModal, setShowMentorshipModal] = useState(false);
  const [showMarketplaceModal, setShowMarketplaceModal] = useState(false);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [showNetworkingModal, setShowNetworkingModal] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [marketplaceView, setMarketplaceView] = useState('all');
  const [isLive, setIsLive] = useState(false);
  const [liveViewers, setLiveViewers] = useState(0);
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [sortBy, setSortBy] = useState('trending');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [onlineCreators, setOnlineCreators] = useState(2847);
  const [activeCollabs, setActiveCollabs] = useState(156);
  const [realtimeEarnings, setRealtimeEarnings] = useState(45679);
  
  const { toast } = useToast();

  // Real-time simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineCreators(prev => prev + Math.floor(Math.random() * 20) - 10);
      setActiveCollabs(prev => prev + Math.floor(Math.random() * 5) - 2);
      setRealtimeEarnings(prev => prev + Math.floor(Math.random() * 100));
      setLiveViewers(prev => prev + Math.floor(Math.random() * 50) - 25);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Enhanced mock data with more comprehensive details
  const enhancedTalentPosts: TalentPost[] = [
    {
      id: '1',
      authorId: 'maya_designs',
      author: {
        id: 'maya_designs',
        name: 'Maya Rodriguez',
        username: '@maya_designs',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
        location: 'Los Angeles, CA',
        specialty: 'Sustainable Fashion Designer',
        verified: true,
        followers: 24789,
        following: 1456,
        posts: 234,
        rating: 4.9,
        bio: 'Creating conscious fashion for the next generation. Sustainable materials, ethical production, zero-waste design philosophy.',
        skills: ['Sustainable Design', 'Pattern Making', 'Eco Materials', 'Zero Waste', 'Upcycling', 'Circular Fashion'],
        joinedDate: '2022-03-15',
        portfolioUrl: 'mayadesigns.com',
        instagramUrl: '@maya_designs',
        level: 'Elite',
        badges: ['Eco Warrior', 'Innovation Pioneer', 'Top Seller', 'Community Leader'],
        completedProjects: 189,
        responseTime: '< 2 hours',
        languages: ['English', 'Spanish'],
        timezone: 'PST',
        availability: 'Available',
        hourlyRate: 125,
        totalEarnings: 89450,
        successRate: 98,
        repeatClients: 67,
        certifications: ['Sustainable Design Certificate', 'Zero Waste Pattern Making'],
        education: ['Parsons School of Design', 'Central Saint Martins'],
        awards: ['Young Designer of the Year 2023', 'Sustainable Fashion Award'],
        socialLinks: {
          instagram: '@maya_designs',
          linkedin: 'maya-rodriguez-design',
          youtube: 'MayaDesignsStudio'
        }
      },
      type: 'design',
      title: 'Revolutionary Zero-Waste Collection: "Future Heritage"',
      description: 'Presenting my latest sustainable fashion collection that achieves 100% zero-waste through innovative pattern-making techniques. Each piece tells a story of environmental consciousness while maintaining high-fashion aesthetics. This collection bridges traditional craftsmanship with cutting-edge sustainable technology.',
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=500&fit=crop'
      ],
      tags: ['Sustainable', 'ZeroWaste', 'Innovation', 'EcoFashion', 'FutureHeritage', 'Conscious', 'Ethical'],
      likes: 3247,
      comments: 234,
      shares: 567,
      views: 18924,
      saves: 1289,
      timeAgo: '2 hours ago',
      featured: true,
      trending: true,
      collaboration: {
        lookingFor: ['Sustainable Fabric Suppliers', 'Pattern Makers', 'Eco-conscious Investors', 'Marketing Specialists'],
        budget: '$15,000 - $50,000',
        timeline: '6-8 months',
        skills: ['Supply Chain Management', 'Sustainable Materials', 'Marketing', 'Investment'],
        level: 'Intermediate to Advanced',
        remote: true
      },
      metrics: {
        engagementRate: 12.5,
        shareability: 89,
        trendScore: 94
      }
    },
    {
      id: '2',
      authorId: 'alex_styling',
      author: {
        id: 'alex_styling',
        name: 'Alex Chen',
        username: '@alex_styling',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        location: 'New York, NY',
        specialty: 'Editorial Stylist & Creative Director',
        verified: true,
        followers: 18700,
        following: 2890,
        posts: 456,
        rating: 4.9,
        bio: 'Editorial stylist working with Vogue, Harper\'s Bazaar, and luxury brands. Specializing in avant-garde conceptual styling and brand creative direction.',
        skills: ['Editorial Styling', 'Creative Direction', 'Color Theory', 'Trend Forecasting', 'Brand Consulting', 'Art Direction'],
        joinedDate: '2021-11-08',
        instagramUrl: '@alex_styling',
        level: 'Legend',
        badges: ['Vogue Contributor', 'Creative Genius', 'Trendsetter', 'Industry Expert'],
        completedProjects: 345,
        responseTime: '< 1 hour',
        languages: ['English', 'Mandarin', 'French'],
        timezone: 'EST',
        availability: 'Busy',
        hourlyRate: 250,
        totalEarnings: 234500,
        successRate: 99,
        repeatClients: 145,
        certifications: ['Fashion Styling Certificate', 'Creative Direction Diploma'],
        education: ['Fashion Institute of Technology', 'Parsons School of Design'],
        awards: ['Stylist of the Year 2023', 'Creative Excellence Award'],
        socialLinks: {
          instagram: '@alex_styling',
          linkedin: 'alex-chen-styling',
          twitter: 'alexstyling'
        }
      },
      type: 'tutorial',
      title: 'Master Class: Editorial Styling Secrets - "From Concept to Cover"',
      description: 'Join me for an exclusive behind-the-scenes look at creating iconic fashion editorials. Learn my signature techniques for conceptual styling, working with photographers, and creating narratives through fashion. This comprehensive tutorial covers everything from mood boarding to final execution.',
      images: [
        'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1524863479829-916d8e77f114?w=400&h=600&fit=crop'
      ],
      video: 'editorial_masterclass.mp4',
      tags: ['Editorial', 'Masterclass', 'Styling', 'Vogue', 'Professional', 'Advanced', 'Creative'],
      likes: 5634,
      comments: 678,
      shares: 1234,
      views: 34567,
      saves: 2890,
      timeAgo: '5 hours ago',
      featured: true,
      trending: true,
      tutorial: {
        duration: '2 hours 45 minutes',
        difficulty: 'Advanced',
        tools: ['Mood Boards', 'Styling Kit', 'Professional Camera', 'Lighting Equipment'],
        materials: ['Designer Pieces', 'Props', 'Accessories', 'Makeup'],
        steps: 12
      },
      collaboration: {
        lookingFor: ['Fashion Photographers', 'Makeup Artists', 'Set Designers', 'Hair Stylists'],
        timeline: 'Immediate - Ongoing',
        skills: ['Photography', 'Makeup Artistry', 'Set Design', 'Hair Styling'],
        level: 'Professional',
        remote: false
      },
      metrics: {
        engagementRate: 16.7,
        completionRate: 87,
        shareability: 94,
        trendScore: 97
      }
    },
    {
      id: '3',
      authorId: 'sarah_tech',
      author: {
        id: 'sarah_tech',
        name: 'Sarah Kim',
        username: '@sarah_tech',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        location: 'Seoul, Korea',
        specialty: 'Fashion Tech Innovator',
        verified: true,
        followers: 12400,
        following: 1890,
        posts: 167,
        rating: 4.8,
        bio: 'Pioneering the intersection of fashion and technology. Creating wearable tech that enhances human connection and sustainable living.',
        skills: ['Wearable Tech', '3D Printing', 'Smart Fabrics', 'IoT Fashion', 'AR/VR', 'Sustainable Tech'],
        joinedDate: '2023-01-20',
        level: 'Rising',
        badges: ['Tech Pioneer', 'Innovation Award', 'Future Fashion'],
        completedProjects: 89,
        responseTime: '< 4 hours',
        languages: ['Korean', 'English', 'Japanese'],
        timezone: 'KST',
        availability: 'Available',
        hourlyRate: 180,
        totalEarnings: 67890,
        successRate: 95,
        repeatClients: 34,
        certifications: ['MIT Fashion Tech Certificate', 'IoT Development'],
        education: ['Seoul National University', 'MIT Media Lab'],
        awards: ['Young Innovator Award 2024'],
        socialLinks: {
          instagram: '@sarah_tech',
          linkedin: 'sarah-kim-fashiontech',
          youtube: 'SarahTechFashion'
        }
      },
      type: 'live',
      title: 'LIVE: Building Smart Fabrics - Interactive Workshop',
      description: 'Join me live as I demonstrate how to create color-changing smart fabrics using conductive threads and micro-LEDs. This hands-on workshop will cover the complete process from design to wearable prototype. Bring your questions!',
      images: ['https://images.unsplash.com/photo-1566479179817-02e019cd5b8e?w=400&h=600&fit=crop'],
      video: 'smart_fabric_live.mp4',
      tags: ['FashionTech', 'SmartFabrics', 'Live', 'Workshop', 'Interactive', 'Innovation', 'Wearable'],
      likes: 1892,
      comments: 456,
      shares: 234,
      views: 8765,
      saves: 678,
      timeAgo: '1 hour ago',
      featured: true,
      trending: false,
      liveSession: {
        scheduledTime: '2024-03-15 14:00 KST',
        duration: '90 minutes',
        maxParticipants: 50,
        currentParticipants: 34,
        price: 89,
        category: 'Fashion Tech Workshop'
      },
      collaboration: {
        lookingFor: ['Electronics Engineers', 'Fashion Designers', 'Investors', 'Tech Partners'],
        budget: '$10,000 - $50,000',
        timeline: '3-6 months',
        skills: ['Electronics', 'Programming', 'Fashion Design', 'Investment'],
        level: 'Intermediate to Advanced',
        remote: true
      },
      metrics: {
        engagementRate: 21.3,
        completionRate: 92,
        shareability: 78,
        trendScore: 85
      }
    },
    {
      id: '4',
      authorId: 'carlos_street',
      author: {
        id: 'carlos_street',
        name: 'Carlos Martinez',
        username: '@carlos_street',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
        location: 'Mexico City, Mexico',
        specialty: 'Street Style Photographer & Content Creator',
        verified: true,
        followers: 28900,
        following: 3456,
        posts: 789,
        rating: 4.9,
        bio: 'Capturing authentic street style globally. Specialized in cultural fashion fusion and brand storytelling through photography.',
        skills: ['Street Photography', 'Fashion Photography', 'Photo Editing', 'Brand Content', 'Cultural Storytelling'],
        joinedDate: '2020-08-12',
        portfolioUrl: 'carlosstreet.photo',
        level: 'Established',
        badges: ['Street Style Expert', 'Cultural Ambassador', 'Top Photographer', 'Brand Partner'],
        completedProjects: 567,
        responseTime: '< 3 hours',
        languages: ['Spanish', 'English', 'Portuguese'],
        timezone: 'CST',
        availability: 'Available',
        hourlyRate: 95,
        totalEarnings: 123450,
        successRate: 97,
        repeatClients: 234,
        certifications: ['Professional Photography', 'Digital Marketing'],
        education: ['Centro de Estudios Cinematográficos'],
        awards: ['Street Photography Award 2023'],
        socialLinks: {
          instagram: '@carlos_street',
          twitter: 'carlosstreetmx',
          linkedin: 'carlos-martinez-photo'
        }
      },
      type: 'challenge',
      title: 'Global Street Style Challenge: "Cultural Fusion Fashion"',
      description: 'Calling all street style enthusiasts! Join our global challenge to capture how traditional cultural elements are being reimagined in modern street fashion. Show us your city\'s unique style story.',
      images: [
        'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1544966503-7cc5ac882d5c?w=400&h=600&fit=crop'
      ],
      tags: ['StreetStyle', 'Challenge', 'Cultural', 'Global', 'Photography', 'Fashion', 'Diversity'],
      likes: 4567,
      comments: 890,
      shares: 1234,
      views: 23456,
      saves: 1567,
      timeAgo: '12 hours ago',
      featured: true,
      trending: true,
      challenge: {
        title: 'Cultural Fusion Fashion',
        prize: '$5,000 + Feature in Digital Magazine',
        deadline: '2024-04-15',
        participants: 2847,
        difficulty: 'Intermediate',
        sponsor: 'Global Fashion Council'
      },
      metrics: {
        engagementRate: 19.5,
        shareability: 92,
        trendScore: 88
      }
    }
  ];

  const activeChallenges: Challenge[] = [
    {
      id: '1',
      title: 'Sustainable Future Fashion',
      description: 'Design clothing for 2030 using only sustainable materials and zero-waste techniques',
      sponsor: 'EcoFashion Alliance',
      category: 'Sustainable Design',
      prize: {
        first: '$10,000 + Mentorship',
        second: '$5,000 + Publication',
        third: '$2,500 + Feature',
        honorableMentions: '$500 each'
      },
      deadline: '2024-05-15',
      requirements: ['Sustainable materials only', 'Zero-waste pattern', 'Technical drawings', 'Sustainability report'],
      judgesCriteria: ['Innovation', 'Sustainability', 'Aesthetics', 'Feasibility'],
      participants: 1847,
      maxParticipants: 2000,
      difficulty: 'Advanced',
      tags: ['Sustainable', 'Innovation', 'Future', 'ZeroWaste'],
      featured: true,
      status: 'active',
      startDate: '2024-03-01',
      submissionFormat: ['Technical drawings', 'Photos', 'Video presentation', 'Written report'],
      judges: [
        { name: 'Stella McCartney', title: 'Creative Director', company: 'Stella McCartney', avatar: '/api/placeholder/100/100' },
        { name: 'Livia Firth', title: 'Founder', company: 'Eco-Age', avatar: '/api/placeholder/100/100' },
        { name: 'Gabriela Hearst', title: 'Creative Director', company: 'Chloé', avatar: '/api/placeholder/100/100' }
      ]
    },
    {
      id: '2',
      title: 'AR Fashion Experience',
      description: 'Create an augmented reality fashion experience that transforms how we shop and style',
      sponsor: 'TechFashion Labs',
      category: 'Fashion Tech',
      prize: {
        first: '$15,000 + Incubator Program',
        second: '$7,500 + Tech Partnership',
        third: '$3,000 + Mentorship',
        honorableMentions: '$1,000 each'
      },
      deadline: '2024-04-20',
      requirements: ['Working AR prototype', 'User testing results', 'Business plan', 'Demo video'],
      judgesCriteria: ['Technical Innovation', 'User Experience', 'Market Potential', 'Design Quality'],
      participants: 567,
      maxParticipants: 500,
      difficulty: 'Expert',
      tags: ['AR', 'Technology', 'Innovation', 'Digital'],
      featured: true,
      status: 'active',
      startDate: '2024-02-15',
      submissionFormat: ['Working prototype', 'Demo video', 'Technical documentation', 'Business presentation'],
      judges: [
        { name: 'Rebecca Minkoff', title: 'Designer & Tech Innovator', company: 'Rebecca Minkoff', avatar: '/api/placeholder/100/100' },
        { name: 'John Hanke', title: 'CEO', company: 'Niantic', avatar: '/api/placeholder/100/100' }
      ]
    }
  ];

  const mentorshipPrograms: Mentorship[] = [
    {
      id: '1',
      mentorId: 'maya_designs',
      mentor: enhancedTalentPosts[0].author,
      title: 'Sustainable Fashion Design Mentorship',
      description: 'Learn the complete process of sustainable fashion design from concept to production',
      specialties: ['Sustainable Design', 'Zero-waste Pattern Making', 'Eco-friendly Materials', 'Circular Fashion'],
      sessionTypes: ['1-on-1', 'portfolio-review', 'workshop'],
      pricing: {
        perHour: 150,
        packageDeals: [
          { sessions: 4, price: 500, discount: 17 },
          { sessions: 8, price: 900, discount: 25 },
          { sessions: 12, price: 1200, discount: 33 }
        ]
      },
      availability: ['Monday 2-6 PM PST', 'Wednesday 10 AM-2 PM PST', 'Friday 1-5 PM PST'],
      experience: '8+ years in sustainable fashion, worked with major eco-brands',
      successStories: 89,
      languages: ['English', 'Spanish'],
      certifications: ['Sustainable Design Certificate', 'Zero Waste Pattern Making'],
      testimonials: [
        {
          client: 'Emma Thompson',
          rating: 5,
          text: 'Maya completely transformed my approach to sustainable design. Her guidance helped me launch my eco-fashion brand.',
          date: '2024-02-15'
        },
        {
          client: 'David Park',
          rating: 5,
          text: 'Incredible mentor! Maya\'s expertise in zero-waste techniques saved my collection and the environment.',
          date: '2024-01-20'
        }
      ]
    }
  ];

  const categories = [
    { id: 'all', label: 'All Talent', icon: Globe, count: 12847 },
    { id: 'design', label: 'Fashion Design', icon: Palette, count: 3456 },
    { id: 'styling', label: 'Styling', icon: Shirt, count: 2890 },
    { id: 'photography', label: 'Photography', icon: Camera, count: 2234 },
    { id: 'illustration', label: 'Illustration', icon: PaintBucket, count: 1567 },
    { id: 'tech', label: 'Fashion Tech', icon: Zap, count: 890 },
    { id: 'crafts', label: 'Crafts & Making', icon: Scissors, count: 1234 },
    { id: 'marketing', label: 'Marketing', icon: Megaphone, count: 987 },
    { id: 'consulting', label: 'Consulting', icon: Briefcase, count: 654 }
  ];

  const TalentCard = ({ post }: { post: TalentPost }) => (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer bg-white border-2 border-gray-200 hover:border-black">
      <div className="relative">
        <div className="aspect-square overflow-hidden">
          <img 
            src={post.images[0]} 
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Enhanced overlay badges */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {post.type === 'video' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-black/90 rounded-full p-4 group-hover:scale-110 transition-transform">
                <Play className="h-8 w-8 text-white ml-1" />
              </div>
            </div>
          )}

          {post.type === 'live' && (
            <div className="absolute top-3 left-3">
              <Badge className="bg-red-500 text-white animate-pulse">
                <Radio className="h-3 w-3 mr-1" />
                LIVE
              </Badge>
            </div>
          )}

          {post.featured && (
            <div className="absolute top-3 right-3">
              <Badge className="bg-yellow-500 text-black">
                <Crown className="h-3 w-3 mr-1" />
                Featured
              </Badge>
            </div>
          )}

          {post.trending && (
            <div className="absolute top-12 right-3">
              <Badge className="bg-green-500 text-white">
                <TrendingUp className="h-3 w-3 mr-1" />
                Trending
              </Badge>
            </div>
          )}

          {/* Enhanced interaction overlay */}
          <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center space-x-3 text-sm">
                  <span className="flex items-center">
                    <Eye className="h-3 w-3 mr-1" />
                    {post.views.toLocaleString()}
                  </span>
                  <span className="flex items-center">
                    <Heart className="h-3 w-3 mr-1" />
                    {post.likes.toLocaleString()}
                  </span>
                  <span className="flex items-center">
                    <MessageCircle className="h-3 w-3 mr-1" />
                    {post.comments}
                  </span>
                </div>
                {post.metrics && (
                  <div className="text-xs">
                    Engagement: {post.metrics.engagementRate}%
                  </div>
                )}
              </div>
              <div className="flex space-x-2">
                <Button size="sm" variant="secondary" className="text-black">
                  <Heart className="h-3 w-3" />
                </Button>
                <Button size="sm" variant="secondary" className="text-black">
                  <Bookmark className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>

          <div className="absolute bottom-3 left-3">
            <Badge className={`
              ${post.type === 'design' ? 'bg-purple-600' : ''}
              ${post.type === 'outfit' ? 'bg-blue-600' : ''}
              ${post.type === 'tutorial' ? 'bg-green-600' : ''}
              ${post.type === 'live' ? 'bg-red-600' : ''}
              ${post.type === 'challenge' ? 'bg-orange-600' : ''}
              ${post.type === 'review' ? 'bg-pink-600' : ''}
              text-white
            `}>
              {post.type.toUpperCase()}
            </Badge>
          </div>
        </div>
      </div>

      <CardContent className="p-4">
        {/* Enhanced creator info */}
        <div className="flex items-center gap-3 mb-3">
          <div className="relative">
            <img 
              src={post.author.avatar} 
              alt={post.author.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
            />
            {post.author.availability === 'Available' && (
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-black truncate">
                {post.author.name}
              </h4>
              {post.author.verified && (
                <div className="bg-blue-500 rounded-full p-0.5">
                  <Star className="h-3 w-3 text-white fill-current" />
                </div>
              )}
              <Badge variant="outline" className="text-xs border-black text-black">
                {post.author.level}
              </Badge>
            </div>
            <p className="text-sm text-black mb-1">
              {post.author.specialty}
            </p>
            <div className="flex items-center space-x-3 text-xs text-gray-600">
              <span className="flex items-center">
                <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                {post.author.rating}
              </span>
              <span>{post.author.completedProjects} projects</span>
              {post.author.hourlyRate && (
                <span>${post.author.hourlyRate}/hr</span>
              )}
            </div>
          </div>
          <Button variant="outline" size="sm" className="border-black text-black hover:bg-black hover:text-white">
            {post.author.availability === 'Available' ? 'Follow' : 'Notify'}
          </Button>
        </div>

        {/* Enhanced content info */}
        <h3 className="font-medium text-black mb-2 line-clamp-2">
          {post.title}
        </h3>

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {post.description}
        </p>

        {/* Enhanced badges and tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {post.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs border-black text-black hover:bg-black hover:text-white cursor-pointer">
              #{tag}
            </Badge>
          ))}
        </div>

        {/* Special sections for different content types */}
        {post.tutorial && (
          <div className="bg-green-50 rounded-lg p-3 mb-3 border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <GraduationCap className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-900">Tutorial Details</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-green-700">
              <span>Duration: {post.tutorial.duration}</span>
              <span>Difficulty: {post.tutorial.difficulty}</span>
              <span>Steps: {post.tutorial.steps}</span>
              <span>Tools: {post.tutorial.tools.length}</span>
            </div>
          </div>
        )}

        {post.liveSession && (
          <div className="bg-red-50 rounded-lg p-3 mb-3 border border-red-200">
            <div className="flex items-center gap-2 mb-2">
              <Radio className="h-4 w-4 text-red-600" />
              <span className="text-sm font-medium text-red-900">Live Session</span>
            </div>
            <div className="space-y-1 text-xs text-red-700">
              <div className="flex justify-between">
                <span>Price: ${post.liveSession.price}</span>
                <span>Duration: {post.liveSession.duration}</span>
              </div>
              <div className="flex justify-between">
                <span>Participants: {post.liveSession.currentParticipants}/{post.liveSession.maxParticipants}</span>
                <Button size="sm" className="bg-red-500 text-white h-6 text-xs">
                  Join Live
                </Button>
              </div>
            </div>
          </div>
        )}

        {post.challenge && (
          <div className="bg-orange-50 rounded-lg p-3 mb-3 border border-orange-200">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="h-4 w-4 text-orange-600" />
              <span className="text-sm font-medium text-orange-900">Challenge</span>
            </div>
            <div className="space-y-1 text-xs text-orange-700">
              <div className="flex justify-between">
                <span>Prize: {post.challenge.prize}</span>
                <span>Difficulty: {post.challenge.difficulty}</span>
              </div>
              <div className="flex justify-between">
                <span>Participants: {post.challenge.participants.toLocaleString()}</span>
                <span>Deadline: {post.challenge.deadline}</span>
              </div>
            </div>
          </div>
        )}

        {post.collaboration && (
          <div className="bg-blue-50 rounded-lg p-3 mb-3 border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <Handshake className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Open for Collaboration</span>
            </div>
            <div className="space-y-1 text-xs text-blue-700">
              <p>Looking for: {post.collaboration.lookingFor.slice(0, 2).join(', ')}</p>
              {post.collaboration.budget && (
                <p>Budget: {post.collaboration.budget}</p>
              )}
              <div className="flex justify-between items-center">
                <span>{post.collaboration.remote ? 'Remote OK' : 'On-site'}</span>
                <Button size="sm" variant="outline" className="h-6 text-xs border-blue-600 text-blue-600">
                  Apply
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced interaction buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
              <Heart className="h-4 w-4" />
              <span>{post.likes.toLocaleString()}</span>
            </button>
            <button className="flex items-center gap-1 hover:text-blue-500 transition-colors">
              <MessageCircle className="h-4 w-4" />
              <span>{post.comments}</span>
            </button>
            <button className="flex items-center gap-1 hover:text-green-500 transition-colors">
              <Share2 className="h-4 w-4" />
              <span>{post.shares}</span>
            </button>
            <button className="flex items-center gap-1 hover:text-yellow-500 transition-colors">
              <Bookmark className="h-4 w-4" />
              <span>{post.saves}</span>
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" className="border-black text-black hover:bg-black hover:text-white">
              View
            </Button>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Enhanced Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                  Global Talent Hub
                </h1>
                <p className="text-lg text-black">Connect with fashion creators, collaborate on projects, and monetize your skills</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Dialog open={showAnalyticsModal} onOpenChange={setShowAnalyticsModal}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Analytics
                    </Button>
                  </DialogTrigger>
                </Dialog>

                <Dialog open={showNetworkingModal} onOpenChange={setShowNetworkingModal}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white">
                      <Users className="h-4 w-4 mr-2" />
                      Network
                    </Button>
                  </DialogTrigger>
                </Dialog>

                <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
                  <DialogTrigger asChild>
                    <Button className="bg-black text-white hover:bg-gray-800">
                      <Plus className="h-4 w-4 mr-2" />
                      Create Content
                    </Button>
                  </DialogTrigger>
                </Dialog>
              </div>
            </div>

            {/* Real-time Stats Bar */}
            <Card className="mb-6 bg-gradient-to-r from-blue-100 to-purple-100 border-2 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-8">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                      <span className="text-sm font-medium text-black">{onlineCreators.toLocaleString()} Creators Online</span>
                    </div>
                    <div className="flex items-center">
                      <Handshake className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{activeCollabs} Active Collaborations</span>
                    </div>
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">${realtimeEarnings.toLocaleString()} Earned Today</span>
                    </div>
                    <div className="flex items-center">
                      <Trophy className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{activeChallenges.length} Active Challenges</span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="border-black text-black">
                    View Live Dashboard
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="grid w-full max-w-4xl grid-cols-7 bg-white border-2 border-gray-200">
                <TabsTrigger value="explore" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Globe className="h-4 w-4 mr-2" />
                  Explore
                </TabsTrigger>
                <TabsTrigger value="marketplace" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Marketplace
                </TabsTrigger>
                <TabsTrigger value="challenges" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Trophy className="h-4 w-4 mr-2" />
                  Challenges
                </TabsTrigger>
                <TabsTrigger value="mentorship" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <GraduationCap className="h-4 w-4 mr-2" />
                  Mentorship
                </TabsTrigger>
                <TabsTrigger value="live" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Radio className="h-4 w-4 mr-2" />
                  Live
                </TabsTrigger>
                <TabsTrigger value="collaborate" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Handshake className="h-4 w-4 mr-2" />
                  Collaborate
                </TabsTrigger>
                <TabsTrigger value="leaderboard" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Award className="h-4 w-4 mr-2" />
                  Rankings
                </TabsTrigger>
              </TabsList>
              
              <div className="flex items-center space-x-3">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40 border-black">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="trending">Trending</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="earnings">Top Earning</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" size="sm" className="border-black text-black" onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}>
                  {viewMode === 'grid' ? <List className="h-4 w-4" /> : <Grid className="h-4 w-4" />}
                </Button>

                <Button variant="outline" size="sm" className="border-black text-black">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Explore Tab */}
            <TabsContent value="explore" className="space-y-6">
              <div className="grid lg:grid-cols-4 gap-6">
                {/* Categories Sidebar */}
                <div className="space-y-6">
                  <Card className="border-2 border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-black">Categories</CardTitle>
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
                                ? 'bg-black text-white'
                                : 'hover:bg-gray-100 text-black'
                            }`}
                          >
                            <div className="flex items-center">
                              <IconComponent className="h-4 w-4 mr-3" />
                              {category.label}
                            </div>
                            <Badge variant="outline" className={`text-xs ${
                              selectedCategory === category.id ? 'border-white text-white' : 'border-black text-black'
                            }`}>
                              {category.count.toLocaleString()}
                            </Badge>
                          </button>
                        );
                      })}
                    </CardContent>
                  </Card>

                  {/* Trending Tags */}
                  <Card className="border-2 border-gray-200">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <TrendingUp className="h-5 w-5 mr-2 text-green-500" />
                        Trending Tags
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {['#SustainableFashion', '#FashionTech', '#Upcycling', '#StreetStyle', '#Editorial', '#ZeroWaste', '#SmartFabrics', '#Cultural'].map((tag) => (
                          <Badge key={tag} variant="outline" className="cursor-pointer border-black text-black hover:bg-black hover:text-white">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Top Creators */}
                  <Card className="border-2 border-gray-200">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <Crown className="h-5 w-5 mr-2 text-yellow-500" />
                        Top Creators This Week
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {enhancedTalentPosts.slice(0, 3).map((post, index) => (
                        <div key={post.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center justify-center w-6 h-6 rounded-full bg-black text-white text-xs font-bold">
                            {index + 1}
                          </div>
                          <img src={post.author.avatar} alt="" className="w-8 h-8 rounded-full" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-black truncate">{post.author.name}</p>
                            <p className="text-xs text-gray-600">{post.author.totalEarnings.toLocaleString()} earned</p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-3">
                  {/* Search and Filters */}
                  <div className="mb-6 space-y-4">
                    <div className="flex gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Search creators, skills, or projects..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 border-black"
                        />
                      </div>
                      <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                        <SelectTrigger className="w-40 border-black">
                          <SelectValue placeholder="Difficulty" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Levels</SelectItem>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                          <SelectItem value="expert">Expert</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Quick Filters */}
                    <div className="flex flex-wrap gap-2">
                      {['Featured', 'Live Now', 'Trending', 'Collaborating', 'Mentoring', 'Challenges', 'New'].map((filter) => (
                        <Badge key={filter} variant="outline" className="cursor-pointer border-black text-black hover:bg-black hover:text-white">
                          {filter}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Content Grid */}
                  <div className={`grid gap-6 ${viewMode === 'grid' ? 'md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                    {enhancedTalentPosts.map((post) => (
                      <TalentCard key={post.id} post={post} />
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Challenges Tab */}
            <TabsContent value="challenges" className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-black mb-4">Fashion Design Challenges</h2>
                <p className="text-lg text-black">Compete with global talent, win prizes, and gain recognition</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeChallenges.map((challenge) => (
                  <Card key={challenge.id} className={`border-2 ${challenge.featured ? 'border-yellow-500 bg-gradient-to-br from-yellow-50 to-orange-50' : 'border-gray-200'} hover:border-black transition-colors`}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-black">{challenge.title}</CardTitle>
                        {challenge.featured && (
                          <Badge className="bg-yellow-500 text-black">
                            <Crown className="h-3 w-3 mr-1" />
                            Featured
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{challenge.description}</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-black">Sponsored by:</span>
                          <span className="font-medium text-black">{challenge.sponsor}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-black">Prize Pool:</span>
                          <span className="font-medium text-green-600">{challenge.prize.first}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-black">Deadline:</span>
                          <span className="text-black">{challenge.deadline}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-black">Difficulty:</span>
                          <Badge variant="outline" className="border-black text-black">
                            {challenge.difficulty}
                          </Badge>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-black">Participants</span>
                          <span className="text-black">{challenge.participants.toLocaleString()}/{challenge.maxParticipants.toLocaleString()}</span>
                        </div>
                        <Progress value={(challenge.participants / challenge.maxParticipants) * 100} className="h-2" />
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-medium text-black">Judges</h4>
                        <div className="flex -space-x-2">
                          {challenge.judges.map((judge, index) => (
                            <img
                              key={index}
                              src={judge.avatar}
                              alt={judge.name}
                              className="w-8 h-8 rounded-full border-2 border-white"
                              title={`${judge.name} - ${judge.title}`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {challenge.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs border-black text-black">
                            #{tag}
                          </Badge>
                        ))}
                      </div>

                      <Button className="w-full bg-black text-white hover:bg-gray-800">
                        <Trophy className="h-4 w-4 mr-2" />
                        Join Challenge
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Mentorship Tab */}
            <TabsContent value="mentorship" className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-black mb-4">Fashion Mentorship Programs</h2>
                <p className="text-lg text-black">Learn from industry experts and accelerate your fashion career</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mentorshipPrograms.map((program) => (
                  <Card key={program.id} className="border-2 border-gray-200 hover:border-black transition-colors">
                    <CardHeader>
                      <div className="flex items-center space-x-3 mb-3">
                        <img src={program.mentor.avatar} alt="" className="w-12 h-12 rounded-full" />
                        <div>
                          <h3 className="font-semibold text-black">{program.mentor.name}</h3>
                          <p className="text-sm text-gray-600">{program.mentor.specialty}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                            <span className="text-xs text-gray-600">({program.testimonials.length} reviews)</span>
                          </div>
                        </div>
                      </div>
                      <CardTitle className="text-black">{program.title}</CardTitle>
                      <p className="text-sm text-gray-600">{program.description}</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-medium text-black">Specialties</h4>
                        <div className="flex flex-wrap gap-1">
                          {program.specialties.map((specialty) => (
                            <Badge key={specialty} variant="outline" className="text-xs border-black text-black">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-medium text-black">Session Types</h4>
                        <div className="flex flex-wrap gap-1">
                          {program.sessionTypes.map((type) => (
                            <Badge key={type} variant="outline" className="text-xs border-gray-400 text-gray-600">
                              {type}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-medium text-black">Pricing</h4>
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-black">Per Hour:</span>
                            <span className="font-medium text-black">${program.pricing.perHour}</span>
                          </div>
                          {program.pricing.packageDeals.map((deal, index) => (
                            <div key={index} className="flex justify-between text-sm">
                              <span className="text-black">{deal.sessions} Sessions:</span>
                              <span className="text-green-600">${deal.price} ({deal.discount}% off)</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-medium text-black">Success Stats</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <span className="text-black">{program.successStories} Success Stories</span>
                          <span className="text-black">{program.experience}</span>
                        </div>
                      </div>

                      <Button className="w-full bg-black text-white hover:bg-gray-800">
                        <GraduationCap className="h-4 w-4 mr-2" />
                        Book Session
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Enhanced Create Modal */}
            <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
              <DialogContent className="max-w-4xl">
                <DialogHeader>
                  <DialogTitle className="text-black">Create New Content</DialogTitle>
                </DialogHeader>
                
                <Tabs defaultValue="post" className="space-y-4">
                  <TabsList className="grid w-full grid-cols-5">
                    <TabsTrigger value="post">Post</TabsTrigger>
                    <TabsTrigger value="service">Service</TabsTrigger>
                    <TabsTrigger value="challenge">Challenge</TabsTrigger>
                    <TabsTrigger value="live">Live Session</TabsTrigger>
                    <TabsTrigger value="mentorship">Mentorship</TabsTrigger>
                  </TabsList>

                  <TabsContent value="post" className="space-y-4">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <Label className="text-black">Content Type</Label>
                          <Select>
                            <SelectTrigger className="border-black">
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="design">Design Showcase</SelectItem>
                              <SelectItem value="tutorial">Tutorial</SelectItem>
                              <SelectItem value="review">Review</SelectItem>
                              <SelectItem value="challenge">Challenge Entry</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <Label className="text-black">Title</Label>
                          <Input placeholder="Enter compelling title..." className="border-black" />
                        </div>
                        
                        <div>
                          <Label className="text-black">Description</Label>
                          <Textarea 
                            placeholder="Describe your content..." 
                            className="min-h-32 border-black" 
                          />
                        </div>
                        
                        <div>
                          <Label className="text-black">Tags</Label>
                          <Input placeholder="#sustainable #fashion #design" className="border-black" />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="aspect-square bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                          <div className="text-center">
                            <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                            <p className="text-sm text-black">Upload images or video</p>
                            <Button size="sm" variant="outline" className="mt-2 border-black text-black">
                              Choose Files
                            </Button>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" className="rounded" />
                            <span className="text-sm text-black">Open for collaboration</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" className="rounded" />
                            <span className="text-sm text-black">Featured content (Premium)</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" className="rounded" />
                            <span className="text-sm text-black">Enable monetization</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end space-x-3">
                      <Button variant="outline" onClick={() => setShowCreateModal(false)} className="border-black text-black">
                        Cancel
                      </Button>
                      <Button className="bg-black text-white">
                        Publish Content
                      </Button>
                    </div>
                  </TabsContent>

                  {/* Additional tab contents would go here */}
                </Tabs>
              </DialogContent>
            </Dialog>
          </Tabs>
        </div>
      </div>
    </div>
  );
}