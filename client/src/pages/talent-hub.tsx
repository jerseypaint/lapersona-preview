import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { 
  Search, Filter, Star, Users, TrendingUp, Award, Trophy, Calendar,
  MapPin, Clock, Eye, Heart, MessageCircle, Share2, Bookmark,
  Play, Camera, Video, Palette, Wand2, Crown, Target, Globe,
  User, Settings, Bell, Plus, Grid, List, ChevronRight,
  ArrowUp, ArrowDown, Zap, Gift, Building, Briefcase,
  GraduationCap, Handshake, Radio, CheckCircle, ExternalLink,
  Download, Upload, Send, Code, Layers, Scissors, Shirt,
  Monitor, Smartphone, Tablet, Mic, Headphones, Image,
  FileText, BarChart3, PieChart, LineChart, DollarSign,
  ShoppingBag, Package, Truck, Store, CreditCard, Wallet,
  Lock, Shield, Verified, AlertCircle, Info, HelpCircle,
  ThumbsUp, ThumbsDown, Flag, MoreHorizontal, X, Check,
  RefreshCw, Archive, Trash2, Edit, Copy, Link, QrCode,
  Facebook, Twitter, Instagram, Youtube, Linkedin, Mail
} from 'lucide-react';

interface TalentProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  location: string;
  specialty: string;
  verified: boolean;
  followers: number;
  rating: number;
  level: 'Emerging' | 'Rising' | 'Established' | 'Elite' | 'Legend';
  completedProjects: number;
  hourlyRate: number;
  availability: 'Available' | 'Busy' | 'Booked';
  skills: string[];
  portfolio: {
    totalProjects: number;
    featuredWorks: number;
    collaborations: number;
    awards: number;
  };
  socialMedia: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
  earnings: {
    totalEarned: number;
    thisMonth: number;
    averageProject: number;
  };
  responseTime: string;
  languages: string[];
  certifications: string[];
  workingHours: string;
  timezone: string;
}

interface TalentShowcase {
  id: string;
  creator: TalentProfile;
  title: string;
  description: string;
  category: string;
  images: string[];
  tags: string[];
  likes: number;
  views: number;
  timeAgo: string;
  featured: boolean;
  type: 'design' | 'tutorial' | 'collaboration' | 'challenge' | 'live';
  duration?: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  tools: string[];
  price?: number;
  collaborators: TalentProfile[];
  downloadCount?: number;
  isFree: boolean;
  format: 'Video' | 'Article' | 'Template' | 'Course' | 'Live Session';
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  sponsor: string;
  category: string;
  prize: string;
  deadline: string;
  participants: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  status: 'active' | 'upcoming' | 'completed';
}

interface Mentor {
  id: string;
  profile: TalentProfile;
  specialties: string[];
  experience: string;
  sessionTypes: string[];
  pricing: {
    perHour: number;
    packages: Array<{ sessions: number; price: number; discount: number }>;
  };
  testimonials: number;
  successStories: number;
}

// Enhanced mock data with comprehensive professional profiles
const mockTalentProfiles: TalentProfile[] = [
  {
    id: '1',
    name: 'Isabella Chen',
    username: '@isabelladesigns',
    avatar: '/api/placeholder/150/150',
    location: 'New York, NY',
    specialty: 'Luxury Fashion Designer',
    verified: true,
    followers: 12500,
    rating: 4.9,
    level: 'Elite',
    completedProjects: 89,
    hourlyRate: 150,
    availability: 'Available',
    skills: ['Haute Couture', 'Pattern Making', 'Textile Design', 'CAD Design', 'Trend Forecasting'],
    portfolio: {
      totalProjects: 89,
      featuredWorks: 12,
      collaborations: 23,
      awards: 8
    },
    socialMedia: {
      instagram: '@isabelladesigns',
      website: 'isabelladesigns.com',
      linkedin: 'isabella-chen-fashion'
    },
    earnings: {
      totalEarned: 245000,
      thisMonth: 18500,
      averageProject: 2750
    },
    responseTime: '< 2 hours',
    languages: ['English', 'Mandarin', 'French'],
    certifications: ['Parsons Fashion Design Certificate', 'Sustainable Design Certification'],
    workingHours: '9 AM - 6 PM EST',
    timezone: 'EST'
  },
  {
    id: '2',
    name: 'Marcus Rodriguez',
    username: '@marcusstyles',
    avatar: '/api/placeholder/150/150',
    location: 'Los Angeles, CA',
    specialty: 'Fashion Photographer',
    verified: true,
    followers: 8900,
    rating: 4.8,
    level: 'Established',
    completedProjects: 156,
    hourlyRate: 120,
    availability: 'Busy',
    skills: ['Fashion Photography', 'Studio Lighting', 'Post-Production', 'Campaign Shoots', 'Editorial'],
    portfolio: {
      totalProjects: 156,
      featuredWorks: 18,
      collaborations: 45,
      awards: 6
    },
    socialMedia: {
      instagram: '@marcusstyles',
      website: 'marcusrodriguezphoto.com',
      twitter: '@marcusphoto'
    },
    earnings: {
      totalEarned: 189000,
      thisMonth: 22000,
      averageProject: 1200
    },
    responseTime: '< 4 hours',
    languages: ['English', 'Spanish'],
    certifications: ['Adobe Certified Expert', 'Professional Photographers Association'],
    workingHours: '10 AM - 8 PM PST',
    timezone: 'PST'
  },
  {
    id: '3',
    name: 'Sophie Laurent',
    username: '@sophielaurent',
    avatar: '/api/placeholder/150/150',
    location: 'Paris, France',
    specialty: 'Pattern Designer',
    verified: true,
    followers: 15200,
    rating: 4.9,
    level: 'Elite',
    completedProjects: 203,
    hourlyRate: 180,
    availability: 'Available',
    skills: ['Pattern Making', 'Technical Drawing', 'Grading', 'Draping', 'Fit Analysis'],
    portfolio: {
      totalProjects: 203,
      featuredWorks: 25,
      collaborations: 67,
      awards: 12
    },
    socialMedia: {
      instagram: '@sophielaurent',
      website: 'laurentpatterns.com',
      linkedin: 'sophie-laurent-patterns'
    },
    earnings: {
      totalEarned: 324000,
      thisMonth: 28500,
      averageProject: 1600
    },
    responseTime: '< 3 hours',
    languages: ['French', 'English', 'Italian'],
    certifications: ['Master Pattern Maker Certificate', 'European Fashion Institute'],
    workingHours: '9 AM - 6 PM CET',
    timezone: 'CET'
  },
  {
    id: '4',
    name: 'David Kim',
    username: '@davidkimfashion',
    avatar: '/api/placeholder/150/150',
    location: 'Seoul, South Korea',
    specialty: 'Streetwear Designer',
    verified: false,
    followers: 6800,
    rating: 4.7,
    level: 'Rising',
    completedProjects: 45,
    hourlyRate: 85,
    availability: 'Available',
    skills: ['Streetwear Design', 'Graphics', 'Brand Identity', 'Urban Fashion', 'Youth Culture'],
    portfolio: {
      totalProjects: 45,
      featuredWorks: 8,
      collaborations: 18,
      awards: 3
    },
    socialMedia: {
      instagram: '@davidkimfashion',
      website: 'davidkim.design'
    },
    earnings: {
      totalEarned: 89000,
      thisMonth: 12400,
      averageProject: 1980
    },
    responseTime: '< 8 hours',
    languages: ['Korean', 'English'],
    certifications: ['Streetwear Design Specialist'],
    workingHours: '10 AM - 7 PM KST',
    timezone: 'KST'
  },
  {
    id: '5',
    name: 'Emma Thompson',
    username: '@emmastyles',
    avatar: '/api/placeholder/150/150',
    location: 'London, UK',
    specialty: 'Fashion Stylist',
    verified: true,
    followers: 11300,
    rating: 4.8,
    level: 'Established',
    completedProjects: 167,
    hourlyRate: 135,
    availability: 'Available',
    skills: ['Celebrity Styling', 'Editorial Shoots', 'Wardrobe Consulting', 'Personal Shopping', 'Trend Analysis'],
    portfolio: {
      totalProjects: 167,
      featuredWorks: 22,
      collaborations: 56,
      awards: 9
    },
    socialMedia: {
      instagram: '@emmastyles',
      website: 'emmathompsonstyles.co.uk',
      linkedin: 'emma-thompson-stylist'
    },
    earnings: {
      totalEarned: 267000,
      thisMonth: 21800,
      averageProject: 1600
    },
    responseTime: '< 4 hours',
    languages: ['English', 'French'],
    certifications: ['British Fashion Council Stylist Certificate', 'Personal Styling Institute'],
    workingHours: '8 AM - 6 PM GMT',
    timezone: 'GMT'
  },
  {
    id: '6',
    name: 'Aria Nakamura',
    username: '@arianakamura',
    avatar: '/api/placeholder/150/150',
    location: 'Tokyo, Japan',
    specialty: 'Sustainable Fashion',
    verified: true,
    followers: 9600,
    rating: 4.9,
    level: 'Elite',
    completedProjects: 78,
    hourlyRate: 165,
    availability: 'Busy',
    skills: ['Sustainable Design', 'Zero Waste Fashion', 'Eco Materials', 'Circular Fashion', 'Ethical Production'],
    portfolio: {
      totalProjects: 78,
      featuredWorks: 15,
      collaborations: 34,
      awards: 11
    },
    socialMedia: {
      instagram: '@arianakamura',
      website: 'sustainable-aria.com',
      twitter: '@ariasustainable'
    },
    earnings: {
      totalEarned: 198000,
      thisMonth: 19200,
      averageProject: 2540
    },
    responseTime: '< 5 hours',
    languages: ['Japanese', 'English'],
    certifications: ['Sustainable Fashion Certificate', 'Zero Waste Fashion Expert'],
    workingHours: '9 AM - 5 PM JST',
    timezone: 'JST'
  }
];

const mockShowcases: TalentShowcase[] = [
  {
    id: '1',
    creator: mockTalentProfiles[0],
    title: 'Sustainable Couture Collection 2025',
    description: 'Exploring eco-friendly materials in high-end fashion design with innovative techniques.',
    category: 'Sustainable Fashion',
    images: ['/api/placeholder/400/600', '/api/placeholder/400/600'],
    tags: ['sustainable', 'couture', 'innovation', 'eco-friendly'],
    likes: 1247,
    views: 8900,
    timeAgo: '2 hours ago',
    featured: true,
    type: 'design',
    difficulty: 'Expert',
    tools: ['Sustainable Materials', 'Pattern Making', 'Adobe Illustrator'],
    collaborators: [],
    isFree: false,
    format: 'Article',
    price: 150
  },
  {
    id: '2',
    creator: mockTalentProfiles[1],
    title: 'Fashion Photography Masterclass',
    description: 'Advanced lighting techniques for editorial fashion photography.',
    category: 'Photography',
    images: ['/api/placeholder/400/600'],
    tags: ['photography', 'lighting', 'editorial', 'masterclass'],
    likes: 892,
    views: 5400,
    timeAgo: '4 hours ago',
    featured: false,
    type: 'tutorial',
    difficulty: 'Advanced',
    tools: ['DSLR Camera', 'Studio Lighting', 'Lightroom'],
    collaborators: [],
    isFree: true,
    format: 'Video'
  },
  {
    id: '3',
    creator: mockTalentProfiles[2],
    title: 'Geometric Pattern Workshop',
    description: 'Creating contemporary patterns inspired by architectural forms.',
    category: 'Pattern Making',
    images: ['/api/placeholder/400/600', '/api/placeholder/400/600', '/api/placeholder/400/600'],
    tags: ['patterns', 'geometry', 'architecture', 'contemporary'],
    likes: 567,
    views: 3200,
    timeAgo: '6 hours ago',
    featured: false,
    type: 'tutorial',
    difficulty: 'Intermediate',
    tools: ['Pattern Paper', 'CAD Software', 'Drafting Tools'],
    collaborators: [],
    isFree: false,
    format: 'Course',
    price: 79
  },
  {
    id: '4',
    creator: mockTalentProfiles[3],
    title: 'Seeking Collaborators: Urban Streetwear Line',
    description: 'Looking for graphic designers and textile artists for new collection.',
    category: 'Streetwear Design',
    images: ['/api/placeholder/400/600'],
    tags: ['collaboration', 'streetwear', 'urban', 'graphics'],
    likes: 234,
    views: 1800,
    timeAgo: '8 hours ago',
    featured: false,
    type: 'collaboration',
    difficulty: 'Intermediate',
    tools: ['Graphic Design', 'Screen Printing', 'Textile Selection'],
    collaborators: [mockTalentProfiles[0]],
    isFree: true,
    format: 'Article'
  },
  {
    id: '5',
    creator: mockTalentProfiles[4],
    title: 'Celebrity Styling Portfolio Review',
    description: 'Professional styling techniques for high-profile clients and red carpet events.',
    category: 'Styling',
    images: ['/api/placeholder/400/600', '/api/placeholder/400/600'],
    tags: ['styling', 'celebrity', 'red-carpet', 'portfolio'],
    likes: 1456,
    views: 9200,
    timeAgo: '1 day ago',
    featured: true,
    type: 'design',
    difficulty: 'Expert',
    tools: ['Wardrobe Planning', 'Color Theory', 'Brand Partnerships'],
    collaborators: [],
    isFree: false,
    format: 'Article',
    price: 200
  },
  {
    id: '6',
    creator: mockTalentProfiles[5],
    title: 'Zero Waste Fashion Design Challenge',
    description: 'Innovative approaches to creating fashion with minimal environmental impact.',
    category: 'Sustainable Fashion',
    images: ['/api/placeholder/400/600'],
    tags: ['zero-waste', 'sustainable', 'innovation', 'environment'],
    likes: 892,
    views: 4700,
    timeAgo: '2 days ago',
    featured: false,
    type: 'challenge',
    difficulty: 'Advanced',
    tools: ['Sustainable Materials', 'Zero Waste Techniques', 'Lifecycle Analysis'],
    collaborators: [],
    isFree: true,
    format: 'Live Session'
  },
  {
    id: '7',
    creator: mockTalentProfiles[0],
    title: 'Haute Couture Techniques Masterclass',
    description: 'Traditional French couture methods and modern applications.',
    category: 'Haute Couture',
    images: ['/api/placeholder/400/600', '/api/placeholder/400/600'],
    tags: ['couture', 'french', 'traditional', 'luxury'],
    likes: 634,
    views: 3800,
    timeAgo: '3 days ago',
    featured: false,
    type: 'tutorial',
    difficulty: 'Expert',
    tools: ['Hand Sewing', 'Couture Techniques', 'Luxury Fabrics'],
    collaborators: [],
    isFree: false,
    format: 'Course',
    price: 250
  },
  {
    id: '8',
    creator: mockTalentProfiles[1],
    title: 'Fashion Trend Forecasting 2025',
    description: 'Data-driven insights into upcoming fashion trends and consumer behavior.',
    category: 'Trend Forecasting',
    images: ['/api/placeholder/400/600'],
    tags: ['trends', 'forecasting', 'data', 'consumer-behavior'],
    likes: 723,
    views: 5100,
    timeAgo: '4 days ago',
    featured: false,
    type: 'design',
    difficulty: 'Advanced',
    tools: ['Market Research', 'Trend Analysis', 'Consumer Insights'],
    collaborators: [],
    isFree: false,
    format: 'Article',
    price: 120
  }
];

