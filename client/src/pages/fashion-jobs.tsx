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
import { useToast } from '@/hooks/use-toast';
import { 
  Briefcase, MapPin, DollarSign, Clock, Users, Star, Heart, Send, X, Play,
  Camera, Video, Upload, Palette, Wand2, Zap, Crown, Target, Globe,
  TrendingUp, Award, MessageCircle, Share, Bookmark, Filter, Search,
  Building, Calendar, ChevronRight, ExternalLink, Instagram, Linkedin,
  Twitter, Youtube, Eye, ThumbsUp, Sparkles, Gift, ArrowRight, Plus, Bell,
  CheckCircle, AlertCircle, User, Settings, BarChart3, PieChart, Activity,
  Layers, Shield, Verified, Archive, FileText, Calculator, Truck, Package,
  Gem, Wallet, Grid, List, Download, BookmarkPlus, Mail, Phone, Home,
  Lightbulb, Rocket, Code, Brain, Cpu, Database, Monitor, Smartphone
} from 'lucide-react';
import { SiInstagram, SiLinkedin, SiYoutube, SiTiktok } from "react-icons/si";

interface FashionJob {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'freelance' | 'internship' | 'contract';
  salary: string;
  postedTime: string;
  description: string;
  requirements: string[];
  benefits: string[];
  category: string;
  level: 'entry' | 'mid' | 'senior' | 'executive';
  remote: boolean;
  urgent: boolean;
  verified: boolean;
  logo: string;
  applicationMethod: 'portfolio' | 'video' | 'challenge' | 'traditional' | 'live-demo';
  views: number;
  applicants: number;
  tags: string[];
  featured: boolean;
  salaryRange: { min: number; max: number };
  companySize: string;
  industry: string;
  workEnvironment: string;
  careerGrowth: string;
  experienceLevel: string;
  skills: string[];
  perks: string[];
  companyRating: number;
  jobScore: number;
  matchScore: number;
}

interface CareerAnalytics {
  totalApplications: number;
  responseRate: number;
  avgSalaryTarget: number;
  skillsProgress: number;
  profileViews: number;
  savedJobs: number;
  interviewsScheduled: number;
  offerReceived: number;
  topCategories: string[];
  skillsToImprove: string[];
  careerLevel: string;
  marketValue: number;
}

