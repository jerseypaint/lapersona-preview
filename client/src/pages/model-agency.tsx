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
  Gift, ArrowRight, Plus, Bell, X, Bookmark, Share2
} from 'lucide-react';
import { SiInstagram, SiLinkedin, SiYoutube, SiTiktok } from "react-icons/si";

interface ModelProfile {
  id: string;
  name: string;
  profileImage: string;
  location: string;
  age: number;
  height: string;
  measurements: string;
  experience: string;
  specialties: string[];
  rating: number;
  totalJobs: number;
  portfolio: PortfolioImage[];
  availability: 'available' | 'busy' | 'unavailable';
  hourlyRate: number;
  languages: string[];
  social: {
    instagram?: string;
    tiktok?: string;
    portfolio?: string;
  };
  verified: boolean;
  featured: boolean;
  tier: 'rising' | 'professional' | 'elite' | 'supermodel';
  bookingCount: number;
  responseRate: number;
  completionRate: number;
  averageRating: number;
  recentWork: string[];
  skills: string[];
  certifications: string[];
  agencyRep: string;
  exclusivity: boolean;
  travelWillingness: boolean;
  preferredStyles: string[];
  collaborationScore: number;
  profitability: number;
  marketValue: number;
}

interface PortfolioImage {
  id: string;
  url: string;
  title: string;
  category: 'fashion' | 'commercial' | 'editorial' | 'beauty' | 'fitness' | 'lifestyle' | 'runway';
  brand?: string;
  photographer?: string;
  featured: boolean;
  year: number;
  awards?: string[];
}

interface AgencyAnalytics {
  totalModels: number;
  activeBookings: number;
  monthlyRevenue: number;
  satisfactionRate: number;
  topPerformers: string[];
  growthRate: number;
  marketShare: number;
  clientRetention: number;
}

interface CastingCall {
  id: string;
  title: string;
  brand: string;
  location: string;
  date: string;
  type: 'fashion' | 'commercial' | 'editorial' | 'runway';
  budget: string;
  requirements: string[];
  status: 'open' | 'closed' | 'filled';
  applicants: number;
  description: string;
  urgent: boolean;
  featured: boolean;
}