const mockChallenges: Challenge[] = [
  {
    id: '1',
    title: 'Future of Fashion Design Challenge',
    description: 'Design a garment that represents fashion in 2030',
    sponsor: 'Vogue Innovation Lab',
    category: 'Design Innovation',
    prize: '$50,000',
    deadline: 'March 15, 2025',
    participants: 2847,
    difficulty: 'Advanced',
    status: 'active'
  },
  {
    id: '2',
    title: 'Sustainable Materials Innovation',
    description: 'Create fashion pieces using only sustainable materials',
    sponsor: 'Fashion Revolution',
    category: 'Sustainability',
    prize: '$25,000',
    deadline: 'February 28, 2025',
    participants: 1523,
    difficulty: 'Intermediate',
    status: 'active'
  },
  {
    id: '3',
    title: 'Digital Fashion Week Showcase',
    description: 'Design virtual fashion for the metaverse',
    sponsor: 'Digital Fashion Collective',
    category: 'Digital Fashion',
    prize: '$35,000',
    deadline: 'April 10, 2025',
    participants: 967,
    difficulty: 'Expert',
    status: 'upcoming'
  }
];

const mockMentors: Mentor[] = [
  {
    id: '1',
    profile: mockTalentProfiles[0],
    specialties: ['Luxury Design', 'Brand Strategy', 'Couture Techniques'],
    experience: '15+ years',
    sessionTypes: ['1-on-1', 'Portfolio Review', 'Career Guidance'],
    pricing: {
      perHour: 200,
      packages: [
        { sessions: 5, price: 900, discount: 10 },
        { sessions: 10, price: 1600, discount: 20 }
      ]
    },
    testimonials: 47,
    successStories: 23
  },
  {
    id: '2',
    profile: mockTalentProfiles[2],
    specialties: ['Pattern Making', 'Technical Design', 'CAD Software'],
    experience: '12+ years',
    sessionTypes: ['Workshop', 'Technical Review', 'Software Training'],
    pricing: {
      perHour: 180,
      packages: [
        { sessions: 5, price: 800, discount: 12 },
        { sessions: 10, price: 1440, discount: 20 }
      ]
    },
    testimonials: 34,
    successStories: 18
  }
];