export default function FashionJobs() {
  const [selectedJob, setSelectedJob] = useState<FashionJob | null>(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [applicationMethod, setApplicationMethod] = useState('portfolio');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterLocation, setFilterLocation] = useState('all');
  const [filterSalary, setFilterSalary] = useState([0, 200000]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [showSalaryCalculator, setShowSalaryCalculator] = useState(false);
  const [showCareerAnalytics, setShowCareerAnalytics] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Mock analytics data
  const careerAnalytics: CareerAnalytics = {
    totalApplications: 47,
    responseRate: 68,
    avgSalaryTarget: 85000,
    skillsProgress: 76,
    profileViews: 1247,
    savedJobs: 23,
    interviewsScheduled: 8,
    offerReceived: 3,
    topCategories: ['Design', 'Technology', 'Marketing'],
    skillsToImprove: ['AI/ML', 'Sustainability', 'Digital Marketing'],
    careerLevel: 'Mid-Senior',
    marketValue: 92000
  };

  const fashionJobs: FashionJob[] = [
    {
      id: '1',
      title: 'Senior AI Fashion Designer',
      company: 'LAPERSONA Lab',
      location: 'San Francisco, CA',
      type: 'full-time',
      salary: '$140,000 - $180,000',
      postedTime: '2 hours ago',
      description: 'Lead AI-powered fashion design initiatives, creating next-generation sustainable luxury pieces using machine learning and advanced materials science.',
      requirements: ['5+ years fashion design experience', 'AI/ML knowledge', 'Sustainable fashion expertise', 'Adobe Creative Suite', 'Python/R basics'],
      benefits: ['Equity package', 'Health insurance', 'Creative freedom', 'AI research budget', 'Fashion week access', 'Patent ownership'],
      category: 'design',
      level: 'senior',
      remote: false,
      urgent: true,
      verified: true,
      logo: 'LP',
      applicationMethod: 'challenge',
      views: 2847,
      applicants: 34,
      tags: ['AI Fashion', 'Sustainable', 'Luxury', 'Innovation', 'Future Tech'],
      featured: true,
      salaryRange: { min: 140000, max: 180000 },
      companySize: '50-200',
      industry: 'Fashion Tech',
      workEnvironment: 'Hybrid',
      careerGrowth: 'Excellent',
      experienceLevel: '5+ years',
      skills: ['AI/ML', 'Fashion Design', 'Sustainability', 'Innovation'],
      perks: ['Stock options', 'Flexible PTO', 'Learning budget', 'Wellness stipend'],
      companyRating: 4.9,
      jobScore: 95,
      matchScore: 98
    },
    {
      id: '2',
      title: 'Virtual Fashion Creator',
      company: 'Meta Reality Labs',
      location: 'Menlo Park, CA',
      type: 'full-time',
      salary: '$120,000 - $160,000',
      postedTime: '4 hours ago',
      description: 'Design digital fashion items for the metaverse, creating immersive virtual wardrobes and NFT fashion collections.',
      requirements: ['3D design expertise', 'VR/AR experience', 'Fashion background', 'Unity/Unreal Engine'],
      benefits: ['Meta stock', 'VR equipment', 'Innovation time', 'Conference budget'],
      category: 'digital-fashion',
      level: 'mid',
      remote: true,
      urgent: true,
      verified: true,
      logo: 'M',
      applicationMethod: 'live-demo',
      views: 1923,
      applicants: 67,
      tags: ['Metaverse', '3D Design', 'NFT', 'Virtual Reality', 'Digital Fashion'],
      featured: true,
      salaryRange: { min: 120000, max: 160000 },
      companySize: '10,000+',
      industry: 'Tech',
      workEnvironment: 'Remote',
      careerGrowth: 'Excellent',
      experienceLevel: '3+ years',
      skills: ['3D Design', 'VR/AR', 'Fashion', 'Unity'],
      perks: ['Stock options', 'VR gear', 'Innovation budget'],
      companyRating: 4.6,
      jobScore: 92,
      matchScore: 85
    },
    {
      id: '3',
      title: 'Sustainable Fashion Data Scientist',
      company: 'Patagonia',
      location: 'Remote',
      salary: '$110,000 - $140,000',
      type: 'full-time',
      postedTime: '1 day ago',
      description: 'Analyze supply chain data to optimize sustainability metrics and develop predictive models for eco-friendly fashion production.',
      requirements: ['PhD in Data Science', 'Fashion industry knowledge', 'Python/R mastery', 'ML frameworks'],
      benefits: ['Impact bonuses', 'Outdoor gear', 'Sabbatical program', 'Environmental projects'],
      category: 'data-science',
      level: 'senior',
      remote: true,
      urgent: false,
      verified: true,
      logo: 'P',
      applicationMethod: 'challenge',
      views: 1456,
      applicants: 23,
      tags: ['Data Science', 'Sustainability', 'Supply Chain', 'ML', 'Environment'],
      featured: false,
      salaryRange: { min: 110000, max: 140000 },
      companySize: '1,000-5,000',
      industry: 'Outdoor Fashion',
      workEnvironment: 'Remote',
      careerGrowth: 'Good',
      experienceLevel: '4+ years',
      skills: ['Data Science', 'Python', 'ML', 'Sustainability'],
      perks: ['Gear discounts', 'Outdoor activities', 'Impact work'],
      companyRating: 4.8,
      jobScore: 88,
      matchScore: 76
    },
    {
      id: '4',
      title: 'Fashion Influencer Marketing Manager',
      company: 'Revolve Group',
      location: 'Los Angeles, CA',
      type: 'full-time',
      salary: '$90,000 - $120,000',
      postedTime: '6 hours ago',
      description: 'Lead influencer partnerships and creator collaborations, managing campaigns across TikTok, Instagram, and emerging platforms.',
      requirements: ['Social media expertise', 'Influencer network', 'Campaign management', 'Analytics tools'],
      benefits: ['Brand perks', 'Festival tickets', 'Creator events', 'Performance bonuses'],
      category: 'marketing',
      level: 'mid',
      remote: false,
      urgent: true,
      verified: true,
      logo: 'R',
      applicationMethod: 'video',
      views: 2156,
      applicants: 156,
      tags: ['Influencer Marketing', 'Social Media', 'Campaigns', 'Creator Economy'],
      featured: true,
      salaryRange: { min: 90000, max: 120000 },
      companySize: '500-1,000',
      industry: 'E-commerce Fashion',
      workEnvironment: 'Hybrid',
      careerGrowth: 'Good',
      experienceLevel: '3+ years',
      skills: ['Social Media', 'Marketing', 'Analytics', 'Creator Relations'],
      perks: ['Product access', 'Events', 'Networking'],
      companyRating: 4.5,
      jobScore: 84,
      matchScore: 91
    },
    {
      id: '5',
      title: 'Fashion Tech Product Manager',
      company: 'Nike Innovation',
      location: 'Portland, OR',
      type: 'full-time',
      salary: '$130,000 - $170,000',
      postedTime: '3 hours ago',
      description: 'Drive product strategy for wearable technology and smart fabrics, bridging fashion and technology innovation.',
      requirements: ['Product management experience', 'Fashion tech knowledge', 'Cross-functional leadership', 'User research'],
      benefits: ['Nike products', 'Innovation budget', 'Global travel', 'Athlete access'],
      category: 'product',
      level: 'senior',
      remote: false,
      urgent: true,
      verified: true,
      logo: 'N',
      applicationMethod: 'live-demo',
      views: 1789,
      applicants: 45,
      tags: ['Product Management', 'Fashion Tech', 'Innovation', 'Wearables'],
      featured: true,
      salaryRange: { min: 130000, max: 170000 },
      companySize: '10,000+',
      industry: 'Athletic Fashion',
      workEnvironment: 'Hybrid',
      careerGrowth: 'Excellent',
      experienceLevel: '4+ years',
      skills: ['Product Management', 'Fashion Tech', 'Leadership', 'Strategy'],
      perks: ['Nike gear', 'Athlete access', 'Travel'],
      companyRating: 4.7,
      jobScore: 91,
      matchScore: 87
    },
    {
      id: '6',
      title: 'Luxury Brand Digital Strategist',
      company: 'LVMH',
      location: 'Paris, France',
      type: 'full-time',
      salary: '€75,000 - €95,000',
      postedTime: '8 hours ago',
      description: 'Develop digital transformation strategies for luxury fashion brands, focusing on omnichannel experiences and digital innovation.',
      requirements: ['Digital strategy experience', 'Luxury market knowledge', 'Omnichannel expertise', 'Analytics proficiency'],
      benefits: ['Luxury perks', 'Paris lifestyle', 'Brand access', 'International exposure'],
      category: 'strategy',
      level: 'senior',
      remote: false,
      urgent: false,
      verified: true,
      logo: 'L',
      applicationMethod: 'portfolio',
      views: 1345,
      applicants: 78,
      tags: ['Digital Strategy', 'Luxury', 'Omnichannel', 'Innovation'],
      featured: false,
      salaryRange: { min: 75000, max: 95000 },
      companySize: '10,000+',
      industry: 'Luxury Fashion',
      workEnvironment: 'Office',
      careerGrowth: 'Excellent',
      experienceLevel: '5+ years',
      skills: ['Digital Strategy', 'Luxury Market', 'Analytics', 'Innovation'],
      perks: ['Luxury access', 'International travel', 'Brand perks'],
      companyRating: 4.6,
      jobScore: 89,
      matchScore: 82
    }
  ];

  const handleApply = (job: FashionJob) => {
    setSelectedJob(job);
    setApplicationMethod(job.applicationMethod);
    setShowApplicationModal(true);
  };

  const handleSaveJob = (jobId: string) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
    toast({
      title: savedJobs.includes(jobId) ? "Job Removed" : "Job Saved",
      description: savedJobs.includes(jobId) ? "Removed from saved jobs" : "Added to your saved jobs",
    });
  };

  const filteredJobs = fashionJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || job.category === filterCategory;
    const matchesLocation = filterLocation === 'all' || job.location.includes(filterLocation);
    const matchesSalary = job.salaryRange.min >= filterSalary[0] && job.salaryRange.max <= filterSalary[1];
    return matchesSearch && matchesCategory && matchesLocation && matchesSalary;
  });

  return (
    <div className="min-h-screen bg-black text-white">
      {/* LAPERSONA Header */}
      <div className="border-b border-gray-800 bg-gradient-to-r from-purple-900/30 to-pink-900/30">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                LAPERSONA Career Hub
              </h1>
              <p className="text-gray-400 text-lg mt-2">
                Discover revolutionary fashion careers and shape the future of style
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-purple-500/20 text-purple-400 px-4 py-2">
                <Sparkles className="h-4 w-4 mr-2" />
                {fashionJobs.filter(job => job.featured).length} Featured Jobs
              </Badge>
              <Badge className="bg-green-500/20 text-green-400 px-4 py-2">
                <TrendingUp className="h-4 w-4 mr-2" />
                {fashionJobs.filter(job => job.urgent).length} Urgent Hiring
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs defaultValue="discover" className="space-y-8">
          {/* Enhanced Navigation */}
          <TabsList className="grid w-full grid-cols-8 bg-gray-900/50 border border-gray-800 rounded-xl p-2">
            <TabsTrigger value="discover" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Search className="h-4 w-4 mr-2" />
              Discover
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="companies" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Building className="h-4 w-4 mr-2" />
              Companies
            </TabsTrigger>
            <TabsTrigger value="salary" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <DollarSign className="h-4 w-4 mr-2" />
              Salary
            </TabsTrigger>
            <TabsTrigger value="skills" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Brain className="h-4 w-4 mr-2" />
              Skills
            </TabsTrigger>
            <TabsTrigger value="networking" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Users className="h-4 w-4 mr-2" />
              Network
            </TabsTrigger>
            <TabsTrigger value="applications" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Archive className="h-4 w-4 mr-2" />
              My Applications
            </TabsTrigger>
            <TabsTrigger value="career-guide" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Lightbulb className="h-4 w-4 mr-2" />
              Career Guide
            </TabsTrigger>
          </TabsList>

          {/* Discover Jobs Tab */}
          <TabsContent value="discover" className="space-y-8">
            {/* Advanced Search & Filters */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Search className="h-5 w-5 mr-2 text-purple-400" />
                  Advanced Job Search
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label className="text-gray-300">Search Jobs</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Job title, company, skills..."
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
                        <SelectItem value="design">Design</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="data-science">Data Science</SelectItem>
                        <SelectItem value="digital-fashion">Digital Fashion</SelectItem>
                        <SelectItem value="product">Product</SelectItem>
                        <SelectItem value="strategy">Strategy</SelectItem>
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
                        <SelectItem value="Remote">Remote</SelectItem>
                        <SelectItem value="San Francisco">San Francisco</SelectItem>
                        <SelectItem value="New York">New York</SelectItem>
                        <SelectItem value="Los Angeles">Los Angeles</SelectItem>
                        <SelectItem value="Paris">Paris</SelectItem>
                        <SelectItem value="London">London</SelectItem>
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
                  <Label className="text-gray-300">Salary Range: ${filterSalary[0].toLocaleString()} - ${filterSalary[1].toLocaleString()}</Label>
                  <Slider
                    value={filterSalary}
                    onValueChange={setFilterSalary}
                    max={200000}
                    min={0}
                    step={10000}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Job Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-300 text-sm font-medium">Total Jobs</p>
                      <p className="text-3xl font-bold text-white">{filteredJobs.length}</p>
                    </div>
                    <Briefcase className="h-10 w-10 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm font-medium">Remote Jobs</p>
                      <p className="text-3xl font-bold text-white">{filteredJobs.filter(job => job.remote).length}</p>
                    </div>
                    <Home className="h-10 w-10 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-300 text-sm font-medium">Avg Salary</p>
                      <p className="text-3xl font-bold text-white">
                        ${Math.round(filteredJobs.reduce((sum, job) => sum + (job.salaryRange.min + job.salaryRange.max) / 2, 0) / filteredJobs.length / 1000)}K
                      </p>
                    </div>
                    <DollarSign className="h-10 w-10 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-pink-900/50 to-pink-800/50 border-pink-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-pink-300 text-sm font-medium">Featured</p>
                      <p className="text-3xl font-bold text-white">{filteredJobs.filter(job => job.featured).length}</p>
                    </div>
                    <Star className="h-10 w-10 text-pink-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Job Listings */}
            <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
              {filteredJobs.map((job) => (
                <Card 
                  key={job.id} 
                  className={`group bg-gray-900/50 border-gray-800 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 ${
                    job.featured ? 'ring-2 ring-purple-500/30' : ''
                  } ${viewMode === 'list' ? 'flex' : ''}`}
                >
                  <div className={`${viewMode === 'list' ? 'flex-shrink-0' : ''} relative`}>
                    {job.featured && (
                      <div className="absolute -top-2 -right-2 z-10">
                        <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                          <Crown className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      </div>
                    )}
                    {job.urgent && (
                      <div className="absolute -top-2 -left-2 z-10">
                        <Badge className="bg-red-500 text-white animate-pulse">
                          <Zap className="h-3 w-3 mr-1" />
                          Urgent
                        </Badge>
                      </div>
                    )}
                    
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                            {job.logo}
                          </div>
                          <div>
                            <CardTitle className="text-white group-hover:text-purple-400 transition-colors text-xl">
                              {job.title}
                            </CardTitle>
                            <div className="flex items-center gap-2 mt-1">
                              <p className="text-gray-400 font-medium">{job.company}</p>
                              {job.verified && (
                                <CheckCircle className="h-4 w-4 text-blue-400" />
                              )}
                            </div>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {job.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {job.postedTime}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleSaveJob(job.id)}
                            className="p-2 h-8 w-8 text-gray-400 hover:text-pink-400"
                          >
                            <Bookmark className={`h-4 w-4 ${savedJobs.includes(job.id) ? 'fill-current text-pink-400' : ''}`} />
                          </Button>
                          <div className="mt-2">
                            <div className="text-green-400 font-bold text-lg">{job.salary}</div>
                            <div className="text-xs text-gray-500">Match: {job.matchScore}%</div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                  </div>

                  <div className="flex-1">
                    <CardContent className="space-y-6">
                      <p className="text-gray-300 leading-relaxed line-clamp-3">
                        {job.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {job.tags.slice(0, 4).map((tag) => (
                          <Badge key={tag} className="bg-purple-500/20 text-purple-400 hover:bg-purple-500/30">
                            {tag}
                          </Badge>
                        ))}
                        {job.tags.length > 4 && (
                          <Badge className="bg-gray-500/20 text-gray-400">
                            +{job.tags.length - 4} more
                          </Badge>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-4 p-4 bg-gray-800/50 rounded-lg">
                        <div className="text-center">
                          <div className="text-gray-500 text-xs mb-1">Type</div>
                          <div className="text-white text-sm font-medium capitalize">{job.type}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-500 text-xs mb-1">Level</div>
                          <div className="text-white text-sm font-medium capitalize">{job.level}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-500 text-xs mb-1">Remote</div>
                          <div className="text-white text-sm font-medium">{job.remote ? 'Yes' : 'No'}</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {job.views} views
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {job.applicants} applied
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            {job.companyRating}/5.0
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 pt-4 border-t border-gray-800">
                        <Button 
                          variant="outline"
                          size="sm"
                          className="flex-1 border-gray-600 text-gray-300 hover:border-purple-500 hover:text-purple-400"
                          onClick={() => setSelectedJob(job)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                        <Button 
                          size="sm" 
                          onClick={() => handleApply(job)}
                          className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0"
                        >
                          <Send className="h-4 w-4 mr-2" />
                          Apply Now
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Career Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-300 text-sm font-medium">Applications Sent</p>
                      <p className="text-3xl font-bold text-white">{careerAnalytics.totalApplications}</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-3 w-3 text-green-400 mr-1" />
                        <span className="text-xs text-green-400">+15% this month</span>
                      </div>
                    </div>
                    <Send className="h-10 w-10 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm font-medium">Response Rate</p>
                      <p className="text-3xl font-bold text-white">{careerAnalytics.responseRate}%</p>
                      <div className="flex items-center mt-2">
                        <CheckCircle className="h-3 w-3 text-green-400 mr-1" />
                        <span className="text-xs text-green-400">Above average</span>
                      </div>
                    </div>
                    <CheckCircle className="h-10 w-10 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-300 text-sm font-medium">Market Value</p>
                      <p className="text-3xl font-bold text-white">${careerAnalytics.marketValue.toLocaleString()}</p>
                      <div className="flex items-center mt-2">
                        <DollarSign className="h-3 w-3 text-yellow-400 mr-1" />
                        <span className="text-xs text-yellow-400">+8% vs last year</span>
                      </div>
                    </div>
                    <TrendingUp className="h-10 w-10 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-pink-900/50 to-pink-800/50 border-pink-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-pink-300 text-sm font-medium">Skills Progress</p>
                      <p className="text-3xl font-bold text-white">{careerAnalytics.skillsProgress}%</p>
                      <div className="flex items-center mt-2">
                        <Brain className="h-3 w-3 text-pink-400 mr-1" />
                        <span className="text-xs text-pink-400">Career level: {careerAnalytics.careerLevel}</span>
                      </div>
                    </div>
                    <Brain className="h-10 w-10 text-pink-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-purple-400" />
                    Career Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Application Success Rate</span>
                      <span className="text-white font-semibold">{careerAnalytics.responseRate}%</span>
                    </div>
                    <Progress value={careerAnalytics.responseRate} className="h-2" />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Profile Completeness</span>
                      <span className="text-white font-semibold">92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Skills Match Score</span>
                      <span className="text-white font-semibold">{careerAnalytics.skillsProgress}%</span>
                    </div>
                    <Progress value={careerAnalytics.skillsProgress} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Target className="h-5 w-5 mr-2 text-pink-400" />
                    Skills to Improve
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {careerAnalytics.skillsToImprove.map((skill, index) => (
                      <div key={skill} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            index === 0 ? 'bg-red-400' :
                            index === 1 ? 'bg-yellow-400' : 'bg-blue-400'
                          }`} />
                          <span className="text-gray-300">{skill}</span>
                        </div>
                        <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                          Learn
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Companies Tab */}
          <TabsContent value="companies" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "LAPERSONA", logo: "LP", jobs: 12, tier: "Platinum", rating: 4.9, industry: "Fashion Tech", color: "from-purple-600 to-purple-800" },
                { name: "Meta", logo: "M", jobs: 8, tier: "Gold", rating: 4.6, industry: "Tech", color: "from-blue-600 to-blue-800" },
                { name: "Nike", logo: "N", jobs: 15, tier: "Gold", rating: 4.7, industry: "Athletic", color: "from-green-600 to-green-800" },
                { name: "LVMH", logo: "L", jobs: 6, tier: "Luxury", rating: 4.8, industry: "Luxury", color: "from-yellow-600 to-yellow-800" },
                { name: "Patagonia", logo: "P", jobs: 4, tier: "Impact", rating: 4.8, industry: "Sustainable", color: "from-emerald-600 to-emerald-800" },
                { name: "Revolve", logo: "R", jobs: 9, tier: "Growth", rating: 4.5, industry: "E-commerce", color: "from-pink-600 to-pink-800" }
              ].map((company) => (
                <Card key={company.name} className="bg-gray-900/50 border-gray-800 hover:border-purple-500/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${company.color} flex items-center justify-center text-white font-bold text-xl`}>
                          {company.logo}
                        </div>
                        <div>
                          <h3 className="text-white font-semibold text-lg">{company.name}</h3>
                          <p className="text-gray-400">{company.industry}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={`${
                          company.tier === 'Platinum' ? 'bg-purple-500/20 text-purple-400' :
                          company.tier === 'Gold' ? 'bg-yellow-500/20 text-yellow-400' :
                          company.tier === 'Luxury' ? 'bg-amber-500/20 text-amber-400' :
                          company.tier === 'Impact' ? 'bg-green-500/20 text-green-400' :
                          'bg-pink-500/20 text-pink-400'
                        }`}>
                          {company.tier}
                        </Badge>
                        <div className="flex items-center gap-1 mt-2">
                          <Star className="h-3 w-3 text-yellow-400 fill-current" />
                          <span className="text-white text-sm">{company.rating}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Open Positions</span>
                        <span className="text-white font-medium">{company.jobs}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Response Rate</span>
                        <span className="text-green-400 font-medium">{Math.floor(Math.random() * 30) + 60}%</span>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-4">
                      <Button size="sm" className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                        View Jobs
                      </Button>
                      <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Salary Intelligence Tab */}
          <TabsContent value="salary" className="space-y-6">
            <Card className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 border-green-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <DollarSign className="h-8 w-8 mr-3 text-green-400" />
                  Fashion Industry Salary Intelligence
                </CardTitle>
                <CardDescription className="text-green-200 text-lg">
                  Comprehensive salary data and negotiation insights for fashion careers
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-black/30 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-green-400">$127K</div>
                    <div className="text-green-300 text-sm">Average Salary</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-blue-400">$89K</div>
                    <div className="text-green-300 text-sm">Your Level</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-purple-400">15%</div>
                    <div className="text-green-300 text-sm">YoY Growth</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { role: "AI Fashion Designer", salary: "$140K - $180K", growth: "+22%", demand: "Very High" },
                    { role: "Fashion Data Scientist", salary: "$110K - $150K", growth: "+18%", demand: "High" },
                    { role: "Digital Fashion Creator", salary: "$90K - $130K", growth: "+25%", demand: "Very High" },
                    { role: "Sustainability Consultant", salary: "$85K - $120K", growth: "+20%", demand: "Growing" }
                  ].map((role) => (
                    <Card key={role.role} className="border border-gray-700 bg-gray-900/30">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="text-white font-medium">{role.role}</h4>
                          <Badge className={`${
                            role.demand === 'Very High' ? 'bg-red-500/20 text-red-400' :
                            role.demand === 'High' ? 'bg-orange-500/20 text-orange-400' :
                            'bg-green-500/20 text-green-400'
                          }`}>
                            {role.demand}
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Salary Range</span>
                            <span className="text-white font-medium">{role.salary}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">YoY Growth</span>
                            <span className="text-green-400 font-medium">{role.growth}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Skills Development Tab */}
          <TabsContent value="skills" className="space-y-6">
            <Card className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-blue-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Brain className="h-8 w-8 mr-3 text-blue-400" />
                  Fashion Skills Academy
                </CardTitle>
                <CardDescription className="text-blue-200 text-lg">
                  Master the skills driving the future of fashion
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { skill: "AI/ML in Fashion", progress: 45, icon: Brain, color: "text-purple-400" },
                    { skill: "3D Design", progress: 78, icon: Monitor, color: "text-blue-400" },
                    { skill: "Sustainability", progress: 89, icon: Globe, color: "text-green-400" },
                    { skill: "Data Analytics", progress: 62, icon: BarChart3, color: "text-pink-400" }
                  ].map((skill) => (
                    <Card key={skill.skill} className="bg-gray-800/50 border-gray-700">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-4">
                          <skill.icon className={`h-6 w-6 ${skill.color}`} />
                          <h4 className="text-white font-medium">{skill.skill}</h4>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Progress</span>
                            <span className="text-white">{skill.progress}%</span>
                          </div>
                          <Progress value={skill.progress} className="h-2" />
                        </div>
                        <Button size="sm" className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600">
                          Continue Learning
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Networking Tab */}
          <TabsContent value="networking" className="space-y-6">
            <Card className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 border-pink-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Users className="h-8 w-8 mr-3 text-pink-400" />
                  Fashion Professional Network
                </CardTitle>
                <CardDescription className="text-pink-200 text-lg">
                  Connect with industry leaders and build meaningful relationships
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { name: "Sarah Chen", role: "Creative Director at LAPERSONA", connections: "2.5K", mutual: 47 },
                    { name: "Marcus Johnson", role: "Head of AI at Nike", connections: "3.2K", mutual: 23 },
                    { name: "Elena Rodriguez", role: "Sustainability Lead at Patagonia", connections: "1.8K", mutual: 31 },
                    { name: "David Kim", role: "Fashion Tech Investor", connections: "5.1K", mutual: 12 },
                    { name: "Aria Thompson", role: "Digital Fashion Pioneer", connections: "4.3K", mutual: 28 },
                    { name: "James Wilson", role: "Luxury Brand Strategist", connections: "2.9K", mutual: 19 }
                  ].map((person) => (
                    <Card key={person.name} className="bg-gray-900/50 border-gray-800 hover:border-pink-500/50 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 flex items-center justify-center text-white font-bold">
                            {person.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <h4 className="text-white font-semibold">{person.name}</h4>
                            <p className="text-gray-400 text-sm">{person.role}</p>
                          </div>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Connections</span>
                            <span className="text-white">{person.connections}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Mutual</span>
                            <span className="text-pink-400">{person.mutual} shared</span>
                          </div>
                        </div>
                        <Button size="sm" className="w-full mt-4 bg-gradient-to-r from-pink-600 to-purple-600">
                          Connect
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* My Applications Tab */}
          <TabsContent value="applications" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-300 text-sm font-medium">Total Applied</p>
                      <p className="text-3xl font-bold text-white">{careerAnalytics.totalApplications}</p>
                    </div>
                    <Send className="h-10 w-10 text-blue-400" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm font-medium">Interviews</p>
                      <p className="text-3xl font-bold text-white">{careerAnalytics.interviewsScheduled}</p>
                    </div>
                    <Calendar className="h-10 w-10 text-green-400" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-300 text-sm font-medium">Offers</p>
                      <p className="text-3xl font-bold text-white">{careerAnalytics.offerReceived}</p>
                    </div>
                    <Gift className="h-10 w-10 text-purple-400" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-pink-900/50 to-pink-800/50 border-pink-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-pink-300 text-sm font-medium">Success Rate</p>
                      <p className="text-3xl font-bold text-white">{careerAnalytics.responseRate}%</p>
                    </div>
                    <TrendingUp className="h-10 w-10 text-pink-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Archive className="h-5 w-5 mr-2 text-purple-400" />
                  Application Timeline
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { company: "LAPERSONA", role: "Senior AI Designer", status: "Interview Scheduled", date: "Today", type: "success" },
                  { company: "Meta", role: "Virtual Fashion Creator", status: "Under Review", date: "2 days ago", type: "pending" },
                  { company: "Nike", role: "Fashion Tech PM", status: "Application Sent", date: "1 week ago", type: "pending" },
                  { company: "Patagonia", role: "Data Scientist", status: "Offer Received", date: "3 days ago", type: "success" }
                ].map((app, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${
                        app.type === 'success' ? 'bg-green-400' : 'bg-yellow-400'
                      }`} />
                      <div>
                        <h4 className="text-white font-medium">{app.role}</h4>
                        <p className="text-gray-400 text-sm">{app.company} • {app.date}</p>
                      </div>
                    </div>
                    <Badge className={`${
                      app.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {app.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Career Guide Tab */}
          <TabsContent value="career-guide" className="space-y-6">
            <Card className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 border-yellow-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Lightbulb className="h-8 w-8 mr-3 text-yellow-400" />
                  Fashion Career Mastery Guide
                </CardTitle>
                <CardDescription className="text-yellow-200 text-lg">
                  Your complete roadmap to fashion industry success
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <Card className="bg-gray-900/50 border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Rocket className="h-5 w-5 mr-2 text-blue-400" />
                        Career Path Navigator
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        { stage: "Entry Level", duration: "0-2 years", focus: "Foundation building & skill development", salary: "$45K-65K" },
                        { stage: "Mid-Level", duration: "2-5 years", focus: "Specialization & leadership", salary: "$65K-95K" },
                        { stage: "Senior Level", duration: "5-8 years", focus: "Strategic thinking & team leadership", salary: "$95K-140K" },
                        { stage: "Executive", duration: "8+ years", focus: "Vision setting & industry influence", salary: "$140K+" }
                      ].map((stage, index) => (
                        <div key={stage.stage} className="p-4 bg-gray-800/50 rounded-lg">
                          <div className="flex items-center gap-3 mb-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                              index === 0 ? 'bg-green-600' :
                              index === 1 ? 'bg-blue-600' :
                              index === 2 ? 'bg-purple-600' : 'bg-yellow-600'
                            }`}>
                              {index + 1}
                            </div>
                            <div>
                              <h4 className="text-white font-semibold">{stage.stage}</h4>
                              <p className="text-gray-400 text-sm">{stage.duration}</p>
                            </div>
                          </div>
                          <p className="text-gray-300 text-sm mb-2">{stage.focus}</p>
                          <div className="text-green-400 font-medium text-sm">{stage.salary}</div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-900/50 border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Target className="h-5 w-5 mr-2 text-green-400" />
                        Success Strategies
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        { title: "Build a Strong Portfolio", description: "Showcase your best work across multiple mediums", priority: "High" },
                        { title: "Network Strategically", description: "Connect with industry leaders and peers", priority: "High" },
                        { title: "Stay Tech-Savvy", description: "Embrace AI, 3D design, and emerging technologies", priority: "Critical" },
                        { title: "Focus on Sustainability", description: "Understand eco-friendly practices and materials", priority: "Growing" }
                      ].map((strategy) => (
                        <div key={strategy.title} className="p-4 bg-gray-800/50 rounded-lg">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="text-white font-medium">{strategy.title}</h4>
                            <Badge className={`text-xs ${
                              strategy.priority === 'Critical' ? 'bg-red-500/20 text-red-400' :
                              strategy.priority === 'High' ? 'bg-orange-500/20 text-orange-400' :
                              'bg-green-500/20 text-green-400'
                            }`}>
                              {strategy.priority}
                            </Badge>
                          </div>
                          <p className="text-gray-300 text-sm">{strategy.description}</p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Application Modal */}
      {showApplicationModal && selectedJob && (
        <Dialog open={showApplicationModal} onOpenChange={setShowApplicationModal}>
          <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold">
                  {selectedJob.logo}
                </div>
                Apply to {selectedJob.company}
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                {selectedJob.title} - {selectedJob.salary}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="p-4 bg-gray-800/50 rounded-lg">
                <h4 className="text-white font-medium mb-2">Job Requirements</h4>
                <div className="space-y-2 text-sm text-gray-300">
                  {selectedJob.requirements.slice(0, 3).map((req, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-3 w-3 text-green-400 flex-shrink-0" />
                      <span>{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-300 text-sm">Application Type</Label>
                  <div className="mt-2 p-3 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Palette className="h-4 w-4 text-purple-400" />
                      <span className="text-white text-sm">Portfolio Required</span>
                    </div>
                  </div>
                </div>
                <div>
                  <Label className="text-gray-300 text-sm">Match Score</Label>
                  <div className="mt-2 p-3 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-green-400" />
                      <span className="text-white text-sm">{selectedJob.matchScore}% Match</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-gray-300 text-sm">Cover Message</Label>
                <Textarea
                  placeholder="Tell the employer why you're perfect for this role..."
                  className="mt-2 bg-gray-800 border-gray-700 min-h-[100px]"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowApplicationModal(false)}
                  className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setShowApplicationModal(false);
                    toast({
                      title: "Application Submitted!",
                      description: `Your application to ${selectedJob.company} has been sent successfully.`,
                    });
                  }}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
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