export default function ModelAgency() {
  const [selectedModel, setSelectedModel] = useState<ModelProfile | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterLocation, setFilterLocation] = useState('all');
  const [filterRate, setFilterRate] = useState([0, 1000]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [savedModels, setSavedModels] = useState<string[]>([]);
  const [showCastingModal, setShowCastingModal] = useState(false);
  const [showCastingApplicationModal, setShowCastingApplicationModal] = useState(false);
  const [selectedCasting, setSelectedCasting] = useState<CastingCall | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Mock analytics data
  const agencyAnalytics: AgencyAnalytics = {
    totalModels: 847,
    activeBookings: 234,
    monthlyRevenue: 2840000,
    satisfactionRate: 94,
    topPerformers: ['Sofia Rodriguez', 'Marcus Chen', 'Elena Volkov'],
    growthRate: 23,
    marketShare: 18,
    clientRetention: 89
  };

  const modelProfiles: ModelProfile[] = [
    {
      id: '1',
      name: 'Sofia Rodriguez',
      profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b515?w=400&h=600&fit=crop&crop=face',
      location: 'New York, NY',
      age: 24,
      height: "5'9\"",
      measurements: '34-24-35',
      experience: '5+ years',
      specialties: ['High Fashion', 'Editorial', 'Runway', 'Luxury Brands'],
      rating: 4.9,
      totalJobs: 127,
      portfolio: [
        { id: '1', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=400&fit=crop', title: 'Vogue Editorial', category: 'editorial', brand: 'Vogue', photographer: 'Mario Testino', featured: true, year: 2024, awards: ['Best Editorial 2024'] },
        { id: '2', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=400&fit=crop', title: 'Chanel Campaign', category: 'fashion', brand: 'Chanel', photographer: 'Steven Meisel', featured: true, year: 2024 },
        { id: '3', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&h=400&fit=crop', title: 'Beauty Close-up', category: 'beauty', photographer: 'Patrick Demarchelier', featured: false, year: 2023 }
      ],
      availability: 'available',
      hourlyRate: 750,
      languages: ['English', 'Spanish', 'French'],
      social: { instagram: '@sofia_model', tiktok: '@sofia_fashion', portfolio: 'sofiamodeling.com' },
      verified: true,
      featured: true,
      tier: 'supermodel',
      bookingCount: 89,
      responseRate: 98,
      completionRate: 100,
      averageRating: 4.9,
      recentWork: ['Versace FW24', 'Dior Beauty', 'Harper\'s Bazaar Cover'],
      skills: ['Runway Walking', 'Acting', 'Dancing', 'Multilingual'],
      certifications: ['AAFA Certified', 'Safety on Set'],
      agencyRep: 'Elite Model Management',
      exclusivity: true,
      travelWillingness: true,
      preferredStyles: ['High Fashion', 'Avant-garde', 'Classic'],
      collaborationScore: 95,
      profitability: 98,
      marketValue: 1200000
    },
    {
      id: '2',
      name: 'Marcus Chen',
      profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&crop=face',
      location: 'Los Angeles, CA',
      age: 28,
      height: "6'2\"",
      measurements: '40-32-34',
      experience: '7+ years',
      specialties: ['Commercial', 'Fitness', 'Lifestyle', 'Tech'],
      rating: 4.8,
      totalJobs: 203,
      portfolio: [
        { id: '4', url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop', title: 'Nike Campaign', category: 'commercial', brand: 'Nike', photographer: 'Annie Leibovitz', featured: true, year: 2024 },
        { id: '5', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=400&fit=crop', title: 'GQ Cover', category: 'editorial', brand: 'GQ', photographer: 'Bruce Weber', featured: true, year: 2024 }
      ],
      availability: 'busy',
      hourlyRate: 650,
      languages: ['English', 'Mandarin'],
      social: { instagram: '@marcus_fits', portfolio: 'marcuschen.com' },
      verified: true,
      featured: true,
      tier: 'elite',
      bookingCount: 156,
      responseRate: 92,
      completionRate: 97,
      averageRating: 4.8,
      recentWork: ['Apple Campaign', 'Men\'s Health Cover', 'Adidas Collab'],
      skills: ['Fitness Modeling', 'Acting', 'Sports'],
      certifications: ['Fitness Certified', 'Stunt Training'],
      agencyRep: 'IMG Models',
      exclusivity: false,
      travelWillingness: true,
      preferredStyles: ['Commercial', 'Athletic', 'Casual'],
      collaborationScore: 88,
      profitability: 85,
      marketValue: 890000
    },
    {
      id: '3',
      name: 'Elena Volkov',
      profileImage: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=600&fit=crop&crop=face',
      location: 'Miami, FL',
      age: 22,
      height: "5'8\"",
      measurements: '32-23-34',
      experience: '3+ years',
      specialties: ['Swimwear', 'Beach', 'Lifestyle', 'Commercial'],
      rating: 4.7,
      totalJobs: 89,
      portfolio: [
        { id: '6', url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=400&fit=crop', title: 'Sports Illustrated', category: 'lifestyle', brand: 'Sports Illustrated', photographer: 'Yu Tsai', featured: true, year: 2024 },
        { id: '7', url: 'https://images.unsplash.com/photo-1499996860823-5214fcc65f8f?w=300&h=400&fit=crop', title: 'Victoria\'s Secret', category: 'commercial', brand: 'Victoria\'s Secret', featured: true, year: 2023 }
      ],
      availability: 'available',
      hourlyRate: 450,
      languages: ['English', 'Russian', 'Spanish'],
      social: { instagram: '@elena_beach', tiktok: '@elena_vibes', portfolio: 'elenav.com' },
      verified: true,
      featured: false,
      tier: 'professional',
      bookingCount: 67,
      responseRate: 89,
      completionRate: 94,
      averageRating: 4.7,
      recentWork: ['Revolve Campaign', 'Ocean Drive Editorial', 'Miami Swim Week'],
      skills: ['Swimming', 'Surfing', 'Yoga'],
      certifications: ['Water Safety', 'Yoga Instructor'],
      agencyRep: 'Next Models',
      exclusivity: false,
      travelWillingness: true,
      preferredStyles: ['Swimwear', 'Bohemian', 'Beach'],
      collaborationScore: 82,
      profitability: 78,
      marketValue: 450000
    },
    {
      id: '4',
      name: 'James Thompson',
      profileImage: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=600&fit=crop&crop=face',
      location: 'Chicago, IL',
      age: 26,
      height: "6'0\"",
      measurements: '38-30-32',
      experience: '4+ years',
      specialties: ['Editorial', 'Fashion', 'Beauty', 'Grooming'],
      rating: 4.6,
      totalJobs: 112,
      portfolio: [
        { id: '8', url: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=300&h=400&fit=crop', title: 'Esquire Feature', category: 'editorial', brand: 'Esquire', featured: true, year: 2024 },
        { id: '9', url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=400&fit=crop', title: 'Tom Ford Campaign', category: 'fashion', brand: 'Tom Ford', featured: false, year: 2023 }
      ],
      availability: 'available',
      hourlyRate: 550,
      languages: ['English', 'German'],
      social: { instagram: '@james_model', portfolio: 'jamesthompson.com' },
      verified: true,
      featured: true,
      tier: 'professional',
      bookingCount: 78,
      responseRate: 91,
      completionRate: 96,
      averageRating: 4.6,
      recentWork: ['Calvin Klein', 'Details Magazine', 'Nordstrom Campaign'],
      skills: ['Photography', 'Grooming', 'Fashion Styling'],
      certifications: ['Photography Certified'],
      agencyRep: 'Ford Models',
      exclusivity: false,
      travelWillingness: true,
      preferredStyles: ['Classic', 'Contemporary', 'Minimalist'],
      collaborationScore: 87,
      profitability: 81,
      marketValue: 620000
    },
    {
      id: '5',
      name: 'Aria Kim',
      profileImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=600&fit=crop&crop=face',
      location: 'San Francisco, CA',
      age: 20,
      height: "5'7\"",
      measurements: '30-22-33',
      experience: '2+ years',
      specialties: ['Tech Fashion', 'Street Style', 'Alternative', 'Digital'],
      rating: 4.8,
      totalJobs: 45,
      portfolio: [
        { id: '10', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=400&fit=crop', title: 'Wired Magazine', category: 'editorial', brand: 'Wired', featured: true, year: 2024 },
        { id: '11', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=400&fit=crop', title: 'Tech Startup Campaign', category: 'commercial', featured: false, year: 2024 }
      ],
      availability: 'available',
      hourlyRate: 350,
      languages: ['English', 'Korean', 'Japanese'],
      social: { instagram: '@aria_digital', tiktok: '@aria_tech', portfolio: 'ariakim.tech' },
      verified: true,
      featured: false,
      tier: 'rising',
      bookingCount: 32,
      responseRate: 96,
      completionRate: 98,
      averageRating: 4.8,
      recentWork: ['Apple Store Campaign', 'Tech Crunch Feature', 'VR Fashion Show'],
      skills: ['VR Modeling', 'Digital Art', 'Tech Savvy'],
      certifications: ['Digital Media Certified'],
      agencyRep: 'DNA Models',
      exclusivity: false,
      travelWillingness: true,
      preferredStyles: ['Futuristic', 'Minimalist', 'Tech-wear'],
      collaborationScore: 94,
      profitability: 72,
      marketValue: 280000
    },
    {
      id: '6',
      name: 'Diego Morales',
      profileImage: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&h=600&fit=crop&crop=face',
      location: 'Austin, TX',
      age: 25,
      height: "5'11\"",
      measurements: '39-31-33',
      experience: '4+ years',
      specialties: ['Western', 'Rugged', 'Outdoor', 'Lifestyle'],
      rating: 4.5,
      totalJobs: 98,
      portfolio: [
        { id: '12', url: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=300&h=400&fit=crop', title: 'Wrangler Campaign', category: 'commercial', brand: 'Wrangler', featured: true, year: 2024 },
        { id: '13', url: 'https://images.unsplash.com/photo-1441123100240-f9f3f77ed41b?w=300&h=400&fit=crop', title: 'Outside Magazine', category: 'editorial', brand: 'Outside', featured: false, year: 2023 }
      ],
      availability: 'busy',
      hourlyRate: 400,
      languages: ['English', 'Spanish'],
      social: { instagram: '@diego_outdoor', portfolio: 'diegomorales.com' },
      verified: true,
      featured: false,
      tier: 'professional',
      bookingCount: 65,
      responseRate: 85,
      completionRate: 92,
      averageRating: 4.5,
      recentWork: ['REI Campaign', 'Cowboys & Indians', 'Boot Barn'],
      skills: ['Horseback Riding', 'Rock Climbing', 'Photography'],
      certifications: ['Outdoor Safety', 'First Aid'],
      agencyRep: 'Wilhelmina Models',
      exclusivity: false,
      travelWillingness: true,
      preferredStyles: ['Western', 'Outdoorsy', 'Americana'],
      collaborationScore: 79,
      profitability: 74,
      marketValue: 380000
    }
  ];

  const castingCalls: CastingCall[] = [
    {
      id: '1',
      title: 'Luxury Watch Campaign',
      brand: 'Rolex',
      location: 'Geneva, Switzerland',
      date: '2024-08-15',
      type: 'commercial',
      budget: '$50,000 - $100,000',
      requirements: ['Luxury experience', 'European passport', 'Ages 25-35'],
      status: 'open',
      applicants: 23,
      description: 'High-end watch campaign featuring timeless elegance and sophistication',
      urgent: true,
      featured: true
    },
    {
      id: '2',
      title: 'Fashion Week Runway',
      brand: 'Versace',
      location: 'Milan, Italy',
      date: '2024-09-20',
      type: 'runway',
      budget: '$15,000 - $25,000',
      requirements: ['Runway experience', 'Height 5\'9"+', 'European sizes'],
      status: 'open',
      applicants: 156,
      description: 'Exclusive runway show for Milan Fashion Week Spring/Summer 2025',
      urgent: false,
      featured: true
    },
    {
      id: '3',
      title: 'Sustainable Fashion Editorial',
      brand: 'Stella McCartney',
      location: 'London, UK',
      date: '2024-08-25',
      type: 'editorial',
      budget: '$8,000 - $12,000',
      requirements: ['Editorial experience', 'Sustainability advocate', 'Diverse casting'],
      status: 'open',
      applicants: 67,
      description: 'Eco-conscious fashion spread for Vogue sustainability issue',
      urgent: false,
      featured: false
    }
  ];

  const handleBookModel = (model: ModelProfile) => {
    setSelectedModel(model);
    setShowBookingModal(true);
  };

  const handleSaveModel = (modelId: string) => {
    setSavedModels(prev => 
      prev.includes(modelId) 
        ? prev.filter(id => id !== modelId)
        : [...prev, modelId]
    );
    toast({
      title: savedModels.includes(modelId) ? "Model Removed" : "Model Saved",
      description: savedModels.includes(modelId) ? "Removed from saved models" : "Added to your saved models",
    });
  };

  const filteredModels = modelProfiles.filter(model => {
    const matchesSearch = model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         model.specialties.some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || model.specialties.some(spec => spec.toLowerCase().includes(filterCategory.toLowerCase()));
    const matchesLocation = filterLocation === 'all' || model.location.includes(filterLocation);
    const matchesRate = model.hourlyRate >= filterRate[0] && model.hourlyRate <= filterRate[1];
    return matchesSearch && matchesCategory && matchesLocation && matchesRate;
  });

  return (
    <div className="min-h-screen bg-white text-black">
      {/* LAPERSONA Header */}
      <div className="border-b border-black bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-black">
                LAPERSONA Model Agency
              </h1>
              <p className="text-gray-600 text-lg mt-2">
                Elite fashion talent marketplace connecting brands with top-tier models
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-white text-black border border-black px-4 py-2">
                <Crown className="h-4 w-4 mr-2" />
                {modelProfiles.filter(model => model.featured).length} Featured Models
              </Badge>
              <Badge className="bg-white text-black border border-black px-4 py-2">
                <Users className="h-4 w-4 mr-2" />
                {modelProfiles.filter(model => model.availability === 'available').length} Available Now
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs defaultValue="discover" className="space-y-8">
          {/* Enhanced Navigation */}
          <TabsList className="grid w-full grid-cols-8 bg-white border border-black rounded-xl p-2">
            <TabsTrigger value="discover" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Search className="h-4 w-4 mr-2" />
              Discover
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="casting" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Camera className="h-4 w-4 mr-2" />
              Casting
            </TabsTrigger>
            <TabsTrigger value="talent-tiers" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Crown className="h-4 w-4 mr-2" />
              Talent Tiers
            </TabsTrigger>
            <TabsTrigger value="portfolio" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <ImageIcon className="h-4 w-4 mr-2" />
              Portfolio
            </TabsTrigger>
            <TabsTrigger value="bookings" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Calendar className="h-4 w-4 mr-2" />
              Bookings
            </TabsTrigger>
            <TabsTrigger value="marketplace" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <DollarSign className="h-4 w-4 mr-2" />
              Marketplace
            </TabsTrigger>
            <TabsTrigger value="agency-hub" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Building className="h-4 w-4 mr-2" />
              Agency Hub
            </TabsTrigger>
          </TabsList>

          {/* Discover Models Tab */}
          <TabsContent value="discover" className="space-y-8">
            {/* Advanced Search & Filters */}
            <Card className="bg-white border-black">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Search className="h-5 w-5 mr-2 text-black" />
                  Advanced Model Search
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label className="text-black">Search Models</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-600" />
                      <Input
                        placeholder="Name, specialty, location..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-white border-black text-black"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-black">Specialty</Label>
                    <Select value={filterCategory} onValueChange={setFilterCategory}>
                      <SelectTrigger className="bg-white border-black">
                        <SelectValue placeholder="All Specialties" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Specialties</SelectItem>
                        <SelectItem value="fashion">High Fashion</SelectItem>
                        <SelectItem value="commercial">Commercial</SelectItem>
                        <SelectItem value="editorial">Editorial</SelectItem>
                        <SelectItem value="runway">Runway</SelectItem>
                        <SelectItem value="lifestyle">Lifestyle</SelectItem>
                        <SelectItem value="fitness">Fitness</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-black">Location</Label>
                    <Select value={filterLocation} onValueChange={setFilterLocation}>
                      <SelectTrigger className="bg-white border-black">
                        <SelectValue placeholder="All Locations" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Locations</SelectItem>
                        <SelectItem value="New York">New York</SelectItem>
                        <SelectItem value="Los Angeles">Los Angeles</SelectItem>
                        <SelectItem value="Miami">Miami</SelectItem>
                        <SelectItem value="Chicago">Chicago</SelectItem>
                        <SelectItem value="San Francisco">San Francisco</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                      className="border-black text-black bg-white"
                    >
                      {viewMode === 'grid' ? <List className="h-4 w-4" /> : <Grid className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-black text-black bg-white"
                    >
                      <Filter className="h-4 w-4 mr-2" />
                      Filters
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-black">Hourly Rate: ${filterRate[0]} - ${filterRate[1]}</Label>
                  <Slider
                    value={filterRate}
                    onValueChange={setFilterRate}
                    max={1000}
                    min={0}
                    step={50}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Model Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Total Models</p>
                      <p className="text-3xl font-bold text-black">{filteredModels.length}</p>
                    </div>
                    <Users className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Available Now</p>
                      <p className="text-3xl font-bold text-black">{filteredModels.filter(model => model.availability === 'available').length}</p>
                    </div>
                    <CheckCircle className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Avg Rate</p>
                      <p className="text-3xl font-bold text-black">
                        ${Math.round(filteredModels.reduce((sum, model) => sum + model.hourlyRate, 0) / filteredModels.length)}
                      </p>
                    </div>
                    <DollarSign className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Elite Models</p>
                      <p className="text-3xl font-bold text-black">{filteredModels.filter(model => model.tier === 'elite' || model.tier === 'supermodel').length}</p>
                    </div>
                    <Crown className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Model Grid */}
            <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
              {filteredModels.map((model) => (
                <Card 
                  key={model.id} 
                  className={`group bg-white border-black ${
                    model.featured ? 'ring-2 ring-black' : ''
                  }`}
                >
                  <div className="relative">
                    {model.featured && (
                      <div className="absolute -top-2 -right-2 z-10">
                        <Badge className="bg-black text-white">
                          <Crown className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      </div>
                    )}
                    {model.tier === 'supermodel' && (
                      <div className="absolute -top-2 -left-2 z-10">
                        <Badge className="bg-black text-white">
                          <Star className="h-3 w-3 mr-1" />
                          Supermodel
                        </Badge>
                      </div>
                    )}
                    
                    <div className="relative group">
                      <img 
                        src={model.profileImage} 
                        alt={model.name}
                        className="w-full h-80 object-cover rounded-t-lg"
                      />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Badge className={`${
                              model.availability === 'available' ? 'bg-black text-white' :
                              model.availability === 'busy' ? 'bg-gray-600 text-white' :
                              'bg-gray-400 text-black'
                            }`}>
                              {model.availability.charAt(0).toUpperCase() + model.availability.slice(1)}
                            </Badge>
                            <Badge className="bg-black text-white">
                              {model.tier.charAt(0).toUpperCase() + model.tier.slice(1)}
                            </Badge>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleSaveModel(model.id)}
                            className="p-2 h-8 w-8 text-white bg-black"
                          >
                            <Bookmark className={`h-4 w-4 ${savedModels.includes(model.id) ? 'fill-current' : ''}`} />
                          </Button>
                        </div>
                      </div>
                    </div>

                    <CardContent className="p-6 space-y-4 bg-white">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-semibold text-black">
                            {model.name}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <MapPin className="h-3 w-3 text-gray-600" />
                            <span className="text-gray-600 text-sm">{model.location}</span>
                            {model.verified && (
                              <CheckCircle className="h-4 w-4 text-black" />
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-lg">${model.hourlyRate}/hr</div>
                          <div className="flex items-center gap-1 mt-1">
                            <Star className="h-3 w-3 text-black fill-current" />
                            <span className="text-black text-sm">{model.rating}</span>
                            <span className="text-gray-600 text-xs">({model.totalJobs})</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {model.specialties.slice(0, 3).map((specialty) => (
                          <Badge key={specialty} className="bg-white text-black border border-black">
                            {specialty}
                          </Badge>
                        ))}
                        {model.specialties.length > 3 && (
                          <Badge className="bg-white text-gray-600 border border-gray-600">
                            +{model.specialties.length - 3} more
                          </Badge>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-4 p-4 bg-gray-100 border border-gray-300 rounded-lg">
                        <div className="text-center">
                          <div className="text-gray-600 text-xs mb-1">Experience</div>
                          <div className="text-black text-sm font-medium">{model.experience}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-600 text-xs mb-1">Height</div>
                          <div className="text-black text-sm font-medium">{model.height}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-600 text-xs mb-1">Response</div>
                          <div className="text-black text-sm font-medium">{model.responseRate}%</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {model.bookingCount} bookings
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {model.languages.length} languages
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {model.social.instagram && (
                            <SiInstagram className="h-4 w-4 text-black" />
                          )}
                          {model.social.tiktok && (
                            <SiTiktok className="h-4 w-4 text-black" />
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 pt-4 border-t border-black">
                        <Button 
                          variant="outline"
                          size="sm"
                          className="flex-1 border-black text-black bg-white"
                          onClick={() => {
                            setSelectedModel(model);
                            setShowProfileModal(true);
                          }}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Profile
                        </Button>
                        <Button 
                          size="sm" 
                          onClick={() => handleBookModel(model)}
                          className="flex-1 bg-black text-white border-0"
                          disabled={model.availability === 'unavailable'}
                        >
                          <Calendar className="h-4 w-4 mr-2" />
                          Book Now
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Total Models</p>
                      <p className="text-3xl font-bold text-black">{agencyAnalytics.totalModels}</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-black">+{agencyAnalytics.growthRate}% this month</span>
                      </div>
                    </div>
                    <Users className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Active Bookings</p>
                      <p className="text-3xl font-bold text-black">{agencyAnalytics.activeBookings}</p>
                      <div className="flex items-center mt-2">
                        <Calendar className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-black">Peak season</span>
                      </div>
                    </div>
                    <Calendar className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Monthly Revenue</p>
                      <p className="text-3xl font-bold text-black">${(agencyAnalytics.monthlyRevenue / 1000000).toFixed(1)}M</p>
                      <div className="flex items-center mt-2">
                        <DollarSign className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-black">+18% vs last month</span>
                      </div>
                    </div>
                    <DollarSign className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Client Satisfaction</p>
                      <p className="text-3xl font-bold text-black">{agencyAnalytics.satisfactionRate}%</p>
                      <div className="flex items-center mt-2">
                        <Star className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-black">Industry leading</span>
                      </div>
                    </div>
                    <Star className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white border-black">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-black" />
                    Top Performing Models
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {agencyAnalytics.topPerformers.map((performer, index) => (
                    <div key={performer} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                          index === 0 ? 'bg-black' :
                          index === 1 ? 'bg-gray-600' : 'bg-gray-800'
                        }`}>
                          {index + 1}
                        </div>
                        <div>
                          <p className="text-black font-medium">{performer}</p>
                          <p className="text-gray-600 text-sm">{Math.floor(Math.random() * 50) + 50} bookings this month</p>
                        </div>
                      </div>
                      <div className="text-black font-semibold">
                        ${Math.floor(Math.random() * 100000) + 50000}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-white border-black">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-black" />
                    Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Market Share</span>
                      <span className="text-black font-semibold">{agencyAnalytics.marketShare}%</span>
                    </div>
                    <Progress value={agencyAnalytics.marketShare} className="h-2" />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Client Retention</span>
                      <span className="text-black font-semibold">{agencyAnalytics.clientRetention}%</span>
                    </div>
                    <Progress value={agencyAnalytics.clientRetention} className="h-2" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Booking Success Rate</span>
                      <span className="text-black font-semibold">87%</span>
                    </div>
                    <Progress value={87} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Casting Calls Tab */}
          <TabsContent value="casting" className="space-y-6">
            <Card className="bg-white border-black">
              <CardHeader>
                <CardTitle className="text-black flex items-center text-2xl">
                  <Camera className="h-8 w-8 mr-3 text-black" />
                  Active Casting Calls
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  Exclusive opportunities for our talent network
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {castingCalls.map((casting) => (
                    <Card key={casting.id} className={`bg-white border-black ${
                      casting.featured ? 'border-2' : ''
                    }`}>
                      <CardContent className="p-6">
                        {casting.urgent && (
                          <Badge className="bg-black text-white mb-4">
                            <Zap className="h-3 w-3 mr-1" />
                            Urgent
                          </Badge>
                        )}
                        
                        <div className="space-y-4">
                          <div>
                            <h3 className="text-xl font-semibold text-black">{casting.title}</h3>
                            <p className="text-gray-600 text-lg font-medium">{casting.brand}</p>
                          </div>

                          <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-gray-600" />
                              <span className="text-black">{casting.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-gray-600" />
                              <span className="text-black">{casting.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <DollarSign className="h-4 w-4 text-gray-600" />
                              <span className="text-black font-medium">{casting.budget}</span>
                            </div>
                          </div>

                          <p className="text-black text-sm leading-relaxed">
                            {casting.description}
                          </p>

                          <div className="space-y-2">
                            <h4 className="text-black font-medium text-sm">Requirements:</h4>
                            <div className="space-y-1">
                              {casting.requirements.map((req, index) => (
                                <div key={index} className="flex items-center gap-2">
                                  <CheckCircle className="h-3 w-3 text-black flex-shrink-0" />
                                  <span className="text-black text-sm">{req}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-black">
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <Users className="h-3 w-3" />
                                {casting.applicants} applied
                              </span>
                              <Badge className={`${
                                casting.status === 'open' ? 'bg-white text-black border border-black' :
                                casting.status === 'closed' ? 'bg-gray-200 text-black border border-gray-400' :
                                'bg-gray-100 text-black border border-gray-300'
                              }`}>
                                {casting.status.charAt(0).toUpperCase() + casting.status.slice(1)}
                              </Badge>
                            </div>
                            <Button 
                              size="sm" 
                              className="bg-black text-white"
                              disabled={casting.status !== 'open'}
                              onClick={() => {
                                setSelectedCasting(casting);
                                setShowCastingApplicationModal(true);
                              }}
                            >
                              <Send className="h-4 w-4 mr-2" />
                              Apply Now
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Talent Tiers Tab */}
          <TabsContent value="talent-tiers" className="space-y-6">
            <Card className="bg-white border-black">
              <CardHeader>
                <CardTitle className="text-black flex items-center text-2xl">
                  <Crown className="h-8 w-8 mr-3 text-black" />
                  LAPERSONA Talent Hierarchy
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  Elite classification system for premium talent management
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {[
                    {
                      tier: 'Supermodel',
                      icon: <Crown className="h-8 w-8" />,
                      count: 3,
                      rate: '$750-1500/hr',
                      requirements: ['10+ years experience', 'International recognition', 'Major campaigns', 'Runway exclusivity'],
                      perks: ['VIP treatment', 'Personal assistance', 'Private jets', 'Brand partnerships'],
                      examples: ['Sofia Rodriguez']
                    },
                    {
                      tier: 'Elite',
                      icon: <Star className="h-8 w-8" />,
                      count: 12,
                      rate: '$500-750/hr',
                      requirements: ['5+ years experience', 'National recognition', 'Editorial work', 'High booking rate'],
                      perks: ['Priority booking', 'Career management', 'Brand connections', 'Media training'],
                      examples: ['Marcus Chen']
                    },
                    {
                      tier: 'Professional',
                      icon: <Award className="h-8 w-8" />,
                      count: 45,
                      rate: '$300-500/hr',
                      requirements: ['3+ years experience', 'Portfolio quality', 'Client satisfaction', 'Reliability'],
                      perks: ['Agency support', 'Portfolio development', 'Networking events', 'Skill training'],
                      examples: ['Elena Volkov', 'James Thompson']
                    },
                    {
                      tier: 'Rising',
                      icon: <TrendingUp className="h-8 w-8" />,
                      count: 78,
                      rate: '$200-400/hr',
                      requirements: ['1+ years experience', 'Growth potential', 'Professional attitude', 'Training completion'],
                      perks: ['Mentorship', 'Skill development', 'Entry opportunities', 'Portfolio building'],
                      examples: ['Aria Kim']
                    }
                  ].map((tier) => (
                    <Card key={tier.tier} className="bg-white border-black border-2">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4 mb-6">
                          <div className="w-16 h-16 rounded-xl bg-black flex items-center justify-center text-white">
                            {tier.icon}
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-black">{tier.tier}</h3>
                            <p className="text-gray-600">{tier.count} models • {tier.rate}</p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <h4 className="text-black font-semibold mb-2">Requirements:</h4>
                            <div className="space-y-1">
                              {tier.requirements.map((req, index) => (
                                <div key={index} className="flex items-center gap-2">
                                  <CheckCircle className="h-3 w-3 text-black flex-shrink-0" />
                                  <span className="text-black text-sm">{req}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="text-black font-semibold mb-2">Exclusive Perks:</h4>
                            <div className="space-y-1">
                              {tier.perks.map((perk, index) => (
                                <div key={index} className="flex items-center gap-2">
                                  <Star className="h-3 w-3 text-black flex-shrink-0" />
                                  <span className="text-black text-sm">{perk}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="text-black font-semibold mb-2">Featured Models:</h4>
                            <div className="flex flex-wrap gap-2">
                              {tier.examples.map((example) => (
                                <Badge key={example} className="bg-white text-black border border-black">
                                  {example}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Portfolio Showcase Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <Card className="bg-white border-black">
              <CardHeader>
                <CardTitle className="text-black flex items-center text-2xl">
                  <ImageIcon className="h-8 w-8 mr-3 text-black" />
                  Elite Portfolio Showcase
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  Award-winning work from our top-tier talent
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {modelProfiles.flatMap(model => 
                    model.portfolio.filter(item => item.featured).map(item => (
                      <Card key={item.id} className="bg-white border-black overflow-hidden">
                        <div className="relative">
                          <img 
                            src={item.url} 
                            alt={item.title}
                            className="w-full h-64 object-cover"
                          />
                          <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-black">
                            <h4 className="text-black font-semibold">{item.title}</h4>
                            <p className="text-gray-600 text-sm">{model.name}</p>
                            {item.brand && (
                              <p className="text-black text-sm font-medium">{item.brand}</p>
                            )}
                          </div>
                          <Badge className="absolute top-2 right-2 bg-black text-white">
                            {item.category}
                          </Badge>
                          {item.awards && item.awards.length > 0 && (
                            <Badge className="absolute top-2 left-2 bg-black text-white">
                              <Award className="h-3 w-3 mr-1" />
                              Award Winner
                            </Badge>
                          )}
                        </div>
                      </Card>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bookings Management Tab */}
          <TabsContent value="bookings" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Active Bookings</p>
                      <p className="text-3xl font-bold text-black">234</p>
                    </div>
                    <Calendar className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Completed</p>
                      <p className="text-3xl font-bold text-black">1,567</p>
                    </div>
                    <CheckCircle className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Pending</p>
                      <p className="text-3xl font-bold text-black">89</p>
                    </div>
                    <Clock className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Revenue</p>
                      <p className="text-3xl font-bold text-black">$2.8M</p>
                    </div>
                    <DollarSign className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Marketplace Tab */}
          <TabsContent value="marketplace" className="space-y-6">
            <Card className="bg-white border-black">
              <CardHeader>
                <CardTitle className="text-black flex items-center text-2xl">
                  <DollarSign className="h-8 w-8 mr-3 text-black" />
                  Talent Marketplace
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  Advanced booking and revenue optimization platform
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white border border-black rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-black">$847K</div>
                    <div className="text-gray-600 text-sm">Avg Monthly Revenue</div>
                  </div>
                  <div className="bg-white border border-black rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-black">92%</div>
                    <div className="text-gray-600 text-sm">Booking Success Rate</div>
                  </div>
                  <div className="bg-white border border-black rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-black">4.8</div>
                    <div className="text-gray-600 text-sm">Average Rating</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Agency Hub Tab */}
          <TabsContent value="agency-hub" className="space-y-6">
            <Card className="bg-white border-black">
              <CardHeader>
                <CardTitle className="text-black flex items-center text-2xl">
                  <Building className="h-8 w-8 mr-3 text-black" />
                  LAPERSONA Agency Command Center
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  Comprehensive agency management and growth analytics
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: 'Model Acquisition', value: '+23', trend: 'up' },
                    { label: 'Client Retention', value: '89%', trend: 'up' },
                    { label: 'Market Share', value: '18%', trend: 'up' },
                    { label: 'Profit Margin', value: '34%', trend: 'stable' }
                  ].map((metric) => (
                    <Card key={metric.label} className="bg-white border-black">
                      <CardContent className="p-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-black">{metric.value}</div>
                          <div className="text-gray-600 text-sm">{metric.label}</div>
                          <div className="flex items-center justify-center mt-2">
                            <TrendingUp className="h-3 w-3 text-black" />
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

      {/* Booking Modal */}
      {showBookingModal && selectedModel && (
        <Dialog open={showBookingModal} onOpenChange={setShowBookingModal}>
          <DialogContent className="bg-white border-black text-black max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black">
                <img 
                  src={selectedModel.profileImage} 
                  alt={selectedModel.name}
                  className="w-12 h-12 rounded-full object-cover border border-black"
                />
                Book {selectedModel.name}
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                {selectedModel.specialties.join(', ')} • ${selectedModel.hourlyRate}/hour
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-black">Project Type</Label>
                  <Select>
                    <SelectTrigger className="bg-white border-black">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fashion">Fashion Shoot</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                      <SelectItem value="editorial">Editorial</SelectItem>
                      <SelectItem value="runway">Runway Show</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-black">Duration</Label>
                  <Select>
                    <SelectTrigger className="bg-white border-black">
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="half-day">Half Day (4 hours)</SelectItem>
                      <SelectItem value="full-day">Full Day (8 hours)</SelectItem>
                      <SelectItem value="multi-day">Multi-Day</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label className="text-black">Project Details</Label>
                <Textarea
                  placeholder="Describe your project, location, styling requirements..."
                  className="bg-white border-black min-h-[100px]"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1 border-black text-black bg-white"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setShowBookingModal(false);
                    toast({
                      title: "Booking Request Sent!",
                      description: `Your booking request has been sent to ${selectedModel.name}.`,
                    });
                  }}
                  className="flex-1 bg-black text-white border-0"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Send Booking Request
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Model Profile Modal */}
      {showProfileModal && selectedModel && (
        <Dialog open={showProfileModal} onOpenChange={setShowProfileModal}>
          <DialogContent className="bg-white border-black max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black text-2xl">
                {selectedModel.name} - Model Profile
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                Complete professional profile and portfolio
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="flex items-start gap-6">
                <div className="relative">
                  <img 
                    src={selectedModel.profileImage} 
                    alt={selectedModel.name}
                    className="w-32 h-32 object-cover rounded-lg border border-black"
                  />
                  {selectedModel.verified && (
                    <Badge className="absolute -top-2 -right-2 bg-black text-white">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                  {selectedModel.featured && (
                    <Badge className="absolute -bottom-2 -right-2 bg-black text-white">
                      <Crown className="h-3 w-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                </div>
                
                <div className="flex-1 space-y-4">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-black mb-2">Basic Information</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-gray-600" />
                          <span className="text-black">{selectedModel.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-gray-600" />
                          <span className="text-black">Age: {selectedModel.age}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Activity className="h-4 w-4 text-gray-600" />
                          <span className="text-black">Height: {selectedModel.height}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-gray-600" />
                          <span className="text-black">Experience: {selectedModel.experience}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-black mb-2">Professional Stats</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-black" />
                          <span className="text-black">Rating: {selectedModel.rating}/5.0 ({selectedModel.totalJobs} jobs)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4 text-black" />
                          <span className="text-black">Rate: ${selectedModel.hourlyRate}/hour</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-black" />
                          <span className="text-black">Bookings: {selectedModel.bookingCount}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-black" />
                          <span className="text-black">Response Rate: {selectedModel.responseRate}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge className={`${
                      selectedModel.availability === 'available' ? 'bg-black text-white' :
                      selectedModel.availability === 'busy' ? 'bg-gray-600 text-white' :
                      'bg-gray-400 text-black'
                    }`}>
                      {selectedModel.availability.charAt(0).toUpperCase() + selectedModel.availability.slice(1)}
                    </Badge>
                    <Badge className="bg-black text-white">
                      {selectedModel.tier.charAt(0).toUpperCase() + selectedModel.tier.slice(1)} Tier
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Specialties */}
              <div>
                <h3 className="text-lg font-semibold text-black mb-3">Specialties</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedModel.specialties.map((specialty) => (
                    <Badge key={specialty} className="bg-white text-black border border-black">
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Skills & Languages */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-black mb-3">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedModel.skills.map((skill) => (
                      <Badge key={skill} className="bg-gray-100 text-black border border-gray-300">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-black mb-3">Languages</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedModel.languages.map((language) => (
                      <Badge key={language} className="bg-gray-100 text-black border border-gray-300">
                        {language}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Performance Metrics */}
              <div>
                <h3 className="text-lg font-semibold text-black mb-3">Performance Metrics</h3>
                <div className="grid grid-cols-3 gap-4 p-4 bg-gray-100 border border-gray-300 rounded-lg">
                  <div className="text-center">
                    <div className="text-gray-600 text-xs mb-1">Completion Rate</div>
                    <div className="text-black text-lg font-bold">{selectedModel.completionRate}%</div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-600 text-xs mb-1">Collaboration Score</div>
                    <div className="text-black text-lg font-bold">{selectedModel.collaborationScore}/10</div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-600 text-xs mb-1">Market Value</div>
                    <div className="text-black text-lg font-bold">${selectedModel.marketValue}K</div>
                  </div>
                </div>
              </div>

              {/* Recent Work */}
              <div>
                <h3 className="text-lg font-semibold text-black mb-3">Recent Work</h3>
                <div className="grid grid-cols-3 gap-3">
                  {selectedModel.recentWork.slice(0, 6).map((work, index) => (
                    <div key={index} className="bg-gray-100 border border-gray-300 rounded-lg p-3 text-center">
                      <span className="text-black text-sm font-medium">{work}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Portfolio Preview */}
              <div>
                <h3 className="text-lg font-semibold text-black mb-3">Portfolio Preview</h3>
                <div className="grid grid-cols-4 gap-3">
                  {selectedModel.portfolio.slice(0, 8).map((item) => (
                    <div key={item.id} className="relative">
                      <img 
                        src={item.url} 
                        alt={item.title}
                        className="w-full h-24 object-cover rounded-lg border border-black"
                      />
                      <Badge className="absolute top-1 right-1 bg-black text-white text-xs">
                        {item.category}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-lg font-semibold text-black mb-3">Social Media</h3>
                <div className="flex items-center gap-4">
                  {selectedModel.social.instagram && (
                    <div className="flex items-center gap-2">
                      <SiInstagram className="h-5 w-5 text-black" />
                      <span className="text-black">@{selectedModel.social.instagram}</span>
                    </div>
                  )}
                  {selectedModel.social.tiktok && (
                    <div className="flex items-center gap-2">
                      <SiTiktok className="h-5 w-5 text-black" />
                      <span className="text-black">@{selectedModel.social.tiktok}</span>
                    </div>
                  )}
                  {selectedModel.social.portfolio && (
                    <div className="flex items-center gap-2">
                      <Globe className="h-5 w-5 text-black" />
                      <span className="text-black">Portfolio Website</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-black">
                <Button 
                  variant="outline"
                  size="sm"
                  onClick={() => handleSaveModel(selectedModel.id)}
                  className="border-black text-black bg-white"
                >
                  <Bookmark className={`h-4 w-4 mr-2 ${savedModels.includes(selectedModel.id) ? 'fill-current' : ''}`} />
                  {savedModels.includes(selectedModel.id) ? 'Saved' : 'Save Model'}
                </Button>
                <Button 
                  size="sm" 
                  onClick={() => {
                    setShowProfileModal(false);
                    handleBookModel(selectedModel);
                  }}
                  className="bg-black text-white border-0"
                  disabled={selectedModel.availability === 'unavailable'}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Now
                </Button>
                <Button 
                  variant="outline"
                  size="sm"
                  onClick={() => setShowProfileModal(false)}
                  className="border-black text-black bg-white ml-auto"
                >
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Casting Application Modal */}
      {showCastingApplicationModal && selectedCasting && (
        <Dialog open={showCastingApplicationModal} onOpenChange={setShowCastingApplicationModal}>
          <DialogContent className="bg-white border-black text-black max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Send className="h-8 w-8 text-black" />
                Apply for Casting: {selectedCasting.title}
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                {selectedCasting.brand} • {selectedCasting.location} • {selectedCasting.type.charAt(0).toUpperCase() + selectedCasting.type.slice(1)} • {selectedCasting.budget}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Casting Details Summary */}
              <Card className="bg-gray-50 border-gray-300">
                <CardContent className="p-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Shoot Date:</span>
                      <span className="text-black font-medium ml-2">{selectedCasting.date}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Applications:</span>
                      <span className="text-black font-medium ml-2">{selectedCasting.applicants} submitted</span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <span className="text-gray-600">Description:</span>
                    <p className="text-black mt-1">{selectedCasting.description}</p>
                  </div>
                  <div className="mt-3">
                    <span className="text-gray-600">Requirements:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {selectedCasting.requirements.map((req, index) => (
                        <Badge key={index} className="bg-white text-black border border-black text-xs">
                          {req}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Application Form */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-black font-semibold">Full Name *</Label>
                  <Input
                    placeholder="Enter your full name"
                    className="bg-white border-black mt-1"
                  />
                </div>
                <div>
                  <Label className="text-black font-semibold">Email Address *</Label>
                  <Input
                    type="email"
                    placeholder="your.email@example.com"
                    className="bg-white border-black mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="text-black font-semibold">Phone Number *</Label>
                  <Input
                    placeholder="+1 (555) 123-4567"
                    className="bg-white border-black mt-1"
                  />
                </div>
                <div>
                  <Label className="text-black font-semibold">Age *</Label>
                  <Input
                    type="number"
                    placeholder="25"
                    className="bg-white border-black mt-1"
                  />
                </div>
                <div>
                  <Label className="text-black font-semibold">Height *</Label>
                  <Input
                    placeholder="5'8&quot; / 173cm"
                    className="bg-white border-black mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-black font-semibold">Location *</Label>
                  <Input
                    placeholder="City, State/Country"
                    className="bg-white border-black mt-1"
                  />
                </div>
                <div>
                  <Label className="text-black font-semibold">Experience Level</Label>
                  <Select>
                    <SelectTrigger className="bg-white border-black mt-1">
                      <SelectValue placeholder="Select experience level" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-black">
                      <SelectItem value="beginner">Beginner (0-1 years)</SelectItem>
                      <SelectItem value="intermediate">Intermediate (2-4 years)</SelectItem>
                      <SelectItem value="experienced">Experienced (5-9 years)</SelectItem>
                      <SelectItem value="expert">Expert (10+ years)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label className="text-black font-semibold">Specialties & Skills</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                  {['Fashion', 'Commercial', 'Editorial', 'Beauty', 'Fitness', 'Lifestyle', 'Runway', 'Print'].map((specialty) => (
                    <label key={specialty} className="flex items-center space-x-2 text-sm">
                      <input type="checkbox" className="rounded border-black" />
                      <span className="text-black">{specialty}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-black font-semibold">Cover Letter / Why You're Perfect for This Role *</Label>
                <Textarea
                  placeholder="Tell us why you're the perfect fit for this casting. Include relevant experience, unique qualities, and what excites you about this opportunity..."
                  className="bg-white border-black mt-1 min-h-[120px]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-black font-semibold">Portfolio Website</Label>
                  <Input
                    type="url"
                    placeholder="https://yourportfolio.com"
                    className="bg-white border-black mt-1"
                  />
                </div>
                <div>
                  <Label className="text-black font-semibold">Instagram Handle</Label>
                  <Input
                    placeholder="@yourusername"
                    className="bg-white border-black mt-1"
                  />
                </div>
              </div>

              <div>
                <Label className="text-black font-semibold">Upload Headshot & Portfolio Images *</Label>
                <div className="mt-2 border-2 border-dashed border-black rounded-lg p-6 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-black font-medium">Drag & drop your photos here, or click to browse</p>
                  <p className="text-gray-600 text-sm mt-1">Max 10 files, 5MB each. JPG, PNG accepted.</p>
                  <Button 
                    variant="outline" 
                    className="mt-3 border-black text-black bg-white"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Choose Files
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                  />
                </div>
              </div>

              <div>
                <Label className="text-black font-semibold">Additional Information</Label>
                <Textarea
                  placeholder="Any additional information you'd like to share (special skills, availability, travel willingness, etc.)"
                  className="bg-white border-black mt-1 min-h-[80px]"
                />
              </div>

              {/* Availability */}
              <div>
                <Label className="text-black font-semibold">Availability for {selectedCasting.date}</Label>
                <div className="grid grid-cols-3 gap-4 mt-2">
                  {['Full Day Available', 'Morning Only', 'Afternoon Only'].map((option) => (
                    <label key={option} className="flex items-center space-x-2">
                      <input type="radio" name="availability" className="border-black" />
                      <span className="text-black text-sm">{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="bg-gray-50 border border-gray-300 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <input type="checkbox" className="mt-1 border-black" />
                  <div className="text-sm">
                    <p className="text-black font-medium">Agreement & Terms</p>
                    <p className="text-gray-600 mt-1">
                      I confirm that all information provided is accurate and I agree to the casting terms. 
                      I understand that submitting this application does not guarantee selection and that 
                      LAPERSONA reserves the right to use submitted materials for casting purposes only.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-gray-300">
                <Button
                  variant="outline"
                  onClick={() => setShowCastingApplicationModal(false)}
                  className="flex-1 border-black text-black bg-white"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setShowCastingApplicationModal(false);
                    toast({
                      title: "Application Submitted Successfully!",
                      description: `Your application for "${selectedCasting.title}" has been submitted to ${selectedCasting.brand}. You'll hear back within 2-3 business days.`,
                    });
                  }}
                  className="flex-2 bg-black text-white border-0"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Submit Application
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}