export default function TalentHub() {
  const [activeTab, setActiveTab] = useState('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('trending');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [experienceLevel, setExperienceLevel] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [ratingFilter, setRatingFilter] = useState(0);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedTalent, setSelectedTalent] = useState<TalentProfile | null>(null);
  const [selectedShowcase, setSelectedShowcase] = useState<TalentShowcase | null>(null);
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedTalentForBooking, setSelectedTalentForBooking] = useState<TalentProfile | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    projectType: '',
    projectTitle: '',
    projectDescription: '',
    budget: '',
    timeline: '',
    deliverables: '',
    startDate: '',
    preferredCommunication: '',
    additionalRequirements: '',
    urgency: 'standard',
    paymentSchedule: 'milestone'
  });
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createType, setCreateType] = useState('');
  const [createStep, setCreateStep] = useState(1);
  const [createData, setCreateData] = useState({
    title: '',
    description: '',
    category: '',
    tags: [] as string[],
    budget: '',
    timeline: '',
    visibility: 'public',
    requirements: '',
    skills: [] as string[],
    experience: '',
    collaboration: false,
    images: [] as string[],
    portfolioLink: '',
    contactInfo: ''
  });
  const [isJoinChallengeModalOpen, setIsJoinChallengeModalOpen] = useState(false);
  const [selectedChallengeForJoin, setSelectedChallengeForJoin] = useState<Challenge | null>(null);
  const [joinStep, setJoinStep] = useState(1);
  const [joinData, setJoinData] = useState({
    participantName: '',
    email: '',
    portfolio: '',
    experience: '',
    motivation: '',
    designConcept: '',
    timeline: '',
    specialSkills: [] as string[],
    previousWork: '',
    teamSize: '1',
    collaborators: '',
    socialMedia: '',
    agreeToTerms: false,
    agreeToDeadlines: false,
    allowMarketing: false
  });
  const { toast } = useToast();

  const handleFollowCreator = (creatorId: string) => {
    toast({
      title: "Following Creator",
      description: "You're now following this creator and will receive updates on their latest work.",
    });
  };

  const handleJoinChallenge = (challengeId: string) => {
    toast({
      title: "Challenge Joined",
      description: "You've successfully joined the challenge. Good luck!",
    });
  };

  const handleBookMentor = (mentorId: string) => {
    toast({
      title: "Mentor Session Booked",
      description: "Your mentorship session has been scheduled. Check your calendar for details.",
    });
  };

  const handleViewTalentDetails = (talent: TalentProfile) => {
    setSelectedTalent(talent);
    setSelectedShowcase(null);
    setSelectedChallenge(null);
    setIsDetailsModalOpen(true);
  };

  const handleViewShowcaseDetails = (showcase: TalentShowcase) => {
    setSelectedShowcase(showcase);
    setSelectedTalent(null);
    setSelectedChallenge(null);
    setIsDetailsModalOpen(true);
  };

  const handleViewChallengeDetails = (challenge: Challenge) => {
    setSelectedChallenge(challenge);
    setSelectedTalent(null);
    setSelectedShowcase(null);
    setIsDetailsModalOpen(true);
  };

  const handleContactTalent = (talentId: string) => {
    toast({
      title: "Message Sent",
      description: "Your message has been sent to the talent. They'll respond within 24 hours.",
    });
  };

  const handleHireTalent = (talentId: string) => {
    toast({
      title: "Hire Request Sent",
      description: "Your hiring request has been sent. You'll receive a response soon.",
    });
  };

  const handleBookTalent = (talent: TalentProfile) => {
    setSelectedTalentForBooking(talent);
    setIsBookingModalOpen(true);
    setBookingStep(1);
    // Reset booking data
    setBookingData({
      projectType: '',
      projectTitle: '',
      projectDescription: '',
      budget: '',
      timeline: '',
      deliverables: '',
      startDate: '',
      preferredCommunication: '',
      additionalRequirements: '',
      urgency: 'standard',
      paymentSchedule: 'milestone'
    });
  };

  const handleMessageTalent = (talent: TalentProfile) => {
    toast({
      title: "Message Sent",
      description: `Your message has been sent to ${talent.name}. Expected response within ${talent.responseTime}.`,
    });
  };

  const handleBookingNext = () => {
    if (bookingStep < 4) {
      setBookingStep(bookingStep + 1);
    }
  };

  const handleBookingPrevious = () => {
    if (bookingStep > 1) {
      setBookingStep(bookingStep - 1);
    }
  };

  const handleBookingSubmit = () => {
    if (selectedTalentForBooking) {
      toast({
        title: "Booking Request Submitted",
        description: `Your booking request has been sent to ${selectedTalentForBooking.name}. They will respond within ${selectedTalentForBooking.responseTime}.`,
      });
      setIsBookingModalOpen(false);
      setBookingStep(1);
      setSelectedTalentForBooking(null);
    }
  };

  const updateBookingData = (field: string, value: string) => {
    setBookingData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateEstimatedCost = () => {
    if (!selectedTalentForBooking || !bookingData.timeline || !bookingData.budget) return 0;
    
    const timelineHours = {
      '1-3 days': 24,
      '1 week': 40,
      '2-3 weeks': 80,
      '1 month': 160,
      '2-3 months': 320,
      '3+ months': 480
    }[bookingData.timeline] || 40;

    const urgencyMultiplier = {
      'rush': 1.5,
      'urgent': 1.3,
      'standard': 1.0,
      'flexible': 0.9
    }[bookingData.urgency] || 1.0;

    return Math.round(timelineHours * selectedTalentForBooking.hourlyRate * urgencyMultiplier);
  };

  const handleCreateNew = () => {
    setIsCreateModalOpen(true);
    setCreateStep(1);
    setCreateType('');
    // Reset create data
    setCreateData({
      title: '',
      description: '',
      category: '',
      tags: [],
      budget: '',
      timeline: '',
      visibility: 'public',
      requirements: '',
      skills: [],
      experience: '',
      collaboration: false,
      images: [],
      portfolioLink: '',
      contactInfo: ''
    });
  };

  const handleCreateNext = () => {
    if (createStep < 3) {
      setCreateStep(createStep + 1);
    }
  };

  const handleCreatePrevious = () => {
    if (createStep > 1) {
      setCreateStep(createStep - 1);
    }
  };

  const handleCreateSubmit = () => {
    const typeLabels = {
      'showcase': 'Portfolio Showcase',
      'challenge': 'Fashion Challenge',
      'collaboration': 'Collaboration Request',
      'mentorship': 'Mentorship Opportunity',
      'project': 'Project Brief'
    };

    toast({
      title: "Created Successfully!",
      description: `Your ${typeLabels[createType as keyof typeof typeLabels]} "${createData.title}" has been published and is now live.`,
    });
    setIsCreateModalOpen(false);
    setCreateStep(1);
    setCreateType('');
  };

  const updateCreateData = (field: string, value: string | string[] | boolean) => {
    setCreateData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addTag = (tag: string) => {
    if (tag.trim() && !createData.tags.includes(tag.trim())) {
      updateCreateData('tags', [...createData.tags, tag.trim()]);
    }
  };

  const removeTag = (tagToRemove: string) => {
    updateCreateData('tags', createData.tags.filter(tag => tag !== tagToRemove));
  };

  const addSkill = (skill: string) => {
    if (skill.trim() && !createData.skills.includes(skill.trim())) {
      updateCreateData('skills', [...createData.skills, skill.trim()]);
    }
  };

  const removeSkill = (skillToRemove: string) => {
    updateCreateData('skills', createData.skills.filter(skill => skill !== skillToRemove));
  };

  const handleJoinChallenge = (challengeId: string) => {
    const challenge = mockChallenges.find(c => c.id === challengeId);
    if (challenge) {
      setSelectedChallengeForJoin(challenge);
      setIsJoinChallengeModalOpen(true);
      setJoinStep(1);
      // Reset join data
      setJoinData({
        participantName: '',
        email: '',
        portfolio: '',
        experience: '',
        motivation: '',
        designConcept: '',
        timeline: '',
        specialSkills: [],
        previousWork: '',
        teamSize: '1',
        collaborators: '',
        socialMedia: '',
        agreeToTerms: false,
        agreeToDeadlines: false,
        allowMarketing: false
      });
    }
  };

  const handleJoinNext = () => {
    if (joinStep < 4) {
      setJoinStep(joinStep + 1);
    }
  };

  const handleJoinPrevious = () => {
    if (joinStep > 1) {
      setJoinStep(joinStep - 1);
    }
  };

  const handleJoinSubmit = () => {
    if (selectedChallengeForJoin) {
      toast({
        title: "Challenge Registration Successful!",
        description: `You've successfully registered for "${selectedChallengeForJoin.title}". You'll receive updates and submission guidelines via email.`,
      });
      setIsJoinChallengeModalOpen(false);
      setJoinStep(1);
      setSelectedChallengeForJoin(null);
    }
  };

  const updateJoinData = (field: string, value: string | string[] | boolean) => {
    setJoinData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addSpecialSkill = (skill: string) => {
    if (skill.trim() && !joinData.specialSkills.includes(skill.trim())) {
      updateJoinData('specialSkills', [...joinData.specialSkills, skill.trim()]);
    }
  };

  const removeSpecialSkill = (skillToRemove: string) => {
    updateJoinData('specialSkills', joinData.specialSkills.filter(skill => skill !== skillToRemove));
  };

  const filteredShowcases = mockShowcases.filter(showcase => {
    const matchesSearch = showcase.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         showcase.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         showcase.creator.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || showcase.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Premium Header Section */}
      <div className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center space-y-6">
            <div className="space-y-4">
              <Badge className="bg-black text-white px-6 py-2 text-sm font-medium">
                Fashion Talent Network
              </Badge>
              <h1 className="text-5xl font-bold text-black leading-tight">
                Connect. Create. Collaborate.
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Join the world's premier fashion talent community. Discover top designers, 
                participate in global challenges, and accelerate your career with expert mentorship.
              </p>
            </div>

            {/* Key Statistics */}
            <div className="flex items-center justify-center gap-12 pt-8">
              {[
                { label: 'Talented Creators', value: '50K+', icon: Users },
                { label: 'Active Challenges', value: '150+', icon: Trophy },
                { label: 'Mentorship Hours', value: '10K+', icon: GraduationCap },
                { label: 'Success Stories', value: '500+', icon: Star }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className="h-8 w-8 text-black" />
                  </div>
                  <div className="text-2xl font-bold text-black">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <div className="flex items-center justify-between">
            <TabsList className="grid w-auto grid-cols-6 bg-gray-50 p-1">
              <TabsTrigger 
                value="discover" 
                className="px-4 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                Discover Talent
              </TabsTrigger>
              <TabsTrigger 
                value="challenges" 
                className="px-4 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                Challenges
              </TabsTrigger>
              <TabsTrigger 
                value="mentorship" 
                className="px-4 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                Mentorship
              </TabsTrigger>
              <TabsTrigger 
                value="network" 
                className="px-4 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                Network
              </TabsTrigger>
              <TabsTrigger 
                value="portfolio" 
                className="px-4 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                Portfolio Manager
              </TabsTrigger>
              <TabsTrigger 
                value="analytics" 
                className="px-4 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                Analytics Hub
              </TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="border-black text-black hover:bg-black hover:text-white">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              <Button size="sm" className="bg-black text-white hover:bg-gray-800" onClick={handleCreateNew}>
                <Plus className="h-4 w-4 mr-2" />
                Create
              </Button>
            </div>
          </div>

          {/* Discover Talent Tab */}
          <TabsContent value="discover" className="space-y-8">
            {/* Enhanced Search & Filter Section */}
            <Card className="border-gray-200">
              <CardContent className="p-6">
                <div className="space-y-6">
                  {/* Primary Search */}
                  <div className="flex items-center gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <Input
                        placeholder="Search creators, skills, or specialties..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 h-12 text-lg border-gray-300 focus:border-black"
                      />
                    </div>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-48 h-12 border-gray-300">
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="Fashion Design">Fashion Design</SelectItem>
                        <SelectItem value="Photography">Photography</SelectItem>
                        <SelectItem value="Pattern Making">Pattern Making</SelectItem>
                        <SelectItem value="Styling">Fashion Styling</SelectItem>
                        <SelectItem value="Sustainable Fashion">Sustainable Fashion</SelectItem>
                        <SelectItem value="Streetwear Design">Streetwear Design</SelectItem>
                        <SelectItem value="Haute Couture">Haute Couture</SelectItem>
                        <SelectItem value="Textile Design">Textile Design</SelectItem>
                        <SelectItem value="Fashion Illustration">Fashion Illustration</SelectItem>
                        <SelectItem value="Brand Strategy">Brand Strategy</SelectItem>
                        <SelectItem value="Fashion Marketing">Fashion Marketing</SelectItem>
                        <SelectItem value="Trend Forecasting">Trend Forecasting</SelectItem>
                        <SelectItem value="Fashion Tech">Fashion Tech</SelectItem>
                        <SelectItem value="Creative Direction">Creative Direction</SelectItem>
                        <SelectItem value="Fashion Writing">Fashion Writing</SelectItem>
                        <SelectItem value="Model Casting">Model Casting</SelectItem>
                        <SelectItem value="Fashion Consulting">Fashion Consulting</SelectItem>
                        <SelectItem value="Collaboration">Collaboration</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="flex items-center gap-2">
                      <Button
                        variant={viewMode === 'grid' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('grid')}
                        className={viewMode === 'grid' ? 'bg-black text-white' : 'border-gray-300'}
                      >
                        <Grid className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={viewMode === 'list' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('list')}
                        className={viewMode === 'list' ? 'bg-black text-white' : 'border-gray-300'}
                      >
                        <List className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Filter Tags */}
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-black">Popular:</span>
                    <div className="flex flex-wrap gap-2">
                      {['Featured', 'Available Now', 'Top Rated', 'New Talent', 'Luxury Design', 'Sustainable'].map((tag) => (
                        <Badge 
                          key={tag} 
                          variant="outline" 
                          className="cursor-pointer border-gray-300 text-gray-700 hover:border-black hover:text-black transition-colors"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Sort Options */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>Showing {filteredShowcases.length} results</span>
                      <div className="flex items-center gap-2">
                        <span className="text-green-600 font-medium">
                          {filteredShowcases.filter(s => s.creator.availability === 'Available').length} Available Now
                        </span>
                        <span className="text-blue-600 font-medium">
                          {filteredShowcases.filter(s => s.isFree).length} Free Content
                        </span>
                        <span className="text-purple-600 font-medium">
                          {filteredShowcases.filter(s => s.featured).length} Featured
                        </span>
                      </div>
                    </div>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-40 border-gray-300">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="trending">Trending</SelectItem>
                        <SelectItem value="recent">Most Recent</SelectItem>
                        <SelectItem value="popular">Most Popular</SelectItem>
                        <SelectItem value="rating">Highest Rated</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Talent Showcase Grid */}
            <div className={`grid gap-8 ${
              viewMode === 'grid' 
                ? 'md:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1 max-w-4xl mx-auto'
            }`}>
              {filteredShowcases.map((showcase) => (
                <Card 
                  key={showcase.id} 
                  className={`group overflow-hidden border-gray-200 hover:border-black transition-all duration-300 hover:shadow-xl ${
                    showcase.featured ? 'ring-2 ring-black' : ''
                  }`}
                >
                  {/* Image Section */}
                  <div className="relative overflow-hidden">
                    <img 
                      src={showcase.images[0]} 
                      alt={showcase.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300" />
                    
                    {/* Overlay Elements */}
                    <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                      {showcase.featured && (
                        <Badge className="bg-black text-white">
                          <Star className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                      <Badge className="bg-white text-black border-0">
                        {showcase.category}
                      </Badge>
                    </div>

                    <div className="absolute bottom-4 right-4">
                      <div className="flex items-center gap-2 text-white text-sm">
                        <Eye className="h-4 w-4" />
                        <span>{showcase.views.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <CardContent className="p-5 space-y-3">
                    {/* Creator Info */}
                    <div className="flex items-start gap-3">
                      <img 
                        src={showcase.creator.avatar} 
                        alt={showcase.creator.name}
                        className="w-10 h-10 rounded-full object-cover border-2 border-gray-100 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-semibold text-black text-sm truncate">
                            {showcase.creator.name}
                          </h4>
                          {showcase.creator.verified && (
                            <CheckCircle className="h-3 w-3 text-blue-600 flex-shrink-0" />
                          )}
                        </div>
                        <Badge 
                          variant="outline" 
                          className={`text-xs w-fit ${
                            showcase.creator.availability === 'Available' 
                              ? 'border-green-500 text-green-700' 
                              : 'border-orange-500 text-orange-700'
                          }`}
                        >
                          {showcase.creator.availability}
                        </Badge>
                        <div className="text-xs text-gray-600 truncate">
                          {showcase.creator.specialty} • {showcase.creator.location}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500 flex-wrap">
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            {showcase.creator.rating}
                          </span>
                          <span className="font-medium text-green-600">${showcase.creator.hourlyRate}/hr</span>
                          <span>{showcase.creator.completedProjects} projects</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {showcase.creator.responseTime || '2h'} response
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Showcase Content */}
                    <div className="space-y-2">
                      <h3 className="text-base font-semibold text-black line-clamp-2 leading-tight">
                        {showcase.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                        {showcase.description}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {showcase.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs border-gray-300 text-gray-600 px-2 py-0.5">
                          #{tag}
                        </Badge>
                      ))}
                      {showcase.tags.length > 2 && (
                        <Badge variant="outline" className="text-xs border-gray-300 text-gray-600 px-2 py-0.5">
                          +{showcase.tags.length - 2}
                        </Badge>
                      )}
                    </div>

                    {/* Engagement & Booking Actions */}
                    <div className="space-y-3 pt-2 border-t border-gray-100">
                      {/* Engagement Stats */}
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-3 text-gray-500">
                          <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
                            <Heart className="h-3 w-3" />
                            <span className="text-xs">{showcase.likes.toLocaleString()}</span>
                          </button>
                          <button className="flex items-center gap-1 hover:text-blue-500 transition-colors">
                            <MessageCircle className="h-3 w-3" />
                            <span className="text-xs">{showcase.comments || 23}</span>
                          </button>
                          <button className="flex items-center gap-1 hover:text-green-500 transition-colors">
                            <Share2 className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Calendar className="h-3 w-3" />
                          <span>Available {showcase.creator.nextAvailability || 'today'}</span>
                        </div>
                      </div>

                      {/* Quick Booking Info */}
                      <div className="bg-gray-50 rounded-lg p-2 text-xs">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Starting Rate:</span>
                          <span className="font-semibold text-black">${showcase.creator.hourlyRate}/hr</span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-gray-600">Min. Project:</span>
                          <span className="text-black">${showcase.creator.minProject || 500}</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="space-y-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="w-full text-xs border-gray-300 text-gray-700 hover:border-black hover:text-black h-8"
                          onClick={() => handleViewShowcaseDetails(showcase)}
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          View Full Portfolio
                        </Button>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            className="flex-1 text-xs bg-black text-white hover:bg-gray-800 h-8"
                            onClick={() => handleBookTalent(showcase.creator)}
                            disabled={showcase.creator.availability === 'Unavailable'}
                          >
                            <Briefcase className="h-3 w-3 mr-1" />
                            {showcase.creator.availability === 'Available' ? 'Book Now' : 'Get Quote'}
                          </Button>
                          <Button 
                            variant="outline"
                            size="sm" 
                            className="flex-1 text-xs border-gray-300 text-gray-700 hover:border-black hover:text-black h-8"
                            onClick={() => handleMessageTalent(showcase.creator)}
                          >
                            <MessageCircle className="h-3 w-3 mr-1" />
                            Message
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Challenges Tab */}
          <TabsContent value="challenges" className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold text-black">Fashion Design Challenges</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Compete with global talent, showcase your creativity, and win prestigious awards
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mockChallenges.map((challenge) => (
                <Card 
                  key={challenge.id} 
                  className="border-gray-200 hover:border-black transition-colors hover:shadow-xl"
                >
                  <CardHeader className="space-y-4">
                    <div className="flex items-start justify-between">
                      <Badge className={`${
                        challenge.status === 'active' ? 'bg-green-100 text-green-800' :
                        challenge.status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {challenge.status.charAt(0).toUpperCase() + challenge.status.slice(1)}
                      </Badge>
                      <Trophy className="h-6 w-6 text-yellow-600" />
                    </div>
                    
                    <div className="space-y-2">
                      <CardTitle className="text-black text-xl">{challenge.title}</CardTitle>
                      <CardDescription className="text-gray-600">{challenge.description}</CardDescription>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Sponsor</span>
                        <p className="font-semibold text-black">{challenge.sponsor}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Prize</span>
                        <p className="font-semibold text-green-600">{challenge.prize}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Deadline</span>
                        <p className="font-semibold text-black">{challenge.deadline}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Difficulty</span>
                        <Badge variant="outline" className="border-black text-black">
                          {challenge.difficulty}
                        </Badge>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Participants</span>
                        <span className="font-semibold text-black">{challenge.participants.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div 
                          className="bg-black h-2 rounded-full transition-all duration-500" 
                          style={{ width: `${Math.min((challenge.participants / 5000) * 100, 100)}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Badge variant="outline" className="border-gray-300 text-gray-600">
                        {challenge.category}
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <Button 
                        variant="outline"
                        className="w-full border-gray-300 hover:border-black"
                        onClick={() => handleViewChallengeDetails(challenge)}
                      >
                        <Info className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      <Button 
                        className="w-full bg-black text-white hover:bg-gray-800"
                        onClick={() => handleJoinChallenge(challenge.id)}
                        disabled={challenge.status === 'completed'}
                      >
                        {challenge.status === 'active' ? (
                          <>
                            <Trophy className="h-4 w-4 mr-2" />
                            Join Challenge
                          </>
                        ) : challenge.status === 'upcoming' ? (
                          <>
                            <Bell className="h-4 w-4 mr-2" />
                            Get Notified
                          </>
                        ) : (
                          'Challenge Completed'
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Mentorship Tab */}
          <TabsContent value="mentorship" className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold text-black">Expert Mentorship</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Learn from industry leaders and accelerate your fashion career with personalized guidance
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {mockMentors.map((mentor) => (
                <Card key={mentor.id} className="border-gray-200 hover:border-black transition-colors hover:shadow-xl">
                  <CardHeader className="space-y-6">
                    <div className="flex items-center gap-4">
                      <img 
                        src={mentor.profile.avatar} 
                        alt={mentor.profile.name}
                        className="w-16 h-16 rounded-full object-cover border-3 border-gray-100"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-xl font-semibold text-black">{mentor.profile.name}</h3>
                          {mentor.profile.verified && (
                            <CheckCircle className="h-5 w-5 text-blue-600" />
                          )}
                        </div>
                        <p className="text-gray-600">{mentor.profile.specialty}</p>
                        <div className="flex items-center gap-3 mt-2 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold">{mentor.profile.rating}</span>
                          </div>
                          <span className="text-gray-500">•</span>
                          <span className="text-gray-600">{mentor.experience}</span>
                          <span className="text-gray-500">•</span>
                          <span className="text-gray-600">{mentor.testimonials} reviews</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-black">Specialties</h4>
                      <div className="flex flex-wrap gap-2">
                        {mentor.specialties.map((specialty) => (
                          <Badge key={specialty} variant="outline" className="border-gray-300 text-gray-600">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-black">Session Types</h4>
                      <div className="flex flex-wrap gap-2">
                        {mentor.sessionTypes.map((type) => (
                          <Badge key={type} variant="outline" className="border-black text-black">
                            {type}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-black">Pricing</h4>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Per Hour</span>
                          <span className="text-xl font-bold text-black">${mentor.pricing.perHour}</span>
                        </div>
                        {mentor.pricing.packages.map((pkg, index) => (
                          <div key={index} className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">{pkg.sessions} Sessions</span>
                            <div className="text-right">
                              <span className="font-semibold text-green-600">${pkg.price}</span>
                              <span className="text-gray-500 ml-1">({pkg.discount}% off)</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-black">{mentor.successStories}</div>
                        <div className="text-sm text-gray-600">Success Stories</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">{mentor.testimonials}</div>
                        <div className="text-sm text-gray-600">Testimonials</div>
                      </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-gray-100">
                      <div className="text-center">
                        <div className="text-sm text-gray-600 mb-2">Available Today</div>
                        <Badge className={`${
                          mentor.profile.availability === 'Available' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-orange-100 text-orange-800'
                        }`}>
                          {mentor.profile.availability}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <Button 
                          className="w-full bg-black text-white hover:bg-gray-800"
                          onClick={() => handleBookMentor(mentor.id)}
                          disabled={mentor.profile.availability === 'Booked'}
                        >
                          <GraduationCap className="h-4 w-4 mr-2" />
                          Book Session - ${mentor.pricing.perHour}/hr
                        </Button>
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 border-gray-300 text-gray-700 hover:border-black hover:text-black"
                            onClick={() => handleViewTalentDetails(mentor.profile)}
                          >
                            <User className="h-4 w-4 mr-1" />
                            View Profile
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 border-gray-300 text-gray-700 hover:border-black hover:text-black"
                            onClick={() => handleMessageTalent(mentor.profile)}
                          >
                            <MessageCircle className="h-4 w-4 mr-1" />
                            Message
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Network Tab */}
          <TabsContent value="network" className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold text-black">Fashion Network</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Connect with fashion professionals, discover opportunities, and build meaningful relationships
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockTalentProfiles.map((profile) => (
                <Card key={profile.id} className="border-gray-200 hover:border-black transition-colors hover:shadow-lg">
                  <CardContent className="p-6 space-y-4">
                    <div className="text-center space-y-3">
                      <div className="relative inline-block">
                        <img 
                          src={profile.avatar} 
                          alt={profile.name}
                          className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
                        />
                        <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-white ${
                          profile.availability === 'Available' ? 'bg-green-500' :
                          profile.availability === 'Busy' ? 'bg-yellow-500' : 'bg-red-500'
                        }`} />
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center justify-center gap-2">
                          <h3 className="font-semibold text-black">{profile.name}</h3>
                          {profile.verified && (
                            <CheckCircle className="h-4 w-4 text-blue-600" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{profile.specialty}</p>
                        <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {profile.location}
                        </p>
                      </div>

                      <Badge 
                        variant="outline"
                        className={`${
                          profile.level === 'Legend' ? 'border-purple-500 text-purple-700' :
                          profile.level === 'Elite' ? 'border-gold-500 text-yellow-700' :
                          profile.level === 'Established' ? 'border-blue-500 text-blue-700' :
                          profile.level === 'Rising' ? 'border-green-500 text-green-700' :
                          'border-gray-500 text-gray-700'
                        }`}
                      >
                        {profile.level}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div>
                        <div className="font-semibold text-black">{(profile.followers / 1000).toFixed(1)}K</div>
                        <div className="text-gray-500">Followers</div>
                      </div>
                      <div>
                        <div className="font-semibold text-black">{profile.completedProjects}</div>
                        <div className="text-gray-500">Projects</div>
                      </div>
                      <div>
                        <div className="font-semibold text-black">{profile.rating}</div>
                        <div className="text-gray-500">Rating</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {/* Pricing & Availability */}
                      <div className="bg-gray-50 rounded-lg p-3 text-center">
                        <div className="text-lg font-bold text-black">${profile.hourlyRate}/hr</div>
                        <div className={`text-sm font-medium ${
                          profile.availability === 'Available' ? 'text-green-600' :
                          profile.availability === 'Busy' ? 'text-orange-600' : 'text-red-600'
                        }`}>
                          {profile.availability}
                        </div>
                        <div className="flex items-center justify-center gap-1 text-xs text-gray-500 mt-1">
                          <Clock className="h-3 w-3" />
                          <span>Responds in {profile.responseTime}</span>
                        </div>
                      </div>

                      {/* Quick Stats */}
                      <div className="text-xs text-gray-600 space-y-1">
                        <div className="flex justify-between">
                          <span>Min. project:</span>
                          <span className="font-medium text-black">${profile.earnings.averageProject}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Success rate:</span>
                          <span className="font-medium text-green-600">98%</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Button 
                        size="sm" 
                        className="w-full bg-black text-white hover:bg-gray-800"
                        onClick={() => handleBookTalent(profile)}
                        disabled={profile.availability === 'Booked'}
                      >
                        <Briefcase className="h-3 w-3 mr-2" />
                        {profile.availability === 'Available' ? 'Book Now' : 
                         profile.availability === 'Busy' ? 'Request Quote' : 'Unavailable'}
                      </Button>
                      <div className="flex gap-1">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 border-gray-300 text-gray-700 hover:border-black hover:text-black h-8 text-xs"
                          onClick={() => handleViewTalentDetails(profile)}
                        >
                          <User className="h-3 w-3 mr-1" />
                          Details
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 border-gray-300 text-gray-700 hover:border-black hover:text-black h-8 text-xs"
                          onClick={() => handleMessageTalent(profile)}
                        >
                          <MessageCircle className="h-3 w-3 mr-1" />
                          Message
                        </Button>
                        <Button 
                          variant="outline"
                          size="sm" 
                          className="flex-1 border-gray-300 text-gray-700 hover:border-black hover:text-black h-8 text-xs"
                          onClick={() => handleFollowCreator(profile.id)}
                        >
                          <Heart className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Portfolio Manager Tab */}
          <TabsContent value="portfolio" className="space-y-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Portfolio Overview */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="border-gray-200">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-black">Portfolio Overview</CardTitle>
                        <CardDescription>Manage your creative showcase and professional presence</CardDescription>
                      </div>
                      <Button size="sm" className="bg-black text-white hover:bg-gray-800">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Project
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Portfolio Stats */}
                    <div className="grid grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-black">23</div>
                        <div className="text-sm text-gray-600">Projects</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-black">156K</div>
                        <div className="text-sm text-gray-600">Views</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-black">2.3K</div>
                        <div className="text-sm text-gray-600">Likes</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-black">89%</div>
                        <div className="text-sm text-gray-600">Engagement</div>
                      </div>
                    </div>

                    {/* Recent Projects */}
                    <div className="space-y-4">
                      <h3 className="font-semibold text-black">Recent Projects</h3>
                      <div className="space-y-3">
                        {[
                          {
                            title: "Sustainable Luxury Collection",
                            type: "Fashion Design",
                            status: "Published",
                            views: "12.5K",
                            likes: "456",
                            date: "2 days ago"
                          },
                          {
                            title: "Editorial Campaign Photography",
                            type: "Photography",
                            status: "Draft",
                            views: "0",
                            likes: "0",
                            date: "5 days ago"
                          },
                          {
                            title: "Pattern Innovation Workshop",
                            type: "Tutorial",
                            status: "Published",
                            views: "8.9K",
                            likes: "234",
                            date: "1 week ago"
                          }
                        ].map((project, index) => (
                          <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-black transition-colors">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                                <Image className="h-5 w-5 text-gray-600" />
                              </div>
                              <div>
                                <h4 className="font-medium text-black">{project.title}</h4>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Badge variant="outline" className="text-xs border-gray-300">
                                    {project.type}
                                  </Badge>
                                  <span>•</span>
                                  <span>{project.date}</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="text-center">
                                <div className="text-sm font-medium text-black">{project.views}</div>
                                <div className="text-xs text-gray-500">views</div>
                              </div>
                              <div className="text-center">
                                <div className="text-sm font-medium text-black">{project.likes}</div>
                                <div className="text-xs text-gray-500">likes</div>
                              </div>
                              <Badge 
                                variant={project.status === 'Published' ? 'default' : 'outline'}
                                className={project.status === 'Published' ? 'bg-green-100 text-green-800' : 'border-gray-300'}
                              >
                                {project.status}
                              </Badge>
                              <Button variant="outline" size="sm" className="border-gray-300">
                                <Edit className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Content Calendar */}
                <Card className="border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black">Content Calendar</CardTitle>
                    <CardDescription>Plan and schedule your creative content</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-7 gap-2 mb-4">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                        <div key={day} className="text-center text-sm font-medium text-gray-600 p-2">
                          {day}
                        </div>
                      ))}
                      {Array.from({ length: 35 }, (_, i) => (
                        <div key={i} className="aspect-square border border-gray-200 rounded p-1 hover:border-black transition-colors cursor-pointer">
                          <div className="text-xs text-gray-600">{((i % 30) + 1)}</div>
                          {i % 7 === 2 && (
                            <div className="w-2 h-2 bg-black rounded-full mt-1"></div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <Card className="border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black text-lg">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full justify-start border-gray-300 hover:border-black">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload New Project
                    </Button>
                    <Button variant="outline" className="w-full justify-start border-gray-300 hover:border-black">
                      <Video className="h-4 w-4 mr-2" />
                      Create Tutorial
                    </Button>
                    <Button variant="outline" className="w-full justify-start border-gray-300 hover:border-black">
                      <Users className="h-4 w-4 mr-2" />
                      Start Collaboration
                    </Button>
                    <Button variant="outline" className="w-full justify-start border-gray-300 hover:border-black">
                      <Send className="h-4 w-4 mr-2" />
                      Share Portfolio
                    </Button>
                  </CardContent>
                </Card>

                {/* Collaboration Requests */}
                <Card className="border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black text-lg">Collaboration Requests</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { name: "Sarah Miller", project: "Sustainable Campaign", avatar: "/api/placeholder/40/40" },
                      { name: "Creative Studio", project: "Fashion Week Prep", avatar: "/api/placeholder/40/40" }
                    ].map((request, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                        <img src={request.avatar} alt={request.name} className="w-8 h-8 rounded-full object-cover border border-gray-200" />
                        <div className="flex-1">
                          <div className="font-medium text-black text-sm">{request.name}</div>
                          <div className="text-xs text-gray-600">{request.project}</div>
                        </div>
                        <div className="flex gap-1">
                          <Button size="sm" variant="outline" className="px-2 py-1 border-gray-300">
                            <X className="h-3 w-3" />
                          </Button>
                          <Button size="sm" className="px-2 py-1 bg-black text-white">
                            <Check className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Performance Insights */}
                <Card className="border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black text-lg">This Month</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Profile Views</span>
                        <span className="font-medium text-black">+23%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-black h-2 rounded-full" style={{ width: '73%' }}></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Project Engagement</span>
                        <span className="font-medium text-black">+15%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-black h-2 rounded-full" style={{ width: '65%' }}></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">New Followers</span>
                        <span className="font-medium text-black">+45%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-black h-2 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Analytics Hub Tab */}
          <TabsContent value="analytics" className="space-y-8">
            <div className="grid lg:grid-cols-4 gap-6">
              {/* Key Metrics */}
              <div className="lg:col-span-4">
                <Card className="border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black">Analytics Overview</CardTitle>
                    <CardDescription>Comprehensive insights into your fashion talent performance</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-4 gap-6">
                      <div className="text-center space-y-2 p-6 bg-gray-50 rounded-lg">
                        <Eye className="h-8 w-8 text-black mx-auto" />
                        <div className="text-3xl font-bold text-black">234.5K</div>
                        <div className="text-sm text-gray-600">Total Views</div>
                        <div className="text-xs text-green-600 font-medium">↗ +12.3%</div>
                      </div>
                      <div className="text-center space-y-2 p-6 bg-gray-50 rounded-lg">
                        <Heart className="h-8 w-8 text-black mx-auto" />
                        <div className="text-3xl font-bold text-black">18.9K</div>
                        <div className="text-sm text-gray-600">Total Likes</div>
                        <div className="text-xs text-green-600 font-medium">↗ +8.7%</div>
                      </div>
                      <div className="text-center space-y-2 p-6 bg-gray-50 rounded-lg">
                        <Users className="h-8 w-8 text-black mx-auto" />
                        <div className="text-3xl font-bold text-black">5.2K</div>
                        <div className="text-sm text-gray-600">Followers</div>
                        <div className="text-xs text-green-600 font-medium">↗ +15.2%</div>
                      </div>
                      <div className="text-center space-y-2 p-6 bg-gray-50 rounded-lg">
                        <DollarSign className="h-8 w-8 text-black mx-auto" />
                        <div className="text-3xl font-bold text-black">$12.4K</div>
                        <div className="text-sm text-gray-600">Earnings</div>
                        <div className="text-xs text-green-600 font-medium">↗ +24.1%</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Performance Charts */}
              <div className="lg:col-span-3 space-y-6">
                <Card className="border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black">Engagement Trends</CardTitle>
                    <CardDescription>Weekly engagement metrics over the past 3 months</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80 flex items-end justify-between gap-2 px-4">
                      {Array.from({ length: 12 }, (_, i) => (
                        <div key={i} className="flex flex-col items-center gap-2">
                          <div 
                            className="w-6 bg-black rounded-t"
                            style={{ height: `${Math.random() * 200 + 50}px` }}
                          ></div>
                          <div className="text-xs text-gray-600">W{i + 1}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-black">Top Performing Content</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {[
                        { title: "Sustainable Fashion Tutorial", views: "45.2K", engagement: "92%" },
                        { title: "Pattern Making Masterclass", views: "38.1K", engagement: "89%" },
                        { title: "Designer Collaboration", views: "31.7K", engagement: "85%" }
                      ].map((content, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div>
                            <div className="font-medium text-black text-sm">{content.title}</div>
                            <div className="text-xs text-gray-600">{content.views} views</div>
                          </div>
                          <Badge className="bg-black text-white">{content.engagement}</Badge>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-black">Audience Demographics</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Fashion Enthusiasts</span>
                          <span className="font-medium text-black">45%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-black h-2 rounded-full" style={{ width: '45%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Designers</span>
                          <span className="font-medium text-black">28%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-black h-2 rounded-full" style={{ width: '28%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Brands</span>
                          <span className="font-medium text-black">18%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-black h-2 rounded-full" style={{ width: '18%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Students</span>
                          <span className="font-medium text-black">9%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-black h-2 rounded-full" style={{ width: '9%' }}></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Analytics Sidebar */}
              <div className="space-y-6">
                <Card className="border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black text-lg">Revenue Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { source: "Project Commissions", amount: "$8,200", percentage: "66%" },
                      { source: "Mentorship Sessions", amount: "$2,800", percentage: "23%" },
                      { source: "Content Licensing", amount: "$1,400", percentage: "11%" }
                    ].map((revenue, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">{revenue.source}</span>
                          <span className="font-medium text-black">{revenue.amount}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-black h-2 rounded-full" 
                            style={{ width: revenue.percentage }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black text-lg">Growth Insights</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      <div>
                        <div className="font-medium text-black text-sm">Peak Hours</div>
                        <div className="text-xs text-gray-600">2-4 PM & 7-9 PM</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      <div>
                        <div className="font-medium text-black text-sm">Best Days</div>
                        <div className="text-xs text-gray-600">Tuesday & Thursday</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                      <Target className="h-5 w-5 text-purple-600" />
                      <div>
                        <div className="font-medium text-black text-sm">Top Content</div>
                        <div className="text-xs text-gray-600">Tutorials & Collaborations</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black text-lg">Export Data</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full justify-start border-gray-300 hover:border-black">
                      <Download className="h-4 w-4 mr-2" />
                      Download Report
                    </Button>
                    <Button variant="outline" className="w-full justify-start border-gray-300 hover:border-black">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Custom Analytics
                    </Button>
                    <Button variant="outline" className="w-full justify-start border-gray-300 hover:border-black">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share Insights
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Comprehensive Details Modal */}
      <Dialog open={isDetailsModalOpen} onOpenChange={setIsDetailsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black">
              {selectedTalent && `${selectedTalent.name} - Profile Details`}
              {selectedShowcase && `${selectedShowcase.title} - Showcase Details`}
              {selectedChallenge && `${selectedChallenge.title} - Challenge Details`}
            </DialogTitle>
          </DialogHeader>
          
          {/* Talent Details */}
          {selectedTalent && (
            <div className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <img 
                      src={selectedTalent.avatar} 
                      alt={selectedTalent.name}
                      className="w-24 h-24 rounded-full object-cover border-2 border-gray-200"
                    />
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-2xl font-bold text-black">{selectedTalent.name}</h3>
                        {selectedTalent.verified && (
                          <CheckCircle className="h-6 w-6 text-blue-600" />
                        )}
                      </div>
                      <p className="text-gray-600 text-lg">{selectedTalent.specialty}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold">{selectedTalent.rating}</span>
                        </div>
                        <Badge className={`${
                          selectedTalent.level === 'Legend' ? 'bg-purple-100 text-purple-800' :
                          selectedTalent.level === 'Elite' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {selectedTalent.level}
                        </Badge>
                        <Badge className={`${
                          selectedTalent.availability === 'Available' ? 'bg-green-100 text-green-800' :
                          selectedTalent.availability === 'Busy' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {selectedTalent.availability}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-black">{selectedTalent.completedProjects}</div>
                        <div className="text-sm text-gray-600">Projects</div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-black">${selectedTalent.hourlyRate}</div>
                        <div className="text-sm text-gray-600">Per Hour</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-black">Skills & Expertise</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedTalent.skills.map((skill) => (
                          <Badge key={skill} variant="outline" className="border-gray-300 text-gray-700">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-black">Languages</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedTalent.languages?.map((language) => (
                          <Badge key={language} variant="outline" className="border-blue-300 text-blue-700">
                            {language}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-black">Working Hours</h4>
                      <p className="text-gray-600">{selectedTalent.workingHours} ({selectedTalent.timezone})</p>
                      <p className="text-sm text-gray-500">Response Time: {selectedTalent.responseTime}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Portfolio Stats</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-xl font-bold text-black">{selectedTalent.portfolio.totalProjects}</div>
                        <div className="text-xs text-gray-600">Total Projects</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-xl font-bold text-black">{selectedTalent.portfolio.featuredWorks}</div>
                        <div className="text-xs text-gray-600">Featured Works</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-xl font-bold text-black">{selectedTalent.portfolio.collaborations}</div>
                        <div className="text-xs text-gray-600">Collaborations</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-xl font-bold text-black">{selectedTalent.portfolio.awards}</div>
                        <div className="text-xs text-gray-600">Awards</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Earnings Overview</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Earned</span>
                        <span className="font-bold text-green-600">${selectedTalent.earnings.totalEarned.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">This Month</span>
                        <span className="font-semibold text-black">${selectedTalent.earnings.thisMonth.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Avg per Project</span>
                        <span className="font-semibold text-black">${selectedTalent.earnings.averageProject.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Certifications</h4>
                    <div className="space-y-2">
                      {selectedTalent.certifications?.map((cert, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                          <Award className="h-4 w-4 text-yellow-600" />
                          <span className="text-sm text-gray-700">{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Social Media</h4>
                    <div className="flex gap-2">
                      {selectedTalent.socialMedia.instagram && (
                        <Button variant="outline" size="sm" className="gap-2">
                          <Instagram className="h-4 w-4" />
                          {selectedTalent.socialMedia.instagram}
                        </Button>
                      )}
                      {selectedTalent.socialMedia.twitter && (
                        <Button variant="outline" size="sm" className="gap-2">
                          <Twitter className="h-4 w-4" />
                          {selectedTalent.socialMedia.twitter}
                        </Button>
                      )}
                      {selectedTalent.socialMedia.website && (
                        <Button variant="outline" size="sm" className="gap-2">
                          <ExternalLink className="h-4 w-4" />
                          Website
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Actions */}
              <div className="border-t pt-6">
                <div className="flex gap-4">
                  <Button 
                    className="flex-1 bg-black text-white hover:bg-gray-800"
                    onClick={() => handleHireTalent(selectedTalent.id)}
                  >
                    <Briefcase className="h-4 w-4 mr-2" />
                    Hire Now - ${selectedTalent.hourlyRate}/hr
                  </Button>
                  <Button 
                    variant="outline"
                    className="flex-1 border-gray-300 hover:border-black"
                    onClick={() => handleContactTalent(selectedTalent.id)}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </div>
                <div className="mt-4">
                  <Textarea 
                    placeholder="Write a message to introduce your project and requirements..."
                    className="min-h-[100px] border-gray-300"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Showcase Details */}
          {selectedShowcase && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    {selectedShowcase.images.map((image, index) => (
                      <img 
                        key={index}
                        src={image} 
                        alt={`${selectedShowcase.title} ${index + 1}`}
                        className="w-full h-40 object-cover rounded-lg border border-gray-200"
                      />
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {selectedShowcase.views.toLocaleString()} views
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      {selectedShowcase.likes.toLocaleString()} likes
                    </div>
                    <span>{selectedShowcase.timeAgo}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">{selectedShowcase.title}</h3>
                    <p className="text-gray-600 mb-4">{selectedShowcase.description}</p>
                    
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm text-gray-500">Category:</span>
                        <Badge className="ml-2 bg-gray-100 text-gray-800">{selectedShowcase.category}</Badge>
                      </div>
                      
                      <div>
                        <span className="text-sm text-gray-500">Difficulty:</span>
                        <Badge className="ml-2 bg-blue-100 text-blue-800">{selectedShowcase.difficulty}</Badge>
                      </div>

                      <div>
                        <span className="text-sm text-gray-500">Format:</span>
                        <Badge className="ml-2 bg-green-100 text-green-800">{selectedShowcase.format}</Badge>
                      </div>

                      {selectedShowcase.price && (
                        <div>
                          <span className="text-sm text-gray-500">Price:</span>
                          <span className="ml-2 font-bold text-green-600">${selectedShowcase.price}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-2">Tools Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedShowcase.tools.map((tool, index) => (
                        <Badge key={index} variant="outline" className="border-gray-300 text-gray-600">
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-2">Tags</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedShowcase.tags.map((tag, index) => (
                        <Badge key={index} className="bg-black text-white">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={selectedShowcase.creator.avatar} 
                    alt={selectedShowcase.creator.name}
                    className="w-12 h-12 rounded-full object-cover border border-gray-200"
                  />
                  <div>
                    <div className="font-semibold text-black">{selectedShowcase.creator.name}</div>
                    <div className="text-sm text-gray-600">{selectedShowcase.creator.specialty}</div>
                  </div>
                  <Button variant="outline" className="ml-auto border-gray-300 hover:border-black">
                    <User className="h-4 w-4 mr-2" />
                    View Profile
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Challenge Details */}
          {selectedChallenge && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-500">Sponsor:</span>
                      <div className="font-semibold text-black">{selectedChallenge.sponsor}</div>
                    </div>
                    
                    <div>
                      <span className="text-sm text-gray-500">Prize:</span>
                      <div className="text-2xl font-bold text-green-600">{selectedChallenge.prize}</div>
                    </div>
                    
                    <div>
                      <span className="text-sm text-gray-500">Deadline:</span>
                      <div className="font-semibold text-black">{selectedChallenge.deadline}</div>
                    </div>
                    
                    <div>
                      <span className="text-sm text-gray-500">Category:</span>
                      <Badge className="ml-2 bg-gray-100 text-gray-800">{selectedChallenge.category}</Badge>
                    </div>
                    
                    <div>
                      <span className="text-sm text-gray-500">Difficulty:</span>
                      <Badge className="ml-2 bg-blue-100 text-blue-800">{selectedChallenge.difficulty}</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-black mb-2">Participation</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Current Participants</span>
                        <span className="font-bold text-black">{selectedChallenge.participants.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-black h-3 rounded-full transition-all duration-500" 
                          style={{ width: `${Math.min((selectedChallenge.participants / 5000) * 100, 100)}%` }}
                        />
                      </div>
                      <div className="text-xs text-gray-500">Target: 5,000 participants</div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-black mb-2">Status</h4>
                    <Badge className={`${
                      selectedChallenge.status === 'active' ? 'bg-green-100 text-green-800' :
                      selectedChallenge.status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {selectedChallenge.status.charAt(0).toUpperCase() + selectedChallenge.status.slice(1)}
                    </Badge>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-black mb-3">Challenge Description</h4>
                <p className="text-gray-700 leading-relaxed">{selectedChallenge.description}</p>
              </div>

              <div className="border-t pt-4">
                <Button 
                  className="w-full bg-black text-white hover:bg-gray-800"
                  onClick={() => handleJoinChallenge(selectedChallenge.id)}
                  disabled={selectedChallenge.status === 'completed'}
                >
                  {selectedChallenge.status === 'active' ? (
                    <>
                      <Trophy className="h-4 w-4 mr-2" />
                      Join Challenge Now
                    </>
                  ) : selectedChallenge.status === 'upcoming' ? (
                    <>
                      <Bell className="h-4 w-4 mr-2" />
                      Get Notified When Live
                    </>
                  ) : (
                    'Challenge Completed'
                  )}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Comprehensive Booking Modal */}
      <Dialog open={isBookingModalOpen} onOpenChange={setIsBookingModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black">
              Book {selectedTalentForBooking?.name}
            </DialogTitle>
          </DialogHeader>

          {selectedTalentForBooking && (
            <div className="space-y-6">
              {/* Talent Summary */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-4">
                  <img 
                    src={selectedTalentForBooking.avatar} 
                    alt={selectedTalentForBooking.name}
                    className="w-16 h-16 rounded-full object-cover border border-gray-200"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-semibold text-black">{selectedTalentForBooking.name}</h3>
                      {selectedTalentForBooking.verified && (
                        <CheckCircle className="h-5 w-5 text-blue-600" />
                      )}
                    </div>
                    <p className="text-gray-600">{selectedTalentForBooking.specialty}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{selectedTalentForBooking.rating}</span>
                      </div>
                      <span className="text-gray-500">•</span>
                      <span className="text-gray-600">${selectedTalentForBooking.hourlyRate}/hr</span>
                      <span className="text-gray-500">•</span>
                      <span className="text-green-600">Responds in {selectedTalentForBooking.responseTime}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Indicator */}
              <div className="flex items-center justify-center space-x-2">
                {[1, 2, 3, 4].map((step) => (
                  <React.Fragment key={step}>
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                      step <= bookingStep 
                        ? 'bg-black text-white border-black' 
                        : 'bg-white text-gray-400 border-gray-300'
                    }`}>
                      {step < bookingStep ? <Check className="h-4 w-4" /> : step}
                    </div>
                    {step < 4 && (
                      <div className={`w-8 h-0.5 ${
                        step < bookingStep ? 'bg-black' : 'bg-gray-300'
                      }`} />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Step Labels */}
              <div className="grid grid-cols-4 gap-4 text-center text-sm">
                <div className={bookingStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}>
                  Project Details
                </div>
                <div className={bookingStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}>
                  Timeline & Budget
                </div>
                <div className={bookingStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}>
                  Requirements
                </div>
                <div className={bookingStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}>
                  Review & Submit
                </div>
              </div>

              {/* Step Content */}
              <div className="min-h-[400px]">
                {/* Step 1: Project Details */}
                {bookingStep === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black">Project Details</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Project Type *
                          </label>
                          <Select value={bookingData.projectType} onValueChange={(value) => updateBookingData('projectType', value)}>
                            <SelectTrigger className="border-gray-300">
                              <SelectValue placeholder="Select project type" />
                            </SelectTrigger>
                            <SelectContent className="bg-white">
                              <SelectItem value="fashion-design">Fashion Design</SelectItem>
                              <SelectItem value="pattern-making">Pattern Making</SelectItem>
                              <SelectItem value="photography">Photography</SelectItem>
                              <SelectItem value="styling">Styling</SelectItem>
                              <SelectItem value="consultation">Consultation</SelectItem>
                              <SelectItem value="branding">Branding</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Project Title *
                          </label>
                          <Input 
                            value={bookingData.projectTitle}
                            onChange={(e) => updateBookingData('projectTitle', e.target.value)}
                            placeholder="Enter project title"
                            className="border-gray-300"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Urgency Level
                          </label>
                          <Select value={bookingData.urgency} onValueChange={(value) => updateBookingData('urgency', value)}>
                            <SelectTrigger className="border-gray-300">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-white">
                              <SelectItem value="flexible">Flexible (10% discount)</SelectItem>
                              <SelectItem value="standard">Standard</SelectItem>
                              <SelectItem value="urgent">Urgent (+30% fee)</SelectItem>
                              <SelectItem value="rush">Rush (+50% fee)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Project Description *
                        </label>
                        <Textarea 
                          value={bookingData.projectDescription}
                          onChange={(e) => updateBookingData('projectDescription', e.target.value)}
                          placeholder="Describe your project in detail..."
                          className="border-gray-300 h-32 resize-none"
                        />
                      </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-medium text-black mb-2">💡 Tips for a Great Project Description</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Be specific about your vision and goals</li>
                        <li>• Include any style preferences or inspirations</li>
                        <li>• Mention your target audience or market</li>
                        <li>• List any specific requirements or constraints</li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* Step 2: Timeline & Budget */}
                {bookingStep === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black">Timeline & Budget</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Project Timeline *
                          </label>
                          <Select value={bookingData.timeline} onValueChange={(value) => updateBookingData('timeline', value)}>
                            <SelectTrigger className="border-gray-300">
                              <SelectValue placeholder="Select timeline" />
                            </SelectTrigger>
                            <SelectContent className="bg-white">
                              <SelectItem value="1-3 days">1-3 days (Rush)</SelectItem>
                              <SelectItem value="1 week">1 week</SelectItem>
                              <SelectItem value="2-3 weeks">2-3 weeks</SelectItem>
                              <SelectItem value="1 month">1 month</SelectItem>
                              <SelectItem value="2-3 months">2-3 months</SelectItem>
                              <SelectItem value="3+ months">3+ months</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Preferred Start Date
                          </label>
                          <Input 
                            type="date"
                            value={bookingData.startDate}
                            onChange={(e) => updateBookingData('startDate', e.target.value)}
                            className="border-gray-300"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Payment Schedule
                          </label>
                          <Select value={bookingData.paymentSchedule} onValueChange={(value) => updateBookingData('paymentSchedule', value)}>
                            <SelectTrigger className="border-gray-300">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-white">
                              <SelectItem value="milestone">Milestone-based</SelectItem>
                              <SelectItem value="hourly">Hourly</SelectItem>
                              <SelectItem value="upfront">50% upfront</SelectItem>
                              <SelectItem value="completion">On completion</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Budget Range *
                          </label>
                          <Select value={bookingData.budget} onValueChange={(value) => updateBookingData('budget', value)}>
                            <SelectTrigger className="border-gray-300">
                              <SelectValue placeholder="Select budget range" />
                            </SelectTrigger>
                            <SelectContent className="bg-white">
                              <SelectItem value="under-1000">Under $1,000</SelectItem>
                              <SelectItem value="1000-2500">$1,000 - $2,500</SelectItem>
                              <SelectItem value="2500-5000">$2,500 - $5,000</SelectItem>
                              <SelectItem value="5000-10000">$5,000 - $10,000</SelectItem>
                              <SelectItem value="10000-25000">$10,000 - $25,000</SelectItem>
                              <SelectItem value="25000+">$25,000+</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Cost Estimation */}
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <h4 className="font-medium text-black mb-2">💰 Estimated Cost</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Base Rate:</span>
                              <span className="text-black">${selectedTalentForBooking.hourlyRate}/hr</span>
                            </div>
                            {bookingData.urgency !== 'standard' && (
                              <div className="flex justify-between">
                                <span className="text-gray-600">Urgency Modifier:</span>
                                <span className={bookingData.urgency === 'flexible' ? 'text-green-600' : 'text-orange-600'}>
                                  {bookingData.urgency === 'flexible' ? '-10%' : 
                                   bookingData.urgency === 'urgent' ? '+30%' : '+50%'}
                                </span>
                              </div>
                            )}
                            <div className="border-t pt-2 flex justify-between font-semibold">
                              <span className="text-black">Estimated Total:</span>
                              <span className="text-black">${calculateEstimatedCost().toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Requirements */}
                {bookingStep === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black">Project Requirements</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Deliverables *
                        </label>
                        <Textarea 
                          value={bookingData.deliverables}
                          onChange={(e) => updateBookingData('deliverables', e.target.value)}
                          placeholder="List specific deliverables you expect..."
                          className="border-gray-300 h-24 resize-none"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Preferred Communication Method
                        </label>
                        <Select value={bookingData.preferredCommunication} onValueChange={(value) => updateBookingData('preferredCommunication', value)}>
                          <SelectTrigger className="border-gray-300">
                            <SelectValue placeholder="Select communication method" />
                          </SelectTrigger>
                          <SelectContent className="bg-white">
                            <SelectItem value="email">Email</SelectItem>
                            <SelectItem value="slack">Slack</SelectItem>
                            <SelectItem value="video-calls">Video Calls</SelectItem>
                            <SelectItem value="platform-messages">Platform Messages</SelectItem>
                            <SelectItem value="phone">Phone</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Additional Requirements
                        </label>
                        <Textarea 
                          value={bookingData.additionalRequirements}
                          onChange={(e) => updateBookingData('additionalRequirements', e.target.value)}
                          placeholder="Any special requirements, constraints, or preferences..."
                          className="border-gray-300 h-24 resize-none"
                        />
                      </div>
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-medium text-black mb-2">📋 Deliverables Checklist</h4>
                      <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-700">
                        <div>• Design concepts/sketches</div>
                        <div>• Technical specifications</div>
                        <div>• Source files (if applicable)</div>
                        <div>• Progress updates/reviews</div>
                        <div>• Final presentation</div>
                        <div>• Usage rights/licensing</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Review & Submit */}
                {bookingStep === 4 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black">Review & Submit</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <h4 className="font-medium text-black mb-3">Project Summary</h4>
                          <div className="space-y-2 text-sm">
                            <div><span className="text-gray-600">Type:</span> {bookingData.projectType}</div>
                            <div><span className="text-gray-600">Title:</span> {bookingData.projectTitle}</div>
                            <div><span className="text-gray-600">Timeline:</span> {bookingData.timeline}</div>
                            <div><span className="text-gray-600">Budget:</span> {bookingData.budget}</div>
                            <div><span className="text-gray-600">Urgency:</span> {bookingData.urgency}</div>
                          </div>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-lg">
                          <h4 className="font-medium text-black mb-3">Communication</h4>
                          <div className="space-y-2 text-sm">
                            <div><span className="text-gray-600">Method:</span> {bookingData.preferredCommunication}</div>
                            <div><span className="text-gray-600">Response Time:</span> {selectedTalentForBooking.responseTime}</div>
                            <div><span className="text-gray-600">Working Hours:</span> {selectedTalentForBooking.workingHours}</div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="bg-green-50 p-4 rounded-lg">
                          <h4 className="font-medium text-black mb-3">💰 Final Cost Estimate</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Base Rate:</span>
                              <span>${selectedTalentForBooking.hourlyRate}/hr</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Estimated Hours:</span>
                              <span>{Math.round(calculateEstimatedCost() / selectedTalentForBooking.hourlyRate)}</span>
                            </div>
                            <div className="border-t pt-2 flex justify-between font-semibold text-lg">
                              <span className="text-black">Total:</span>
                              <span className="text-green-600">${calculateEstimatedCost().toLocaleString()}</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-blue-50 p-4 rounded-lg">
                          <h4 className="font-medium text-black mb-2">📝 Next Steps</h4>
                          <div className="text-sm text-gray-700 space-y-1">
                            <div>• Your request will be sent to {selectedTalentForBooking.name}</div>
                            <div>• They'll respond within {selectedTalentForBooking.responseTime}</div>
                            <div>• You'll receive a detailed proposal</div>
                            <div>• Payment is secured through our platform</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <Button 
                  variant="outline" 
                  onClick={handleBookingPrevious}
                  disabled={bookingStep === 1}
                  className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
                >
                  <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                  Previous
                </Button>

                <div className="text-sm text-gray-500">
                  Step {bookingStep} of 4
                </div>

                {bookingStep < 4 ? (
                  <Button 
                    onClick={handleBookingNext}
                    className="bg-black text-white hover:bg-gray-800"
                    disabled={
                      (bookingStep === 1 && (!bookingData.projectType || !bookingData.projectTitle || !bookingData.projectDescription)) ||
                      (bookingStep === 2 && (!bookingData.timeline || !bookingData.budget)) ||
                      (bookingStep === 3 && !bookingData.deliverables)
                    }
                  >
                    Continue
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button 
                    onClick={handleBookingSubmit}
                    className="bg-green-600 text-white hover:bg-green-700"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Submit Booking Request
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Comprehensive Create Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black">
              Create New Content
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Indicator */}
            <div className="flex items-center justify-center space-x-2">
              {[1, 2, 3].map((step) => (
                <React.Fragment key={step}>
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                    step <= createStep 
                      ? 'bg-black text-white border-black' 
                      : 'bg-white text-gray-400 border-gray-300'
                  }`}>
                    {step < createStep ? <Check className="h-4 w-4" /> : step}
                  </div>
                  {step < 3 && (
                    <div className={`w-8 h-0.5 ${
                      step < createStep ? 'bg-black' : 'bg-gray-300'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Step Labels */}
            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              <div className={createStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}>
                Choose Type
              </div>
              <div className={createStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}>
                Content Details
              </div>
              <div className={createStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}>
                Publish Settings
              </div>
            </div>

            {/* Step Content */}
            <div className="min-h-[500px]">
              {/* Step 1: Choose Type */}
              {createStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black text-center">What would you like to create?</h3>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      {
                        type: 'showcase',
                        title: 'Portfolio Showcase',
                        description: 'Share your latest work and attract potential clients',
                        icon: Camera,
                        color: 'bg-blue-50 border-blue-200 hover:border-blue-400',
                        iconColor: 'text-blue-600'
                      },
                      {
                        type: 'challenge',
                        title: 'Fashion Challenge',
                        description: 'Create and host your own design competition',
                        icon: Trophy,
                        color: 'bg-yellow-50 border-yellow-200 hover:border-yellow-400',
                        iconColor: 'text-yellow-600'
                      },
                      {
                        type: 'collaboration',
                        title: 'Collaboration Request',
                        description: 'Find partners for your next creative project',
                        icon: Handshake,
                        color: 'bg-green-50 border-green-200 hover:border-green-400',
                        iconColor: 'text-green-600'
                      },
                      {
                        type: 'mentorship',
                        title: 'Mentorship Opportunity',
                        description: 'Offer your expertise or find a mentor',
                        icon: GraduationCap,
                        color: 'bg-purple-50 border-purple-200 hover:border-purple-400',
                        iconColor: 'text-purple-600'
                      },
                      {
                        type: 'project',
                        title: 'Project Brief',
                        description: 'Post a detailed project for others to bid on',
                        icon: Briefcase,
                        color: 'bg-orange-50 border-orange-200 hover:border-orange-400',
                        iconColor: 'text-orange-600'
                      },
                      {
                        type: 'event',
                        title: 'Fashion Event',
                        description: 'Organize shows, workshops, or networking events',
                        icon: Calendar,
                        color: 'bg-pink-50 border-pink-200 hover:border-pink-400',
                        iconColor: 'text-pink-600'
                      }
                    ].map((option) => (
                      <Card 
                        key={option.type}
                        className={`cursor-pointer border-2 transition-all duration-200 ${
                          createType === option.type 
                            ? 'border-black bg-gray-50' 
                            : option.color
                        }`}
                        onClick={() => setCreateType(option.type)}
                      >
                        <CardContent className="p-6 text-center space-y-4">
                          <div className="flex justify-center">
                            <option.icon className={`h-12 w-12 ${
                              createType === option.type ? 'text-black' : option.iconColor
                            }`} />
                          </div>
                          <div className="space-y-2">
                            <h4 className="font-semibold text-black">{option.title}</h4>
                            <p className="text-sm text-gray-600 leading-relaxed">
                              {option.description}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {createType && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-black mb-2">✨ Why Create This?</h4>
                      <div className="text-sm text-gray-700">
                        {createType === 'showcase' && (
                          <ul className="space-y-1">
                            <li>• Increase your visibility to potential clients</li>
                            <li>• Build your professional portfolio</li>
                            <li>• Receive feedback from the community</li>
                            <li>• Establish yourself as a thought leader</li>
                          </ul>
                        )}
                        {createType === 'challenge' && (
                          <ul className="space-y-1">
                            <li>• Build your brand as a challenge host</li>
                            <li>• Discover emerging talent</li>
                            <li>• Create buzz around your projects</li>
                            <li>• Establish industry connections</li>
                          </ul>
                        )}
                        {createType === 'collaboration' && (
                          <ul className="space-y-1">
                            <li>• Find like-minded creative partners</li>
                            <li>• Expand your skill set through collaboration</li>
                            <li>• Share costs and resources</li>
                            <li>• Build lasting professional relationships</li>
                          </ul>
                        )}
                        {createType === 'mentorship' && (
                          <ul className="space-y-1">
                            <li>• Share your expertise with the next generation</li>
                            <li>• Build a network of mentees</li>
                            <li>• Generate additional income</li>
                            <li>• Enhance your reputation as an expert</li>
                          </ul>
                        )}
                        {createType === 'project' && (
                          <ul className="space-y-1">
                            <li>• Get competitive bids for your project</li>
                            <li>• Find specialized talent quickly</li>
                            <li>• Compare different approaches</li>
                            <li>• Ensure quality through competition</li>
                          </ul>
                        )}
                        {createType === 'event' && (
                          <ul className="space-y-1">
                            <li>• Build a community around your brand</li>
                            <li>• Generate leads and new connections</li>
                            <li>• Establish yourself as an industry leader</li>
                            <li>• Create memorable experiences</li>
                          </ul>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Step 2: Content Details */}
              {createStep === 2 && createType && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black">
                    {createType === 'showcase' && 'Showcase Details'}
                    {createType === 'challenge' && 'Challenge Details'}
                    {createType === 'collaboration' && 'Collaboration Details'}
                    {createType === 'mentorship' && 'Mentorship Details'}
                    {createType === 'project' && 'Project Details'}
                    {createType === 'event' && 'Event Details'}
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Title *
                        </label>
                        <Input 
                          value={createData.title}
                          onChange={(e) => updateCreateData('title', e.target.value)}
                          placeholder={
                            createType === 'showcase' ? 'Enter showcase title' :
                            createType === 'challenge' ? 'Enter challenge title' :
                            createType === 'collaboration' ? 'Enter collaboration title' :
                            createType === 'mentorship' ? 'Enter mentorship title' :
                            createType === 'project' ? 'Enter project title' :
                            'Enter event title'
                          }
                          className="border-gray-300"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Category *
                        </label>
                        <Select value={createData.category} onValueChange={(value) => updateCreateData('category', value)}>
                          <SelectTrigger className="border-gray-300">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent className="bg-white">
                            <SelectItem value="fashion-design">Fashion Design</SelectItem>
                            <SelectItem value="photography">Photography</SelectItem>
                            <SelectItem value="styling">Styling</SelectItem>
                            <SelectItem value="pattern-making">Pattern Making</SelectItem>
                            <SelectItem value="sustainable-fashion">Sustainable Fashion</SelectItem>
                            <SelectItem value="streetwear">Streetwear</SelectItem>
                            <SelectItem value="haute-couture">Haute Couture</SelectItem>
                            <SelectItem value="textile-design">Textile Design</SelectItem>
                            <SelectItem value="fashion-tech">Fashion Tech</SelectItem>
                            <SelectItem value="branding">Branding</SelectItem>
                            <SelectItem value="marketing">Marketing</SelectItem>
                            <SelectItem value="consulting">Consulting</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {(createType === 'project' || createType === 'challenge') && (
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Budget Range
                          </label>
                          <Select value={createData.budget} onValueChange={(value) => updateCreateData('budget', value)}>
                            <SelectTrigger className="border-gray-300">
                              <SelectValue placeholder="Select budget range" />
                            </SelectTrigger>
                            <SelectContent className="bg-white">
                              <SelectItem value="under-500">Under $500</SelectItem>
                              <SelectItem value="500-1000">$500 - $1,000</SelectItem>
                              <SelectItem value="1000-2500">$1,000 - $2,500</SelectItem>
                              <SelectItem value="2500-5000">$2,500 - $5,000</SelectItem>
                              <SelectItem value="5000-10000">$5,000 - $10,000</SelectItem>
                              <SelectItem value="10000+">$10,000+</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      )}

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Timeline
                        </label>
                        <Select value={createData.timeline} onValueChange={(value) => updateCreateData('timeline', value)}>
                          <SelectTrigger className="border-gray-300">
                            <SelectValue placeholder="Select timeline" />
                          </SelectTrigger>
                          <SelectContent className="bg-white">
                            <SelectItem value="asap">ASAP</SelectItem>
                            <SelectItem value="1-week">Within 1 week</SelectItem>
                            <SelectItem value="2-weeks">Within 2 weeks</SelectItem>
                            <SelectItem value="1-month">Within 1 month</SelectItem>
                            <SelectItem value="2-months">Within 2 months</SelectItem>
                            <SelectItem value="3-months">Within 3 months</SelectItem>
                            <SelectItem value="flexible">Flexible</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Description *
                        </label>
                        <Textarea 
                          value={createData.description}
                          onChange={(e) => updateCreateData('description', e.target.value)}
                          placeholder="Provide a detailed description..."
                          className="border-gray-300 h-32 resize-none"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Required Skills/Experience
                        </label>
                        <Textarea 
                          value={createData.requirements}
                          onChange={(e) => updateCreateData('requirements', e.target.value)}
                          placeholder="List any specific requirements..."
                          className="border-gray-300 h-20 resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Tags Section */}
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-black">
                      Tags (Press Enter to add)
                    </label>
                    <Input 
                      placeholder="Add relevant tags..."
                      className="border-gray-300"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          const target = e.target as HTMLInputElement;
                          addTag(target.value);
                          target.value = '';
                        }
                      }}
                    />
                    {createData.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {createData.tags.map((tag, index) => (
                          <Badge 
                            key={index} 
                            variant="outline" 
                            className="border-gray-300 text-gray-700"
                          >
                            #{tag}
                            <X 
                              className="h-3 w-3 ml-1 cursor-pointer hover:text-red-500" 
                              onClick={() => removeTag(tag)}
                            />
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Skills Section for Collaboration/Mentorship */}
                  {(createType === 'collaboration' || createType === 'mentorship') && (
                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-black">
                        Skills Involved (Press Enter to add)
                      </label>
                      <Input 
                        placeholder="Add skills..."
                        className="border-gray-300"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            const target = e.target as HTMLInputElement;
                            addSkill(target.value);
                            target.value = '';
                          }
                        }}
                      />
                      {createData.skills.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {createData.skills.map((skill, index) => (
                            <Badge 
                              key={index} 
                              className="bg-black text-white"
                            >
                              {skill}
                              <X 
                                className="h-3 w-3 ml-1 cursor-pointer hover:text-red-300" 
                                onClick={() => removeSkill(skill)}
                              />
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Publish Settings */}
              {createStep === 3 && createType && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black">Publish Settings & Contact</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Visibility
                        </label>
                        <Select value={createData.visibility} onValueChange={(value) => updateCreateData('visibility', value)}>
                          <SelectTrigger className="border-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white">
                            <SelectItem value="public">Public - Visible to everyone</SelectItem>
                            <SelectItem value="members">Members Only - Visible to platform members</SelectItem>
                            <SelectItem value="private">Private - Visible by invitation only</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Portfolio/Work Link
                        </label>
                        <Input 
                          value={createData.portfolioLink}
                          onChange={(e) => updateCreateData('portfolioLink', e.target.value)}
                          placeholder="https://your-portfolio.com"
                          className="border-gray-300"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Contact Information
                        </label>
                        <Textarea 
                          value={createData.contactInfo}
                          onChange={(e) => updateCreateData('contactInfo', e.target.value)}
                          placeholder="Email, social media, or preferred contact method..."
                          className="border-gray-300 h-20 resize-none"
                        />
                      </div>

                      {createType === 'collaboration' && (
                        <div className="flex items-center space-x-2">
                          <input 
                            type="checkbox" 
                            id="collaboration-check"
                            checked={createData.collaboration}
                            onChange={(e) => updateCreateData('collaboration', e.target.checked)}
                            className="rounded border-gray-300"
                          />
                          <label htmlFor="collaboration-check" className="text-sm text-gray-700">
                            Open to long-term partnerships
                          </label>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-medium text-black mb-3">📋 Summary</h4>
                        <div className="space-y-2 text-sm">
                          <div><span className="text-gray-600">Type:</span> {createType}</div>
                          <div><span className="text-gray-600">Title:</span> {createData.title}</div>
                          <div><span className="text-gray-600">Category:</span> {createData.category}</div>
                          <div><span className="text-gray-600">Timeline:</span> {createData.timeline}</div>
                          {createData.budget && (
                            <div><span className="text-gray-600">Budget:</span> {createData.budget}</div>
                          )}
                          <div><span className="text-gray-600">Visibility:</span> {createData.visibility}</div>
                          <div><span className="text-gray-600">Tags:</span> {createData.tags.length} added</div>
                        </div>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-medium text-black mb-2">🚀 What Happens Next?</h4>
                        <div className="text-sm text-gray-700 space-y-1">
                          <div>• Your content will be published immediately</div>
                          <div>• You'll receive notifications for responses</div>
                          <div>• Analytics will be available in your dashboard</div>
                          <div>• You can edit or update anytime</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-100">
              <Button 
                variant="outline" 
                onClick={handleCreatePrevious}
                disabled={createStep === 1}
                className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
              >
                <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                Previous
              </Button>

              <div className="text-sm text-gray-500">
                Step {createStep} of 3
              </div>

              {createStep < 3 ? (
                <Button 
                  onClick={handleCreateNext}
                  className="bg-black text-white hover:bg-gray-800"
                  disabled={
                    (createStep === 1 && !createType) ||
                    (createStep === 2 && (!createData.title || !createData.description || !createData.category))
                  }
                >
                  Continue
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button 
                  onClick={handleCreateSubmit}
                  className="bg-green-600 text-white hover:bg-green-700"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Publish Now
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Join Challenge Modal */}
      <Dialog open={isJoinChallengeModalOpen} onOpenChange={setIsJoinChallengeModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black">
              Join Challenge: {selectedChallengeForJoin?.title}
            </DialogTitle>
          </DialogHeader>

          {selectedChallengeForJoin && (
            <div className="space-y-6">
              {/* Challenge Summary */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-yellow-600" />
                      <span className="font-medium text-black">Prize: {selectedChallengeForJoin.prize}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-red-600" />
                      <span className="text-sm text-gray-700">Deadline: {selectedChallengeForJoin.deadline}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-600" />
                      <span className="text-sm text-gray-700">{selectedChallengeForJoin.participants.toLocaleString()} participants</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Building className="h-5 w-5 text-purple-600" />
                      <span className="text-sm text-gray-700">Sponsor: {selectedChallengeForJoin.sponsor}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-orange-600" />
                      <span className="text-sm text-gray-700">Difficulty: {selectedChallengeForJoin.difficulty}</span>
                    </div>
                    <Badge className="bg-black text-white">
                      {selectedChallengeForJoin.category}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Progress Indicator */}
              <div className="flex items-center justify-center space-x-2">
                {[1, 2, 3, 4].map((step) => (
                  <React.Fragment key={step}>
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                      step <= joinStep 
                        ? 'bg-black text-white border-black' 
                        : 'bg-white text-gray-400 border-gray-300'
                    }`}>
                      {step < joinStep ? <Check className="h-4 w-4" /> : step}
                    </div>
                    {step < 4 && (
                      <div className={`w-8 h-0.5 ${
                        step < joinStep ? 'bg-black' : 'bg-gray-300'
                      }`} />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Step Labels */}
              <div className="grid grid-cols-4 gap-4 text-center text-sm">
                <div className={joinStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}>
                  Personal Info
                </div>
                <div className={joinStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}>
                  Experience & Skills
                </div>
                <div className={joinStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}>
                  Challenge Concept
                </div>
                <div className={joinStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}>
                  Final Review
                </div>
              </div>

              {/* Step Content */}
              <div className="min-h-[400px]">
                {/* Step 1: Personal Information */}
                {joinStep === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black">Personal Information</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Full Name *
                          </label>
                          <Input 
                            value={joinData.participantName}
                            onChange={(e) => updateJoinData('participantName', e.target.value)}
                            placeholder="Enter your full name"
                            className="border-gray-300"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Email Address *
                          </label>
                          <Input 
                            type="email"
                            value={joinData.email}
                            onChange={(e) => updateJoinData('email', e.target.value)}
                            placeholder="Enter your email address"
                            className="border-gray-300"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Portfolio/Website URL
                          </label>
                          <Input 
                            value={joinData.portfolio}
                            onChange={(e) => updateJoinData('portfolio', e.target.value)}
                            placeholder="https://your-portfolio.com"
                            className="border-gray-300"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Team Size
                          </label>
                          <Select value={joinData.teamSize} onValueChange={(value) => updateJoinData('teamSize', value)}>
                            <SelectTrigger className="border-gray-300">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-white">
                              <SelectItem value="1">Solo (Individual)</SelectItem>
                              <SelectItem value="2">Team of 2</SelectItem>
                              <SelectItem value="3">Team of 3</SelectItem>
                              <SelectItem value="4">Team of 4</SelectItem>
                              <SelectItem value="5+">Team of 5+</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Social Media (Optional)
                          </label>
                          <Textarea 
                            value={joinData.socialMedia}
                            onChange={(e) => updateJoinData('socialMedia', e.target.value)}
                            placeholder="Instagram, TikTok, LinkedIn profiles..."
                            className="border-gray-300 h-20 resize-none"
                          />
                        </div>

                        {joinData.teamSize !== '1' && (
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">
                              Team Members/Collaborators
                            </label>
                            <Textarea 
                              value={joinData.collaborators}
                              onChange={(e) => updateJoinData('collaborators', e.target.value)}
                              placeholder="List your team members and their roles..."
                              className="border-gray-300 h-24 resize-none"
                            />
                          </div>
                        )}

                        <div className="bg-blue-50 p-4 rounded-lg">
                          <h4 className="font-medium text-black mb-2">💡 Registration Tips</h4>
                          <ul className="text-sm text-gray-700 space-y-1">
                            <li>• Use your professional name for networking</li>
                            <li>• Portfolio links help showcase your style</li>
                            <li>• Team registration allows collaborative entries</li>
                            <li>• Social media helps build your challenge presence</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Experience & Skills */}
                {joinStep === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black">Experience & Skills</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Fashion Experience Level *
                          </label>
                          <Select value={joinData.experience} onValueChange={(value) => updateJoinData('experience', value)}>
                            <SelectTrigger className="border-gray-300">
                              <SelectValue placeholder="Select experience level" />
                            </SelectTrigger>
                            <SelectContent className="bg-white">
                              <SelectItem value="beginner">Beginner (0-1 years)</SelectItem>
                              <SelectItem value="intermediate">Intermediate (2-4 years)</SelectItem>
                              <SelectItem value="advanced">Advanced (5-9 years)</SelectItem>
                              <SelectItem value="expert">Expert (10+ years)</SelectItem>
                              <SelectItem value="student">Fashion Student</SelectItem>
                              <SelectItem value="hobbyist">Hobbyist/Enthusiast</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Previous Challenge/Competition Experience
                          </label>
                          <Textarea 
                            value={joinData.previousWork}
                            onChange={(e) => updateJoinData('previousWork', e.target.value)}
                            placeholder="Describe any relevant competitions, exhibitions, or challenges you've participated in..."
                            className="border-gray-300 h-24 resize-none"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Estimated Time Commitment
                          </label>
                          <Select value={joinData.timeline} onValueChange={(value) => updateJoinData('timeline', value)}>
                            <SelectTrigger className="border-gray-300">
                              <SelectValue placeholder="Select time commitment" />
                            </SelectTrigger>
                            <SelectContent className="bg-white">
                              <SelectItem value="part-time">Part-time (10-20 hrs/week)</SelectItem>
                              <SelectItem value="half-time">Half-time (20-30 hrs/week)</SelectItem>
                              <SelectItem value="full-time">Full-time (40+ hrs/week)</SelectItem>
                              <SelectItem value="weekends">Weekends only</SelectItem>
                              <SelectItem value="flexible">Flexible schedule</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">
                            Special Skills (Press Enter to add)
                          </label>
                          <Input 
                            placeholder="Add your special skills..."
                            className="border-gray-300"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                const target = e.target as HTMLInputElement;
                                addSpecialSkill(target.value);
                                target.value = '';
                              }
                            }}
                          />
                          {joinData.specialSkills.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-2">
                              {joinData.specialSkills.map((skill, index) => (
                                <Badge 
                                  key={index} 
                                  className="bg-black text-white"
                                >
                                  {skill}
                                  <X 
                                    className="h-3 w-3 ml-1 cursor-pointer hover:text-red-300" 
                                    onClick={() => removeSpecialSkill(skill)}
                                  />
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="bg-green-50 p-4 rounded-lg">
                          <h4 className="font-medium text-black mb-2">🎯 Skill Suggestions</h4>
                          <div className="grid grid-cols-2 gap-1 text-sm text-gray-700">
                            <div>• Pattern Making</div>
                            <div>• 3D Design</div>
                            <div>• Sustainable Materials</div>
                            <div>• Digital Illustration</div>
                            <div>• Fashion Photography</div>
                            <div>• Textile Innovation</div>
                            <div>• Trend Forecasting</div>
                            <div>• Technical Drawing</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Challenge Concept */}
                {joinStep === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black">Your Challenge Concept</h3>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Why do you want to join this challenge? *
                        </label>
                        <Textarea 
                          value={joinData.motivation}
                          onChange={(e) => updateJoinData('motivation', e.target.value)}
                          placeholder="Share your motivation and what you hope to achieve..."
                          className="border-gray-300 h-24 resize-none"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">
                          Initial Design Concept/Approach *
                        </label>
                        <Textarea 
                          value={joinData.designConcept}
                          onChange={(e) => updateJoinData('designConcept', e.target.value)}
                          placeholder="Describe your initial approach or concept for this challenge..."
                          className="border-gray-300 h-32 resize-none"
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-yellow-50 p-4 rounded-lg">
                          <h4 className="font-medium text-black mb-2">🏆 Challenge Requirements</h4>
                          <div className="text-sm text-gray-700 space-y-1">
                            <div>• Original design work only</div>
                            <div>• Submit by {selectedChallengeForJoin.deadline}</div>
                            <div>• Include design process documentation</div>
                            <div>• Follow category guidelines</div>
                            <div>• Professional presentation required</div>
                          </div>
                        </div>

                        <div className="bg-purple-50 p-4 rounded-lg">
                          <h4 className="font-medium text-black mb-2">💡 Success Tips</h4>
                          <div className="text-sm text-gray-700 space-y-1">
                            <div>• Research the sponsor's aesthetic</div>
                            <div>• Show your unique perspective</div>
                            <div>• Document your design process</div>
                            <div>• Engage with community feedback</div>
                            <div>• Submit early to avoid technical issues</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Final Review */}
                {joinStep === 4 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black">Final Review & Agreement</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <h4 className="font-medium text-black mb-3">📋 Registration Summary</h4>
                          <div className="space-y-2 text-sm">
                            <div><span className="text-gray-600">Name:</span> {joinData.participantName}</div>
                            <div><span className="text-gray-600">Email:</span> {joinData.email}</div>
                            <div><span className="text-gray-600">Experience:</span> {joinData.experience}</div>
                            <div><span className="text-gray-600">Team Size:</span> {joinData.teamSize}</div>
                            <div><span className="text-gray-600">Time Commitment:</span> {joinData.timeline}</div>
                            <div><span className="text-gray-600">Skills:</span> {joinData.specialSkills.length} added</div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-start space-x-2">
                            <input 
                              type="checkbox" 
                              id="terms-check"
                              checked={joinData.agreeToTerms}
                              onChange={(e) => updateJoinData('agreeToTerms', e.target.checked)}
                              className="rounded border-gray-300 mt-1"
                            />
                            <label htmlFor="terms-check" className="text-sm text-gray-700">
                              I agree to the challenge terms and conditions, including intellectual property guidelines and submission requirements. *
                            </label>
                          </div>

                          <div className="flex items-start space-x-2">
                            <input 
                              type="checkbox" 
                              id="deadlines-check"
                              checked={joinData.agreeToDeadlines}
                              onChange={(e) => updateJoinData('agreeToDeadlines', e.target.checked)}
                              className="rounded border-gray-300 mt-1"
                            />
                            <label htmlFor="deadlines-check" className="text-sm text-gray-700">
                              I understand and commit to meeting all challenge deadlines and requirements. *
                            </label>
                          </div>

                          <div className="flex items-start space-x-2">
                            <input 
                              type="checkbox" 
                              id="marketing-check"
                              checked={joinData.allowMarketing}
                              onChange={(e) => updateJoinData('allowMarketing', e.target.checked)}
                              className="rounded border-gray-300 mt-1"
                            />
                            <label htmlFor="marketing-check" className="text-sm text-gray-700">
                              I allow my work to be featured in challenge marketing and promotional materials.
                            </label>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="bg-green-50 p-4 rounded-lg">
                          <h4 className="font-medium text-black mb-2">🚀 What Happens Next?</h4>
                          <div className="text-sm text-gray-700 space-y-1">
                            <div>• Confirmation email sent immediately</div>
                            <div>• Challenge briefing materials within 24hrs</div>
                            <div>• Access to participant resources and community</div>
                            <div>• Regular progress check-ins and support</div>
                            <div>• Submission portal opens 2 weeks before deadline</div>
                          </div>
                        </div>

                        <div className="bg-orange-50 p-4 rounded-lg">
                          <h4 className="font-medium text-black mb-2">⚠️ Important Notes</h4>
                          <div className="text-sm text-gray-700 space-y-1">
                            <div>• Registration closes 48hrs before deadline</div>
                            <div>• All submissions must be original work</div>
                            <div>• Late submissions will not be accepted</div>
                            <div>• Winners announced within 2 weeks of deadline</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <Button 
                  variant="outline" 
                  onClick={handleJoinPrevious}
                  disabled={joinStep === 1}
                  className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
                >
                  <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                  Previous
                </Button>

                <div className="text-sm text-gray-500">
                  Step {joinStep} of 4
                </div>

                {joinStep < 4 ? (
                  <Button 
                    onClick={handleJoinNext}
                    className="bg-black text-white hover:bg-gray-800"
                    disabled={
                      (joinStep === 1 && (!joinData.participantName || !joinData.email)) ||
                      (joinStep === 2 && !joinData.experience) ||
                      (joinStep === 3 && (!joinData.motivation || !joinData.designConcept))
                    }
                  >
                    Continue
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button 
                    onClick={handleJoinSubmit}
                    className="bg-green-600 text-white hover:bg-green-700"
                    disabled={!joinData.agreeToTerms || !joinData.agreeToDeadlines}
                  >
                    <Trophy className="h-4 w-4 mr-2" />
                    Join Challenge
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}