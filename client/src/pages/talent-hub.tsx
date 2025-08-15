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
  User, Settings, Bell, Plus, Grid, List, ChevronRight, ChevronDown,
  ArrowUp, ArrowDown, Zap, Gift, Building, Briefcase,
  GraduationCap, Handshake, Radio, CheckCircle, ExternalLink,
  Download, Upload, Send, Code, Layers, Scissors, Shirt,
  Monitor, Smartphone, Tablet, Mic, Headphones, Image,
  FileText, BarChart3, PieChart, LineChart, DollarSign,
  ShoppingBag, Package, Truck, Store, CreditCard, Wallet,
  Lock, Shield, Verified, AlertCircle, Info, HelpCircle,
  ThumbsUp, ThumbsDown, Flag, MoreHorizontal, X, Check,
  RefreshCw, Archive, Trash2, Edit, Copy, Link, QrCode,
  Facebook, Twitter, Instagram, Youtube, Linkedin, Mail,
  Calculator, Receipt, FileOutput, Paperclip, Smile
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
    instagram: string;
    tiktok: string;
    youtube: string;
  };
  responseTime: string;
  languages: string[];
  certifications: string[];
  workingHours: string;
  earnings: {
    total: number;
    thisMonth: number;
    avgPerProject: number;
  };
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  category: string;
  prize: string;
  participants: number;
  deadline: string;
  sponsor: string;
  status: 'active' | 'upcoming' | 'completed';
}

interface Notification {
  id: string;
  type: 'challenge' | 'collaboration' | 'message' | 'system' | 'achievement';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  actionUrl?: string;
  metadata?: {
    challengeId?: string;
    userId?: string;
    amount?: number;
  };
}

interface BookingSession {
  id: string;
  talentId: string;
  clientName: string;
  clientEmail: string;
  sessionType: 'consultation' | 'photoshoot' | 'design' | 'styling' | 'portfolio-review';
  date: string;
  time: string;
  duration: number; // in hours
  hourlyRate: number;
  totalCost: number;
  location: 'remote' | 'studio' | 'on-location';
  specialRequests: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  equipment?: string[];
  additionalServices?: string[];
}

interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  content: string;
  timestamp: string;
  read: boolean;
  messageType: 'text' | 'image' | 'file' | 'booking-request' | 'collaboration';
  attachments?: {
    url: string;
    type: string;
    name: string;
  }[];
}

interface QuoteRequest {
  id: string;
  talentId: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  company?: string;
  projectType: 'photography' | 'design' | 'styling' | 'consultation' | 'modeling' | 'video' | 'content-creation' | 'campaign' | 'event';
  projectTitle: string;
  projectDescription: string;
  timeline: string;
  budget: {
    min: number;
    max: number;
    currency: 'USD';
  };
  deliverables: string[];
  location: 'remote' | 'studio' | 'on-location' | 'flexible';
  additionalRequirements: string;
  urgency: 'standard' | 'rush' | 'urgent';
  preferredContactMethod: 'email' | 'phone' | 'message';
  attachments?: {
    url: string;
    type: string;
    name: string;
  }[];
  status: 'pending' | 'sent' | 'reviewed' | 'quoted' | 'accepted' | 'declined';
  submittedAt: string;
}

interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  status: 'online' | 'offline' | 'away';
}

export default function TalentHub() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Modal states
  const [isJoinChallengeModalOpen, setIsJoinChallengeModalOpen] = useState(false);
  const [isChallengeDetailsModalOpen, setIsChallengeDetailsModalOpen] = useState(false);
  const [isNotificationsModalOpen, setIsNotificationsModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isMessagingModalOpen, setIsMessagingModalOpen] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isNotificationDetailsModalOpen, setIsNotificationDetailsModalOpen] = useState(false);
  const [isTalentDetailsModalOpen, setIsTalentDetailsModalOpen] = useState(false);
  const [isAddProjectModalOpen, setIsAddProjectModalOpen] = useState(false);
  const [isUploadProjectModalOpen, setIsUploadProjectModalOpen] = useState(false);
  const [isCreateTutorialModalOpen, setIsCreateTutorialModalOpen] = useState(false);
  const [isTutorialDetailsModalOpen, setIsTutorialDetailsModalOpen] = useState(false);
  const [selectedChallengeForDetails, setSelectedChallengeForDetails] = useState<Challenge | null>(null);
  const [selectedTalentForBooking, setSelectedTalentForBooking] = useState<TalentProfile | null>(null);
  const [selectedTalentForProfile, setSelectedTalentForProfile] = useState<TalentProfile | null>(null);
  const [selectedTalentForMessaging, setSelectedTalentForMessaging] = useState<TalentProfile | null>(null);
  const [selectedTalentForQuote, setSelectedTalentForQuote] = useState<TalentProfile | null>(null);
  const [selectedNotificationForDetails, setSelectedNotificationForDetails] = useState<Notification | null>(null);
  const [selectedTalentForDetails, setSelectedTalentForDetails] = useState<TalentProfile | null>(null);
  const [joinChallengeStep, setJoinChallengeStep] = useState(1);
  const [bookingStep, setBookingStep] = useState(1);
  const [quoteStep, setQuoteStep] = useState(1);
  const [addProjectStep, setAddProjectStep] = useState(1);
  const [uploadProjectStep, setUploadProjectStep] = useState(1);
  const [createTutorialStep, setCreateTutorialStep] = useState(1);
  const [editTutorialStep, setEditTutorialStep] = useState(1);

  // Form states
  const [challengeForm, setChallengeForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    portfolio: '',
    motivation: '',
    concept: '',
    timeline: '',
    resources: ''
  });

  const [bookingForm, setBookingForm] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    sessionType: '',
    date: '',
    time: '',
    duration: 1,
    location: 'remote',
    specialRequests: '',
    equipment: [] as string[],
    additionalServices: [] as string[],
    totalCost: 0
  });

  const [messageForm, setMessageForm] = useState({
    subject: '',
    content: '',
    messageType: 'text' as 'text' | 'booking-request' | 'collaboration',
    priority: 'normal' as 'low' | 'normal' | 'high' | 'urgent'
  });

  const [quoteForm, setQuoteForm] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    company: '',
    projectType: 'photography' as 'photography' | 'design' | 'styling' | 'consultation' | 'modeling' | 'video' | 'content-creation' | 'campaign' | 'event',
    projectTitle: '',
    projectDescription: '',
    timeline: '',
    budgetMin: 0,
    budgetMax: 0,
    deliverables: [] as string[],
    location: 'remote' as 'remote' | 'studio' | 'on-location' | 'flexible',
    additionalRequirements: '',
    urgency: 'standard' as 'standard' | 'rush' | 'urgent',
    preferredContactMethod: 'email' as 'email' | 'phone' | 'message'
  });

  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    category: 'photography',
    status: 'planned',
    startDate: '',
    endDate: '',
    budget: 0,
    client: '',
    clientEmail: '',
    tags: [] as string[],
    deliverables: [] as string[],
    collaborators: [] as string[],
    priority: 'medium',
    visibility: 'public',
    notes: ''
  });

  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    category: 'photography',
    files: [] as File[],
    projectType: 'portfolio',
    tags: [] as string[],
    visibility: 'public',
    thumbnailIndex: 0,
    metadata: {
      camera: '',
      lens: '',
      settings: '',
      location: '',
      date: '',
      client: '',
      software: '',
      techniques: [] as string[]
    },
    dimensions: {
      width: 0,
      height: 0,
      resolution: ''
    },
    licensing: {
      type: 'all-rights-reserved',
      usage: 'portfolio',
      commercial: false
    },
    collaboration: {
      teamMembers: [] as string[],
      roles: [] as string[],
      credits: ''
    }
  });

  const [tutorialForm, setTutorialForm] = useState({
    title: '',
    description: '',
    category: 'photography',
    difficulty: 'beginner',
    duration: 15,
    language: 'english',
    materials: [] as string[],
    objectives: [] as string[],
    outline: [
      { step: 1, title: '', description: '', duration: 5 }
    ],
    thumbnail: null as File | null,
    videoFiles: [] as File[],
    resources: [] as { name: string; type: string; url: string }[],
    prerequisites: [] as string[],
    targetAudience: 'beginners',
    tags: [] as string[],
    pricing: {
      type: 'free',
      amount: 0,
      currency: 'USD'
    },
    settings: {
      allowComments: true,
      allowRatings: true,
      publishDate: '',
      visibility: 'public'
    }
  });

  const [selectedTutorialForDetails, setSelectedTutorialForDetails] = useState<any>(null);
  const [isEditTutorialModalOpen, setIsEditTutorialModalOpen] = useState(false);
  const [selectedTutorialForEdit, setSelectedTutorialForEdit] = useState<any>(null);
  const [isSharePortfolioModalOpen, setIsSharePortfolioModalOpen] = useState(false);
  const [sharePortfolioStep, setSharePortfolioStep] = useState(1);
  const [isNotificationDetailsModalOpen, setIsNotificationDetailsModalOpen] = useState(false);
  const [selectedNotificationForDetails, setSelectedNotificationForDetails] = useState<any>(null);
  const [notificationDetailsStep, setNotificationDetailsStep] = useState(1);

  const [conversations] = useState<Conversation[]>([
    {
      id: '1',
      participantId: 'elena-rodriguez',
      participantName: 'Elena Rodriguez',
      participantAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b789?w=150&h=150&fit=crop&crop=face',
      lastMessage: 'Thanks for the collaboration proposal! I\'d love to discuss this further.',
      lastMessageTime: '2 hours ago',
      unreadCount: 2,
      status: 'online'
    },
    {
      id: '2',
      participantId: 'marcus-kim',
      participantName: 'Marcus Kim',
      participantAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      lastMessage: 'The portfolio review session was incredibly helpful. Thank you!',
      lastMessageTime: '1 day ago',
      unreadCount: 0,
      status: 'away'
    },
    {
      id: '3',
      participantId: 'sophia-chen',
      participantName: 'Sophia Chen',
      participantAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      lastMessage: 'I\'m available for the photoshoot next week. Let me know the details.',
      lastMessageTime: '3 days ago',
      unreadCount: 1,
      status: 'offline'
    }
  ]);

  const [currentMessages] = useState<Message[]>([
    {
      id: '1',
      senderId: 'user',
      recipientId: 'elena-rodriguez',
      content: 'Hi Elena! I love your work and would like to collaborate on an upcoming fashion campaign.',
      timestamp: '2025-01-15T10:30:00Z',
      read: true,
      messageType: 'text'
    },
    {
      id: '2',
      senderId: 'elena-rodriguez',
      recipientId: 'user',
      content: 'Thank you so much! I\'d be delighted to work with you. Could you share more details about the campaign concept?',
      timestamp: '2025-01-15T11:15:00Z',
      read: true,
      messageType: 'text'
    },
    {
      id: '3',
      senderId: 'elena-rodriguez',
      recipientId: 'user',
      content: 'Thanks for the collaboration proposal! I\'d love to discuss this further.',
      timestamp: '2025-01-15T12:45:00Z',
      read: false,
      messageType: 'text'
    }
  ]);

  const [profiles] = useState<TalentProfile[]>([
    {
      id: '1',
      name: 'Zara Chen',
      username: '@zarachen',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      location: 'New York, NY',
      specialty: 'Fashion Photography',
      verified: true,
      followers: 125000,
      rating: 4.9,
      level: 'Elite',
      completedProjects: 247,
      hourlyRate: 85,
      availability: 'Available',
      skills: ['Editorial Photography', 'Fashion Styling', 'Creative Direction', 'Brand Photography', 'Portrait Photography'],
      portfolio: { totalProjects: 247, featuredWorks: 18, collaborations: 89, awards: 12 },
      socialMedia: { instagram: '@zarachen', tiktok: '@zarachenphoto', youtube: 'Zara Chen Photography' },
      responseTime: '< 2 hours',
      languages: ['English', 'Mandarin', 'Spanish'],
      certifications: ['Adobe Certified Expert', 'Fashion Photography Institute'],
      workingHours: '9 AM - 7 PM EST',
      earnings: { total: 127500, thisMonth: 12800, avgPerProject: 1250 }
    },
    {
      id: '2',
      name: 'Maya Rodriguez',
      username: '@mayar_designs',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      location: 'Los Angeles, CA',
      specialty: 'Fashion Design',
      verified: true,
      followers: 89000,
      rating: 4.8,
      level: 'Established',
      completedProjects: 156,
      hourlyRate: 75,
      availability: 'Available',
      skills: ['Fashion Design', 'Pattern Making', 'Textile Design', 'Sustainable Fashion', 'Technical Drawing'],
      portfolio: { totalProjects: 156, featuredWorks: 24, collaborations: 67, awards: 8 },
      socialMedia: { instagram: '@mayar_designs', tiktok: '@mayarodfashion', youtube: 'Maya Rodriguez Designs' },
      responseTime: '< 4 hours',
      languages: ['English', 'Spanish'],
      certifications: ['Parsons Fashion Design', 'Sustainable Fashion Certificate'],
      workingHours: '10 AM - 6 PM PST',
      earnings: { total: 98750, thisMonth: 8500, avgPerProject: 890 }
    }
  ]);

  const [challenges] = useState<Challenge[]>([
    {
      id: '1',
      title: 'Sustainable Fashion Innovation Challenge',
      description: 'Create eco-friendly fashion designs using sustainable materials and production methods.',
      difficulty: 'Advanced',
      category: 'Fashion Design',
      prize: '$25,000',
      participants: 2847,
      deadline: 'March 15, 2025',
      sponsor: 'EcoFashion Alliance',
      status: 'active'
    },
    {
      id: '2',
      title: 'Street Style Photography Contest',
      description: 'Capture the essence of urban fashion through authentic street photography.',
      difficulty: 'Intermediate',
      category: 'Photography',
      prize: '$15,000',
      participants: 1952,
      deadline: 'February 28, 2025',
      sponsor: 'Urban Style Magazine',
      status: 'active'
    }
  ]);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'challenge',
      title: 'New Challenge Available',
      message: 'The Sustainable Fashion Innovation Challenge is now open for submissions. Prize pool: $25,000',
      timestamp: '2 hours ago',
      read: false,
      priority: 'high',
      actionUrl: '/talent-hub?tab=challenges',
      metadata: { challengeId: '1' }
    },
    {
      id: '2',
      type: 'collaboration',
      title: 'Collaboration Request',
      message: 'Maya Rodriguez wants to collaborate on your upcoming fashion photography project',
      timestamp: '4 hours ago',
      read: false,
      priority: 'medium',
      metadata: { userId: '2' }
    },
    {
      id: '3',
      type: 'achievement',
      title: 'Portfolio Milestone',
      message: 'Congratulations! Your portfolio has reached 1,000 views this month',
      timestamp: '1 day ago',
      read: false,
      priority: 'low'
    },
    {
      id: '4',
      type: 'system',
      title: 'Platform Update',
      message: 'New features added: Advanced portfolio analytics and AI-powered style recommendations',
      timestamp: '2 days ago',
      read: true,
      priority: 'medium'
    },
    {
      id: '5',
      type: 'message',
      title: 'New Message from Zara Chen',
      message: 'Hi! I loved your recent fashion editorial work. Would you like to discuss a potential collaboration?',
      timestamp: '3 days ago',
      read: true,
      priority: 'medium',
      metadata: { userId: '1' }
    },
    {
      id: '6',
      type: 'challenge',
      title: 'Challenge Submission Deadline',
      message: 'Reminder: Street Style Photography Contest submissions due in 5 days',
      timestamp: '5 days ago',
      read: true,
      priority: 'urgent',
      metadata: { challengeId: '2' }
    }
  ]);

  const handleJoinChallenge = (challengeId: string) => {
    setIsJoinChallengeModalOpen(true);
    setJoinChallengeStep(1);
    setChallengeForm({
      fullName: '',
      email: '',
      phone: '',
      experience: '',
      portfolio: '',
      motivation: '',
      concept: '',
      timeline: '',
      resources: ''
    });
  };

  const handleViewDetails = (challenge: Challenge) => {
    setSelectedChallengeForDetails(challenge);
    setIsChallengeDetailsModalOpen(true);
  };

  const handleMarkAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleBookSession = (talent: TalentProfile) => {
    setSelectedTalentForBooking(talent);
    setIsBookingModalOpen(true);
    setBookingStep(1);
    setBookingForm({
      clientName: '',
      clientEmail: '',
      clientPhone: '',
      sessionType: '',
      date: '',
      time: '',
      duration: 1,
      location: 'remote',
      specialRequests: '',
      equipment: [],
      additionalServices: [],
      totalCost: talent.hourlyRate
    });
  };

  const handleViewProfile = (talent: TalentProfile) => {
    setSelectedTalentForProfile(talent);
    setIsProfileModalOpen(true);
  };

  const handleSendMessage = (talent: TalentProfile) => {
    setSelectedTalentForMessaging(talent);
    setIsMessagingModalOpen(true);
    setMessageForm({
      subject: '',
      content: '',
      messageType: 'text',
      priority: 'normal'
    });
  };

  const handleRequestQuote = (talent: TalentProfile) => {
    setSelectedTalentForQuote(talent);
    setIsQuoteModalOpen(true);
    setQuoteStep(1);
    setQuoteForm({
      clientName: '',
      clientEmail: '',
      clientPhone: '',
      company: '',
      projectType: 'photography',
      projectTitle: '',
      projectDescription: '',
      timeline: '',
      budgetMin: 0,
      budgetMax: 0,
      deliverables: [],
      location: 'remote',
      additionalRequirements: '',
      urgency: 'standard',
      preferredContactMethod: 'email'
    });
  };

  const handleViewNotificationDetails = (notification: Notification) => {
    setSelectedNotificationForDetails(notification);
    setIsNotificationDetailsModalOpen(true);
    // Mark as read when viewing details
    handleMarkAsRead(notification.id);
  };

  const handleViewTalentDetails = (talent: TalentProfile) => {
    setSelectedTalentForDetails(talent);
    setIsTalentDetailsModalOpen(true);
  };

  const calculateBookingCost = () => {
    if (!selectedTalentForBooking) return 0;
    
    const baseCost = selectedTalentForBooking.hourlyRate * bookingForm.duration;
    const equipmentCost = bookingForm.equipment.length * 50; // $50 per equipment item
    const servicesCost = bookingForm.additionalServices.length * 100; // $100 per additional service
    const locationMultiplier = bookingForm.location === 'on-location' ? 1.5 : 1;
    
    return Math.round((baseCost + equipmentCost + servicesCost) * locationMultiplier);
  };

  const calculateEstimatedQuoteCost = () => {
    if (!selectedTalentForQuote) return 0;
    
    const baseCost = selectedTalentForQuote.hourlyRate * 40; // Estimate 40 hours for projects
    const projectTypeMultiplier = {
      'photography': 1.2,
      'design': 1.0,
      'styling': 1.1,
      'consultation': 0.8,
      'modeling': 1.3,
      'video': 1.5,
      'content-creation': 1.4,
      'campaign': 1.8,
      'event': 2.0
    };
    
    const urgencyMultiplier = {
      'standard': 1.0,
      'rush': 1.3,
      'urgent': 1.5
    };
    
    const locationMultiplier = {
      'remote': 1.0,
      'studio': 1.2,
      'on-location': 1.4,
      'flexible': 1.1
    };
    
    const multiplier = projectTypeMultiplier[quoteForm.projectType] * 
                     urgencyMultiplier[quoteForm.urgency] * 
                     locationMultiplier[quoteForm.location];
    
    return Math.round(baseCost * multiplier);
  };

  const filteredProfiles = profiles.filter(profile => {
    const matchesSearch = profile.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         profile.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         profile.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesSpecialty = selectedSpecialty === 'all' || profile.specialty === selectedSpecialty;
    const matchesLevel = selectedLevel === 'all' || profile.level === selectedLevel;
    
    return matchesSearch && matchesSpecialty && matchesLevel;
  });

  const renderProfile = (profile: TalentProfile) => (
    <Card key={profile.id} className="bg-white border-gray-200 hover:border-black transition-colors">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <img 
              src={profile.avatar} 
              alt={profile.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-black">{profile.name}</h3>
                {profile.verified && <Verified className="h-4 w-4 text-blue-500" />}
              </div>
              <p className="text-sm text-gray-600">{profile.username}</p>
            </div>
          </div>
          <Badge variant="outline" className={`
            ${profile.level === 'Elite' ? 'border-purple-500 text-purple-700' :
              profile.level === 'Established' ? 'border-blue-500 text-blue-700' :
              profile.level === 'Rising' ? 'border-green-500 text-green-700' :
              'border-gray-300 text-gray-600'}
          `}>
            {profile.level}
          </Badge>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="h-4 w-4" />
            {profile.location}
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Briefcase className="h-4 w-4" />
            {profile.specialty}
          </div>

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-yellow-500 fill-current" />
              <span className="font-medium text-black">{profile.rating}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-600">
              <Users className="h-4 w-4" />
              {profile.followers.toLocaleString()}
            </div>
            <Badge className={`text-xs ${
              profile.availability === 'Available' ? 'bg-green-100 text-green-800' :
              profile.availability === 'Busy' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {profile.availability}
            </Badge>
          </div>

          <div className="flex flex-wrap gap-2">
            {profile.skills.slice(0, 3).map((skill, index) => (
              <Badge key={index} variant="outline" className="border-gray-300 text-gray-600 text-xs">
                {skill}
              </Badge>
            ))}
            {profile.skills.length > 3 && (
              <Badge variant="outline" className="border-gray-300 text-gray-600 text-xs">
                +{profile.skills.length - 3} more
              </Badge>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="text-sm">
                <span className="font-semibold text-black">${profile.hourlyRate}/hr</span>
                <span className="text-gray-600 ml-2">• {profile.completedProjects} projects</span>
              </div>
            </div>
            <div className="space-y-2">
              <Button 
                size="sm" 
                variant="outline"
                className="w-full border-gray-300 text-gray-700 hover:border-black hover:text-black"
                onClick={() => handleViewProfile(profile)}
              >
                View Profile
              </Button>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  className="flex-1 bg-black text-white hover:bg-gray-800"
                  onClick={() => handleBookSession(profile)}
                >
                  Book Now
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  className="flex-1 border-gray-300 text-gray-700 hover:border-black hover:text-black"
                  onClick={() => handleRequestQuote(profile)}
                >
                  Request Quote
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8">
            <div className="flex items-center justify-between mb-8">
              <div className="text-center flex-1">
                <h1 className="text-4xl font-bold text-black mb-4">Advanced Talent Hub</h1>
                <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                  Connect with top fashion professionals, discover exciting challenges, and build your creative network
                </p>
              </div>
              
              <div className="relative">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-300 hover:border-black relative"
                  onClick={() => setIsNotificationsModalOpen(true)}
                >
                  <Bell className="h-4 w-4 mr-2" />
                  Notifications
                  {unreadCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 min-w-[20px] h-5 rounded-full flex items-center justify-center">
                      {unreadCount}
                    </Badge>
                  )}
                </Button>
              </div>
            </div>

            {/* Navigation Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-6 bg-gray-100">
                <TabsTrigger value="discover" className="text-sm">Discover Talent</TabsTrigger>
                <TabsTrigger value="challenges" className="text-sm">Challenges</TabsTrigger>
                <TabsTrigger value="mentorship" className="text-sm">Mentorship</TabsTrigger>
                <TabsTrigger value="network" className="text-sm">Network</TabsTrigger>
                <TabsTrigger value="portfolio" className="text-sm">Portfolio Manager</TabsTrigger>
                <TabsTrigger value="analytics" className="text-sm">Analytics Hub</TabsTrigger>
              </TabsList>

              {/* Discover Talent Tab */}
              <TabsContent value="discover" className="space-y-6 mt-8">
                {/* Search and Filters */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex flex-col lg:flex-row gap-4 items-end">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-black mb-2">Search Talent</label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Search by name, specialty, or skills..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10 bg-white border-gray-300 focus:border-black"
                        />
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Specialty</label>
                        <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                          <SelectTrigger className="w-48 bg-white border-gray-300">
                            <SelectValue placeholder="All Specialties" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Specialties</SelectItem>
                            <SelectItem value="Fashion Photography">Fashion Photography</SelectItem>
                            <SelectItem value="Fashion Design">Fashion Design</SelectItem>
                            <SelectItem value="Styling">Styling</SelectItem>
                            <SelectItem value="Modeling">Modeling</SelectItem>
                            <SelectItem value="Creative Direction">Creative Direction</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Level</label>
                        <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                          <SelectTrigger className="w-40 bg-white border-gray-300">
                            <SelectValue placeholder="All Levels" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Levels</SelectItem>
                            <SelectItem value="Emerging">Emerging</SelectItem>
                            <SelectItem value="Rising">Rising</SelectItem>
                            <SelectItem value="Established">Established</SelectItem>
                            <SelectItem value="Elite">Elite</SelectItem>
                            <SelectItem value="Legend">Legend</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-end gap-2">
                        <Button
                          variant="outline"
                          onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                          className="border-gray-300 hover:border-black"
                        >
                          <Filter className="h-4 w-4 mr-2" />
                          Filters
                        </Button>

                        <Button
                          variant="outline"
                          onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                          className="border-gray-300 hover:border-black"
                        >
                          {viewMode === 'grid' ? <List className="h-4 w-4" /> : <Grid className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Results */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProfiles.map(renderProfile)}
                </div>
              </TabsContent>

              {/* Challenges Tab */}
              <TabsContent value="challenges" className="space-y-6 mt-8">
                <div className="grid md:grid-cols-2 gap-6">
                  {challenges.map((challenge) => (
                    <Card key={challenge.id} className="bg-white border-gray-200 hover:border-black transition-colors">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-xl text-black mb-2">{challenge.title}</CardTitle>
                            <CardDescription className="text-gray-700">
                              {challenge.description}
                            </CardDescription>
                          </div>
                          <Badge className={`ml-4 ${
                            challenge.status === 'active' ? 'bg-green-100 text-green-800' :
                            challenge.status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {challenge.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Trophy className="h-4 w-4 text-yellow-600" />
                            <span className="font-semibold text-black">{challenge.prize}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {challenge.participants.toLocaleString()} participants
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm">
                          <Badge variant="outline" className="border-black text-black">
                            {challenge.difficulty}
                          </Badge>
                          <Badge variant="outline" className="border-gray-300 text-gray-600">
                            {challenge.category}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="h-4 w-4" />
                          Deadline: {challenge.deadline}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Building className="h-4 w-4" />
                          Sponsored by {challenge.sponsor}
                        </div>

                        <div className="flex gap-2 pt-4">
                          <Button 
                            variant="outline" 
                            className="flex-1 border-gray-300 hover:border-black"
                            onClick={() => handleViewDetails(challenge)}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                          <Button 
                            className="flex-1 bg-black text-white hover:bg-gray-800"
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

              {/* Other tabs (simplified for space) */}
              <TabsContent value="mentorship" className="space-y-6 mt-8">
                <div className="text-center py-12">
                  <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-black mb-2">Mentorship Program</h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    Connect with industry mentors and accelerate your fashion career through personalized guidance.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="network" className="space-y-6 mt-8">
                <div className="text-center py-12">
                  <Globe className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-black mb-2">Professional Network</h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    Build meaningful connections with fashion professionals worldwide.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="portfolio" className="space-y-6 mt-8">
                {/* Portfolio Header */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-black mb-2">Portfolio Manager</h2>
                      <p className="text-gray-600">Showcase your work and manage your professional portfolio</p>
                    </div>
                    <div className="flex gap-3">
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setIsAddProjectModalOpen(true)}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Project
                      </Button>
                      <Button 
                        variant="outline"
                        className="border-gray-300 hover:border-black"
                        onClick={() => setIsUploadProjectModalOpen(true)}
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Upload New Project
                      </Button>
                      <Button 
                        variant="outline"
                        className="border-gray-300 hover:border-black"
                        onClick={() => setIsSharePortfolioModalOpen(true)}
                      >
                        <Share2 className="h-4 w-4 mr-2" />
                        Share Portfolio
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Portfolio Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-black mb-1">12</div>
                    <div className="text-sm text-gray-600">Total Projects</div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-green-600 mb-1">8</div>
                    <div className="text-sm text-gray-600">Completed</div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-blue-600 mb-1">3</div>
                    <div className="text-sm text-gray-600">In Progress</div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-purple-600 mb-1">4.8</div>
                    <div className="text-sm text-gray-600">Avg Rating</div>
                  </div>
                </div>

                {/* Project Filters */}
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4 text-gray-500" />
                      <span className="text-sm font-medium text-black">Filters:</span>
                    </div>
                    <Select defaultValue="all">
                      <SelectTrigger className="w-32 bg-white border-gray-300">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Projects</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="progress">In Progress</SelectItem>
                        <SelectItem value="planned">Planned</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select defaultValue="recent">
                      <SelectTrigger className="w-32 bg-white border-gray-300">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="recent">Most Recent</SelectItem>
                        <SelectItem value="oldest">Oldest First</SelectItem>
                        <SelectItem value="rating">Highest Rated</SelectItem>
                        <SelectItem value="name">Name A-Z</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="flex items-center gap-2 ml-auto">
                      <Button variant="outline" size="sm" className="border-gray-300">
                        <Grid className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="border-gray-300">
                        <List className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Project Card 1 */}
                  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-video bg-gray-100 flex items-center justify-center">
                      <Camera className="h-8 w-8 text-gray-400" />
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-black">Luxury Brand Campaign</h3>
                        <Badge className="bg-green-100 text-green-800 text-xs">Completed</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        High-end fashion photography for luxury brand's spring collection
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>Dec 2024</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span>5.0</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">Photography</Badge>
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">Luxury</Badge>
                        </div>
                        <Button size="sm" variant="outline" className="border-gray-300 hover:border-black text-xs">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Project Card 2 */}
                  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-video bg-gray-100 flex items-center justify-center">
                      <Palette className="h-8 w-8 text-gray-400" />
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-black">Sustainable Fashion Design</h3>
                        <Badge className="bg-blue-100 text-blue-800 text-xs">In Progress</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        Eco-friendly clothing line design with recycled materials
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>Jan 2025</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>75% Complete</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">Design</Badge>
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">Sustainable</Badge>
                        </div>
                        <Button size="sm" variant="outline" className="border-gray-300 hover:border-black text-xs">
                          <Edit className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Project Card 3 */}
                  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-video bg-gray-100 flex items-center justify-center">
                      <Users className="h-8 w-8 text-gray-400" />
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-black">Emerging Designer Mentorship</h3>
                        <Badge className="bg-green-100 text-green-800 text-xs">Completed</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        3-month mentorship program for new fashion designers
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>Nov 2024</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span>4.9</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">Mentorship</Badge>
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">Education</Badge>
                        </div>
                        <Button size="sm" variant="outline" className="border-gray-300 hover:border-black text-xs">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Project Card 4 */}
                  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-video bg-gray-100 flex items-center justify-center">
                      <Video className="h-8 w-8 text-gray-400" />
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-black">Fashion Week Coverage</h3>
                        <Badge className="bg-yellow-100 text-yellow-800 text-xs">Planned</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        Behind-the-scenes documentation of Paris Fashion Week 2025
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>Mar 2025</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>Not Started</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">Video</Badge>
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">Events</Badge>
                        </div>
                        <Button size="sm" variant="outline" className="border-gray-300 hover:border-black text-xs">
                          <Edit className="h-3 w-3 mr-1" />
                          Plan
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Project Card 5 */}
                  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-video bg-gray-100 flex items-center justify-center">
                      <Smartphone className="h-8 w-8 text-gray-400" />
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-black">Social Media Campaign</h3>
                        <Badge className="bg-blue-100 text-blue-800 text-xs">In Progress</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        Instagram and TikTok content creation for fashion brand
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>Jan 2025</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>40% Complete</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">Social Media</Badge>
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">Content</Badge>
                        </div>
                        <Button size="sm" variant="outline" className="border-gray-300 hover:border-black text-xs">
                          <Edit className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Project Card 6 */}
                  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-video bg-gray-100 flex items-center justify-center">
                      <Briefcase className="h-8 w-8 text-gray-400" />
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-black">Brand Identity Design</h3>
                        <Badge className="bg-green-100 text-green-800 text-xs">Completed</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        Complete brand identity package for new fashion startup
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>Oct 2024</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span>4.8</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">Branding</Badge>
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">Design</Badge>
                        </div>
                        <Button size="sm" variant="outline" className="border-gray-300 hover:border-black text-xs">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Load More Button */}
                <div className="text-center">
                  <Button variant="outline" className="border-gray-300 hover:border-black">
                    <ChevronDown className="h-4 w-4 mr-2" />
                    Load More Projects
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6 mt-8">
                {/* Analytics Hub Header */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-black mb-2">Analytics Hub</h2>
                      <p className="text-gray-600">Track your performance and growth with comprehensive analytics</p>
                    </div>
                    <div className="flex gap-3">
                      <Button 
                        variant="outline"
                        className="border-gray-300 hover:border-black"
                        onClick={() => setIsCreateTutorialModalOpen(true)}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Create Tutorial
                      </Button>
                      <Button className="bg-black text-white hover:bg-gray-800">
                        <Download className="h-4 w-4 mr-2" />
                        Export Data
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-black mb-1">2.4K</div>
                    <div className="text-sm text-gray-600">Profile Views</div>
                    <div className="text-xs text-green-600 mt-1">+12% this month</div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-black mb-1">156</div>
                    <div className="text-sm text-gray-600">Project Likes</div>
                    <div className="text-xs text-green-600 mt-1">+8% this month</div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-black mb-1">23</div>
                    <div className="text-sm text-gray-600">Collaboration Requests</div>
                    <div className="text-xs text-blue-600 mt-1">+3 this week</div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-black mb-1">$5.2K</div>
                    <div className="text-sm text-gray-600">Earnings (MTD)</div>
                    <div className="text-xs text-green-600 mt-1">+18% vs last month</div>
                  </div>
                </div>

                {/* Performance Charts */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Portfolio Performance</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Views Trend</span>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                      </div>
                      <div className="h-32 bg-gray-50 rounded flex items-center justify-center">
                        <BarChart3 className="h-8 w-8 text-gray-400" />
                        <span className="ml-2 text-sm text-gray-500">Chart visualization</span>
                      </div>
                      <div className="text-xs text-gray-500 text-center">
                        Shows 30-day portfolio view trends and engagement patterns
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Engagement Analytics</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Interaction Rate</span>
                        <span className="text-sm font-medium text-black">7.2%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Avg. Session Duration</span>
                        <span className="text-sm font-medium text-black">3m 42s</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Return Visitor Rate</span>
                        <span className="text-sm font-medium text-black">31%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Social Shares</span>
                        <span className="text-sm font-medium text-black">89</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tutorial Management Section */}
                <div className="bg-white border border-gray-200 rounded-lg">
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-black">Tutorial Management</h3>
                        <p className="text-sm text-gray-600">Create and manage your educational content</p>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">5 Published</Badge>
                    </div>
                  </div>

                  <div className="p-6 pt-0 space-y-3">
                    {/* Recent Tutorials */}
                    {[
                      { id: 1, title: "Fashion Photography Lighting Basics", views: 1240, status: "published", engagement: "89%" },
                      { id: 2, title: "Color Grading for Fashion Editorials", views: 892, status: "published", engagement: "76%" },
                      { id: 3, title: "Sustainable Fashion Design Process", views: 567, status: "draft", engagement: "N/A" }
                    ].map((tutorial) => (
                      <div key={tutorial.id} className="rounded-lg border bg-card text-card-foreground shadow-sm border-gray-200 p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-medium text-black">{tutorial.title}</h4>
                              <Badge variant="outline" className={`text-xs ${
                                tutorial.status === 'published' ? 'border-green-500 text-green-700' : 'border-yellow-500 text-yellow-700'
                              }`}>
                                {tutorial.status}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <Eye className="h-3 w-3" />
                                {tutorial.views.toLocaleString()} views
                              </span>
                              <span className="flex items-center gap-1">
                                <BarChart3 className="h-3 w-3" />
                                {tutorial.engagement} engagement
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-gray-300 hover:border-black text-xs"
                              onClick={() => {
                                setSelectedTutorialForDetails(tutorial);
                                setIsTutorialDetailsModalOpen(true);
                              }}
                            >
                              <Info className="h-3 w-3 mr-1" />
                              Details
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-gray-300 hover:border-black text-xs"
                              onClick={() => {
                                setSelectedTutorialForEdit(tutorial);
                                setIsEditTutorialModalOpen(true);
                              }}
                            >
                              <Edit className="h-3 w-3 mr-1" />
                              Edit
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Create Tutorial CTA */}
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-black transition-colors">
                      <Book className="h-8 w-8 text-gray-400 mx-auto mb-3" />
                      <h4 className="font-medium text-black mb-2">Share Your Knowledge</h4>
                      <p className="text-sm text-gray-600 mb-4">
                        Create tutorials to share your expertise and help others learn from your experience.
                      </p>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setIsCreateTutorialModalOpen(true)}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Create Tutorial
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Analytics Insights */}
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Top Performing Content</h3>
                    <div className="space-y-3">
                      {[
                        { title: "Summer Collection Shoot", views: 2140, type: "Photography" },
                        { title: "Sustainable Materials Guide", views: 1890, type: "Tutorial" },
                        { title: "Brand Identity Design", views: 1567, type: "Design" }
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <div>
                            <div className="font-medium text-black text-sm">{item.title}</div>
                            <div className="text-xs text-gray-600">{item.type}</div>
                          </div>
                          <div className="text-sm font-medium text-black">{item.views.toLocaleString()}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Audience Demographics</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Fashion Students</span>
                        <span className="text-sm font-medium text-black">34%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Professional Designers</span>
                        <span className="text-sm font-medium text-black">28%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Photographers</span>
                        <span className="text-sm font-medium text-black">22%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Other Creatives</span>
                        <span className="text-sm font-medium text-black">16%</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Growth Insights</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-gray-700">Profile growth accelerating</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Target className="h-4 w-4 text-blue-500" />
                        <span className="text-sm text-gray-700">High engagement on tutorials</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-purple-500" />
                        <span className="text-sm text-gray-700">Growing international audience</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm text-gray-700">Quality content driving growth</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Challenge Details Modal */}
      <Dialog open={isChallengeDetailsModalOpen} onOpenChange={setIsChallengeDetailsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black">
              {selectedChallengeForDetails?.title}
            </DialogTitle>
          </DialogHeader>

          {selectedChallengeForDetails && (
            <div className="space-y-6">
              {/* Challenge Summary */}
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                      {selectedChallengeForDetails.description}
                    </p>
                    
                    <div className="flex items-center gap-3 flex-wrap">
                      <Badge className={`${
                        selectedChallengeForDetails.status === 'active' ? 'bg-green-100 text-green-800' :
                        selectedChallengeForDetails.status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {selectedChallengeForDetails.status.charAt(0).toUpperCase() + selectedChallengeForDetails.status.slice(1)}
                      </Badge>
                      <Badge variant="outline" className="border-black text-black">
                        {selectedChallengeForDetails.difficulty}
                      </Badge>
                      <Badge variant="outline" className="border-gray-300 text-gray-600">
                        {selectedChallengeForDetails.category}
                      </Badge>
                    </div>
                  </div>

                  <div className="text-center space-y-4">
                    <div>
                      <Trophy className="h-12 w-12 text-yellow-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-black">{selectedChallengeForDetails.prize}</div>
                      <div className="text-sm text-gray-600">Total Prize Pool</div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="font-semibold text-black">{selectedChallengeForDetails.participants.toLocaleString()}</div>
                        <div className="text-gray-600">Participants</div>
                      </div>
                      <div>
                        <div className="font-semibold text-black">{selectedChallengeForDetails.deadline}</div>
                        <div className="text-gray-600">Deadline</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Challenge Details */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-black mb-4">Challenge Objective</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Create innovative sustainable fashion pieces that push the boundaries of eco-friendly design while maintaining high-end luxury aesthetics. This challenge focuses on demonstrating how sustainability and luxury can coexist in modern fashion.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-black mb-4">What You'll Create</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="font-medium text-black mb-2">Design Portfolio</div>
                      <div className="text-sm text-gray-600">3-5 complete outfit designs with technical specifications</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="font-medium text-black mb-2">Sustainability Report</div>
                      <div className="text-sm text-gray-600">Detailed analysis of materials and production methods</div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <div className="font-medium text-black mb-2">Prototype Creation</div>
                      <div className="text-sm text-gray-600">Physical or digital prototype of signature piece</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-black mb-4">Judging Criteria</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Innovation</span>
                        <span className="font-bold text-black">30%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Sustainability</span>
                        <span className="font-bold text-black">25%</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Execution</span>
                        <span className="font-bold text-black">25%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Presentation</span>
                        <span className="font-bold text-black">20%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-black mb-4">Requirements</h3>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <ul className="text-sm text-gray-700 space-y-2">
                      <li>• Minimum 3 complete outfit designs</li>
                      <li>• High-resolution images (300 DPI minimum)</li>
                      <li>• Technical flats and detail drawings</li>
                      <li>• Sustainability impact assessment</li>
                      <li>• Minimum 70% sustainable materials</li>
                      <li>• Submit before deadline: {selectedChallengeForDetails.deadline}</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-black mb-4">Expert Judges</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { name: "Stella McCartney", role: "Sustainable Fashion Pioneer" },
                      { name: "Gabriela Hearst", role: "Luxury Sustainability Expert" },
                      { name: "Livia Firth", role: "Green Carpet Challenge Founder" }
                    ].map((judge, index) => (
                      <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="font-medium text-black">{judge.name}</div>
                        <div className="text-sm text-gray-600">{judge.role}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <Button 
                  variant="outline" 
                  onClick={() => setIsChallengeDetailsModalOpen(false)}
                  className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
                >
                  Close Details
                </Button>

                <div className="flex gap-3">
                  <Button 
                    variant="outline"
                    className="border-gray-300 hover:border-black"
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Challenge
                  </Button>
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      setIsChallengeDetailsModalOpen(false);
                      handleJoinChallenge(selectedChallengeForDetails.id);
                    }}
                    disabled={selectedChallengeForDetails.status === 'completed'}
                  >
                    {selectedChallengeForDetails.status === 'active' ? (
                      <>
                        <Trophy className="h-4 w-4 mr-2" />
                        Join Challenge
                      </>
                    ) : selectedChallengeForDetails.status === 'upcoming' ? (
                      <>
                        <Bell className="h-4 w-4 mr-2" />
                        Get Notified
                      </>
                    ) : (
                      'Challenge Completed'
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Join Challenge Modal */}
      <Dialog open={isJoinChallengeModalOpen} onOpenChange={setIsJoinChallengeModalOpen}>
        <DialogContent className="max-w-2xl bg-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-black">Join Challenge</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Step Indicator */}
            <div className="flex items-center justify-center space-x-4 mb-6">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className={`flex items-center ${step < 4 ? 'flex-1' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step <= joinChallengeStep 
                      ? 'bg-black text-white' 
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step}
                  </div>
                  {step < 4 && (
                    <div className={`flex-1 h-0.5 mx-2 ${
                      step < joinChallengeStep ? 'bg-black' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            {/* Step Content */}
            {joinChallengeStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-black">Personal Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Full Name</label>
                    <Input
                      value={challengeForm.fullName}
                      onChange={(e) => setChallengeForm({...challengeForm, fullName: e.target.value})}
                      placeholder="Enter your full name"
                      className="border-gray-300 focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Email</label>
                    <Input
                      type="email"
                      value={challengeForm.email}
                      onChange={(e) => setChallengeForm({...challengeForm, email: e.target.value})}
                      placeholder="Enter your email"
                      className="border-gray-300 focus:border-black"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Phone Number</label>
                  <Input
                    value={challengeForm.phone}
                    onChange={(e) => setChallengeForm({...challengeForm, phone: e.target.value})}
                    placeholder="Enter your phone number"
                    className="border-gray-300 focus:border-black"
                  />
                </div>
              </div>
            )}

            {joinChallengeStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-black">Experience Assessment</h3>
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Relevant Experience</label>
                  <Textarea
                    value={challengeForm.experience}
                    onChange={(e) => setChallengeForm({...challengeForm, experience: e.target.value})}
                    placeholder="Describe your relevant experience in fashion design or sustainability..."
                    className="border-gray-300 focus:border-black min-h-[100px]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Portfolio Link</label>
                  <Input
                    value={challengeForm.portfolio}
                    onChange={(e) => setChallengeForm({...challengeForm, portfolio: e.target.value})}
                    placeholder="Link to your portfolio or relevant work"
                    className="border-gray-300 focus:border-black"
                  />
                </div>
              </div>
            )}

            {joinChallengeStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-black">Concept Submission</h3>
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Initial Concept</label>
                  <Textarea
                    value={challengeForm.concept}
                    onChange={(e) => setChallengeForm({...challengeForm, concept: e.target.value})}
                    placeholder="Describe your initial concept for the challenge..."
                    className="border-gray-300 focus:border-black min-h-[120px]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Motivation</label>
                  <Textarea
                    value={challengeForm.motivation}
                    onChange={(e) => setChallengeForm({...challengeForm, motivation: e.target.value})}
                    placeholder="Why do you want to participate in this challenge?"
                    className="border-gray-300 focus:border-black min-h-[100px]"
                  />
                </div>
              </div>
            )}

            {joinChallengeStep === 4 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-black">Final Review</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div>
                    <span className="font-medium text-black">Name:</span>
                    <span className="ml-2 text-gray-700">{challengeForm.fullName}</span>
                  </div>
                  <div>
                    <span className="font-medium text-black">Email:</span>
                    <span className="ml-2 text-gray-700">{challengeForm.email}</span>
                  </div>
                  <div>
                    <span className="font-medium text-black">Portfolio:</span>
                    <span className="ml-2 text-gray-700">{challengeForm.portfolio}</span>
                  </div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-green-800">
                    By submitting this application, you agree to the challenge terms and conditions. 
                    You will receive a confirmation email once your application is processed.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6 border-t border-gray-100">
              <Button 
                variant="outline" 
                onClick={() => {
                  if (joinChallengeStep > 1) {
                    setJoinChallengeStep(joinChallengeStep - 1);
                  } else {
                    setIsJoinChallengeModalOpen(false);
                  }
                }}
                className="border-gray-300 hover:border-black"
              >
                {joinChallengeStep === 1 ? 'Cancel' : 'Previous'}
              </Button>

              <Button 
                className="bg-black text-white hover:bg-gray-800"
                onClick={() => {
                  if (joinChallengeStep < 4) {
                    setJoinChallengeStep(joinChallengeStep + 1);
                  } else {
                    // Submit the challenge application
                    toast({
                      title: "Application Submitted!",
                      description: "Your challenge application has been submitted successfully. You'll receive a confirmation email shortly.",
                    });
                    setIsJoinChallengeModalOpen(false);
                    setJoinChallengeStep(1);
                  }
                }}
              >
                {joinChallengeStep === 4 ? 'Submit Application' : 'Next'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Notifications Modal */}
      <Dialog open={isNotificationsModalOpen} onOpenChange={setIsNotificationsModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-2xl font-bold text-black">Notifications</DialogTitle>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <Badge className="bg-red-500 text-white">
                    {unreadCount} unread
                  </Badge>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleMarkAllAsRead}
                  className="border-gray-300 hover:border-black text-xs"
                  disabled={unreadCount === 0}
                >
                  Mark All Read
                </Button>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-4 mt-6">
            {notifications.length === 0 ? (
              <div className="text-center py-12">
                <Bell className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-black mb-2">No notifications</h3>
                <p className="text-gray-600">You're all caught up! Check back later for updates.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`border rounded-lg p-4 transition-colors cursor-pointer ${
                      notification.read 
                        ? 'border-gray-200 bg-white hover:bg-gray-50' 
                        : 'border-blue-200 bg-blue-50 hover:bg-blue-100'
                    }`}
                    onClick={() => handleMarkAsRead(notification.id)}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1">
                        {/* Notification Icon */}
                        <div className={`p-2 rounded-full ${
                          notification.type === 'challenge' ? 'bg-yellow-100' :
                          notification.type === 'collaboration' ? 'bg-green-100' :
                          notification.type === 'message' ? 'bg-blue-100' :
                          notification.type === 'achievement' ? 'bg-purple-100' :
                          'bg-gray-100'
                        }`}>
                          {notification.type === 'challenge' && <Trophy className="h-4 w-4 text-yellow-600" />}
                          {notification.type === 'collaboration' && <Users className="h-4 w-4 text-green-600" />}
                          {notification.type === 'message' && <MessageCircle className="h-4 w-4 text-blue-600" />}
                          {notification.type === 'achievement' && <Award className="h-4 w-4 text-purple-600" />}
                          {notification.type === 'system' && <Settings className="h-4 w-4 text-gray-600" />}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className={`font-semibold ${notification.read ? 'text-gray-800' : 'text-black'}`}>
                              {notification.title}
                            </h4>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            )}
                          </div>
                          
                          <p className={`text-sm leading-relaxed ${notification.read ? 'text-gray-600' : 'text-gray-700'}`}>
                            {notification.message}
                          </p>
                          
                          <div className="flex items-center gap-4 mt-3">
                            <span className="text-xs text-gray-500">{notification.timestamp}</span>
                            
                            <Badge variant="outline" className={`text-xs ${
                              notification.priority === 'urgent' ? 'border-red-500 text-red-700' :
                              notification.priority === 'high' ? 'border-orange-500 text-orange-700' :
                              notification.priority === 'medium' ? 'border-blue-500 text-blue-700' :
                              'border-gray-300 text-gray-600'
                            }`}>
                              {notification.priority}
                            </Badge>

                            <Badge variant="outline" className="border-gray-300 text-gray-600 text-xs capitalize">
                              {notification.type}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-gray-300 hover:border-black text-xs"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedNotificationForDetails(notification);
                            setIsNotificationDetailsModalOpen(true);
                          }}
                        >
                          <Info className="h-3 w-3 mr-1" />
                          Details
                        </Button>
                        {notification.actionUrl && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-gray-300 hover:border-black text-xs"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (notification.type === 'challenge' && notification.metadata?.challengeId) {
                                setActiveTab('challenges');
                                setIsNotificationsModalOpen(false);
                              }
                              handleMarkAsRead(notification.id);
                            }}
                          >
                            <ExternalLink className="h-3 w-3 mr-1" />
                            View
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Additional metadata for specific notification types */}
                    {notification.type === 'challenge' && notification.metadata?.challengeId && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Trophy className="h-4 w-4" />
                          <span>Challenge ID: {notification.metadata.challengeId}</span>
                        </div>
                      </div>
                    )}

                    {notification.type === 'collaboration' && notification.metadata?.userId && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <User className="h-4 w-4" />
                          <span>User ID: {notification.metadata.userId}</span>
                        </div>
                      </div>
                    )}

                    {notification.type === 'achievement' && notification.metadata?.amount && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Award className="h-4 w-4" />
                          <span>Achievement Value: ${notification.metadata.amount.toLocaleString()}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Notification Settings */}
            <div className="border-t border-gray-200 pt-6 mt-6">
              <h4 className="font-semibold text-black mb-4">Notification Preferences</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Challenge Updates</span>
                    <Button size="sm" variant="outline" className="text-xs border-gray-300">
                      Enabled
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Collaboration Requests</span>
                    <Button size="sm" variant="outline" className="text-xs border-gray-300">
                      Enabled
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Direct Messages</span>
                    <Button size="sm" variant="outline" className="text-xs border-gray-300">
                      Enabled
                    </Button>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">System Updates</span>
                    <Button size="sm" variant="outline" className="text-xs border-gray-300">
                      Enabled
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Achievement Alerts</span>
                    <Button size="sm" variant="outline" className="text-xs border-gray-300">
                      Enabled
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Email Notifications</span>
                    <Button size="sm" variant="outline" className="text-xs border-gray-300">
                      Disabled
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Notification Statistics */}
            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <h4 className="font-semibold text-black mb-3">Notification Summary</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-xl font-bold text-black">{notifications.length}</div>
                  <div className="text-xs text-gray-600">Total</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-blue-600">{unreadCount}</div>
                  <div className="text-xs text-gray-600">Unread</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-green-600">
                    {notifications.filter(n => n.type === 'challenge').length}
                  </div>
                  <div className="text-xs text-gray-600">Challenges</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-purple-600">
                    {notifications.filter(n => n.priority === 'high' || n.priority === 'urgent').length}
                  </div>
                  <div className="text-xs text-gray-600">Priority</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-100 mt-6">
            <Button 
              variant="outline" 
              onClick={() => setIsNotificationsModalOpen(false)}
              className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
            >
              Close
            </Button>

            <div className="flex gap-3">
              <Button 
                variant="outline"
                className="border-gray-300 hover:border-black"
                onClick={() => {
                  toast({
                    title: "Settings Updated",
                    description: "Your notification preferences have been saved.",
                  });
                }}
              >
                <Settings className="h-4 w-4 mr-2" />
                Notification Settings
              </Button>
              
              <Button 
                className="bg-black text-white hover:bg-gray-800"
                onClick={() => {
                  handleMarkAllAsRead();
                  toast({
                    title: "All Notifications Read",
                    description: "All notifications have been marked as read.",
                  });
                }}
                disabled={unreadCount === 0}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Mark All Read
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Booking Session Modal */}
      <Dialog open={isBookingModalOpen} onOpenChange={setIsBookingModalOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black">
              Book Session with {selectedTalentForBooking?.name}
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
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-black">{selectedTalentForBooking.name}</h3>
                      {selectedTalentForBooking.verified && <Verified className="h-4 w-4 text-blue-500" />}
                    </div>
                    <p className="text-sm text-gray-600">{selectedTalentForBooking.specialty}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium text-black">{selectedTalentForBooking.rating}</span>
                      </div>
                      <span className="text-sm text-gray-600">${selectedTalentForBooking.hourlyRate}/hr</span>
                      <Badge className={`text-xs ${
                        selectedTalentForBooking.availability === 'Available' ? 'bg-green-100 text-green-800' :
                        selectedTalentForBooking.availability === 'Busy' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {selectedTalentForBooking.availability}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step Indicator */}
              <div className="flex items-center justify-center space-x-4 mb-6">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className={`flex items-center ${step < 4 ? 'flex-1' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= bookingStep 
                        ? 'bg-black text-white' 
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {step}
                    </div>
                    {step < 4 && (
                      <div className={`flex-1 h-0.5 mx-2 ${
                        step < bookingStep ? 'bg-black' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>

              {/* Step Content */}
              {bookingStep === 1 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-black">Contact Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Full Name</label>
                      <Input
                        value={bookingForm.clientName}
                        onChange={(e) => setBookingForm({...bookingForm, clientName: e.target.value})}
                        placeholder="Enter your full name"
                        className="border-gray-300 focus:border-black"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Email Address</label>
                      <Input
                        type="email"
                        value={bookingForm.clientEmail}
                        onChange={(e) => setBookingForm({...bookingForm, clientEmail: e.target.value})}
                        placeholder="Enter your email"
                        className="border-gray-300 focus:border-black"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Phone Number</label>
                    <Input
                      value={bookingForm.clientPhone}
                      onChange={(e) => setBookingForm({...bookingForm, clientPhone: e.target.value})}
                      placeholder="Enter your phone number"
                      className="border-gray-300 focus:border-black"
                    />
                  </div>
                </div>
              )}

              {bookingStep === 2 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-black">Session Details</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Session Type</label>
                    <Select value={bookingForm.sessionType} onValueChange={(value) => setBookingForm({...bookingForm, sessionType: value})}>
                      <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue placeholder="Select session type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="consultation">Creative Consultation</SelectItem>
                        <SelectItem value="photoshoot">Photo Shoot</SelectItem>
                        <SelectItem value="design">Fashion Design Session</SelectItem>
                        <SelectItem value="styling">Personal Styling</SelectItem>
                        <SelectItem value="portfolio-review">Portfolio Review</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Date</label>
                      <Input
                        type="date"
                        value={bookingForm.date}
                        onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                        className="border-gray-300 focus:border-black"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Time</label>
                      <Input
                        type="time"
                        value={bookingForm.time}
                        onChange={(e) => setBookingForm({...bookingForm, time: e.target.value})}
                        className="border-gray-300 focus:border-black"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Duration (hours)</label>
                      <Select 
                        value={bookingForm.duration.toString()} 
                        onValueChange={(value) => setBookingForm({...bookingForm, duration: parseInt(value)})}
                      >
                        <SelectTrigger className="bg-white border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 hour</SelectItem>
                          <SelectItem value="2">2 hours</SelectItem>
                          <SelectItem value="3">3 hours</SelectItem>
                          <SelectItem value="4">4 hours</SelectItem>
                          <SelectItem value="6">6 hours</SelectItem>
                          <SelectItem value="8">8 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Location</label>
                    <Select value={bookingForm.location} onValueChange={(value: any) => setBookingForm({...bookingForm, location: value})}>
                      <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="remote">Remote/Virtual Session</SelectItem>
                        <SelectItem value="studio">Studio Session</SelectItem>
                        <SelectItem value="on-location">On-Location (+50% fee)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {bookingStep === 3 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-black">Additional Services & Equipment</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-black mb-3">Equipment Needed (+$50 each)</label>
                    <div className="grid md:grid-cols-2 gap-3">
                      {['Professional Camera', 'Lighting Kit', 'Backdrop', 'Props Set', 'Audio Equipment', 'Makeup Kit'].map((item) => (
                        <div key={item} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={item}
                            checked={bookingForm.equipment.includes(item)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setBookingForm({...bookingForm, equipment: [...bookingForm.equipment, item]});
                              } else {
                                setBookingForm({...bookingForm, equipment: bookingForm.equipment.filter(eq => eq !== item)});
                              }
                            }}
                            className="rounded border-gray-300"
                          />
                          <label htmlFor={item} className="text-sm text-gray-700">{item}</label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-3">Additional Services (+$100 each)</label>
                    <div className="grid md:grid-cols-2 gap-3">
                      {['Rush Delivery', 'Extra Revisions', 'Photo Editing', 'Concept Development', 'Style Consultation', 'Travel Coordination'].map((service) => (
                        <div key={service} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={service}
                            checked={bookingForm.additionalServices.includes(service)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setBookingForm({...bookingForm, additionalServices: [...bookingForm.additionalServices, service]});
                              } else {
                                setBookingForm({...bookingForm, additionalServices: bookingForm.additionalServices.filter(s => s !== service)});
                              }
                            }}
                            className="rounded border-gray-300"
                          />
                          <label htmlFor={service} className="text-sm text-gray-700">{service}</label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Special Requests</label>
                    <Textarea
                      value={bookingForm.specialRequests}
                      onChange={(e) => setBookingForm({...bookingForm, specialRequests: e.target.value})}
                      placeholder="Any specific requirements, style preferences, or special instructions..."
                      className="border-gray-300 focus:border-black min-h-[80px]"
                    />
                  </div>
                </div>
              )}

              {bookingStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black">Booking Summary & Payment</h3>
                  
                  {/* Booking Details Summary */}
                  <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-black">Session Details</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Client:</span>
                            <span className="text-black">{bookingForm.clientName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Session Type:</span>
                            <span className="text-black capitalize">{bookingForm.sessionType}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Date & Time:</span>
                            <span className="text-black">{bookingForm.date} at {bookingForm.time}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Duration:</span>
                            <span className="text-black">{bookingForm.duration} hour{bookingForm.duration > 1 ? 's' : ''}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Location:</span>
                            <span className="text-black capitalize">{bookingForm.location.replace('-', ' ')}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-semibold text-black">Cost Breakdown</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Base Rate ({bookingForm.duration}h):</span>
                            <span className="text-black">${(selectedTalentForBooking.hourlyRate * bookingForm.duration).toLocaleString()}</span>
                          </div>
                          {bookingForm.equipment.length > 0 && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Equipment ({bookingForm.equipment.length} items):</span>
                              <span className="text-black">${(bookingForm.equipment.length * 50).toLocaleString()}</span>
                            </div>
                          )}
                          {bookingForm.additionalServices.length > 0 && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Additional Services ({bookingForm.additionalServices.length}):</span>
                              <span className="text-black">${(bookingForm.additionalServices.length * 100).toLocaleString()}</span>
                            </div>
                          )}
                          {bookingForm.location === 'on-location' && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">On-Location Fee (50%):</span>
                              <span className="text-black">${Math.round((selectedTalentForBooking.hourlyRate * bookingForm.duration) * 0.5).toLocaleString()}</span>
                            </div>
                          )}
                          <div className="border-t border-gray-200 pt-2 mt-3">
                            <div className="flex justify-between font-semibold">
                              <span className="text-black">Total Cost:</span>
                              <span className="text-black text-lg">${calculateBookingCost().toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Selected Services */}
                    {(bookingForm.equipment.length > 0 || bookingForm.additionalServices.length > 0) && (
                      <div className="border-t border-gray-200 pt-4">
                        {bookingForm.equipment.length > 0 && (
                          <div className="mb-3">
                            <h5 className="font-medium text-black mb-2">Equipment:</h5>
                            <div className="flex flex-wrap gap-2">
                              {bookingForm.equipment.map((item, index) => (
                                <Badge key={index} variant="outline" className="border-gray-300 text-gray-600">
                                  {item}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        {bookingForm.additionalServices.length > 0 && (
                          <div>
                            <h5 className="font-medium text-black mb-2">Additional Services:</h5>
                            <div className="flex flex-wrap gap-2">
                              {bookingForm.additionalServices.map((service, index) => (
                                <Badge key={index} variant="outline" className="border-gray-300 text-gray-600">
                                  {service}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {bookingForm.specialRequests && (
                      <div className="border-t border-gray-200 pt-4">
                        <h5 className="font-medium text-black mb-2">Special Requests:</h5>
                        <p className="text-sm text-gray-600 bg-white p-3 rounded border">
                          {bookingForm.specialRequests}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Payment Information */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-2 flex items-center gap-2">
                      <CreditCard className="h-5 w-5 text-blue-600" />
                      Payment & Booking Terms
                    </h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• 50% deposit required to confirm booking</li>
                      <li>• Remaining balance due on session day</li>
                      <li>• 24-hour cancellation policy applies</li>
                      <li>• Rescheduling available up to 48 hours in advance</li>
                      <li>• All sessions include basic consultation and planning</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6 border-t border-gray-100">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    if (bookingStep > 1) {
                      setBookingStep(bookingStep - 1);
                    } else {
                      setIsBookingModalOpen(false);
                    }
                  }}
                  className="border-gray-300 hover:border-black"
                >
                  {bookingStep === 1 ? 'Cancel' : 'Previous'}
                </Button>

                <div className="flex items-center gap-4">
                  {bookingStep === 4 && (
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Total Cost</div>
                      <div className="text-xl font-bold text-black">${calculateBookingCost().toLocaleString()}</div>
                    </div>
                  )}
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      if (bookingStep < 4) {
                        setBookingStep(bookingStep + 1);
                      } else {
                        // Submit the booking
                        toast({
                          title: "Booking Confirmed!",
                          description: `Your session with ${selectedTalentForBooking.name} has been booked. You'll receive a confirmation email shortly.`,
                        });
                        setIsBookingModalOpen(false);
                        setBookingStep(1);
                      }
                    }}
                  >
                    {bookingStep === 4 ? 'Confirm Booking' : 'Next'}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Comprehensive Profile Details Modal */}
      <Dialog open={isProfileModalOpen} onOpenChange={setIsProfileModalOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black">
              Talent Profile
            </DialogTitle>
          </DialogHeader>

          {selectedTalentForProfile && (
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-start gap-6">
                  <img 
                    src={selectedTalentForProfile.avatar} 
                    alt={selectedTalentForProfile.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h2 className="text-3xl font-bold text-black">{selectedTalentForProfile.name}</h2>
                          {selectedTalentForProfile.verified && (
                            <Badge className="bg-blue-100 text-blue-800 flex items-center gap-1">
                              <Verified className="h-3 w-3" />
                              Verified
                            </Badge>
                          )}
                        </div>
                        <p className="text-xl text-gray-600 mb-2">{selectedTalentForProfile.specialty}</p>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="h-4 w-4" />
                          <span>{selectedTalentForProfile.location}</span>
                        </div>
                      </div>
                      <Badge className={`text-sm px-3 py-1 ${
                        selectedTalentForProfile.availability === 'Available' ? 'bg-green-100 text-green-800' :
                        selectedTalentForProfile.availability === 'Busy' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {selectedTalentForProfile.availability}
                      </Badge>
                    </div>

                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="text-center p-3 bg-white rounded-lg border">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="font-bold text-black text-lg">{selectedTalentForProfile.rating}</span>
                        </div>
                        <p className="text-xs text-gray-600">Rating</p>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg border">
                        <div className="font-bold text-black text-lg">${selectedTalentForProfile.hourlyRate}</div>
                        <p className="text-xs text-gray-600">Per Hour</p>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg border">
                        <div className="font-bold text-black text-lg">{selectedTalentForProfile.completedProjects}</div>
                        <p className="text-xs text-gray-600">Projects</p>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg border">
                        <div className="font-bold text-black text-lg">{(selectedTalentForProfile.followers / 1000).toFixed(1)}K</div>
                        <p className="text-xs text-gray-600">Followers</p>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="flex gap-3">
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => {
                          setIsProfileModalOpen(false);
                          handleBookSession(selectedTalentForProfile);
                        }}
                      >
                        <Calendar className="h-4 w-4 mr-2" />
                        Book Session
                      </Button>
                      <Button 
                        variant="outline" 
                        className="border-gray-300 hover:border-black"
                        onClick={() => handleSendMessage(selectedTalentForProfile)}
                      >
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Send Message
                      </Button>
                      <Button 
                        variant="outline" 
                        className="border-gray-300 hover:border-black"
                        onClick={() => handleViewTalentDetails(selectedTalentForProfile)}
                      >
                        <Info className="h-4 w-4 mr-2" />
                        Details
                      </Button>
                      <Button variant="outline" className="border-gray-300 hover:border-black">
                        <Heart className="h-4 w-4 mr-2" />
                        Follow
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Information Tabs */}
              <div className="grid md:grid-cols-3 gap-6">
                {/* About & Skills */}
                <div className="md:col-span-2 space-y-6">
                  {/* About Section */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-black mb-4">About</h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      {selectedTalentForProfile.name} is a highly experienced {selectedTalentForProfile.specialty.toLowerCase()} with over {Math.floor(selectedTalentForProfile.completedProjects / 10)} years in the fashion industry. Known for innovative approaches and exceptional attention to detail, they have worked with leading brands and emerging designers alike.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      Specializing in cutting-edge fashion technology and sustainable design practices, {selectedTalentForProfile.name} brings both creative vision and technical expertise to every project. Their collaborative approach ensures client satisfaction while pushing creative boundaries.
                    </p>
                  </div>

                  {/* Skills & Expertise */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Skills & Expertise</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedTalentForProfile.skills.map((skill, index) => (
                        <Badge key={index} variant="outline" className="border-gray-300 text-gray-700 px-3 py-1">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Portfolio Highlights */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Portfolio Highlights</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {[1, 2, 3, 4].map((item) => (
                        <div key={item} className="bg-gray-100 aspect-square rounded-lg flex items-center justify-center">
                          <div className="text-center text-gray-500">
                            <Camera className="h-8 w-8 mx-auto mb-2" />
                            <p className="text-sm">Portfolio Item {item}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sidebar Information */}
                <div className="space-y-6">
                  {/* Professional Info */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Professional Details</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Briefcase className="h-4 w-4 text-gray-500" />
                        <div>
                          <p className="text-sm text-gray-600">Experience</p>
                          <p className="text-black font-medium">{Math.floor(selectedTalentForProfile.completedProjects / 10)}+ years</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <div>
                          <p className="text-sm text-gray-600">Response Time</p>
                          <p className="text-black font-medium">Within 2 hours</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Globe className="h-4 w-4 text-gray-500" />
                        <div>
                          <p className="text-sm text-gray-600">Languages</p>
                          <p className="text-black font-medium">English, French, Spanish</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Award className="h-4 w-4 text-gray-500" />
                        <div>
                          <p className="text-sm text-gray-600">Certifications</p>
                          <p className="text-black font-medium">Fashion Design, Digital Marketing</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Availability Calendar */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Working Hours</h3>
                    <div className="space-y-2">
                      {[
                        { day: 'Monday', hours: '9:00 AM - 6:00 PM' },
                        { day: 'Tuesday', hours: '9:00 AM - 6:00 PM' },
                        { day: 'Wednesday', hours: '9:00 AM - 6:00 PM' },
                        { day: 'Thursday', hours: '9:00 AM - 6:00 PM' },
                        { day: 'Friday', hours: '9:00 AM - 5:00 PM' },
                        { day: 'Saturday', hours: 'By appointment' },
                        { day: 'Sunday', hours: 'Closed' }
                      ].map((schedule, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span className="text-gray-600">{schedule.day}</span>
                          <span className="text-black">{schedule.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Earnings Overview */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Earnings Overview</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Earned</span>
                        <span className="text-black font-medium">${(selectedTalentForProfile.hourlyRate * selectedTalentForProfile.completedProjects * 3).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">This Month</span>
                        <span className="text-black font-medium">${(selectedTalentForProfile.hourlyRate * 15).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Average/Project</span>
                        <span className="text-black font-medium">${(selectedTalentForProfile.hourlyRate * 3).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Social Media Links */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Social Media</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                          <span className="text-pink-600 text-xs font-bold">IG</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-black font-medium">@{selectedTalentForProfile.name.toLowerCase().replace(' ', '_')}</p>
                          <p className="text-sm text-gray-600">{(selectedTalentForProfile.followers / 1000).toFixed(1)}K followers</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 text-xs font-bold">TT</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-black font-medium">@{selectedTalentForProfile.name.toLowerCase().replace(' ', '_')}</p>
                          <p className="text-sm text-gray-600">{Math.floor(selectedTalentForProfile.followers * 0.7 / 1000)}K followers</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                          <span className="text-red-600 text-xs font-bold">YT</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-black font-medium">{selectedTalentForProfile.name}</p>
                          <p className="text-sm text-gray-600">{Math.floor(selectedTalentForProfile.followers * 0.3 / 1000)}K subscribers</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reviews Section */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-black mb-4">Client Reviews</h3>
                <div className="space-y-4">
                  {[
                    {
                      name: "Sarah Johnson",
                      rating: 5,
                      comment: "Absolutely incredible work! Professional, creative, and delivered exactly what we envisioned. Highly recommend!",
                      project: "Brand Campaign Photoshoot",
                      date: "2 weeks ago"
                    },
                    {
                      name: "Michael Chen",
                      rating: 5,
                      comment: "Outstanding attention to detail and excellent communication throughout the project. Will definitely work together again.",
                      project: "Product Design Consultation",
                      date: "1 month ago"
                    },
                    {
                      name: "Emma Rodriguez",
                      rating: 4,
                      comment: "Great creative vision and professional approach. Delivered high-quality results on time and within budget.",
                      project: "Fashion Portfolio Review",
                      date: "2 months ago"
                    }
                  ].map((review, index) => (
                    <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-black">{review.name}</span>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`h-3 w-3 ${i < review.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} 
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600">{review.project}</p>
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-gray-700 text-sm">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <Button 
                  variant="outline" 
                  onClick={() => setIsProfileModalOpen(false)}
                  className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
                >
                  Close Profile
                </Button>

                <div className="flex gap-3">
                  <Button 
                    variant="outline"
                    className="border-gray-300 hover:border-black"
                    onClick={() => handleSendMessage(selectedTalentForProfile)}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      setIsProfileModalOpen(false);
                      handleBookSession(selectedTalentForProfile);
                    }}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Session Now
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Comprehensive Messaging Platform Modal */}
      <Dialog open={isMessagingModalOpen} onOpenChange={setIsMessagingModalOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black">
              Professional Messaging Center
            </DialogTitle>
          </DialogHeader>

          <div className="flex h-[75vh] bg-white border border-gray-200 rounded-lg overflow-hidden">
            {/* Conversations Sidebar */}
            <div className="w-1/3 border-r border-gray-200 flex flex-col">
              {/* Search and New Message */}
              <div className="p-4 border-b border-gray-200">
                <Input
                  placeholder="Search conversations..."
                  className="mb-3 border-gray-300 focus:border-black"
                />
                <Button 
                  className="w-full bg-black text-white hover:bg-gray-800"
                  onClick={() => selectedTalentForMessaging && handleSendMessage(selectedTalentForMessaging)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  New Message
                </Button>
              </div>

              {/* Conversations List */}
              <div className="flex-1 overflow-y-auto">
                {conversations.map((conversation) => (
                  <div key={conversation.id} className="border-b border-gray-100 p-4 hover:bg-gray-50 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <div className="relative">
                        <img 
                          src={conversation.participantAvatar} 
                          alt={conversation.participantName}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                          conversation.status === 'online' ? 'bg-green-500' :
                          conversation.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-black truncate">{conversation.participantName}</h4>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500">{conversation.lastMessageTime}</span>
                            {conversation.unreadCount > 0 && (
                              <Badge className="bg-red-500 text-white text-xs px-1.5 py-0.5 min-w-[20px] h-5 rounded-full">
                                {conversation.unreadCount}
                              </Badge>
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col">
              {selectedTalentForMessaging ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-gray-200 bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img 
                          src={selectedTalentForMessaging.avatar} 
                          alt={selectedTalentForMessaging.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-black">{selectedTalentForMessaging.name}</h3>
                            {selectedTalentForMessaging.verified && <Verified className="h-4 w-4 text-blue-500" />}
                          </div>
                          <p className="text-sm text-gray-600">{selectedTalentForMessaging.specialty}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-100 text-green-800">Online</Badge>
                        <Button variant="outline" size="sm" className="border-gray-300 hover:border-black">
                          <Phone className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="border-gray-300 hover:border-black">
                          <Video className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Message History */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {currentMessages.map((message) => (
                      <div key={message.id} className={`flex ${message.senderId === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] ${message.senderId === 'user' ? 'order-2' : 'order-1'}`}>
                          <div className={`p-3 rounded-lg ${
                            message.senderId === 'user' 
                              ? 'bg-black text-white' 
                              : 'bg-gray-100 text-gray-900'
                          }`}>
                            <p className="text-sm">{message.content}</p>
                          </div>
                          <p className={`text-xs text-gray-500 mt-1 ${message.senderId === 'user' ? 'text-right' : 'text-left'}`}>
                            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Message Composer */}
                  <div className="p-4 border-t border-gray-200 bg-gray-50">
                    <div className="space-y-3">
                      {/* Message Type and Priority */}
                      <div className="flex gap-4">
                        <div className="flex-1">
                          <label className="block text-sm font-medium text-black mb-1">Message Type</label>
                          <Select value={messageForm.messageType} onValueChange={(value: any) => setMessageForm({...messageForm, messageType: value})}>
                            <SelectTrigger className="bg-white border-gray-300">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="text">General Message</SelectItem>
                              <SelectItem value="booking-request">Booking Request</SelectItem>
                              <SelectItem value="collaboration">Collaboration Proposal</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex-1">
                          <label className="block text-sm font-medium text-black mb-1">Priority</label>
                          <Select value={messageForm.priority} onValueChange={(value: any) => setMessageForm({...messageForm, priority: value})}>
                            <SelectTrigger className="bg-white border-gray-300">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">Low Priority</SelectItem>
                              <SelectItem value="normal">Normal</SelectItem>
                              <SelectItem value="high">High Priority</SelectItem>
                              <SelectItem value="urgent">Urgent</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Subject Line */}
                      <div>
                        <label className="block text-sm font-medium text-black mb-1">Subject</label>
                        <Input
                          value={messageForm.subject}
                          onChange={(e) => setMessageForm({...messageForm, subject: e.target.value})}
                          placeholder="Enter message subject..."
                          className="border-gray-300 focus:border-black bg-white"
                        />
                      </div>

                      {/* Message Content */}
                      <div>
                        <label className="block text-sm font-medium text-black mb-1">Message</label>
                        <Textarea
                          value={messageForm.content}
                          onChange={(e) => setMessageForm({...messageForm, content: e.target.value})}
                          placeholder="Type your message here..."
                          className="border-gray-300 focus:border-black min-h-[100px] bg-white"
                        />
                      </div>

                      {/* Message Templates */}
                      <div className="flex flex-wrap gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="border-gray-300 hover:border-black text-xs"
                          onClick={() => setMessageForm({
                            ...messageForm, 
                            subject: 'Collaboration Opportunity',
                            content: `Hi ${selectedTalentForMessaging.name},\n\nI hope this message finds you well. I've been following your work and I'm impressed by your talent in ${selectedTalentForMessaging.specialty.toLowerCase()}.\n\nI have an exciting collaboration opportunity that I believe would be perfect for your skills. Would you be interested in discussing this further?\n\nLooking forward to hearing from you.\n\nBest regards`,
                            messageType: 'collaboration'
                          })}
                        >
                          Collaboration Template
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="border-gray-300 hover:border-black text-xs"
                          onClick={() => setMessageForm({
                            ...messageForm,
                            subject: 'Booking Inquiry',
                            content: `Hello ${selectedTalentForMessaging.name},\n\nI'm interested in booking your services for an upcoming project. Could we schedule a consultation to discuss the details?\n\nProject type: [Please specify]\nTimeline: [Please specify]\nBudget range: $${selectedTalentForMessaging.hourlyRate}-${selectedTalentForMessaging.hourlyRate * 5}\n\nPlease let me know your availability.\n\nThank you!`,
                            messageType: 'booking-request'
                          })}
                        >
                          Booking Template
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="border-gray-300 hover:border-black text-xs"
                          onClick={() => setMessageForm({
                            ...messageForm,
                            subject: 'Quick Question',
                            content: `Hi ${selectedTalentForMessaging.name},\n\nI have a quick question about your work process. Would you mind sharing some insights?\n\nThanks in advance!`,
                            messageType: 'text'
                          })}
                        >
                          General Inquiry
                        </Button>
                      </div>

                      {/* Send Actions */}
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" className="border-gray-300 hover:border-black">
                            <Paperclip className="h-4 w-4" />
                            Attach
                          </Button>
                          <Button variant="outline" size="sm" className="border-gray-300 hover:border-black">
                            <Image className="h-4 w-4" />
                            Image
                          </Button>
                          <Button variant="outline" size="sm" className="border-gray-300 hover:border-black">
                            <Smile className="h-4 w-4" />
                            Emoji
                          </Button>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="border-gray-300 hover:border-black"
                            onClick={() => {
                              toast({
                                title: "Draft Saved",
                                description: "Your message has been saved as a draft.",
                              });
                            }}
                          >
                            Save Draft
                          </Button>
                          <Button 
                            className="bg-black text-white hover:bg-gray-800"
                            onClick={() => {
                              if (messageForm.content.trim()) {
                                toast({
                                  title: "Message Sent!",
                                  description: `Your message has been sent to ${selectedTalentForMessaging.name}.`,
                                });
                                setMessageForm({
                                  subject: '',
                                  content: '',
                                  messageType: 'text',
                                  priority: 'normal'
                                });
                                setIsMessagingModalOpen(false);
                              }
                            }}
                            disabled={!messageForm.content.trim()}
                          >
                            <Send className="h-4 w-4 mr-2" />
                            Send Message
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <MessageCircle className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Start a Conversation</h3>
                    <p className="text-gray-600">Select a talent profile to begin messaging</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <Button 
              variant="outline" 
              onClick={() => setIsMessagingModalOpen(false)}
              className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
            >
              Close Messaging
            </Button>

            <div className="flex gap-3">
              <Button 
                variant="outline"
                className="border-gray-300 hover:border-black"
                onClick={() => {
                  toast({
                    title: "Conversation Archived",
                    description: "This conversation has been moved to your archives.",
                  });
                }}
              >
                <Archive className="h-4 w-4 mr-2" />
                Archive Chat
              </Button>
              
              {selectedTalentForMessaging && (
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    setIsMessagingModalOpen(false);
                    handleBookSession(selectedTalentForMessaging);
                  }}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Session
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Quote Request Modal */}
      <Dialog open={isQuoteModalOpen} onOpenChange={setIsQuoteModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Calculator className="h-6 w-6" />
              Request Professional Quote
            </DialogTitle>
          </DialogHeader>

          {selectedTalentForQuote && (
            <div className="space-y-6">
              {/* Talent Summary */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-4">
                  <img 
                    src={selectedTalentForQuote.avatar} 
                    alt={selectedTalentForQuote.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-black">{selectedTalentForQuote.name}</h3>
                      {selectedTalentForQuote.verified && <Verified className="h-4 w-4 text-blue-500" />}
                    </div>
                    <p className="text-sm text-gray-600">{selectedTalentForQuote.specialty}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium text-black">{selectedTalentForQuote.rating}</span>
                      </div>
                      <span className="text-sm text-gray-600">${selectedTalentForQuote.hourlyRate}/hr base rate</span>
                      <Badge className={`text-xs ${
                        selectedTalentForQuote.availability === 'Available' ? 'bg-green-100 text-green-800' :
                        selectedTalentForQuote.availability === 'Busy' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {selectedTalentForQuote.availability}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step Indicator */}
              <div className="flex items-center justify-center space-x-4 mb-6">
                {[1, 2, 3, 4, 5].map((step) => (
                  <div key={step} className={`flex items-center ${step < 5 ? 'flex-1' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= quoteStep 
                        ? 'bg-black text-white' 
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {step}
                    </div>
                    {step < 5 && (
                      <div className={`flex-1 h-0.5 mx-2 ${
                        step < quoteStep ? 'bg-black' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>

              {/* Step Content */}
              {quoteStep === 1 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-black">Contact Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Full Name *</label>
                      <Input
                        value={quoteForm.clientName}
                        onChange={(e) => setQuoteForm({...quoteForm, clientName: e.target.value})}
                        placeholder="Enter your full name"
                        className="border-gray-300 focus:border-black"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Email Address *</label>
                      <Input
                        type="email"
                        value={quoteForm.clientEmail}
                        onChange={(e) => setQuoteForm({...quoteForm, clientEmail: e.target.value})}
                        placeholder="Enter your email"
                        className="border-gray-300 focus:border-black"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Phone Number</label>
                      <Input
                        value={quoteForm.clientPhone}
                        onChange={(e) => setQuoteForm({...quoteForm, clientPhone: e.target.value})}
                        placeholder="Enter your phone number"
                        className="border-gray-300 focus:border-black"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Company/Organization</label>
                      <Input
                        value={quoteForm.company}
                        onChange={(e) => setQuoteForm({...quoteForm, company: e.target.value})}
                        placeholder="Company name (optional)"
                        className="border-gray-300 focus:border-black"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Preferred Contact Method</label>
                    <Select value={quoteForm.preferredContactMethod} onValueChange={(value: any) => setQuoteForm({...quoteForm, preferredContactMethod: value})}>
                      <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue placeholder="Select preferred contact method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="phone">Phone Call</SelectItem>
                        <SelectItem value="message">Platform Message</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {quoteStep === 2 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-black">Project Overview</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Project Type *</label>
                    <Select value={quoteForm.projectType} onValueChange={(value: any) => setQuoteForm({...quoteForm, projectType: value})}>
                      <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue placeholder="Select project type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="photography">Photography Session</SelectItem>
                        <SelectItem value="design">Fashion Design</SelectItem>
                        <SelectItem value="styling">Personal/Editorial Styling</SelectItem>
                        <SelectItem value="consultation">Style Consultation</SelectItem>
                        <SelectItem value="modeling">Modeling Services</SelectItem>
                        <SelectItem value="video">Video Production</SelectItem>
                        <SelectItem value="content-creation">Content Creation</SelectItem>
                        <SelectItem value="campaign">Marketing Campaign</SelectItem>
                        <SelectItem value="event">Event/Show</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Project Title *</label>
                    <Input
                      value={quoteForm.projectTitle}
                      onChange={(e) => setQuoteForm({...quoteForm, projectTitle: e.target.value})}
                      placeholder="Enter a descriptive project title"
                      className="border-gray-300 focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Project Description *</label>
                    <Textarea
                      value={quoteForm.projectDescription}
                      onChange={(e) => setQuoteForm({...quoteForm, projectDescription: e.target.value})}
                      placeholder="Describe your project in detail - vision, style, goals, target audience, specific requirements..."
                      className="border-gray-300 focus:border-black min-h-[120px]"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Project Timeline *</label>
                      <Input
                        value={quoteForm.timeline}
                        onChange={(e) => setQuoteForm({...quoteForm, timeline: e.target.value})}
                        placeholder="e.g., 2 weeks, 1 month, by March 15th"
                        className="border-gray-300 focus:border-black"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Project Urgency</label>
                      <Select value={quoteForm.urgency} onValueChange={(value: any) => setQuoteForm({...quoteForm, urgency: value})}>
                        <SelectTrigger className="bg-white border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="standard">Standard Timeline</SelectItem>
                          <SelectItem value="rush">Rush Job (+30% fee)</SelectItem>
                          <SelectItem value="urgent">Urgent (+50% fee)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}

              {quoteStep === 3 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-black">Budget & Requirements</h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Minimum Budget (USD)</label>
                      <Input
                        type="number"
                        value={quoteForm.budgetMin}
                        onChange={(e) => setQuoteForm({...quoteForm, budgetMin: parseInt(e.target.value) || 0})}
                        placeholder="0"
                        className="border-gray-300 focus:border-black"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Maximum Budget (USD)</label>
                      <Input
                        type="number"
                        value={quoteForm.budgetMax}
                        onChange={(e) => setQuoteForm({...quoteForm, budgetMax: parseInt(e.target.value) || 0})}
                        placeholder="0"
                        className="border-gray-300 focus:border-black"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Location Requirements</label>
                    <Select value={quoteForm.location} onValueChange={(value: any) => setQuoteForm({...quoteForm, location: value})}>
                      <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="remote">Remote/Virtual</SelectItem>
                        <SelectItem value="studio">Studio Session</SelectItem>
                        <SelectItem value="on-location">On-Location (+40% fee)</SelectItem>
                        <SelectItem value="flexible">Flexible/To Be Discussed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-3">Expected Deliverables</label>
                    <div className="grid md:grid-cols-2 gap-3">
                      {[
                        'High-res Photos', 'Edited Images', 'Raw Files', 'Video Content', 
                        'Style Guide', 'Mood Board', 'Concept Development', 'Color Consultation',
                        'Wardrobe Planning', 'Makeup/Hair Direction', 'Location Scouting', 'Post-Production'
                      ].map((deliverable) => (
                        <div key={deliverable} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={deliverable}
                            checked={quoteForm.deliverables.includes(deliverable)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setQuoteForm({...quoteForm, deliverables: [...quoteForm.deliverables, deliverable]});
                              } else {
                                setQuoteForm({...quoteForm, deliverables: quoteForm.deliverables.filter(d => d !== deliverable)});
                              }
                            }}
                            className="rounded border-gray-300"
                          />
                          <label htmlFor={deliverable} className="text-sm text-gray-700">{deliverable}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {quoteStep === 4 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-black">Additional Details</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Additional Requirements & Notes</label>
                    <Textarea
                      value={quoteForm.additionalRequirements}
                      onChange={(e) => setQuoteForm({...quoteForm, additionalRequirements: e.target.value})}
                      placeholder="Any specific technical requirements, brand guidelines, accessibility needs, special requests, or important details we should know about..."
                      className="border-gray-300 focus:border-black min-h-[100px]"
                    />
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-2 flex items-center gap-2">
                      <Info className="h-5 w-5 text-blue-600" />
                      Quote Process Information
                    </h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Professional quotes typically provided within 24-48 hours</li>
                      <li>• Detailed project breakdown and timeline included</li>
                      <li>• Revision rounds and additional services clearly outlined</li>
                      <li>• Payment terms and project milestones specified</li>
                      <li>• Free consultation call available before project start</li>
                      <li>• All quotes valid for 30 days from issue date</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Estimated Project Value</h4>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-black mb-2">
                        ${calculateEstimatedQuoteCost().toLocaleString()}
                      </div>
                      <p className="text-sm text-gray-600">
                        *Preliminary estimate based on project scope and {selectedTalentForQuote.name}'s rates
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        Final quote may vary based on detailed requirements and consultation
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {quoteStep === 5 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black">Quote Request Summary</h3>
                  
                  {/* Project Summary */}
                  <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-black">Project Details</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Client:</span>
                            <span className="text-black">{quoteForm.clientName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Project:</span>
                            <span className="text-black">{quoteForm.projectTitle}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Type:</span>
                            <span className="text-black capitalize">{quoteForm.projectType.replace('-', ' ')}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Timeline:</span>
                            <span className="text-black">{quoteForm.timeline}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Location:</span>
                            <span className="text-black capitalize">{quoteForm.location.replace('-', ' ')}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Urgency:</span>
                            <span className="text-black capitalize">{quoteForm.urgency}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-semibold text-black">Budget & Contact</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Budget Range:</span>
                            <span className="text-black">
                              ${quoteForm.budgetMin.toLocaleString()} - ${quoteForm.budgetMax.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Contact Method:</span>
                            <span className="text-black capitalize">{quoteForm.preferredContactMethod}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Email:</span>
                            <span className="text-black">{quoteForm.clientEmail}</span>
                          </div>
                          {quoteForm.clientPhone && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Phone:</span>
                              <span className="text-black">{quoteForm.clientPhone}</span>
                            </div>
                          )}
                          {quoteForm.company && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Company:</span>
                              <span className="text-black">{quoteForm.company}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Project Description */}
                    <div className="border-t border-gray-200 pt-4">
                      <h5 className="font-medium text-black mb-2">Project Description:</h5>
                      <p className="text-sm text-gray-600 bg-white p-3 rounded border">
                        {quoteForm.projectDescription}
                      </p>
                    </div>

                    {/* Deliverables */}
                    {quoteForm.deliverables.length > 0 && (
                      <div className="border-t border-gray-200 pt-4">
                        <h5 className="font-medium text-black mb-2">Expected Deliverables:</h5>
                        <div className="flex flex-wrap gap-2">
                          {quoteForm.deliverables.map((deliverable, index) => (
                            <Badge key={index} variant="outline" className="border-gray-300 text-gray-600">
                              {deliverable}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Additional Requirements */}
                    {quoteForm.additionalRequirements && (
                      <div className="border-t border-gray-200 pt-4">
                        <h5 className="font-medium text-black mb-2">Additional Requirements:</h5>
                        <p className="text-sm text-gray-600 bg-white p-3 rounded border">
                          {quoteForm.additionalRequirements}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Next Steps */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-2 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Next Steps
                    </h4>
                    <ul className="text-sm text-green-800 space-y-1">
                      <li>• Your quote request will be sent directly to {selectedTalentForQuote.name}</li>
                      <li>• You'll receive a detailed professional quote within 24-48 hours</li>
                      <li>• The quote will include project breakdown, timeline, and payment terms</li>
                      <li>• A consultation call will be scheduled to discuss details</li>
                      <li>• You can request revisions or approve the quote to begin</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6 border-t border-gray-100">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    if (quoteStep > 1) {
                      setQuoteStep(quoteStep - 1);
                    } else {
                      setIsQuoteModalOpen(false);
                    }
                  }}
                  className="border-gray-300 hover:border-black"
                >
                  {quoteStep === 1 ? 'Cancel' : 'Previous'}
                </Button>

                <div className="flex items-center gap-4">
                  {quoteStep === 5 && (
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Estimated Value</div>
                      <div className="text-xl font-bold text-black">${calculateEstimatedQuoteCost().toLocaleString()}</div>
                    </div>
                  )}
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      if (quoteStep < 5) {
                        setQuoteStep(quoteStep + 1);
                      } else {
                        // Submit the quote request
                        toast({
                          title: "Quote Request Sent!",
                          description: `Your quote request has been sent to ${selectedTalentForQuote.name}. You'll receive a professional quote within 24-48 hours.`,
                        });
                        setIsQuoteModalOpen(false);
                        setQuoteStep(1);
                      }
                    }}
                  >
                    {quoteStep === 5 ? (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send Quote Request
                      </>
                    ) : (
                      'Next'
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Comprehensive Notification Details Modal */}
      <Dialog open={isNotificationDetailsModalOpen} onOpenChange={setIsNotificationDetailsModalOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Bell className="h-6 w-6" />
              Notification Details
            </DialogTitle>
          </DialogHeader>

          {selectedNotificationForDetails && (
            <div className="space-y-6">
              {/* Notification Header */}
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-full ${
                    selectedNotificationForDetails.type === 'challenge' ? 'bg-yellow-100' :
                    selectedNotificationForDetails.type === 'collaboration' ? 'bg-green-100' :
                    selectedNotificationForDetails.type === 'message' ? 'bg-blue-100' :
                    selectedNotificationForDetails.type === 'achievement' ? 'bg-purple-100' :
                    'bg-gray-100'
                  }`}>
                    {selectedNotificationForDetails.type === 'challenge' && <Trophy className="h-6 w-6 text-yellow-600" />}
                    {selectedNotificationForDetails.type === 'collaboration' && <Users className="h-6 w-6 text-green-600" />}
                    {selectedNotificationForDetails.type === 'message' && <MessageCircle className="h-6 w-6 text-blue-600" />}
                    {selectedNotificationForDetails.type === 'achievement' && <Award className="h-6 w-6 text-purple-600" />}
                    {selectedNotificationForDetails.type === 'system' && <Settings className="h-6 w-6 text-gray-600" />}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-black">{selectedNotificationForDetails.title}</h3>
                        <div className="flex items-center gap-3 mt-2">
                          <Badge variant="outline" className={`${
                            selectedNotificationForDetails.priority === 'urgent' ? 'border-red-500 text-red-700 bg-red-50' :
                            selectedNotificationForDetails.priority === 'high' ? 'border-orange-500 text-orange-700 bg-orange-50' :
                            selectedNotificationForDetails.priority === 'medium' ? 'border-blue-500 text-blue-700 bg-blue-50' :
                            'border-gray-300 text-gray-600 bg-gray-50'
                          }`}>
                            {selectedNotificationForDetails.priority.toUpperCase()} PRIORITY
                          </Badge>
                          <Badge variant="outline" className="border-gray-300 text-gray-600 bg-gray-50 capitalize">
                            {selectedNotificationForDetails.type}
                          </Badge>
                          <span className="text-sm text-gray-500">{selectedNotificationForDetails.timestamp}</span>
                        </div>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${selectedNotificationForDetails.read ? 'bg-gray-400' : 'bg-blue-500'}`}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notification Content */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-black mb-3">Message Content</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700 leading-relaxed">{selectedNotificationForDetails.message}</p>
                  </div>
                </div>

                {/* Metadata Section */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-black mb-3">Notification Details</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className={`font-medium ${selectedNotificationForDetails.read ? 'text-gray-600' : 'text-blue-600'}`}>
                          {selectedNotificationForDetails.read ? 'Read' : 'Unread'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Type:</span>
                        <span className="font-medium text-black capitalize">{selectedNotificationForDetails.type}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Priority:</span>
                        <span className={`font-medium ${
                          selectedNotificationForDetails.priority === 'urgent' ? 'text-red-600' :
                          selectedNotificationForDetails.priority === 'high' ? 'text-orange-600' :
                          selectedNotificationForDetails.priority === 'medium' ? 'text-blue-600' :
                          'text-gray-600'
                        }`}>
                          {selectedNotificationForDetails.priority.charAt(0).toUpperCase() + selectedNotificationForDetails.priority.slice(1)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Received:</span>
                        <span className="font-medium text-black">{selectedNotificationForDetails.timestamp}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-3">Additional Information</h4>
                    <div className="space-y-3 text-sm">
                      {selectedNotificationForDetails.actionUrl && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Action Available:</span>
                          <span className="font-medium text-green-600">Yes</span>
                        </div>
                      )}
                      
                      {selectedNotificationForDetails.metadata?.challengeId && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Challenge ID:</span>
                          <span className="font-medium text-black">{selectedNotificationForDetails.metadata.challengeId}</span>
                        </div>
                      )}
                      
                      {selectedNotificationForDetails.metadata?.userId && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">User ID:</span>
                          <span className="font-medium text-black">{selectedNotificationForDetails.metadata.userId}</span>
                        </div>
                      )}
                      
                      {selectedNotificationForDetails.metadata?.amount && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Value:</span>
                          <span className="font-medium text-green-600">${selectedNotificationForDetails.metadata.amount.toLocaleString()}</span>
                        </div>
                      )}
                      
                      <div className="flex justify-between">
                        <span className="text-gray-600">Notification ID:</span>
                        <span className="font-mono text-xs text-gray-500">{selectedNotificationForDetails.id}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Type-Specific Content */}
                {selectedNotificationForDetails.type === 'challenge' && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-2 flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-yellow-600" />
                      Challenge Information
                    </h4>
                    <ul className="text-sm text-yellow-800 space-y-1">
                      <li>• This notification is related to a fashion challenge</li>
                      <li>• Click "Take Action" to view the challenge details and participate</li>
                      <li>• Challenge ID: {selectedNotificationForDetails.metadata?.challengeId || 'N/A'}</li>
                      <li>• Make sure to read all requirements before joining</li>
                    </ul>
                  </div>
                )}

                {selectedNotificationForDetails.type === 'collaboration' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-2 flex items-center gap-2">
                      <Users className="h-5 w-5 text-green-600" />
                      Collaboration Opportunity
                    </h4>
                    <ul className="text-sm text-green-800 space-y-1">
                      <li>• Someone wants to collaborate with you on a project</li>
                      <li>• Review their profile and portfolio before responding</li>
                      <li>• You can message them directly to discuss details</li>
                      <li>• User ID: {selectedNotificationForDetails.metadata?.userId || 'N/A'}</li>
                    </ul>
                  </div>
                )}

                {selectedNotificationForDetails.type === 'message' && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-2 flex items-center gap-2">
                      <MessageCircle className="h-5 w-5 text-blue-600" />
                      Direct Message
                    </h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• You have received a new direct message</li>
                      <li>• Click "Take Action" to view and respond to the message</li>
                      <li>• Messages are private between you and the sender</li>
                      <li>• You can block users if they send inappropriate content</li>
                    </ul>
                  </div>
                )}

                {selectedNotificationForDetails.type === 'achievement' && (
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-2 flex items-center gap-2">
                      <Award className="h-5 w-5 text-purple-600" />
                      Achievement Unlocked
                    </h4>
                    <ul className="text-sm text-purple-800 space-y-1">
                      <li>• Congratulations on reaching a new milestone!</li>
                      <li>• This achievement has been added to your profile</li>
                      {selectedNotificationForDetails.metadata?.amount && (
                        <li>• Achievement value: ${selectedNotificationForDetails.metadata.amount.toLocaleString()}</li>
                      )}
                      <li>• Share your achievement with the community to inspire others</li>
                    </ul>
                  </div>
                )}

                {selectedNotificationForDetails.type === 'system' && (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-2 flex items-center gap-2">
                      <Settings className="h-5 w-5 text-gray-600" />
                      System Update
                    </h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• This is an important system notification</li>
                      <li>• Please read the content carefully for important updates</li>
                      <li>• System updates may affect platform functionality</li>
                      <li>• Contact support if you have questions about this update</li>
                    </ul>
                  </div>
                )}

                {/* Related Actions */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-black mb-3">Available Actions</h4>
                  <div className="grid md:grid-cols-2 gap-3">
                    <Button
                      variant="outline"
                      className="border-gray-300 hover:border-black justify-start"
                      onClick={() => {
                        handleMarkAsRead(selectedNotificationForDetails.id);
                        toast({
                          title: "Notification Updated",
                          description: "Notification has been marked as read.",
                        });
                      }}
                      disabled={selectedNotificationForDetails.read}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      {selectedNotificationForDetails.read ? 'Already Read' : 'Mark as Read'}
                    </Button>
                    
                    <Button
                      variant="outline"
                      className="border-gray-300 hover:border-black justify-start"
                      onClick={() => {
                        toast({
                          title: "Notification Archived",
                          description: "Notification has been moved to your archives.",
                        });
                      }}
                    >
                      <Archive className="h-4 w-4 mr-2" />
                      Archive Notification
                    </Button>
                    
                    {selectedNotificationForDetails.actionUrl && (
                      <Button
                        variant="outline"
                        className="border-gray-300 hover:border-black justify-start"
                        onClick={() => {
                          if (selectedNotificationForDetails.type === 'challenge' && selectedNotificationForDetails.metadata?.challengeId) {
                            setActiveTab('challenges');
                            setIsNotificationDetailsModalOpen(false);
                            setIsNotificationsModalOpen(false);
                          }
                          handleMarkAsRead(selectedNotificationForDetails.id);
                        }}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Take Action
                      </Button>
                    )}
                    
                    <Button
                      variant="outline"
                      className="border-gray-300 hover:border-black justify-start"
                      onClick={() => {
                        toast({
                          title: "Support Contacted",
                          description: "Our support team will help you with this notification.",
                        });
                      }}
                    >
                      <HelpCircle className="h-4 w-4 mr-2" />
                      Contact Support
                    </Button>
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <Button 
                  variant="outline" 
                  onClick={() => setIsNotificationDetailsModalOpen(false)}
                  className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
                >
                  Close Details
                </Button>

                <div className="flex gap-3">
                  <Button 
                    variant="outline"
                    className="border-gray-300 hover:border-black"
                    onClick={() => {
                      // Navigate to previous/next notification
                      const currentIndex = notifications.findIndex(n => n.id === selectedNotificationForDetails.id);
                      if (currentIndex > 0) {
                        const prevNotification = notifications[currentIndex - 1];
                        setSelectedNotificationForDetails(prevNotification);
                      }
                    }}
                    disabled={notifications.findIndex(n => n.id === selectedNotificationForDetails.id) === 0}
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  
                  <Button 
                    variant="outline"
                    className="border-gray-300 hover:border-black"
                    onClick={() => {
                      // Navigate to previous/next notification
                      const currentIndex = notifications.findIndex(n => n.id === selectedNotificationForDetails.id);
                      if (currentIndex < notifications.length - 1) {
                        const nextNotification = notifications[currentIndex + 1];
                        setSelectedNotificationForDetails(nextNotification);
                      }
                    }}
                    disabled={notifications.findIndex(n => n.id === selectedNotificationForDetails.id) === notifications.length - 1}
                  >
                    Next
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                  
                  {selectedNotificationForDetails.actionUrl && (
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => {
                        if (selectedNotificationForDetails.type === 'challenge' && selectedNotificationForDetails.metadata?.challengeId) {
                          setActiveTab('challenges');
                          setIsNotificationDetailsModalOpen(false);
                          setIsNotificationsModalOpen(false);
                        }
                        handleMarkAsRead(selectedNotificationForDetails.id);
                      }}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Take Action
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Comprehensive Talent Details Modal */}
      <Dialog open={isTalentDetailsModalOpen} onOpenChange={setIsTalentDetailsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <User className="h-6 w-6" />
              Talent Professional Details
            </DialogTitle>
          </DialogHeader>

          {selectedTalentForDetails && (
            <div className="space-y-6">
              {/* Talent Overview Header */}
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-start gap-6">
                  <div className="relative">
                    <img 
                      src={selectedTalentForDetails.avatar} 
                      alt={selectedTalentForDetails.name}
                      className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                    {selectedTalentForDetails.verified && (
                      <div className="absolute -bottom-2 -right-2 bg-blue-500 rounded-full p-1">
                        <Verified className="h-4 w-4 text-white" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h2 className="text-2xl font-bold text-black">{selectedTalentForDetails.name}</h2>
                        <p className="text-lg text-gray-600 mb-2">{selectedTalentForDetails.specialty}</p>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="h-4 w-4" />
                          <span>{selectedTalentForDetails.location}</span>
                        </div>
                      </div>
                      <Badge className={`text-sm px-3 py-1 ${
                        selectedTalentForDetails.availability === 'Available' ? 'bg-green-100 text-green-800' :
                        selectedTalentForDetails.availability === 'Busy' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {selectedTalentForDetails.availability}
                      </Badge>
                    </div>

                    {/* Performance Metrics */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-3 bg-white rounded-lg border">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="font-bold text-black">{selectedTalentForDetails.rating}</span>
                        </div>
                        <p className="text-xs text-gray-600">Rating</p>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg border">
                        <div className="font-bold text-black">${selectedTalentForDetails.hourlyRate}</div>
                        <p className="text-xs text-gray-600">Per Hour</p>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg border">
                        <div className="font-bold text-black">{selectedTalentForDetails.completedProjects}</div>
                        <p className="text-xs text-gray-600">Projects</p>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg border">
                        <div className="font-bold text-black">{(selectedTalentForDetails.followers / 1000).toFixed(1)}K</div>
                        <p className="text-xs text-gray-600">Followers</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Professional Information */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Professional Background */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-black">Professional Background</h3>
                  
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3 flex items-center gap-2">
                      <Briefcase className="h-4 w-4" />
                      Experience & Expertise
                    </h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Years of Experience:</span>
                        <span className="font-medium text-black">{Math.floor(selectedTalentForDetails.completedProjects / 10)}+ years</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Specialty Focus:</span>
                        <span className="font-medium text-black">{selectedTalentForDetails.specialty}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Response Time:</span>
                        <span className="font-medium text-green-600">Within 2 hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Languages:</span>
                        <span className="font-medium text-black">English, Spanish</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3 flex items-center gap-2">
                      <Award className="h-4 w-4" />
                      Certifications & Awards
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-700">Fashion Institute Certified Designer</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-700">Top Rated Professional (2024)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-700">Sustainable Fashion Advocate</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-700">International Design Excellence Award</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Skills and Services */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-black">Skills & Services</h3>
                  
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3 flex items-center gap-2">
                      <Star className="h-4 w-4" />
                      Core Skills
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedTalentForDetails.skills.map((skill, index) => (
                        <Badge key={index} variant="outline" className="border-gray-300 text-gray-700 px-2 py-1 text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3 flex items-center gap-2">
                      <Settings className="h-4 w-4" />
                      Service Offerings
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Fashion Consultation</span>
                        <span className="text-xs text-green-600 font-medium">Available</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Design & Development</span>
                        <span className="text-xs text-green-600 font-medium">Available</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Portfolio Reviews</span>
                        <span className="text-xs text-green-600 font-medium">Available</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Creative Workshops</span>
                        <span className="text-xs text-blue-600 font-medium">By Request</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Portfolio & Work History */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
                  <Camera className="h-5 w-5" />
                  Portfolio Highlights & Work History
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-black mb-3">Recent Projects</h4>
                    <div className="space-y-3">
                      <div className="border border-gray-200 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-medium text-black">Luxury Brand Campaign</h5>
                          <Badge variant="outline" className="text-xs border-green-200 text-green-700">
                            Completed
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          Led creative direction for high-end fashion campaign featuring sustainable materials
                        </p>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Calendar className="h-3 w-3" />
                          <span>Completed: Dec 2024</span>
                        </div>
                      </div>
                      
                      <div className="border border-gray-200 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-medium text-black">Emerging Designer Mentorship</h5>
                          <Badge variant="outline" className="text-xs border-blue-200 text-blue-700">
                            Ongoing
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          Providing guidance and creative direction for up-and-coming fashion talent
                        </p>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Calendar className="h-3 w-3" />
                          <span>Started: Nov 2024</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-3">Career Highlights</h4>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                        <div>
                          <p className="text-sm font-medium text-black">Featured in Vogue Italia</p>
                          <p className="text-xs text-gray-600">Recognition for innovative sustainable design approach</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                        <div>
                          <p className="text-sm font-medium text-black">Paris Fashion Week Collaborator</p>
                          <p className="text-xs text-gray-600">Worked with multiple designers during 2024 season</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                        <div>
                          <p className="text-sm font-medium text-black">Industry Mentor & Speaker</p>
                          <p className="text-xs text-gray-600">Regular speaker at fashion design conferences</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Working Style & Preferences */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-black mb-3 flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Working Style
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Preferred Meeting Style:</span>
                      <span className="font-medium text-black">Virtual & In-Person</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Working Hours:</span>
                      <span className="font-medium text-black">9 AM - 6 PM EST</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Project Approach:</span>
                      <span className="font-medium text-black">Collaborative</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Communication Style:</span>
                      <span className="font-medium text-black">Regular Updates</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-black mb-3 flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Pricing & Availability
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Hourly Rate:</span>
                      <span className="font-medium text-black">${selectedTalentForDetails.hourlyRate}/hour</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Project Minimum:</span>
                      <span className="font-medium text-black">${selectedTalentForDetails.hourlyRate * 2}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Rush Fee:</span>
                      <span className="font-medium text-black">+50%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Booking Lead Time:</span>
                      <span className="font-medium text-black">1-2 weeks</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Client Reviews Section */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Client Reviews & Testimonials
                </h3>
                
                <div className="space-y-4">
                  <div className="border border-gray-100 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <User className="h-4 w-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium text-black text-sm">Sarah Martinez</p>
                          <p className="text-xs text-gray-500">Fashion Brand Owner</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="h-3 w-3 text-yellow-500 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      "Exceptional creative vision and professional execution. {selectedTalentForDetails.name} transformed our brand identity beyond our expectations. Highly recommend!"
                    </p>
                  </div>

                  <div className="border border-gray-100 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <User className="h-4 w-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium text-black text-sm">David Chen</p>
                          <p className="text-xs text-gray-500">Creative Director</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="h-3 w-3 text-yellow-500 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      "Professional, reliable, and incredibly talented. The collaboration exceeded all expectations and delivered results that impressed our entire team."
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <Button 
                  variant="outline" 
                  onClick={() => setIsTalentDetailsModalOpen(false)}
                  className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
                >
                  Close Details
                </Button>

                <div className="flex gap-3">
                  <Button 
                    variant="outline"
                    className="border-gray-300 hover:border-black"
                    onClick={() => {
                      setIsTalentDetailsModalOpen(false);
                      handleSendMessage(selectedTalentForDetails);
                    }}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                  
                  <Button 
                    variant="outline"
                    className="border-gray-300 hover:border-black"
                    onClick={() => {
                      setIsTalentDetailsModalOpen(false);
                      handleRequestQuote(selectedTalentForDetails);
                    }}
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Request Quote
                  </Button>
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      setIsTalentDetailsModalOpen(false);
                      handleBookSession(selectedTalentForDetails);
                    }}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Session
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Comprehensive Add Project Modal */}
      <Dialog open={isAddProjectModalOpen} onOpenChange={setIsAddProjectModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Plus className="h-6 w-6" />
              Add New Project
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  addProjectStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <span className={`text-sm ${addProjectStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Basic Info
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${addProjectStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  addProjectStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <span className={`text-sm ${addProjectStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Details
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${addProjectStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  addProjectStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  3
                </div>
                <span className={`text-sm ${addProjectStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Settings
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${addProjectStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  addProjectStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  4
                </div>
                <span className={`text-sm ${addProjectStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Review
                </span>
              </div>
            </div>

            {/* Step 1: Basic Information */}
            {addProjectStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-black mb-4">Project Basic Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Project Title *</label>
                      <Input
                        value={projectForm.title}
                        onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                        placeholder="Enter project title"
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Category *</label>
                      <Select 
                        value={projectForm.category} 
                        onValueChange={(value) => setProjectForm({...projectForm, category: value})}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="photography">Photography</SelectItem>
                          <SelectItem value="design">Design</SelectItem>
                          <SelectItem value="styling">Styling</SelectItem>
                          <SelectItem value="modeling">Modeling</SelectItem>
                          <SelectItem value="video">Video Production</SelectItem>
                          <SelectItem value="consulting">Consulting</SelectItem>
                          <SelectItem value="marketing">Marketing</SelectItem>
                          <SelectItem value="events">Events</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">Project Description *</label>
                  <Textarea
                    value={projectForm.description}
                    onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                    placeholder="Describe your project in detail..."
                    rows={4}
                    className="border-gray-300"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Status</label>
                    <Select 
                      value={projectForm.status} 
                      onValueChange={(value) => setProjectForm({...projectForm, status: value})}
                    >
                      <SelectTrigger className="border-gray-300">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="planned">Planned</SelectItem>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="on-hold">On Hold</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Priority</label>
                    <Select 
                      value={projectForm.priority} 
                      onValueChange={(value) => setProjectForm({...projectForm, priority: value})}
                    >
                      <SelectTrigger className="border-gray-300">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Visibility</label>
                    <Select 
                      value={projectForm.visibility} 
                      onValueChange={(value) => setProjectForm({...projectForm, visibility: value})}
                    >
                      <SelectTrigger className="border-gray-300">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public</SelectItem>
                        <SelectItem value="private">Private</SelectItem>
                        <SelectItem value="team">Team Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Project Details */}
            {addProjectStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-black mb-4">Project Timeline & Budget</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Start Date</label>
                      <Input
                        type="date"
                        value={projectForm.startDate}
                        onChange={(e) => setProjectForm({...projectForm, startDate: e.target.value})}
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">End Date</label>
                      <Input
                        type="date"
                        value={projectForm.endDate}
                        onChange={(e) => setProjectForm({...projectForm, endDate: e.target.value})}
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Budget ($)</label>
                      <Input
                        type="number"
                        value={projectForm.budget}
                        onChange={(e) => setProjectForm({...projectForm, budget: parseFloat(e.target.value) || 0})}
                        placeholder="0.00"
                        className="border-gray-300"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-black mb-4">Client Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Client Name</label>
                      <Input
                        value={projectForm.client}
                        onChange={(e) => setProjectForm({...projectForm, client: e.target.value})}
                        placeholder="Client or company name"
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Client Email</label>
                      <Input
                        type="email"
                        value={projectForm.clientEmail}
                        onChange={(e) => setProjectForm({...projectForm, clientEmail: e.target.value})}
                        placeholder="client@example.com"
                        className="border-gray-300"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-black mb-4">Project Tags</h3>
                  <div className="space-y-3">
                    <Input
                      placeholder="Add tags (press Enter to add)"
                      className="border-gray-300"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          const value = e.currentTarget.value.trim();
                          if (value && !projectForm.tags.includes(value)) {
                            setProjectForm({
                              ...projectForm, 
                              tags: [...projectForm.tags, value]
                            });
                            e.currentTarget.value = '';
                          }
                        }
                      }}
                    />
                    <div className="flex flex-wrap gap-2">
                      {projectForm.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="border-gray-300 text-gray-700 px-2 py-1">
                          {tag}
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-4 w-4 p-0 ml-1"
                            onClick={() => {
                              setProjectForm({
                                ...projectForm,
                                tags: projectForm.tags.filter((_, i) => i !== index)
                              });
                            }}
                          >
                            ×
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Deliverables & Team */}
            {addProjectStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-black mb-4">Project Deliverables</h3>
                  <div className="space-y-3">
                    <Input
                      placeholder="Add deliverable (press Enter to add)"
                      className="border-gray-300"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          const value = e.currentTarget.value.trim();
                          if (value && !projectForm.deliverables.includes(value)) {
                            setProjectForm({
                              ...projectForm, 
                              deliverables: [...projectForm.deliverables, value]
                            });
                            e.currentTarget.value = '';
                          }
                        }
                      }}
                    />
                    <div className="space-y-2">
                      {projectForm.deliverables.map((deliverable, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded border border-gray-200">
                          <CheckCircle className="h-4 w-4 text-gray-400" />
                          <span className="flex-1 text-sm text-black">{deliverable}</span>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-6 w-6 p-0"
                            onClick={() => {
                              setProjectForm({
                                ...projectForm,
                                deliverables: projectForm.deliverables.filter((_, i) => i !== index)
                              });
                            }}
                          >
                            ×
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-black mb-4">Team Collaborators</h3>
                  <div className="space-y-3">
                    <Input
                      placeholder="Add collaborator email (press Enter to add)"
                      className="border-gray-300"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          const value = e.currentTarget.value.trim();
                          if (value && !projectForm.collaborators.includes(value)) {
                            setProjectForm({
                              ...projectForm, 
                              collaborators: [...projectForm.collaborators, value]
                            });
                            e.currentTarget.value = '';
                          }
                        }
                      }}
                    />
                    <div className="space-y-2">
                      {projectForm.collaborators.map((collaborator, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded border border-gray-200">
                          <User className="h-4 w-4 text-gray-400" />
                          <span className="flex-1 text-sm text-black">{collaborator}</span>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-6 w-6 p-0"
                            onClick={() => {
                              setProjectForm({
                                ...projectForm,
                                collaborators: projectForm.collaborators.filter((_, i) => i !== index)
                              });
                            }}
                          >
                            ×
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">Additional Notes</label>
                  <Textarea
                    value={projectForm.notes}
                    onChange={(e) => setProjectForm({...projectForm, notes: e.target.value})}
                    placeholder="Any additional notes or requirements..."
                    rows={3}
                    className="border-gray-300"
                  />
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {addProjectStep === 4 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Review Project Details</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-black mb-3">Basic Information</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Title:</span>
                          <span className="font-medium text-black">{projectForm.title}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Category:</span>
                          <span className="font-medium text-black capitalize">{projectForm.category}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Status:</span>
                          <span className="font-medium text-black capitalize">{projectForm.status}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Priority:</span>
                          <span className="font-medium text-black capitalize">{projectForm.priority}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-black mb-3">Timeline & Budget</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Start Date:</span>
                          <span className="font-medium text-black">{projectForm.startDate || 'Not set'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">End Date:</span>
                          <span className="font-medium text-black">{projectForm.endDate || 'Not set'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Budget:</span>
                          <span className="font-medium text-black">${projectForm.budget.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-black mb-3">Client Information</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Client:</span>
                          <span className="font-medium text-black">{projectForm.client || 'Not specified'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Email:</span>
                          <span className="font-medium text-black">{projectForm.clientEmail || 'Not specified'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-black mb-3">Project Details</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-gray-600">Tags:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {projectForm.tags.length > 0 ? projectForm.tags.map((tag, index) => (
                              <Badge key={index} variant="outline" className="text-xs border-gray-300 text-gray-600">
                                {tag}
                              </Badge>
                            )) : <span className="text-gray-400">No tags</span>}
                          </div>
                        </div>
                        <div>
                          <span className="text-gray-600">Deliverables:</span>
                          <div className="mt-1">
                            {projectForm.deliverables.length > 0 ? (
                              <div className="text-xs text-gray-700">
                                {projectForm.deliverables.length} deliverable(s) defined
                              </div>
                            ) : <span className="text-gray-400">No deliverables</span>}
                          </div>
                        </div>
                        <div>
                          <span className="text-gray-600">Collaborators:</span>
                          <div className="mt-1">
                            {projectForm.collaborators.length > 0 ? (
                              <div className="text-xs text-gray-700">
                                {projectForm.collaborators.length} collaborator(s) added
                              </div>
                            ) : <span className="text-gray-400">No collaborators</span>}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {projectForm.description && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Project Description</h4>
                    <p className="text-sm text-gray-700 leading-relaxed">{projectForm.description}</p>
                  </div>
                )}

                {projectForm.notes && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Additional Notes</h4>
                    <p className="text-sm text-gray-700 leading-relaxed">{projectForm.notes}</p>
                  </div>
                )}
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {addProjectStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setAddProjectStep(addProjectStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {addProjectStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to create project</div>
                    <div className="text-xl font-bold text-black">{projectForm.title || 'Untitled Project'}</div>
                  </div>
                )}
                
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    if (addProjectStep < 4) {
                      setAddProjectStep(addProjectStep + 1);
                    } else {
                      // Create the project
                      toast({
                        title: "Project Created!",
                        description: `${projectForm.title} has been successfully added to your portfolio.`,
                      });
                      setIsAddProjectModalOpen(false);
                      setAddProjectStep(1);
                      // Reset form
                      setProjectForm({
                        title: '',
                        description: '',
                        category: 'photography',
                        status: 'planned',
                        startDate: '',
                        endDate: '',
                        budget: 0,
                        client: '',
                        clientEmail: '',
                        tags: [],
                        deliverables: [],
                        collaborators: [],
                        priority: 'medium',
                        visibility: 'public',
                        notes: ''
                      });
                    }
                  }}
                >
                  {addProjectStep === 4 ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Create Project
                    </>
                  ) : (
                    'Next'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Upload Project Modal */}
      <Dialog open={isUploadProjectModalOpen} onOpenChange={setIsUploadProjectModalOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Upload className="h-6 w-6" />
              Upload New Project
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  uploadProjectStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <span className={`text-sm ${uploadProjectStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Files & Info
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${uploadProjectStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  uploadProjectStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <span className={`text-sm ${uploadProjectStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Metadata
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${uploadProjectStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  uploadProjectStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  3
                </div>
                <span className={`text-sm ${uploadProjectStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Licensing
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${uploadProjectStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  uploadProjectStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  4
                </div>
                <span className={`text-sm ${uploadProjectStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Review
                </span>
              </div>
            </div>

            {/* Step 1: Files & Basic Info */}
            {uploadProjectStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-black mb-4">Project Files & Basic Information</h3>
                  
                  {/* File Upload Area */}
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-black transition-colors">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-black mb-2">Upload Project Files</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Drag and drop files here, or click to browse. Supports images, videos, documents, and design files.
                    </p>
                    <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
                      <span>• Max file size: 50MB</span>
                      <span>• Formats: JPG, PNG, MP4, PDF, AI, PSD</span>
                      <span>• Up to 20 files</span>
                    </div>
                    <Button 
                      className="mt-4 bg-black text-white hover:bg-gray-800"
                      onClick={() => {
                        const input = document.createElement('input');
                        input.type = 'file';
                        input.multiple = true;
                        input.accept = 'image/*,video/*,.pdf,.ai,.psd,.sketch';
                        input.onchange = (e) => {
                          const files = Array.from((e.target as HTMLInputElement).files || []);
                          setUploadForm(prev => ({
                            ...prev,
                            files: [...prev.files, ...files].slice(0, 20)
                          }));
                        };
                        input.click();
                      }}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Choose Files
                    </Button>
                  </div>

                  {/* Uploaded Files Preview */}
                  {uploadForm.files.length > 0 && (
                    <div className="mt-6">
                      <h4 className="font-semibold text-black mb-3">Uploaded Files ({uploadForm.files.length})</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {uploadForm.files.map((file, index) => (
                          <div key={index} className={`relative border-2 rounded-lg p-2 cursor-pointer transition-colors ${
                            uploadForm.thumbnailIndex === index ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-400'
                          }`}
                          onClick={() => setUploadForm(prev => ({ ...prev, thumbnailIndex: index }))}
                          >
                            <div className="aspect-square bg-gray-100 rounded flex items-center justify-center mb-2">
                              {file.type.startsWith('image/') ? (
                                <Image className="h-8 w-8 text-gray-400" />
                              ) : file.type.startsWith('video/') ? (
                                <Video className="h-8 w-8 text-gray-400" />
                              ) : (
                                <FileText className="h-8 w-8 text-gray-400" />
                              )}
                            </div>
                            <p className="text-xs text-gray-700 truncate">{file.name}</p>
                            <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(1)} MB</p>
                            {uploadForm.thumbnailIndex === index && (
                              <Badge className="absolute -top-2 -right-2 bg-black text-white text-xs">
                                Cover
                              </Badge>
                            )}
                            <Button
                              size="sm"
                              variant="ghost"
                              className="absolute top-1 right-1 h-6 w-6 p-0 text-gray-500 hover:text-red-600"
                              onClick={(e) => {
                                e.stopPropagation();
                                setUploadForm(prev => ({
                                  ...prev,
                                  files: prev.files.filter((_, i) => i !== index),
                                  thumbnailIndex: prev.thumbnailIndex === index ? 0 : 
                                    prev.thumbnailIndex > index ? prev.thumbnailIndex - 1 : prev.thumbnailIndex
                                }));
                              }}
                            >
                              ×
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Project Title *</label>
                      <Input
                        value={uploadForm.title}
                        onChange={(e) => setUploadForm(prev => ({...prev, title: e.target.value}))}
                        placeholder="Enter project title"
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Category *</label>
                      <Select 
                        value={uploadForm.category} 
                        onValueChange={(value) => setUploadForm(prev => ({...prev, category: value}))}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="photography">Photography</SelectItem>
                          <SelectItem value="design">Graphic Design</SelectItem>
                          <SelectItem value="fashion-design">Fashion Design</SelectItem>
                          <SelectItem value="video">Video Production</SelectItem>
                          <SelectItem value="illustration">Illustration</SelectItem>
                          <SelectItem value="branding">Branding</SelectItem>
                          <SelectItem value="web-design">Web Design</SelectItem>
                          <SelectItem value="product-design">Product Design</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Project Type</label>
                      <Select 
                        value={uploadForm.projectType} 
                        onValueChange={(value) => setUploadForm(prev => ({...prev, projectType: value}))}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="portfolio">Portfolio Piece</SelectItem>
                          <SelectItem value="client-work">Client Work</SelectItem>
                          <SelectItem value="personal">Personal Project</SelectItem>
                          <SelectItem value="collaboration">Collaboration</SelectItem>
                          <SelectItem value="concept">Concept Work</SelectItem>
                          <SelectItem value="case-study">Case Study</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Description *</label>
                      <Textarea
                        value={uploadForm.description}
                        onChange={(e) => setUploadForm(prev => ({...prev, description: e.target.value}))}
                        placeholder="Describe your project..."
                        rows={4}
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Visibility</label>
                      <Select 
                        value={uploadForm.visibility} 
                        onValueChange={(value) => setUploadForm(prev => ({...prev, visibility: value}))}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="public">Public</SelectItem>
                          <SelectItem value="private">Private</SelectItem>
                          <SelectItem value="unlisted">Unlisted</SelectItem>
                          <SelectItem value="portfolio-only">Portfolio Only</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">Tags</label>
                  <div className="space-y-3">
                    <Input
                      placeholder="Add tags (press Enter to add)"
                      className="border-gray-300"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          const value = e.currentTarget.value.trim();
                          if (value && !uploadForm.tags.includes(value)) {
                            setUploadForm(prev => ({
                              ...prev, 
                              tags: [...prev.tags, value]
                            }));
                            e.currentTarget.value = '';
                          }
                        }
                      }}
                    />
                    <div className="flex flex-wrap gap-2">
                      {uploadForm.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="border-gray-300 text-gray-700 px-2 py-1">
                          {tag}
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-4 w-4 p-0 ml-1"
                            onClick={() => {
                              setUploadForm(prev => ({
                                ...prev,
                                tags: prev.tags.filter((_, i) => i !== index)
                              }));
                            }}
                          >
                            ×
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Technical Metadata */}
            {uploadProjectStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Technical Details & Metadata</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Equipment & Technical Info</h4>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Camera/Device</label>
                      <Input
                        value={uploadForm.metadata.camera}
                        onChange={(e) => setUploadForm(prev => ({
                          ...prev, 
                          metadata: { ...prev.metadata, camera: e.target.value }
                        }))}
                        placeholder="e.g., Canon EOS R5, iPhone 14 Pro"
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Lens/Equipment</label>
                      <Input
                        value={uploadForm.metadata.lens}
                        onChange={(e) => setUploadForm(prev => ({
                          ...prev, 
                          metadata: { ...prev.metadata, lens: e.target.value }
                        }))}
                        placeholder="e.g., 24-70mm f/2.8, Studio strobes"
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Camera Settings</label>
                      <Input
                        value={uploadForm.metadata.settings}
                        onChange={(e) => setUploadForm(prev => ({
                          ...prev, 
                          metadata: { ...prev.metadata, settings: e.target.value }
                        }))}
                        placeholder="e.g., f/2.8, 1/125s, ISO 400"
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Software Used</label>
                      <Input
                        value={uploadForm.metadata.software}
                        onChange={(e) => setUploadForm(prev => ({
                          ...prev, 
                          metadata: { ...prev.metadata, software: e.target.value }
                        }))}
                        placeholder="e.g., Adobe Photoshop, Lightroom, Figma"
                        className="border-gray-300"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Location & Context</h4>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Location</label>
                      <Input
                        value={uploadForm.metadata.location}
                        onChange={(e) => setUploadForm(prev => ({
                          ...prev, 
                          metadata: { ...prev.metadata, location: e.target.value }
                        }))}
                        placeholder="e.g., Studio, New York, Milan Fashion Week"
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Project Date</label>
                      <Input
                        type="date"
                        value={uploadForm.metadata.date}
                        onChange={(e) => setUploadForm(prev => ({
                          ...prev, 
                          metadata: { ...prev.metadata, date: e.target.value }
                        }))}
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Client/Brand</label>
                      <Input
                        value={uploadForm.metadata.client}
                        onChange={(e) => setUploadForm(prev => ({
                          ...prev, 
                          metadata: { ...prev.metadata, client: e.target.value }
                        }))}
                        placeholder="e.g., Gucci, Personal project"
                        className="border-gray-300"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-black mb-3">Techniques & Methods</h4>
                  <div className="space-y-3">
                    <Input
                      placeholder="Add technique (press Enter to add)"
                      className="border-gray-300"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          const value = e.currentTarget.value.trim();
                          if (value && !uploadForm.metadata.techniques.includes(value)) {
                            setUploadForm(prev => ({
                              ...prev, 
                              metadata: {
                                ...prev.metadata,
                                techniques: [...prev.metadata.techniques, value]
                              }
                            }));
                            e.currentTarget.value = '';
                          }
                        }
                      }}
                    />
                    <div className="flex flex-wrap gap-2">
                      {uploadForm.metadata.techniques.map((technique, index) => (
                        <Badge key={index} variant="outline" className="border-gray-300 text-gray-700 px-2 py-1">
                          {technique}
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-4 w-4 p-0 ml-1"
                            onClick={() => {
                              setUploadForm(prev => ({
                                ...prev,
                                metadata: {
                                  ...prev.metadata,
                                  techniques: prev.metadata.techniques.filter((_, i) => i !== index)
                                }
                              }));
                            }}
                          >
                            ×
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Dimensions and Resolution */}
                <div>
                  <h4 className="font-semibold text-black mb-3">Dimensions & Resolution</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Width (px)</label>
                      <Input
                        type="number"
                        value={uploadForm.dimensions.width}
                        onChange={(e) => setUploadForm(prev => ({
                          ...prev, 
                          dimensions: { ...prev.dimensions, width: parseInt(e.target.value) || 0 }
                        }))}
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Height (px)</label>
                      <Input
                        type="number"
                        value={uploadForm.dimensions.height}
                        onChange={(e) => setUploadForm(prev => ({
                          ...prev, 
                          dimensions: { ...prev.dimensions, height: parseInt(e.target.value) || 0 }
                        }))}
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Resolution</label>
                      <Select 
                        value={uploadForm.dimensions.resolution} 
                        onValueChange={(value) => setUploadForm(prev => ({
                          ...prev, 
                          dimensions: { ...prev.dimensions, resolution: value }
                        }))}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="Select resolution" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="72dpi">72 DPI (Web)</SelectItem>
                          <SelectItem value="150dpi">150 DPI (Medium)</SelectItem>
                          <SelectItem value="300dpi">300 DPI (Print)</SelectItem>
                          <SelectItem value="600dpi">600 DPI (High Print)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Licensing & Collaboration */}
            {uploadProjectStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Licensing & Collaboration</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Licensing Information</h4>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">License Type</label>
                      <Select 
                        value={uploadForm.licensing.type} 
                        onValueChange={(value) => setUploadForm(prev => ({
                          ...prev, 
                          licensing: { ...prev.licensing, type: value }
                        }))}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all-rights-reserved">All Rights Reserved</SelectItem>
                          <SelectItem value="creative-commons">Creative Commons</SelectItem>
                          <SelectItem value="royalty-free">Royalty Free</SelectItem>
                          <SelectItem value="exclusive">Exclusive License</SelectItem>
                          <SelectItem value="limited">Limited License</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Usage Rights</label>
                      <Select 
                        value={uploadForm.licensing.usage} 
                        onValueChange={(value) => setUploadForm(prev => ({
                          ...prev, 
                          licensing: { ...prev.licensing, usage: value }
                        }))}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="portfolio">Portfolio Only</SelectItem>
                          <SelectItem value="editorial">Editorial Use</SelectItem>
                          <SelectItem value="commercial">Commercial Use</SelectItem>
                          <SelectItem value="educational">Educational Use</SelectItem>
                          <SelectItem value="personal">Personal Use</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="commercial"
                        checked={uploadForm.licensing.commercial}
                        onChange={(e) => setUploadForm(prev => ({
                          ...prev,
                          licensing: { ...prev.licensing, commercial: e.target.checked }
                        }))}
                        className="rounded border-gray-300"
                      />
                      <label htmlFor="commercial" className="text-sm text-gray-700">
                        Available for commercial licensing
                      </label>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Team Collaboration</h4>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Team Members</label>
                      <div className="space-y-3">
                        <Input
                          placeholder="Add team member (press Enter to add)"
                          className="border-gray-300"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              const value = e.currentTarget.value.trim();
                              if (value && !uploadForm.collaboration.teamMembers.includes(value)) {
                                setUploadForm(prev => ({
                                  ...prev, 
                                  collaboration: {
                                    ...prev.collaboration,
                                    teamMembers: [...prev.collaboration.teamMembers, value]
                                  }
                                }));
                                e.currentTarget.value = '';
                              }
                            }
                          }}
                        />
                        <div className="space-y-2">
                          {uploadForm.collaboration.teamMembers.map((member, index) => (
                            <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded border border-gray-200">
                              <User className="h-4 w-4 text-gray-400" />
                              <span className="flex-1 text-sm text-black">{member}</span>
                              <Button 
                                size="sm" 
                                variant="ghost" 
                                className="h-6 w-6 p-0"
                                onClick={() => {
                                  setUploadForm(prev => ({
                                    ...prev,
                                    collaboration: {
                                      ...prev.collaboration,
                                      teamMembers: prev.collaboration.teamMembers.filter((_, i) => i !== index)
                                    }
                                  }));
                                }}
                              >
                                ×
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Roles & Responsibilities</label>
                      <div className="space-y-3">
                        <Input
                          placeholder="Add role (press Enter to add)"
                          className="border-gray-300"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              const value = e.currentTarget.value.trim();
                              if (value && !uploadForm.collaboration.roles.includes(value)) {
                                setUploadForm(prev => ({
                                  ...prev, 
                                  collaboration: {
                                    ...prev.collaboration,
                                    roles: [...prev.collaboration.roles, value]
                                  }
                                }));
                                e.currentTarget.value = '';
                              }
                            }
                          }}
                        />
                        <div className="flex flex-wrap gap-2">
                          {uploadForm.collaboration.roles.map((role, index) => (
                            <Badge key={index} variant="outline" className="border-gray-300 text-gray-700 px-2 py-1">
                              {role}
                              <Button 
                                size="sm" 
                                variant="ghost" 
                                className="h-4 w-4 p-0 ml-1"
                                onClick={() => {
                                  setUploadForm(prev => ({
                                    ...prev,
                                    collaboration: {
                                      ...prev.collaboration,
                                      roles: prev.collaboration.roles.filter((_, i) => i !== index)
                                    }
                                  }));
                                }}
                              >
                                ×
                              </Button>
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Credits & Attribution</label>
                      <Textarea
                        value={uploadForm.collaboration.credits}
                        onChange={(e) => setUploadForm(prev => ({
                          ...prev, 
                          collaboration: { ...prev.collaboration, credits: e.target.value }
                        }))}
                        placeholder="Additional credits, attributions, or acknowledgments..."
                        rows={3}
                        className="border-gray-300"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review & Upload */}
            {uploadProjectStep === 4 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Review & Upload Project</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-black mb-3">Project Information</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Title:</span>
                          <span className="font-medium text-black">{uploadForm.title}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Category:</span>
                          <span className="font-medium text-black capitalize">{uploadForm.category}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Type:</span>
                          <span className="font-medium text-black capitalize">{uploadForm.projectType.replace('-', ' ')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Visibility:</span>
                          <span className="font-medium text-black capitalize">{uploadForm.visibility}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Files:</span>
                          <span className="font-medium text-black">{uploadForm.files.length} files</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-black mb-3">Technical Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Camera:</span>
                          <span className="font-medium text-black">{uploadForm.metadata.camera || 'Not specified'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Software:</span>
                          <span className="font-medium text-black">{uploadForm.metadata.software || 'Not specified'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Resolution:</span>
                          <span className="font-medium text-black">{uploadForm.dimensions.resolution || 'Not specified'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Dimensions:</span>
                          <span className="font-medium text-black">
                            {uploadForm.dimensions.width && uploadForm.dimensions.height 
                              ? `${uploadForm.dimensions.width} × ${uploadForm.dimensions.height}px`
                              : 'Not specified'
                            }
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-black mb-3">Licensing & Rights</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">License:</span>
                          <span className="font-medium text-black capitalize">{uploadForm.licensing.type.replace('-', ' ')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Usage:</span>
                          <span className="font-medium text-black capitalize">{uploadForm.licensing.usage.replace('-', ' ')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Commercial:</span>
                          <span className={`font-medium ${uploadForm.licensing.commercial ? 'text-green-600' : 'text-red-600'}`}>
                            {uploadForm.licensing.commercial ? 'Available' : 'Not Available'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-black mb-3">Collaboration</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-gray-600">Team Members:</span>
                          <div className="mt-1">
                            {uploadForm.collaboration.teamMembers.length > 0 ? (
                              <div className="text-xs text-gray-700">
                                {uploadForm.collaboration.teamMembers.length} member(s) involved
                              </div>
                            ) : <span className="text-gray-400">Solo project</span>}
                          </div>
                        </div>
                        <div>
                          <span className="text-gray-600">Roles:</span>
                          <div className="mt-1">
                            {uploadForm.collaboration.roles.length > 0 ? (
                              <div className="text-xs text-gray-700">
                                {uploadForm.collaboration.roles.length} role(s) defined
                              </div>
                            ) : <span className="text-gray-400">No specific roles</span>}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {uploadForm.description && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Project Description</h4>
                    <p className="text-sm text-gray-700 leading-relaxed">{uploadForm.description}</p>
                  </div>
                )}

                {uploadForm.tags.length > 0 && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Tags</h4>
                    <div className="flex flex-wrap gap-2">
                      {uploadForm.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="border-gray-300 text-gray-600">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Upload Progress Simulation */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-black mb-3">Upload Status</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Files ready for upload:</span>
                      <span className="font-medium text-green-600">{uploadForm.files.length} files</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Total size:</span>
                      <span className="font-medium text-black">
                        {(uploadForm.files.reduce((acc, file) => acc + file.size, 0) / 1024 / 1024).toFixed(1)} MB
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Estimated upload time:</span>
                      <span className="font-medium text-black">~2-5 minutes</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {uploadProjectStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setUploadProjectStep(uploadProjectStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {uploadProjectStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to upload</div>
                    <div className="text-xl font-bold text-black">{uploadForm.title || 'Untitled Project'}</div>
                  </div>
                )}
                
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    if (uploadProjectStep < 4) {
                      setUploadProjectStep(uploadProjectStep + 1);
                    } else {
                      // Upload the project
                      toast({
                        title: "Project Uploaded!",
                        description: `${uploadForm.title} has been successfully uploaded to your portfolio.`,
                      });
                      setIsUploadProjectModalOpen(false);
                      setUploadProjectStep(1);
                      // Reset form
                      setUploadForm({
                        title: '',
                        description: '',
                        category: 'photography',
                        files: [],
                        projectType: 'portfolio',
                        tags: [],
                        visibility: 'public',
                        thumbnailIndex: 0,
                        metadata: {
                          camera: '',
                          lens: '',
                          settings: '',
                          location: '',
                          date: '',
                          client: '',
                          software: '',
                          techniques: []
                        },
                        dimensions: {
                          width: 0,
                          height: 0,
                          resolution: ''
                        },
                        licensing: {
                          type: 'all-rights-reserved',
                          usage: 'portfolio',
                          commercial: false
                        },
                        collaboration: {
                          teamMembers: [],
                          roles: [],
                          credits: ''
                        }
                      });
                    }
                  }}
                  disabled={uploadProjectStep === 1 && uploadForm.files.length === 0}
                >
                  {uploadProjectStep === 4 ? (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Project
                    </>
                  ) : (
                    'Next'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Create Tutorial Modal */}
      <Dialog open={isCreateTutorialModalOpen} onOpenChange={setIsCreateTutorialModalOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Book className="h-6 w-6" />
              Create Tutorial
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  createTutorialStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <span className={`text-sm ${createTutorialStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Basic Info
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${createTutorialStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  createTutorialStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <span className={`text-sm ${createTutorialStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Content
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${createTutorialStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  createTutorialStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  3
                </div>
                <span className={`text-sm ${createTutorialStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Pricing & Settings
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${createTutorialStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  createTutorialStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  4
                </div>
                <span className={`text-sm ${createTutorialStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Review
                </span>
              </div>
            </div>

            {/* Step 1: Basic Information */}
            {createTutorialStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Tutorial Basic Information</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Tutorial Title *</label>
                      <Input
                        value={tutorialForm.title}
                        onChange={(e) => setTutorialForm(prev => ({...prev, title: e.target.value}))}
                        placeholder="Enter tutorial title"
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Category *</label>
                      <Select 
                        value={tutorialForm.category} 
                        onValueChange={(value) => setTutorialForm(prev => ({...prev, category: value}))}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="photography">Photography</SelectItem>
                          <SelectItem value="fashion-design">Fashion Design</SelectItem>
                          <SelectItem value="styling">Styling</SelectItem>
                          <SelectItem value="graphic-design">Graphic Design</SelectItem>
                          <SelectItem value="video-editing">Video Editing</SelectItem>
                          <SelectItem value="business">Business & Marketing</SelectItem>
                          <SelectItem value="technical">Technical Skills</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Difficulty Level</label>
                      <Select 
                        value={tutorialForm.difficulty} 
                        onValueChange={(value) => setTutorialForm(prev => ({...prev, difficulty: value}))}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                          <SelectItem value="expert">Expert</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Duration (minutes)</label>
                      <Select 
                        value={tutorialForm.duration.toString()} 
                        onValueChange={(value) => setTutorialForm(prev => ({...prev, duration: parseInt(value)}))}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="5">5 minutes</SelectItem>
                          <SelectItem value="10">10 minutes</SelectItem>
                          <SelectItem value="15">15 minutes</SelectItem>
                          <SelectItem value="30">30 minutes</SelectItem>
                          <SelectItem value="45">45 minutes</SelectItem>
                          <SelectItem value="60">1 hour</SelectItem>
                          <SelectItem value="90">1.5 hours</SelectItem>
                          <SelectItem value="120">2 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Description *</label>
                      <Textarea
                        value={tutorialForm.description}
                        onChange={(e) => setTutorialForm(prev => ({...prev, description: e.target.value}))}
                        placeholder="Describe what your tutorial covers..."
                        rows={4}
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Target Audience</label>
                      <Select 
                        value={tutorialForm.targetAudience} 
                        onValueChange={(value) => setTutorialForm(prev => ({...prev, targetAudience: value}))}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginners">Beginners</SelectItem>
                          <SelectItem value="students">Students</SelectItem>
                          <SelectItem value="professionals">Professionals</SelectItem>
                          <SelectItem value="entrepreneurs">Entrepreneurs</SelectItem>
                          <SelectItem value="hobbyists">Hobbyists</SelectItem>
                          <SelectItem value="all">All Levels</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Language</label>
                      <Select 
                        value={tutorialForm.language} 
                        onValueChange={(value) => setTutorialForm(prev => ({...prev, language: value}))}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="english">English</SelectItem>
                          <SelectItem value="spanish">Spanish</SelectItem>
                          <SelectItem value="french">French</SelectItem>
                          <SelectItem value="german">German</SelectItem>
                          <SelectItem value="italian">Italian</SelectItem>
                          <SelectItem value="portuguese">Portuguese</SelectItem>
                          <SelectItem value="chinese">Chinese</SelectItem>
                          <SelectItem value="japanese">Japanese</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Tutorial Thumbnail */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Tutorial Thumbnail</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-black transition-colors">
                    <Image className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-black mb-2">Upload Thumbnail</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Choose an eye-catching image to represent your tutorial (1280x720 recommended)
                    </p>
                    <Button 
                      variant="outline"
                      className="border-gray-300 hover:border-black"
                      onClick={() => {
                        const input = document.createElement('input');
                        input.type = 'file';
                        input.accept = 'image/*';
                        input.onchange = (e) => {
                          const file = (e.target as HTMLInputElement).files?.[0];
                          if (file) {
                            setTutorialForm(prev => ({...prev, thumbnail: file}));
                          }
                        };
                        input.click();
                      }}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Choose Image
                    </Button>
                    {tutorialForm.thumbnail && (
                      <div className="mt-3 text-sm text-green-600">
                        ✓ {tutorialForm.thumbnail.name} selected
                      </div>
                    )}
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Tags</label>
                  <div className="space-y-3">
                    <Input
                      placeholder="Add tags (press Enter to add)"
                      className="border-gray-300"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          const value = e.currentTarget.value.trim();
                          if (value && !tutorialForm.tags.includes(value)) {
                            setTutorialForm(prev => ({
                              ...prev, 
                              tags: [...prev.tags, value]
                            }));
                            e.currentTarget.value = '';
                          }
                        }
                      }}
                    />
                    <div className="flex flex-wrap gap-2">
                      {tutorialForm.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="border-gray-300 text-gray-700 px-2 py-1">
                          {tag}
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-4 w-4 p-0 ml-1"
                            onClick={() => {
                              setTutorialForm(prev => ({
                                ...prev,
                                tags: prev.tags.filter((_, i) => i !== index)
                              }));
                            }}
                          >
                            ×
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Content & Structure */}
            {createTutorialStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Tutorial Content & Structure</h3>
                
                {/* Learning Objectives */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Learning Objectives</label>
                  <div className="space-y-3">
                    <Input
                      placeholder="Add learning objective (press Enter to add)"
                      className="border-gray-300"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          const value = e.currentTarget.value.trim();
                          if (value && !tutorialForm.objectives.includes(value)) {
                            setTutorialForm(prev => ({
                              ...prev, 
                              objectives: [...prev.objectives, value]
                            }));
                            e.currentTarget.value = '';
                          }
                        }
                      }}
                    />
                    <div className="space-y-2">
                      {tutorialForm.objectives.map((objective, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded border border-gray-200">
                          <Target className="h-4 w-4 text-gray-400" />
                          <span className="flex-1 text-sm text-black">{objective}</span>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-6 w-6 p-0"
                            onClick={() => {
                              setTutorialForm(prev => ({
                                ...prev,
                                objectives: prev.objectives.filter((_, i) => i !== index)
                              }));
                            }}
                          >
                            ×
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Prerequisites */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Prerequisites</label>
                  <div className="space-y-3">
                    <Input
                      placeholder="Add prerequisite (press Enter to add)"
                      className="border-gray-300"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          const value = e.currentTarget.value.trim();
                          if (value && !tutorialForm.prerequisites.includes(value)) {
                            setTutorialForm(prev => ({
                              ...prev, 
                              prerequisites: [...prev.prerequisites, value]
                            }));
                            e.currentTarget.value = '';
                          }
                        }
                      }}
                    />
                    <div className="flex flex-wrap gap-2">
                      {tutorialForm.prerequisites.map((prereq, index) => (
                        <Badge key={index} variant="outline" className="border-gray-300 text-gray-700 px-2 py-1">
                          {prereq}
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-4 w-4 p-0 ml-1"
                            onClick={() => {
                              setTutorialForm(prev => ({
                                ...prev,
                                prerequisites: prev.prerequisites.filter((_, i) => i !== index)
                              }));
                            }}
                          >
                            ×
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Materials Needed */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Materials & Equipment Needed</label>
                  <div className="space-y-3">
                    <Input
                      placeholder="Add material/equipment (press Enter to add)"
                      className="border-gray-300"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          const value = e.currentTarget.value.trim();
                          if (value && !tutorialForm.materials.includes(value)) {
                            setTutorialForm(prev => ({
                              ...prev, 
                              materials: [...prev.materials, value]
                            }));
                            e.currentTarget.value = '';
                          }
                        }
                      }}
                    />
                    <div className="space-y-2">
                      {tutorialForm.materials.map((material, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded border border-gray-200">
                          <Package className="h-4 w-4 text-gray-400" />
                          <span className="flex-1 text-sm text-black">{material}</span>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-6 w-6 p-0"
                            onClick={() => {
                              setTutorialForm(prev => ({
                                ...prev,
                                materials: prev.materials.filter((_, i) => i !== index)
                              }));
                            }}
                          >
                            ×
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tutorial Outline */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Tutorial Outline</label>
                  <div className="space-y-4">
                    {tutorialForm.outline.map((step, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-medium">
                            {step.step}
                          </div>
                          <Input
                            value={step.title}
                            onChange={(e) => {
                              const newOutline = [...tutorialForm.outline];
                              newOutline[index].title = e.target.value;
                              setTutorialForm(prev => ({...prev, outline: newOutline}));
                            }}
                            placeholder="Step title"
                            className="flex-1 border-gray-300"
                          />
                          <Select 
                            value={step.duration.toString()} 
                            onValueChange={(value) => {
                              const newOutline = [...tutorialForm.outline];
                              newOutline[index].duration = parseInt(value);
                              setTutorialForm(prev => ({...prev, outline: newOutline}));
                            }}
                          >
                            <SelectTrigger className="w-24 border-gray-300">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1">1min</SelectItem>
                              <SelectItem value="2">2min</SelectItem>
                              <SelectItem value="3">3min</SelectItem>
                              <SelectItem value="5">5min</SelectItem>
                              <SelectItem value="10">10min</SelectItem>
                              <SelectItem value="15">15min</SelectItem>
                              <SelectItem value="20">20min</SelectItem>
                            </SelectContent>
                          </Select>
                          {tutorialForm.outline.length > 1 && (
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
                              onClick={() => {
                                const newOutline = tutorialForm.outline.filter((_, i) => i !== index);
                                // Renumber steps
                                newOutline.forEach((step, i) => {
                                  step.step = i + 1;
                                });
                                setTutorialForm(prev => ({...prev, outline: newOutline}));
                              }}
                            >
                              ×
                            </Button>
                          )}
                        </div>
                        <Textarea
                          value={step.description}
                          onChange={(e) => {
                            const newOutline = [...tutorialForm.outline];
                            newOutline[index].description = e.target.value;
                            setTutorialForm(prev => ({...prev, outline: newOutline}));
                          }}
                          placeholder="Describe what you'll cover in this step..."
                          className="border-gray-300"
                          rows={2}
                        />
                      </div>
                    ))}
                    
                    <Button 
                      variant="outline" 
                      className="w-full border-gray-300 hover:border-black"
                      onClick={() => {
                        setTutorialForm(prev => ({
                          ...prev,
                          outline: [...prev.outline, {
                            step: prev.outline.length + 1,
                            title: '',
                            description: '',
                            duration: 5
                          }]
                        }));
                      }}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Step
                    </Button>
                  </div>
                </div>

                {/* Video Files */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Video Content</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-black transition-colors">
                    <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-black mb-2">Upload Video Files</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Upload your tutorial videos. Supports MP4, MOV, AVI formats up to 2GB each.
                    </p>
                    <Button 
                      variant="outline"
                      className="border-gray-300 hover:border-black"
                      onClick={() => {
                        const input = document.createElement('input');
                        input.type = 'file';
                        input.multiple = true;
                        input.accept = 'video/*';
                        input.onchange = (e) => {
                          const files = Array.from((e.target as HTMLInputElement).files || []);
                          setTutorialForm(prev => ({
                            ...prev,
                            videoFiles: [...prev.videoFiles, ...files]
                          }));
                        };
                        input.click();
                      }}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Choose Videos
                    </Button>
                    {tutorialForm.videoFiles.length > 0 && (
                      <div className="mt-4 space-y-2">
                        {tutorialForm.videoFiles.map((file, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <span className="text-sm text-black">{file.name}</span>
                            <span className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(1)} MB</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Pricing & Settings */}
            {createTutorialStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Pricing & Tutorial Settings</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Pricing Options</h4>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Pricing Type</label>
                      <Select 
                        value={tutorialForm.pricing.type} 
                        onValueChange={(value) => setTutorialForm(prev => ({
                          ...prev, 
                          pricing: { ...prev.pricing, type: value }
                        }))}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="free">Free</SelectItem>
                          <SelectItem value="paid">Paid</SelectItem>
                          <SelectItem value="subscription">Subscription Only</SelectItem>
                          <SelectItem value="premium">Premium Content</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    {tutorialForm.pricing.type === 'paid' && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Price Amount</label>
                          <div className="flex gap-2">
                            <Select 
                              value={tutorialForm.pricing.currency} 
                              onValueChange={(value) => setTutorialForm(prev => ({
                                ...prev, 
                                pricing: { ...prev.pricing, currency: value }
                              }))}
                            >
                              <SelectTrigger className="w-20 border-gray-300">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="USD">USD</SelectItem>
                                <SelectItem value="EUR">EUR</SelectItem>
                                <SelectItem value="GBP">GBP</SelectItem>
                                <SelectItem value="CAD">CAD</SelectItem>
                              </SelectContent>
                            </Select>
                            <Input
                              type="number"
                              value={tutorialForm.pricing.amount}
                              onChange={(e) => setTutorialForm(prev => ({
                                ...prev, 
                                pricing: { ...prev.pricing, amount: parseFloat(e.target.value) || 0 }
                              }))}
                              placeholder="0.00"
                              className="flex-1 border-gray-300"
                            />
                          </div>
                        </div>
                      </>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Visibility</label>
                      <Select 
                        value={tutorialForm.settings.visibility} 
                        onValueChange={(value) => setTutorialForm(prev => ({
                          ...prev, 
                          settings: { ...prev.settings, visibility: value }
                        }))}
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="public">Public</SelectItem>
                          <SelectItem value="unlisted">Unlisted</SelectItem>
                          <SelectItem value="private">Private</SelectItem>
                          <SelectItem value="members-only">Members Only</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Publish Date</label>
                      <Input
                        type="datetime-local"
                        value={tutorialForm.settings.publishDate}
                        onChange={(e) => setTutorialForm(prev => ({
                          ...prev, 
                          settings: { ...prev.settings, publishDate: e.target.value }
                        }))}
                        className="border-gray-300"
                      />
                      <div className="text-xs text-gray-500 mt-1">
                        Leave empty to publish immediately
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Interaction Settings</h4>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Allow Comments</span>
                        <input
                          type="checkbox"
                          checked={tutorialForm.settings.allowComments}
                          onChange={(e) => setTutorialForm(prev => ({
                            ...prev,
                            settings: { ...prev.settings, allowComments: e.target.checked }
                          }))}
                          className="rounded border-gray-300"
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Allow Ratings</span>
                        <input
                          type="checkbox"
                          checked={tutorialForm.settings.allowRatings}
                          onChange={(e) => setTutorialForm(prev => ({
                            ...prev,
                            settings: { ...prev.settings, allowRatings: e.target.checked }
                          }))}
                          className="rounded border-gray-300"
                        />
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <h5 className="font-medium text-black mb-2">Tutorial Analytics</h5>
                      <div className="text-sm text-gray-600 space-y-1">
                        <div>• Track viewer engagement and completion rates</div>
                        <div>• Monitor comments and feedback</div>
                        <div>• Analyze revenue and performance metrics</div>
                        <div>• Export detailed analytics reports</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional Resources */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Additional Resources</label>
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Resource name"
                        className="flex-1 border-gray-300"
                        id="resource-name"
                      />
                      <Select>
                        <SelectTrigger className="w-32 border-gray-300">
                          <SelectValue placeholder="Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pdf">PDF</SelectItem>
                          <SelectItem value="link">Link</SelectItem>
                          <SelectItem value="template">Template</SelectItem>
                          <SelectItem value="guide">Guide</SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        placeholder="URL"
                        className="flex-1 border-gray-300"
                        id="resource-url"
                      />
                      <Button 
                        variant="outline" 
                        className="border-gray-300 hover:border-black"
                        onClick={() => {
                          const name = (document.getElementById('resource-name') as HTMLInputElement)?.value;
                          const url = (document.getElementById('resource-url') as HTMLInputElement)?.value;
                          const type = 'pdf'; // Get from select
                          
                          if (name && url) {
                            setTutorialForm(prev => ({
                              ...prev,
                              resources: [...prev.resources, { name, type, url }]
                            }));
                            (document.getElementById('resource-name') as HTMLInputElement).value = '';
                            (document.getElementById('resource-url') as HTMLInputElement).value = '';
                          }
                        }}
                      >
                        Add
                      </Button>
                    </div>
                    
                    <div className="space-y-2">
                      {tutorialForm.resources.map((resource, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded border border-gray-200">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="flex-1 text-sm text-black">{resource.name}</span>
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">
                            {resource.type}
                          </Badge>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-6 w-6 p-0"
                            onClick={() => {
                              setTutorialForm(prev => ({
                                ...prev,
                                resources: prev.resources.filter((_, i) => i !== index)
                              }));
                            }}
                          >
                            ×
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review & Publish */}
            {createTutorialStep === 4 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Review & Publish Tutorial</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-black mb-3">Tutorial Information</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Title:</span>
                          <span className="font-medium text-black">{tutorialForm.title}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Category:</span>
                          <span className="font-medium text-black capitalize">{tutorialForm.category.replace('-', ' ')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Difficulty:</span>
                          <span className="font-medium text-black capitalize">{tutorialForm.difficulty}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Duration:</span>
                          <span className="font-medium text-black">{tutorialForm.duration} minutes</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Language:</span>
                          <span className="font-medium text-black capitalize">{tutorialForm.language}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-black mb-3">Content Overview</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Steps:</span>
                          <span className="font-medium text-black">{tutorialForm.outline.length} steps</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Objectives:</span>
                          <span className="font-medium text-black">{tutorialForm.objectives.length} defined</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Materials:</span>
                          <span className="font-medium text-black">{tutorialForm.materials.length} listed</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Video Files:</span>
                          <span className="font-medium text-black">{tutorialForm.videoFiles.length} uploaded</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Resources:</span>
                          <span className="font-medium text-black">{tutorialForm.resources.length} attached</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-black mb-3">Publishing Settings</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Pricing:</span>
                          <span className="font-medium text-black capitalize">
                            {tutorialForm.pricing.type}
                            {tutorialForm.pricing.type === 'paid' && ` - ${tutorialForm.pricing.currency} ${tutorialForm.pricing.amount}`}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Visibility:</span>
                          <span className="font-medium text-black capitalize">{tutorialForm.settings.visibility.replace('-', ' ')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Comments:</span>
                          <span className={`font-medium ${tutorialForm.settings.allowComments ? 'text-green-600' : 'text-red-600'}`}>
                            {tutorialForm.settings.allowComments ? 'Enabled' : 'Disabled'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Ratings:</span>
                          <span className={`font-medium ${tutorialForm.settings.allowRatings ? 'text-green-600' : 'text-red-600'}`}>
                            {tutorialForm.settings.allowRatings ? 'Enabled' : 'Disabled'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Publish Date:</span>
                          <span className="font-medium text-black">
                            {tutorialForm.settings.publishDate ? 
                              new Date(tutorialForm.settings.publishDate).toLocaleDateString() : 
                              'Immediately'
                            }
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-black mb-3">Tutorial Preview</h4>
                      <div className="space-y-3">
                        <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <Video className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                            <span className="text-sm text-gray-500">Video Preview</span>
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium text-black text-sm">{tutorialForm.title}</div>
                          <div className="text-xs text-gray-600">{tutorialForm.duration} min • {tutorialForm.difficulty}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {tutorialForm.description && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Tutorial Description</h4>
                    <p className="text-sm text-gray-700 leading-relaxed">{tutorialForm.description}</p>
                  </div>
                )}

                {tutorialForm.objectives.length > 0 && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Learning Objectives</h4>
                    <div className="space-y-1">
                      {tutorialForm.objectives.map((objective, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                          <Target className="h-3 w-3 text-gray-400" />
                          {objective}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {tutorialForm.outline.length > 0 && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Tutorial Outline</h4>
                    <div className="space-y-2">
                      {tutorialForm.outline.map((step, index) => (
                        <div key={index} className="flex items-start gap-3 text-sm">
                          <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                            {step.step}
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-black">{step.title}</div>
                            <div className="text-gray-600">{step.description}</div>
                            <div className="text-xs text-gray-500 mt-1">{step.duration} minutes</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {tutorialForm.tags.length > 0 && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Tags</h4>
                    <div className="flex flex-wrap gap-2">
                      {tutorialForm.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="border-gray-300 text-gray-600">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {createTutorialStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setCreateTutorialStep(createTutorialStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {createTutorialStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to publish</div>
                    <div className="text-xl font-bold text-black">{tutorialForm.title || 'Untitled Tutorial'}</div>
                  </div>
                )}
                
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    if (createTutorialStep < 4) {
                      setCreateTutorialStep(createTutorialStep + 1);
                    } else {
                      // Publish the tutorial
                      toast({
                        title: "Tutorial Published!",
                        description: `${tutorialForm.title} has been successfully published and is now available to students.`,
                      });
                      setIsCreateTutorialModalOpen(false);
                      setCreateTutorialStep(1);
                      // Reset form
                      setTutorialForm({
                        title: '',
                        description: '',
                        category: 'photography',
                        difficulty: 'beginner',
                        duration: 15,
                        language: 'english',
                        materials: [],
                        objectives: [],
                        outline: [
                          { step: 1, title: '', description: '', duration: 5 }
                        ],
                        thumbnail: null,
                        videoFiles: [],
                        resources: [],
                        prerequisites: [],
                        targetAudience: 'beginners',
                        tags: [],
                        pricing: {
                          type: 'free',
                          amount: 0,
                          currency: 'USD'
                        },
                        settings: {
                          allowComments: true,
                          allowRatings: true,
                          publishDate: '',
                          visibility: 'public'
                        }
                      });
                    }
                  }}
                  disabled={createTutorialStep === 1 && !tutorialForm.title}
                >
                  {createTutorialStep === 4 ? (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      Publish Tutorial
                    </>
                  ) : (
                    'Next'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Tutorial Details Modal */}
      <Dialog open={isTutorialDetailsModalOpen} onOpenChange={setIsTutorialDetailsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Info className="h-6 w-6" />
              Tutorial Details
            </DialogTitle>
          </DialogHeader>

          {selectedTutorialForDetails && (
            <div className="space-y-6">
              {/* Tutorial Overview */}
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-black">{selectedTutorialForDetails.title}</h3>
                    <div className="flex items-center gap-3 flex-wrap">
                      <Badge className={`${
                        selectedTutorialForDetails.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {selectedTutorialForDetails.status}
                      </Badge>
                      <Badge variant="outline" className="border-gray-300 text-gray-600">Photography</Badge>
                      <Badge variant="outline" className="border-gray-300 text-gray-600">Beginner</Badge>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-700">{selectedTutorialForDetails.views.toLocaleString()} views</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BarChart3 className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-700">{selectedTutorialForDetails.engagement} engagement</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-700">25 minutes</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <Video className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                        <span className="text-sm text-gray-500">Tutorial Preview</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Analytics Data */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-black mb-3">Performance Metrics</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Completion Rate</span>
                      <span className="font-medium text-black">74%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Average Rating</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="font-medium text-black">4.7</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Comments</span>
                      <span className="font-medium text-black">47</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Shares</span>
                      <span className="font-medium text-black">23</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-black mb-3">Revenue Data</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Total Revenue</span>
                      <span className="font-medium text-black">Free</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Students</span>
                      <span className="font-medium text-black">342</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Certificates</span>
                      <span className="font-medium text-black">89</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Referrals</span>
                      <span className="font-medium text-black">15</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-black mb-3">Student Feedback</h4>
                  <div className="space-y-3">
                    <div className="text-sm">
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-600">5 stars</span>
                        <span className="text-black">78%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1">
                        <div className="bg-green-500 h-1 rounded-full" style={{width: '78%'}}></div>
                      </div>
                    </div>
                    <div className="text-sm">
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-600">4 stars</span>
                        <span className="text-black">16%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1">
                        <div className="bg-blue-500 h-1 rounded-full" style={{width: '16%'}}></div>
                      </div>
                    </div>
                    <div className="text-sm">
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-600">3 stars</span>
                        <span className="text-black">4%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1">
                        <div className="bg-yellow-500 h-1 rounded-full" style={{width: '4%'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Comments */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h4 className="font-semibold text-black mb-4">Recent Comments</h4>
                <div className="space-y-4">
                  {[
                    { name: "Sarah Chen", comment: "Amazing tutorial! The lighting tips really helped improve my photography.", rating: 5, time: "2 days ago" },
                    { name: "Marcus Johnson", comment: "Clear explanations and great examples. Looking forward to more content!", rating: 5, time: "1 week ago" },
                    { name: "Elena Rodriguez", comment: "Perfect for beginners. The step-by-step approach made it easy to follow.", rating: 4, time: "2 weeks ago" }
                  ].map((comment, index) => (
                    <div key={index} className="border-b border-gray-100 pb-3 last:border-b-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                            <User className="h-4 w-4 text-gray-500" />
                          </div>
                          <span className="font-medium text-black text-sm">{comment.name}</span>
                          <div className="flex items-center gap-1">
                            {[...Array(comment.rating)].map((_, i) => (
                              <Star key={i} className="h-3 w-3 text-yellow-500 fill-current" />
                            ))}
                          </div>
                        </div>
                        <span className="text-xs text-gray-500">{comment.time}</span>
                      </div>
                      <p className="text-sm text-gray-700">{comment.comment}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <Button 
                  variant="outline" 
                  onClick={() => setIsTutorialDetailsModalOpen(false)}
                  className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
                >
                  Close
                </Button>

                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    className="border-gray-300 hover:border-black"
                    onClick={() => {
                      setSelectedTutorialForEdit(selectedTutorialForDetails);
                      setIsEditTutorialModalOpen(true);
                    }}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Tutorial
                  </Button>
                  <Button variant="outline" className="border-gray-300 hover:border-black">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                  <Button className="bg-black text-white hover:bg-gray-800">
                    <Share className="h-4 w-4 mr-2" />
                    Share Tutorial
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Comprehensive Edit Tutorial Modal */}
      <Dialog open={isEditTutorialModalOpen} onOpenChange={setIsEditTutorialModalOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Edit className="h-6 w-6" />
              Edit Tutorial: {selectedTutorialForEdit?.title}
            </DialogTitle>
          </DialogHeader>

          {selectedTutorialForEdit && (
            <div className="space-y-6">
              {/* Progress Steps */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    editTutorialStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    1
                  </div>
                  <span className={`text-sm ${editTutorialStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Content Updates
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${editTutorialStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    editTutorialStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    2
                  </div>
                  <span className={`text-sm ${editTutorialStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Media & Resources
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${editTutorialStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    editTutorialStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    3
                  </div>
                  <span className={`text-sm ${editTutorialStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Settings & SEO
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${editTutorialStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    editTutorialStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    4
                  </div>
                  <span className={`text-sm ${editTutorialStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Preview & Publish
                  </span>
                </div>
              </div>

              {/* Current Tutorial Info Banner */}
              <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-black">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-black">Currently Editing</h4>
                    <p className="text-sm text-gray-600">Published tutorial with {selectedTutorialForEdit.views?.toLocaleString() || 0} views</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={`${
                      selectedTutorialForEdit.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {selectedTutorialForEdit.status}
                    </Badge>
                    <Badge variant="outline" className="border-gray-300 text-gray-600">Photography</Badge>
                  </div>
                </div>
              </div>

              {/* Step 1: Content Updates */}
              {editTutorialStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Content Updates & Improvements</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Tutorial Title</label>
                        <Input
                          defaultValue={selectedTutorialForEdit.title}
                          className="border-gray-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Category</label>
                        <Select defaultValue="photography">
                          <SelectTrigger className="border-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="photography">Photography</SelectItem>
                            <SelectItem value="fashion-design">Fashion Design</SelectItem>
                            <SelectItem value="styling">Styling</SelectItem>
                            <SelectItem value="graphic-design">Graphic Design</SelectItem>
                            <SelectItem value="video-editing">Video Editing</SelectItem>
                            <SelectItem value="business">Business & Marketing</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Difficulty Level</label>
                        <Select defaultValue="beginner">
                          <SelectTrigger className="border-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="beginner">Beginner</SelectItem>
                            <SelectItem value="intermediate">Intermediate</SelectItem>
                            <SelectItem value="advanced">Advanced</SelectItem>
                            <SelectItem value="expert">Expert</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Updated Description</label>
                        <Textarea
                          defaultValue="Learn the fundamental techniques of fashion photography lighting to create stunning professional images. This comprehensive tutorial covers studio setup, equipment selection, and advanced lighting patterns."
                          rows={4}
                          className="border-gray-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Duration</label>
                        <Select defaultValue="25">
                          <SelectTrigger className="border-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="15">15 minutes</SelectItem>
                            <SelectItem value="25">25 minutes</SelectItem>
                            <SelectItem value="30">30 minutes</SelectItem>
                            <SelectItem value="45">45 minutes</SelectItem>
                            <SelectItem value="60">1 hour</SelectItem>
                            <SelectItem value="90">1.5 hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Tutorial Outline Editor */}
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Tutorial Outline</label>
                    <div className="space-y-4">
                      {[
                        { step: 1, title: "Introduction to Fashion Photography Lighting", description: "Overview of key concepts and equipment needed", duration: 3 },
                        { step: 2, title: "Studio Setup and Equipment", description: "Setting up your studio space and choosing the right equipment", duration: 5 },
                        { step: 3, title: "Basic Lighting Patterns", description: "Understanding and implementing fundamental lighting patterns", duration: 8 },
                        { step: 4, title: "Advanced Techniques", description: "Professional tips for dramatic and creative lighting effects", duration: 6 },
                        { step: 5, title: "Practical Demonstration", description: "Step-by-step walkthrough of a complete photo shoot", duration: 3 }
                      ].map((step, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-medium">
                              {step.step}
                            </div>
                            <Input
                              defaultValue={step.title}
                              className="flex-1 border-gray-300"
                            />
                            <Select defaultValue={step.duration.toString()}>
                              <SelectTrigger className="w-24 border-gray-300">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="1">1min</SelectItem>
                                <SelectItem value="3">3min</SelectItem>
                                <SelectItem value="5">5min</SelectItem>
                                <SelectItem value="8">8min</SelectItem>
                                <SelectItem value="10">10min</SelectItem>
                              </SelectContent>
                            </Select>
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
                            >
                              ×
                            </Button>
                          </div>
                          <Textarea
                            defaultValue={step.description}
                            className="border-gray-300"
                            rows={2}
                          />
                        </div>
                      ))}
                      
                      <Button 
                        variant="outline" 
                        className="w-full border-gray-300 hover:border-black"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add New Step
                      </Button>
                    </div>
                  </div>

                  {/* Learning Objectives Update */}
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Learning Objectives</label>
                    <div className="space-y-2">
                      {[
                        "Master the fundamentals of fashion photography lighting",
                        "Understand different lighting patterns and their applications",
                        "Learn studio setup and equipment selection",
                        "Apply advanced lighting techniques for creative effects"
                      ].map((objective, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded border border-gray-200">
                          <Target className="h-4 w-4 text-gray-400" />
                          <Input
                            defaultValue={objective}
                            className="flex-1 border-none bg-transparent text-sm"
                          />
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-6 w-6 p-0"
                          >
                            ×
                          </Button>
                        </div>
                      ))}
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="border-gray-300 hover:border-black"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Objective
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Media & Resources */}
              {editTutorialStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Media & Resources Management</h3>
                  
                  {/* Current Media Files */}
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Current Video Files</label>
                    <div className="space-y-3">
                      {[
                        { name: "intro-lighting-basics.mp4", size: "45.2 MB", duration: "3:24", status: "published" },
                        { name: "studio-setup-demo.mp4", size: "78.9 MB", duration: "5:12", status: "published" },
                        { name: "lighting-patterns-guide.mp4", size: "112.3 MB", duration: "8:45", status: "published" }
                      ].map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
                          <div className="flex items-center gap-3">
                            <Video className="h-5 w-5 text-gray-400" />
                            <div>
                              <div className="font-medium text-black text-sm">{file.name}</div>
                              <div className="text-xs text-gray-600">{file.size} • {file.duration}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-green-100 text-green-800 text-xs">{file.status}</Badge>
                            <Button size="sm" variant="outline" className="border-gray-300 hover:border-black text-xs">
                              <Edit className="h-3 w-3 mr-1" />
                              Replace
                            </Button>
                            <Button size="sm" variant="ghost" className="text-gray-500 hover:text-red-600 h-6 w-6 p-0">
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Upload New Media */}
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Upload Additional Media</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-black transition-colors">
                      <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h4 className="text-lg font-medium text-black mb-2">Add New Video Content</h4>
                      <p className="text-sm text-gray-600 mb-4">
                        Upload additional video segments, updated content, or supplementary materials.
                      </p>
                      <Button variant="outline" className="border-gray-300 hover:border-black">
                        <Upload className="h-4 w-4 mr-2" />
                        Choose Videos
                      </Button>
                    </div>
                  </div>

                  {/* Thumbnail Management */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Current Thumbnail</label>
                      <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center border border-gray-300">
                        <div className="text-center">
                          <Image className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                          <span className="text-sm text-gray-500">Current Thumbnail</span>
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        className="w-full mt-2 border-gray-300 hover:border-black"
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Update Thumbnail
                      </Button>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Thumbnail Analytics</label>
                      <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Click-through Rate</span>
                          <span className="font-medium text-black">12.4%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Thumbnail Views</span>
                          <span className="font-medium text-black">3,247</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Conversion Rate</span>
                          <span className="font-medium text-black">89%</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-2">
                          💡 Tip: Thumbnails with faces get 30% more clicks
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Resources & Downloads */}
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Tutorial Resources</label>
                    <div className="space-y-3">
                      {[
                        { name: "Lighting Setup Cheat Sheet", type: "pdf", downloads: 234 },
                        { name: "Equipment Recommendations", type: "link", downloads: 156 },
                        { name: "Color Temperature Guide", type: "pdf", downloads: 189 }
                      ].map((resource, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
                          <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5 text-gray-400" />
                            <div>
                              <div className="font-medium text-black text-sm">{resource.name}</div>
                              <div className="text-xs text-gray-600">{resource.downloads} downloads</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">
                              {resource.type}
                            </Badge>
                            <Button size="sm" variant="outline" className="border-gray-300 hover:border-black text-xs">
                              <Edit className="h-3 w-3 mr-1" />
                              Update
                            </Button>
                            <Button size="sm" variant="ghost" className="text-gray-500 hover:text-red-600 h-6 w-6 p-0">
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                      
                      <Button 
                        variant="outline" 
                        className="w-full border-gray-300 hover:border-black"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Resource
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Settings & SEO */}
              {editTutorialStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Settings & SEO Optimization</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Publication Settings</h4>
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Visibility</label>
                        <Select defaultValue="public">
                          <SelectTrigger className="border-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="public">Public</SelectItem>
                            <SelectItem value="unlisted">Unlisted</SelectItem>
                            <SelectItem value="private">Private</SelectItem>
                            <SelectItem value="members-only">Members Only</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Pricing Update</label>
                        <Select defaultValue="free">
                          <SelectTrigger className="border-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="free">Keep Free</SelectItem>
                            <SelectItem value="paid">Convert to Paid</SelectItem>
                            <SelectItem value="subscription">Subscription Only</SelectItem>
                            <SelectItem value="premium">Premium Content</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Allow Comments</span>
                          <input
                            type="checkbox"
                            defaultChecked={true}
                            className="rounded border-gray-300"
                          />
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Allow Ratings</span>
                          <input
                            type="checkbox"
                            defaultChecked={true}
                            className="rounded border-gray-300"
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Enable Downloads</span>
                          <input
                            type="checkbox"
                            defaultChecked={true}
                            className="rounded border-gray-300"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">SEO & Discovery</h4>
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">SEO Title</label>
                        <Input
                          defaultValue="Fashion Photography Lighting Basics - Professional Tutorial"
                          className="border-gray-300"
                        />
                        <div className="text-xs text-gray-500 mt-1">
                          60 characters recommended for search engines
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Meta Description</label>
                        <Textarea
                          defaultValue="Learn professional fashion photography lighting techniques. Master studio setup, equipment selection, and advanced lighting patterns in this comprehensive 25-minute tutorial."
                          rows={3}
                          className="border-gray-300"
                        />
                        <div className="text-xs text-gray-500 mt-1">
                          155 characters recommended for search results
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Tags for Discovery</label>
                        <div className="space-y-3">
                          <Input
                            placeholder="Add tags (press Enter to add)"
                            className="border-gray-300"
                          />
                          <div className="flex flex-wrap gap-2">
                            {["photography", "lighting", "fashion", "studio", "professional", "tutorial"].map((tag, index) => (
                              <Badge key={index} variant="outline" className="border-gray-300 text-gray-700 px-2 py-1">
                                {tag}
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  className="h-4 w-4 p-0 ml-1"
                                >
                                  ×
                                </Button>
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Analytics Insights */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Performance Insights</h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-xl font-bold text-black">12.4%</div>
                        <div className="text-xs text-gray-600">Completion Rate</div>
                        <div className="text-xs text-green-600 mt-1">+2.1% this month</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-black">4.7⭐</div>
                        <div className="text-xs text-gray-600">Average Rating</div>
                        <div className="text-xs text-green-600 mt-1">+0.2 this month</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-black">89%</div>
                        <div className="text-xs text-gray-600">Engagement</div>
                        <div className="text-xs text-green-600 mt-1">+5% this month</div>
                      </div>
                    </div>
                  </div>

                  {/* Advanced Settings */}
                  <div>
                    <h4 className="font-semibold text-black mb-3">Advanced Settings</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Scheduled Update</label>
                        <Input
                          type="datetime-local"
                          className="border-gray-300"
                        />
                        <div className="text-xs text-gray-500 mt-1">
                          Schedule when updates go live (leave empty for immediate)
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Version Notes</label>
                        <Textarea
                          placeholder="Describe what's changed in this update..."
                          rows={3}
                          className="border-gray-300"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Preview & Publish */}
              {editTutorialStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Preview Changes & Publish Updates</h3>
                  
                  {/* Changes Summary */}
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-semibold text-black mb-4">Summary of Changes</h4>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-sm text-gray-700">Updated tutorial title and description</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-sm text-gray-700">Modified 2 tutorial steps</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-sm text-gray-700">Added 1 new learning objective</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-sm text-gray-700">Updated SEO metadata</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Upload className="h-4 w-4 text-blue-500" />
                          <span className="text-sm text-gray-700">1 new video file added</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-blue-500" />
                          <span className="text-sm text-gray-700">Updated 2 resource links</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Settings className="h-4 w-4 text-blue-500" />
                          <span className="text-sm text-gray-700">Modified visibility settings</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Tag className="h-4 w-4 text-blue-500" />
                          <span className="text-sm text-gray-700">Added 3 new tags</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Preview */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-black mb-3">Tutorial Preview</h4>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center mb-3">
                          <div className="text-center">
                            <Video className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                            <span className="text-sm text-gray-500">Updated Preview</span>
                          </div>
                        </div>
                        <h5 className="font-medium text-black mb-1">{selectedTutorialForEdit.title}</h5>
                        <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                          <Clock className="h-3 w-3" />
                          <span>25 minutes</span>
                          <Star className="h-3 w-3 text-yellow-500" />
                          <span>4.7 (89 reviews)</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {["photography", "lighting", "fashion"].map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs border-gray-300 text-gray-600">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-black mb-3">Impact Analysis</h4>
                      <div className="space-y-4">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <TrendingUp className="h-4 w-4 text-green-600" />
                            <span className="font-medium text-green-800">Positive Impact Expected</span>
                          </div>
                          <div className="text-sm text-green-700 space-y-1">
                            <div>• Improved SEO should increase discoverability by ~15%</div>
                            <div>• Enhanced content may boost completion rate</div>
                            <div>• Updated resources provide better student value</div>
                          </div>
                        </div>

                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Info className="h-4 w-4 text-blue-600" />
                            <span className="font-medium text-blue-800">Publishing Options</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <input
                                type="radio"
                                id="immediate"
                                name="publish"
                                value="immediate"
                                defaultChecked
                                className="border-gray-300"
                              />
                              <label htmlFor="immediate" className="text-sm text-blue-700">
                                Publish immediately
                              </label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <input
                                type="radio"
                                id="scheduled"
                                name="publish"
                                value="scheduled"
                                className="border-gray-300"
                              />
                              <label htmlFor="scheduled" className="text-sm text-blue-700">
                                Schedule for later
                              </label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <input
                                type="radio"
                                id="draft"
                                name="publish"
                                value="draft"
                                className="border-gray-300"
                              />
                              <label htmlFor="draft" className="text-sm text-blue-700">
                                Save as draft
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Notification Settings */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Update Notifications</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Notify existing students</span>
                        <input
                          type="checkbox"
                          defaultChecked={true}
                          className="rounded border-gray-300"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Send email to subscribers</span>
                        <input
                          type="checkbox"
                          defaultChecked={false}
                          className="rounded border-gray-300"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Post update on social media</span>
                        <input
                          type="checkbox"
                          defaultChecked={false}
                          className="rounded border-gray-300"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Version Control */}
                  <div>
                    <h4 className="font-semibold text-black mb-3">Version History</h4>
                    <div className="space-y-2">
                      {[
                        { version: "v2.1", date: "Today", status: "current-edit", changes: "Content updates, new resources" },
                        { version: "v2.0", date: "2 weeks ago", status: "published", changes: "Major content revision, added advanced techniques" },
                        { version: "v1.3", date: "1 month ago", status: "archived", changes: "Fixed audio issues, updated intro" },
                        { version: "v1.2", date: "2 months ago", status: "archived", changes: "Added downloadable resources" }
                      ].map((version, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-white rounded border border-gray-200">
                          <div className="flex items-center gap-3">
                            <Badge variant="outline" className={`text-xs ${
                              version.status === 'current-edit' ? 'border-blue-500 text-blue-700' :
                              version.status === 'published' ? 'border-green-500 text-green-700' :
                              'border-gray-300 text-gray-600'
                            }`}>
                              {version.version}
                            </Badge>
                            <div>
                              <div className="text-sm font-medium text-black">{version.changes}</div>
                              <div className="text-xs text-gray-600">{version.date}</div>
                            </div>
                          </div>
                          <Button size="sm" variant="ghost" className="text-xs text-gray-500">
                            <History className="h-3 w-3 mr-1" />
                            Revert
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                <div className="flex items-center gap-2">
                  {editTutorialStep > 1 && (
                    <Button 
                      variant="outline" 
                      onClick={() => setEditTutorialStep(editTutorialStep - 1)}
                      className="border-gray-300"
                    >
                      <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                      Previous
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {editTutorialStep === 4 && (
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Ready to publish updates</div>
                      <div className="text-xl font-bold text-black">{selectedTutorialForEdit.title}</div>
                    </div>
                  )}
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      if (editTutorialStep < 4) {
                        setEditTutorialStep(editTutorialStep + 1);
                      } else {
                        // Publish the updates
                        toast({
                          title: "Tutorial Updated!",
                          description: `${selectedTutorialForEdit.title} has been successfully updated and published.`,
                        });
                        setIsEditTutorialModalOpen(false);
                        setEditTutorialStep(1);
                      }
                    }}
                  >
                    {editTutorialStep === 4 ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Publish Updates
                      </>
                    ) : (
                      'Next'
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Comprehensive Share Portfolio Modal */}
      <Dialog open={isSharePortfolioModalOpen} onOpenChange={setIsSharePortfolioModalOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Share2 className="h-6 w-6" />
              Share Your Portfolio
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  sharePortfolioStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <span className={`text-sm ${sharePortfolioStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Portfolio Selection
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${sharePortfolioStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  sharePortfolioStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <span className={`text-sm ${sharePortfolioStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Sharing Options
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${sharePortfolioStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  sharePortfolioStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  3
                </div>
                <span className={`text-sm ${sharePortfolioStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Customization
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${sharePortfolioStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  sharePortfolioStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  4
                </div>
                <span className={`text-sm ${sharePortfolioStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Generate & Share
                </span>
              </div>
            </div>

            {/* Portfolio Overview Banner */}
            <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-black">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-black">Your Professional Portfolio</h4>
                  <p className="text-sm text-gray-600">12 projects • 2.4K views • 4.8⭐ average rating</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                  <Badge variant="outline" className="border-gray-300 text-gray-600">Public</Badge>
                </div>
              </div>
            </div>

            {/* Step 1: Portfolio Selection */}
            {sharePortfolioStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Select Portfolio Content</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Portfolio Sections</h4>
                    <div className="space-y-3">
                      {[
                        { name: "All Projects", count: 12, checked: true },
                        { name: "Featured Projects", count: 5, checked: true },
                        { name: "Photography", count: 8, checked: true },
                        { name: "Fashion Design", count: 3, checked: false },
                        { name: "Branding", count: 2, checked: true },
                        { name: "Testimonials", count: 15, checked: true }
                      ].map((section, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              defaultChecked={section.checked}
                              className="rounded border-gray-300"
                            />
                            <div>
                              <div className="font-medium text-black">{section.name}</div>
                              <div className="text-xs text-gray-600">{section.count} items</div>
                            </div>
                          </div>
                          <Badge variant="outline" className="border-gray-300 text-gray-600">
                            Include
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Portfolio Analytics</h4>
                    <div className="space-y-3">
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">Total Views</span>
                          <span className="font-semibold text-black">2,437</span>
                        </div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">This Month</span>
                          <span className="font-semibold text-green-600">+312 (+14%)</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Avg. Rating</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="font-semibold text-black">4.8</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-2">Popular Projects</h5>
                        <div className="space-y-2">
                          {[
                            "Luxury Brand Campaign",
                            "Sustainable Fashion Design",
                            "Brand Identity Design"
                          ].map((project, index) => (
                            <div key={index} className="flex items-center justify-between text-sm">
                              <span className="text-gray-700">{project}</span>
                              <span className="text-gray-500">{450 - index * 50} views</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Portfolio Preview */}
                <div>
                  <h4 className="font-semibold text-black mb-3">Portfolio Preview</h4>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="h-8 w-8 text-gray-400" />
                      </div>
                      <div>
                        <h5 className="font-semibold text-black">Sarah Chen</h5>
                        <p className="text-sm text-gray-600">Fashion Photographer & Creative Director</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">Photography</Badge>
                          <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">Fashion</Badge>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="aspect-square bg-gray-100 rounded flex items-center justify-center">
                          <Camera className="h-6 w-6 text-gray-400" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Sharing Options */}
            {sharePortfolioStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Sharing Options & Channels</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Sharing Channels</h4>
                    <div className="space-y-3">
                      {[
                        { platform: "LinkedIn", icon: "💼", description: "Professional network sharing", enabled: true },
                        { platform: "Instagram", icon: "📸", description: "Visual portfolio showcase", enabled: true },
                        { platform: "Behance", icon: "🎨", description: "Creative portfolio platform", enabled: false },
                        { platform: "Email", icon: "📧", description: "Direct email sharing", enabled: true },
                        { platform: "WhatsApp", icon: "💬", description: "Quick messaging share", enabled: false },
                        { platform: "Twitter/X", icon: "🐦", description: "Social media announcement", enabled: true }
                      ].map((channel, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
                          <div className="flex items-center gap-3">
                            <div className="text-xl">{channel.icon}</div>
                            <div>
                              <div className="font-medium text-black">{channel.platform}</div>
                              <div className="text-xs text-gray-600">{channel.description}</div>
                            </div>
                          </div>
                          <input
                            type="checkbox"
                            defaultChecked={channel.enabled}
                            className="rounded border-gray-300"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Access Settings</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Portfolio Visibility</label>
                        <Select defaultValue="public">
                          <SelectTrigger className="border-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="public">Public - Anyone can view</SelectItem>
                            <SelectItem value="unlisted">Unlisted - Only with link</SelectItem>
                            <SelectItem value="private">Private - Invitation only</SelectItem>
                            <SelectItem value="password">Password Protected</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Download Permissions</label>
                        <Select defaultValue="view-only">
                          <SelectTrigger className="border-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="view-only">View Only</SelectItem>
                            <SelectItem value="download-low">Low-res Download</SelectItem>
                            <SelectItem value="download-high">High-res Download</SelectItem>
                            <SelectItem value="no-download">No Downloads</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Contact Preferences</label>
                        <div className="space-y-2">
                          {["Show contact information", "Allow direct messages", "Display booking calendar", "Enable collaboration requests"].map((option, index) => (
                            <div key={index} className="flex items-center justify-between">
                              <span className="text-sm text-gray-700">{option}</span>
                              <input
                                type="checkbox"
                                defaultChecked={index < 2}
                                className="rounded border-gray-300"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Link Generation */}
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-black mb-3">Portfolio Links</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-black mb-1">Public Portfolio URL</label>
                      <div className="flex items-center gap-2">
                        <Input
                          defaultValue="https://fashionsense.com/portfolio/sarah-chen"
                          className="border-gray-300 bg-gray-50"
                          readOnly
                        />
                        <Button size="sm" variant="outline" className="border-gray-300 hover:border-black">
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-1">Custom Short URL</label>
                      <div className="flex items-center gap-2">
                        <Input
                          placeholder="fashionsense.com/sarah"
                          className="border-gray-300"
                        />
                        <Button size="sm" variant="outline" className="border-gray-300 hover:border-black">
                          Generate
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Customization */}
            {sharePortfolioStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Portfolio Customization</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Visual Customization</h4>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Cover Image</label>
                      <div className="aspect-video bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                        <div className="text-center">
                          <Image className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-500">Upload cover image</p>
                          <Button size="sm" variant="outline" className="mt-2 border-gray-300">
                            Choose Image
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Color Theme</label>
                      <div className="grid grid-cols-4 gap-2">
                        {[
                          { name: "Classic", color: "bg-black" },
                          { name: "Minimal", color: "bg-gray-600" },
                          { name: "Elegant", color: "bg-blue-600" },
                          { name: "Creative", color: "bg-purple-600" }
                        ].map((theme, index) => (
                          <div key={index} className="text-center">
                            <div className={`w-full h-12 ${theme.color} rounded border-2 border-gray-300 mb-1`}></div>
                            <span className="text-xs text-gray-600">{theme.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Layout Style</label>
                      <Select defaultValue="grid">
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="grid">Grid Layout</SelectItem>
                          <SelectItem value="masonry">Masonry Layout</SelectItem>
                          <SelectItem value="carousel">Carousel View</SelectItem>
                          <SelectItem value="list">List View</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Content Customization</h4>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Portfolio Title</label>
                      <Input
                        defaultValue="Creative Fashion Portfolio"
                        className="border-gray-300"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Bio/Description</label>
                      <Textarea
                        defaultValue="Passionate fashion photographer and creative director with 8+ years of experience. Specializing in luxury brand campaigns, editorial shoots, and sustainable fashion storytelling."
                        rows={4}
                        className="border-gray-300"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Contact Information</label>
                      <div className="space-y-2">
                        <Input
                          placeholder="Email address"
                          defaultValue="sarah@fashionphotography.com"
                          className="border-gray-300"
                        />
                        <Input
                          placeholder="Phone number"
                          defaultValue="+1 (555) 123-4567"
                          className="border-gray-300"
                        />
                        <Input
                          placeholder="Website URL"
                          defaultValue="www.sarahchenphotography.com"
                          className="border-gray-300"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Social Media Links</label>
                      <div className="space-y-2">
                        <Input
                          placeholder="Instagram (@username)"
                          defaultValue="@sarahchen_photo"
                          className="border-gray-300"
                        />
                        <Input
                          placeholder="LinkedIn profile"
                          defaultValue="linkedin.com/in/sarahchen"
                          className="border-gray-300"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Advanced Options */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-black mb-3">Advanced Options</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Enable portfolio analytics</span>
                        <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Allow comments and feedback</span>
                        <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Show view count</span>
                        <input type="checkbox" defaultChecked={false} className="rounded border-gray-300" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Enable SEO optimization</span>
                        <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Mobile responsive layout</span>
                        <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Password protection</span>
                        <input type="checkbox" defaultChecked={false} className="rounded border-gray-300" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Generate & Share */}
            {sharePortfolioStep === 4 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Generate & Share Portfolio</h3>
                
                {/* Final Preview */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-black mb-3">Portfolio Preview</h4>
                    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="aspect-video bg-white rounded border-2 border-dashed border-gray-300 flex items-center justify-center mb-4">
                        <div className="text-center">
                          <Monitor className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                          <span className="text-sm text-gray-500">Portfolio Preview</span>
                        </div>
                      </div>
                      <div className="text-center mb-3">
                        <h5 className="font-semibold text-black">Creative Fashion Portfolio</h5>
                        <p className="text-sm text-gray-600">Sarah Chen • Fashion Photographer</p>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                          <div key={i} className="aspect-square bg-gray-200 rounded">
                            <Camera className="h-full w-full p-2 text-gray-400" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-3">Sharing Summary</h4>
                    <div className="space-y-4">
                      <div className="bg-white border border-gray-200 rounded-lg p-4">
                        <h5 className="font-medium text-black mb-2">Selected Content</h5>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div>• 10 featured projects</div>
                          <div>• 15 client testimonials</div>
                          <div>• Professional bio & contact info</div>
                          <div>• Photography & branding portfolios</div>
                        </div>
                      </div>

                      <div className="bg-white border border-gray-200 rounded-lg p-4">
                        <h5 className="font-medium text-black mb-2">Sharing Channels</h5>
                        <div className="flex flex-wrap gap-2">
                          {["LinkedIn", "Instagram", "Email", "Twitter/X"].map((platform, index) => (
                            <Badge key={index} variant="outline" className="border-gray-300 text-gray-600">
                              {platform}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white border border-gray-200 rounded-lg p-4">
                        <h5 className="font-medium text-black mb-2">Access Settings</h5>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div>• Public visibility</div>
                          <div>• Contact information shown</div>
                          <div>• Analytics enabled</div>
                          <div>• Mobile responsive</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Generated Links */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-3">🎉 Portfolio Ready to Share!</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-green-800 mb-1">Your Portfolio URL</label>
                      <div className="flex items-center gap-2">
                        <Input
                          value="https://fashionsense.com/portfolio/sarah-chen"
                          className="border-green-300 bg-white"
                          readOnly
                        />
                        <Button size="sm" className="bg-green-600 text-white hover:bg-green-700">
                          <Copy className="h-4 w-4 mr-1" />
                          Copy
                        </Button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-green-800 mb-1">QR Code for Easy Sharing</label>
                      <div className="w-24 h-24 bg-white border-2 border-green-300 rounded flex items-center justify-center">
                        <QrCode className="h-12 w-12 text-green-600" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sharing Actions */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-black mb-3">Quick Share</h4>
                    <div className="space-y-2">
                      {[
                        { platform: "LinkedIn", action: "Post to LinkedIn", color: "bg-blue-600" },
                        { platform: "Instagram", action: "Share to Story", color: "bg-pink-600" },
                        { platform: "Email", action: "Send via Email", color: "bg-gray-600" },
                        { platform: "WhatsApp", action: "Share on WhatsApp", color: "bg-green-600" }
                      ].map((share, index) => (
                        <Button key={index} className={`w-full ${share.color} text-white hover:opacity-90`}>
                          <Share2 className="h-4 w-4 mr-2" />
                          {share.action}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-3">Portfolio Analytics</h4>
                    <div className="bg-white border border-gray-200 rounded-lg p-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Expected reach</span>
                          <span className="font-medium text-black">1,200+ people</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Portfolio score</span>
                          <span className="font-medium text-green-600">8.7/10</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">SEO rating</span>
                          <span className="font-medium text-blue-600">Excellent</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-2">
                          💡 Tip: Share during peak hours (9-11 AM) for better engagement
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Success Tracking */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">📊 Track Your Success</h4>
                  <p className="text-sm text-blue-700 mb-3">
                    We'll track how your portfolio performs and send you weekly insights via email.
                  </p>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded border-blue-300" />
                    <span className="text-sm text-blue-700">Send me weekly portfolio analytics</span>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {sharePortfolioStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setSharePortfolioStep(sharePortfolioStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {sharePortfolioStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to share</div>
                    <div className="text-xl font-bold text-black">Your Professional Portfolio</div>
                  </div>
                )}
                
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    if (sharePortfolioStep < 4) {
                      setSharePortfolioStep(sharePortfolioStep + 1);
                    } else {
                      // Share the portfolio
                      toast({
                        title: "Portfolio Shared Successfully!",
                        description: "Your portfolio has been shared across selected platforms and is now live.",
                      });
                      setIsSharePortfolioModalOpen(false);
                      setSharePortfolioStep(1);
                    }
                  }}
                >
                  {sharePortfolioStep === 4 ? (
                    <>
                      <Share2 className="h-4 w-4 mr-2" />
                      Share Portfolio
                    </>
                  ) : (
                    'Next'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Notification Details Modal */}
      <Dialog open={isNotificationDetailsModalOpen} onOpenChange={setIsNotificationDetailsModalOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Bell className="h-6 w-6" />
              Notification Details
            </DialogTitle>
          </DialogHeader>

          {selectedNotificationForDetails && (
            <div className="space-y-6">
              {/* Progress Steps */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    notificationDetailsStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    1
                  </div>
                  <span className={`text-sm ${notificationDetailsStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Overview
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${notificationDetailsStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    notificationDetailsStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    2
                  </div>
                  <span className={`text-sm ${notificationDetailsStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Context & Data
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${notificationDetailsStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    notificationDetailsStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    3
                  </div>
                  <span className={`text-sm ${notificationDetailsStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Actions & History
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${notificationDetailsStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    notificationDetailsStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    4
                  </div>
                  <span className={`text-sm ${notificationDetailsStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Response & Follow-up
                  </span>
                </div>
              </div>

              {/* Notification Header */}
              <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-blue-500">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-full ${
                      selectedNotificationForDetails.type === 'challenge' ? 'bg-yellow-100' :
                      selectedNotificationForDetails.type === 'collaboration' ? 'bg-green-100' :
                      selectedNotificationForDetails.type === 'message' ? 'bg-blue-100' :
                      selectedNotificationForDetails.type === 'achievement' ? 'bg-purple-100' :
                      'bg-gray-100'
                    }`}>
                      {selectedNotificationForDetails.type === 'challenge' && <Trophy className="h-5 w-5 text-yellow-600" />}
                      {selectedNotificationForDetails.type === 'collaboration' && <Users className="h-5 w-5 text-green-600" />}
                      {selectedNotificationForDetails.type === 'message' && <MessageCircle className="h-5 w-5 text-blue-600" />}
                      {selectedNotificationForDetails.type === 'achievement' && <Award className="h-5 w-5 text-purple-600" />}
                      {selectedNotificationForDetails.type === 'system' && <Settings className="h-5 w-5 text-gray-600" />}
                    </div>
                    <div>
                      <h4 className="font-semibold text-black text-lg">{selectedNotificationForDetails.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{selectedNotificationForDetails.message}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={`${
                      selectedNotificationForDetails.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                      selectedNotificationForDetails.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                      selectedNotificationForDetails.priority === 'medium' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {selectedNotificationForDetails.priority}
                    </Badge>
                    <Badge variant="outline" className="border-gray-300 text-gray-600 capitalize">
                      {selectedNotificationForDetails.type}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Step 1: Overview */}
              {notificationDetailsStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Notification Overview</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Notification Information</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
                          <span className="text-sm text-gray-600">Received</span>
                          <span className="font-medium text-black">{selectedNotificationForDetails.timestamp}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
                          <span className="text-sm text-gray-600">Status</span>
                          <Badge className={selectedNotificationForDetails.read ? 'bg-gray-100 text-gray-800' : 'bg-blue-100 text-blue-800'}>
                            {selectedNotificationForDetails.read ? 'Read' : 'Unread'}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
                          <span className="text-sm text-gray-600">Priority Level</span>
                          <Badge className={`${
                            selectedNotificationForDetails.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                            selectedNotificationForDetails.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                            selectedNotificationForDetails.priority === 'medium' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {selectedNotificationForDetails.priority}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
                          <span className="text-sm text-gray-600">Category</span>
                          <span className="font-medium text-black capitalize">{selectedNotificationForDetails.type}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Quick Summary</h4>
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="space-y-3">
                          <div>
                            <span className="text-sm font-medium text-black">Subject:</span>
                            <p className="text-sm text-gray-700 mt-1">{selectedNotificationForDetails.title}</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-black">Message:</span>
                            <p className="text-sm text-gray-700 mt-1">{selectedNotificationForDetails.message}</p>
                          </div>
                          {selectedNotificationForDetails.actionUrl && (
                            <div>
                              <span className="text-sm font-medium text-black">Action Required:</span>
                              <p className="text-sm text-gray-700 mt-1">This notification requires your attention and action.</p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Impact Assessment */}
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-2">Impact Assessment</h5>
                        <div className="space-y-2 text-sm text-blue-700">
                          {selectedNotificationForDetails.priority === 'urgent' && (
                            <div>• Requires immediate attention - high impact on your workflow</div>
                          )}
                          {selectedNotificationForDetails.priority === 'high' && (
                            <div>• Important update - moderate impact on your activities</div>
                          )}
                          {selectedNotificationForDetails.type === 'challenge' && (
                            <div>• New opportunity available - could enhance your portfolio</div>
                          )}
                          {selectedNotificationForDetails.type === 'collaboration' && (
                            <div>• Professional connection request - networking opportunity</div>
                          )}
                          {selectedNotificationForDetails.type === 'achievement' && (
                            <div>• Recognition of your work - positive career milestone</div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Related Notifications */}
                  <div>
                    <h4 className="font-semibold text-black mb-3">Related Notifications</h4>
                    <div className="space-y-2">
                      {notifications
                        .filter(n => n.type === selectedNotificationForDetails.type && n.id !== selectedNotificationForDetails.id)
                        .slice(0, 3)
                        .map((notification, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
                            <div className="flex items-center gap-3">
                              <div className={`p-1 rounded-full ${
                                notification.type === 'challenge' ? 'bg-yellow-100' :
                                notification.type === 'collaboration' ? 'bg-green-100' :
                                notification.type === 'message' ? 'bg-blue-100' :
                                notification.type === 'achievement' ? 'bg-purple-100' :
                                'bg-gray-100'
                              }`}>
                                {notification.type === 'challenge' && <Trophy className="h-3 w-3 text-yellow-600" />}
                                {notification.type === 'collaboration' && <Users className="h-3 w-3 text-green-600" />}
                                {notification.type === 'message' && <MessageCircle className="h-3 w-3 text-blue-600" />}
                                {notification.type === 'achievement' && <Award className="h-3 w-3 text-purple-600" />}
                                {notification.type === 'system' && <Settings className="h-3 w-3 text-gray-600" />}
                              </div>
                              <div>
                                <div className="text-sm font-medium text-black">{notification.title}</div>
                                <div className="text-xs text-gray-600">{notification.timestamp}</div>
                              </div>
                            </div>
                            <Button size="sm" variant="ghost" className="text-xs text-gray-500">
                              <Eye className="h-3 w-3" />
                            </Button>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Context & Data */}
              {notificationDetailsStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Context & Detailed Data</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Technical Details</h4>
                      <div className="space-y-3">
                        <div className="p-4 bg-white border border-gray-200 rounded-lg">
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-600">Notification ID</span>
                              <code className="text-xs bg-gray-100 px-2 py-1 rounded">{selectedNotificationForDetails.id}</code>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-600">Source System</span>
                              <span className="text-sm font-medium text-black">Fashion Talent Hub</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-600">Delivery Method</span>
                              <span className="text-sm font-medium text-black">Real-time Push</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-600">Auto-expire</span>
                              <span className="text-sm font-medium text-black">30 days</span>
                            </div>
                          </div>
                        </div>

                        {selectedNotificationForDetails.metadata && (
                          <div className="p-4 bg-white border border-gray-200 rounded-lg">
                            <h5 className="font-medium text-black mb-2">Metadata</h5>
                            <div className="space-y-2">
                              {selectedNotificationForDetails.type === 'challenge' && selectedNotificationForDetails.metadata?.challengeId && (
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-gray-600">Challenge ID</span>
                                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">{selectedNotificationForDetails.metadata.challengeId}</code>
                                </div>
                              )}
                              {selectedNotificationForDetails.type === 'collaboration' && selectedNotificationForDetails.metadata?.userId && (
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-gray-600">User ID</span>
                                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">{selectedNotificationForDetails.metadata.userId}</code>
                                </div>
                              )}
                              {selectedNotificationForDetails.type === 'achievement' && selectedNotificationForDetails.metadata?.amount && (
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-gray-600">Achievement Value</span>
                                  <span className="text-sm font-medium text-green-600">${selectedNotificationForDetails.metadata.amount.toLocaleString()}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Contextual Information</h4>
                      
                      {selectedNotificationForDetails.type === 'challenge' && (
                        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <h5 className="font-medium text-yellow-800 mb-2">Challenge Details</h5>
                          <div className="space-y-2 text-sm text-yellow-700">
                            <div>• Challenge Type: Sustainable Fashion Design</div>
                            <div>• Duration: 3 weeks</div>
                            <div>• Prize Pool: $15,000</div>
                            <div>• Participants: 47 registered</div>
                            <div>• Deadline: March 15, 2025</div>
                            <div>• Submission Format: Design portfolio + presentation</div>
                          </div>
                        </div>
                      )}

                      {selectedNotificationForDetails.type === 'collaboration' && (
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <h5 className="font-medium text-green-800 mb-2">Collaboration Details</h5>
                          <div className="space-y-2 text-sm text-green-700">
                            <div>• Project Type: Fashion Photography Campaign</div>
                            <div>• Budget Range: $5,000 - $8,000</div>
                            <div>• Duration: 2-3 weeks</div>
                            <div>• Location: New York City</div>
                            <div>• Experience Level: Professional</div>
                            <div>• Skills Required: Portrait, Fashion, Studio lighting</div>
                          </div>
                        </div>
                      )}

                      {selectedNotificationForDetails.type === 'achievement' && (
                        <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                          <h5 className="font-medium text-purple-800 mb-2">Achievement Details</h5>
                          <div className="space-y-2 text-sm text-purple-700">
                            <div>• Milestone: First $10K in earnings</div>
                            <div>• Date Achieved: January 15, 2025</div>
                            <div>• Projects Completed: 12</div>
                            <div>• Client Satisfaction: 4.9/5.0</div>
                            <div>• Next Milestone: $25K earnings</div>
                            <div>• Reward Unlocked: Premium portfolio features</div>
                          </div>
                        </div>
                      )}

                      {selectedNotificationForDetails.type === 'message' && (
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <h5 className="font-medium text-blue-800 mb-2">Message Details</h5>
                          <div className="space-y-2 text-sm text-blue-700">
                            <div>• Sender: Elena Rodriguez, Creative Director</div>
                            <div>• Company: Luxe Fashion House</div>
                            <div>• Subject: Photography Collaboration Inquiry</div>
                            <div>• Response Time: Within 24 hours expected</div>
                            <div>• Message Length: 247 characters</div>
                            <div>• Attachments: Portfolio requirements PDF</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Timeline */}
                  <div>
                    <h4 className="font-semibold text-black mb-3">Notification Timeline</h4>
                    <div className="space-y-3">
                      {[
                        { time: "2 hours ago", event: "Notification generated", status: "completed" },
                        { time: "2 hours ago", event: "Delivered to your inbox", status: "completed" },
                        { time: "1 hour ago", event: "Marked as read", status: "completed" },
                        { time: "Now", event: "Viewing detailed information", status: "current" },
                        { time: "Pending", event: "Action required", status: "pending" }
                      ].map((item, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            item.status === 'completed' ? 'bg-green-500' :
                            item.status === 'current' ? 'bg-blue-500' :
                            'bg-gray-300'
                          }`}></div>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-black">{item.event}</div>
                            <div className="text-xs text-gray-600">{item.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Actions & History */}
              {notificationDetailsStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Available Actions & History</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Available Actions</h4>
                      <div className="space-y-3">
                        {selectedNotificationForDetails.type === 'challenge' && (
                          <>
                            <Button className="w-full bg-black text-white hover:bg-gray-800">
                              <Trophy className="h-4 w-4 mr-2" />
                              Join Challenge
                            </Button>
                            <Button variant="outline" className="w-full border-gray-300 hover:border-black">
                              <Eye className="h-4 w-4 mr-2" />
                              View Challenge Details
                            </Button>
                            <Button variant="outline" className="w-full border-gray-300 hover:border-black">
                              <Share2 className="h-4 w-4 mr-2" />
                              Share with Network
                            </Button>
                          </>
                        )}

                        {selectedNotificationForDetails.type === 'collaboration' && (
                          <>
                            <Button className="w-full bg-black text-white hover:bg-gray-800">
                              <MessageCircle className="h-4 w-4 mr-2" />
                              Respond to Request
                            </Button>
                            <Button variant="outline" className="w-full border-gray-300 hover:border-black">
                              <User className="h-4 w-4 mr-2" />
                              View Client Profile
                            </Button>
                            <Button variant="outline" className="w-full border-gray-300 hover:border-black">
                              <Calendar className="h-4 w-4 mr-2" />
                              Schedule Meeting
                            </Button>
                          </>
                        )}

                        {selectedNotificationForDetails.type === 'achievement' && (
                          <>
                            <Button className="w-full bg-black text-white hover:bg-gray-800">
                              <Share2 className="h-4 w-4 mr-2" />
                              Share Achievement
                            </Button>
                            <Button variant="outline" className="w-full border-gray-300 hover:border-black">
                              <Award className="h-4 w-4 mr-2" />
                              View All Achievements
                            </Button>
                            <Button variant="outline" className="w-full border-gray-300 hover:border-black">
                              <TrendingUp className="h-4 w-4 mr-2" />
                              See Progress Analytics
                            </Button>
                          </>
                        )}

                        {selectedNotificationForDetails.type === 'message' && (
                          <>
                            <Button className="w-full bg-black text-white hover:bg-gray-800">
                              <MessageCircle className="h-4 w-4 mr-2" />
                              Reply to Message
                            </Button>
                            <Button variant="outline" className="w-full border-gray-300 hover:border-black">
                              <Phone className="h-4 w-4 mr-2" />
                              Schedule Call
                            </Button>
                            <Button variant="outline" className="w-full border-gray-300 hover:border-black">
                              <Archive className="h-4 w-4 mr-2" />
                              Archive Conversation
                            </Button>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Interaction History</h4>
                      <div className="space-y-3">
                        {[
                          { action: "Notification received", time: "2 hours ago", user: "System", icon: Bell },
                          { action: "Marked as read", time: "1 hour ago", user: "You", icon: Eye },
                          { action: "Opened details view", time: "Now", user: "You", icon: Info }
                        ].map((item, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded border border-gray-200">
                            <div className="p-2 bg-white rounded-full">
                              <item.icon className="h-3 w-3 text-gray-500" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm font-medium text-black">{item.action}</div>
                              <div className="text-xs text-gray-600">{item.time} • {item.user}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Quick Actions */}
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">Quick Actions</h5>
                        <div className="space-y-2">
                          <Button size="sm" variant="outline" className="w-full border-gray-300 hover:border-black text-xs">
                            <Archive className="h-3 w-3 mr-2" />
                            Archive Notification
                          </Button>
                          <Button size="sm" variant="outline" className="w-full border-gray-300 hover:border-black text-xs">
                            <Star className="h-3 w-3 mr-2" />
                            Mark as Important
                          </Button>
                          <Button size="sm" variant="outline" className="w-full border-gray-300 hover:border-black text-xs">
                            <Forward className="h-3 w-3 mr-2" />
                            Forward to Colleague
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Notification Settings */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Notification Preferences</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Similar notifications</span>
                          <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Email alerts for {selectedNotificationForDetails.type}</span>
                          <input type="checkbox" defaultChecked={selectedNotificationForDetails.priority === 'high'} className="rounded border-gray-300" />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Push notifications</span>
                          <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Weekly digest inclusion</span>
                          <input type="checkbox" defaultChecked={false} className="rounded border-gray-300" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Response & Follow-up */}
              {notificationDetailsStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Response & Follow-up Actions</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Recommended Actions</h4>
                      
                      {selectedNotificationForDetails.type === 'challenge' && (
                        <div className="space-y-3">
                          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <Trophy className="h-4 w-4 text-green-600" />
                              <span className="font-medium text-green-800">Immediate Action</span>
                            </div>
                            <p className="text-sm text-green-700 mb-3">
                              This challenge aligns with your portfolio focus on sustainable fashion. Joining could enhance your professional profile.
                            </p>
                            <div className="space-y-2">
                              <Button className="w-full bg-green-600 text-white hover:bg-green-700">
                                Join Challenge Now
                              </Button>
                              <div className="text-xs text-green-600">⏰ 5 days remaining to register</div>
                            </div>
                          </div>

                          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <Info className="h-4 w-4 text-blue-600" />
                              <span className="font-medium text-blue-800">Preparation Steps</span>
                            </div>
                            <div className="space-y-1 text-sm text-blue-700">
                              <div>1. Review challenge requirements and criteria</div>
                              <div>2. Prepare portfolio samples relevant to sustainability</div>
                              <div>3. Draft initial concept and timeline</div>
                              <div>4. Submit application before deadline</div>
                            </div>
                          </div>
                        </div>
                      )}

                      {selectedNotificationForDetails.type === 'collaboration' && (
                        <div className="space-y-3">
                          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <Users className="h-4 w-4 text-green-600" />
                              <span className="font-medium text-green-800">Response Template</span>
                            </div>
                            <Textarea
                              defaultValue="Thank you for reaching out about this photography collaboration. I'm interested in learning more about the project requirements and discussing how my expertise in fashion photography can contribute to your campaign goals."
                              rows={3}
                              className="border-green-300 bg-white text-sm"
                            />
                            <Button className="w-full mt-2 bg-green-600 text-white hover:bg-green-700">
                              Send Response
                            </Button>
                          </div>
                        </div>
                      )}

                      {selectedNotificationForDetails.type === 'achievement' && (
                        <div className="space-y-3">
                          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <Award className="h-4 w-4 text-purple-600" />
                              <span className="font-medium text-purple-800">Share Your Success</span>
                            </div>
                            <p className="text-sm text-purple-700 mb-3">
                              Celebrate this milestone by sharing with your professional network!
                            </p>
                            <div className="space-y-2">
                              <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                                <Share2 className="h-4 w-4 mr-2" />
                                Share on LinkedIn
                              </Button>
                              <Button variant="outline" className="w-full border-purple-300 text-purple-700 hover:bg-purple-50">
                                <Camera className="h-4 w-4 mr-2" />
                                Update Portfolio
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Follow-up Planning</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">Set Reminders</h5>
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Reminder Date</label>
                            <Input
                              type="datetime-local"
                              className="border-gray-300"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Reminder Message</label>
                            <Input
                              placeholder="Follow up on collaboration request"
                              className="border-gray-300"
                            />
                          </div>
                          <Button size="sm" variant="outline" className="w-full border-gray-300 hover:border-black">
                            <Clock className="h-4 w-4 mr-2" />
                            Set Reminder
                          </Button>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">Related Tasks</h5>
                        <div className="space-y-2">
                          {[
                            "Update portfolio with recent work",
                            "Review collaboration agreements",
                            "Prepare project timeline estimate",
                            "Research client background"
                          ].map((task, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <input type="checkbox" className="rounded border-gray-300" />
                              <span className="text-sm text-gray-700">{task}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h5 className="font-medium text-yellow-800 mb-2">💡 Smart Suggestions</h5>
                        <div className="space-y-1 text-sm text-yellow-700">
                          <div>• Update your availability calendar</div>
                          <div>• Review similar past projects for reference</div>
                          <div>• Prepare rate sheet for negotiations</div>
                          <div>• Check portfolio for relevant samples</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Summary */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Action Summary</h4>
                    <div className="grid md:grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-xl font-bold text-black">2</div>
                        <div className="text-xs text-gray-600">Actions Available</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-blue-600">1</div>
                        <div className="text-xs text-gray-600">Reminders Set</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-green-600">0</div>
                        <div className="text-xs text-gray-600">Tasks Completed</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                <div className="flex items-center gap-2">
                  {notificationDetailsStep > 1 && (
                    <Button 
                      variant="outline" 
                      onClick={() => setNotificationDetailsStep(notificationDetailsStep - 1)}
                      className="border-gray-300"
                    >
                      <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                      Previous
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {notificationDetailsStep === 4 && (
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Complete review</div>
                      <div className="text-xl font-bold text-black">{selectedNotificationForDetails.title}</div>
                    </div>
                  )}
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      if (notificationDetailsStep < 4) {
                        setNotificationDetailsStep(notificationDetailsStep + 1);
                      } else {
                        // Mark as handled and close
                        handleMarkAsRead(selectedNotificationForDetails.id);
                        toast({
                          title: "Notification Reviewed",
                          description: "Detailed review completed. Notification marked as processed.",
                        });
                        setIsNotificationDetailsModalOpen(false);
                        setNotificationDetailsStep(1);
                      }
                    }}
                  >
                    {notificationDetailsStep === 4 ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Mark as Handled
                      </>
                    ) : (
                      'Next'
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}