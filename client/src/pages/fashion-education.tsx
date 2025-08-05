import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { 
  BookOpen, Play, Award, Users, TrendingUp, Scissors, Palette, DollarSign,
  Camera, Megaphone, Target, Sparkles, Clock, CheckCircle, Lock, Star,
  Trophy, Gamepad2, Video, PenTool, Ruler, Package, Shirt, Eye, Briefcase,
  Globe, BarChart3, Zap, Crown, GraduationCap, Brain, Lightbulb, Rocket,
  Settings, Search, Filter, ChevronRight, ArrowRight, PlayCircle, Download,
  Share, Bookmark, MessageCircle, ThumbsUp, Calendar, Timer, Activity,
  Coffee, Headphones, Monitor, Smartphone, Tablet, Mouse, Keyboard, Mic,
  Volume2, Bell, AlertCircle, Info, HelpCircle, Plus, Minus, Edit, Copy
} from 'lucide-react';
import { SiInstagram, SiTiktok, SiYoutube, SiLinkedin, SiFacebook } from "react-icons/si";

interface Course {
  id: string;
  title: string;
  description: string;
  instructor: {
    name: string;
    title: string;
    avatar: string;
    verified: boolean;
    rating: number;
    students: number;
    expertise: string[];
  };
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  duration: number; // in hours
  modules: number;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  students: number;
  lastUpdated: string;
  language: string;
  certificate: boolean;
  trending: boolean;
  bestseller: boolean;
  exclusive: boolean;
  featured: boolean;
  skills: string[];
  tools: string[];
  prerequisites: string[];
  learningOutcomes: string[];
  curriculum: Module[];
  testimonials: Testimonial[];
  difficulty: number;
  engagementScore: number;
  completionRate: number;
  jobOutcomes: {
    avgSalary: number;
    placementRate: number;
    topCompanies: string[];
  };
}

interface Module {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'interactive' | 'quiz' | 'project' | 'live' | 'reading';
  duration: number;
  completed: boolean;
  locked: boolean;
  resources: Resource[];
  assignments: Assignment[];
}

interface Resource {
  id: string;
  title: string;
  type: 'pdf' | 'video' | 'audio' | 'link' | 'template' | 'tool';
  url: string;
  size?: string;
}

interface Assignment {
  id: string;
  title: string;
  description: string;
  type: 'project' | 'quiz' | 'submission' | 'peer-review';
  dueDate?: string;
  maxScore: number;
  submitted: boolean;
  score?: number;
}

interface Testimonial {
  id: string;
  student: {
    name: string;
    avatar: string;
    title: string;
    company: string;
  };
  content: string;
  rating: number;
  date: string;
  verified: boolean;
}

interface Instructor {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatar: string;
  verified: boolean;
  rating: number;
  students: number;
  courses: number;
  experience: number;
  specialties: string[];
  socialFollowing: {
    instagram: number;
    linkedin: number;
    youtube: number;
  };
  achievements: string[];
  certifications: string[];
}

interface LearningPath {
  id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  courses: string[];
  totalDuration: number;
  estimatedCompletion: string;
  skills: string[];
  careerOutcomes: string[];
  salary: {
    entry: number;
    mid: number;
    senior: number;
  };
  demand: number;
  growth: number;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: any;
  category: string;
  points: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  earned: boolean;
  earnedDate?: string;
  progress?: number;
  requirements: string[];
}

export default function FashionEducation() {
  const [activeTab, setActiveTab] = useState('academy');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [userProgress, setUserProgress] = useState({
    totalCourses: 24,
    completedCourses: 8,
    totalHours: 156,
    studyStreak: 7,
    certificates: 5,
    skillPoints: 2847,
    level: 12,
    rank: 'Fashion Expert'
  });
  const { toast } = useToast();

  // Mock learning categories
  const categories = [
    {
      id: 'all',
      name: 'All Courses',
      description: 'Complete fashion education',
      icon: BookOpen,
      courseCount: 247,
      avgRating: 4.8,
      color: 'bg-gradient-to-r from-purple-500 to-pink-500'
    },
    {
      id: 'design',
      name: 'Fashion Design',
      description: 'Creative design fundamentals',
      icon: Palette,
      courseCount: 89,
      avgRating: 4.9,
      color: 'bg-gradient-to-r from-blue-500 to-cyan-500'
    },
    {
      id: 'business',
      name: 'Fashion Business',
      description: 'Entrepreneurship & management',
      icon: Briefcase,
      courseCount: 67,
      avgRating: 4.7,
      color: 'bg-gradient-to-r from-green-500 to-emerald-500'
    },
    {
      id: 'technology',
      name: 'Fashion Tech',
      description: 'Digital innovation in fashion',
      icon: Zap,
      courseCount: 43,
      avgRating: 4.8,
      color: 'bg-gradient-to-r from-yellow-500 to-orange-500'
    },
    {
      id: 'marketing',
      name: 'Fashion Marketing',
      description: 'Brand building & promotion',
      icon: Megaphone,
      courseCount: 58,
      avgRating: 4.6,
      color: 'bg-gradient-to-r from-pink-500 to-red-500'
    },
    {
      id: 'production',
      name: 'Production & Manufacturing',
      description: 'Technical skills & processes',
      icon: Scissors,
      courseCount: 34,
      avgRating: 4.9,
      color: 'bg-gradient-to-r from-indigo-500 to-purple-500'
    }
  ];

  // Mock courses data
  const courses: Course[] = [
    {
      id: '1',
      title: 'Complete Fashion Design Masterclass: From Sketch to Runway',
      description: 'Master every aspect of fashion design from initial concept sketches to final runway presentation. Learn industry-standard techniques used by top designers worldwide.',
      instructor: {
        name: 'Isabella Moreau',
        title: 'Former Chanel Head Designer',
        avatar: '/api/placeholder/150/150',
        verified: true,
        rating: 4.9,
        students: 15420,
        expertise: ['Haute Couture', 'Pattern Making', 'Fashion Illustration']
      },
      category: 'design',
      level: 'intermediate',
      duration: 42,
      modules: 18,
      price: 299,
      originalPrice: 499,
      rating: 4.9,
      reviews: 1247,
      students: 15420,
      lastUpdated: '2024-07-15',
      language: 'English',
      certificate: true,
      trending: true,
      bestseller: true,
      exclusive: false,
      featured: true,
      skills: ['Fashion Sketching', 'Pattern Making', 'Fabric Selection', 'Color Theory', 'Technical Drawing'],
      tools: ['Adobe Illustrator', 'CLO 3D', 'Gerber AccuMark', 'Procreate'],
      prerequisites: ['Basic drawing skills', 'Interest in fashion'],
      learningOutcomes: [
        'Create professional fashion sketches and technical drawings',
        'Develop complete collections from concept to production',
        'Master pattern making and garment construction',
        'Understand fabric properties and selection criteria'
      ],
      curriculum: [],
      testimonials: [],
      difficulty: 75,
      engagementScore: 94,
      completionRate: 87,
      jobOutcomes: {
        avgSalary: 85000,
        placementRate: 92,
        topCompanies: ['Gucci', 'Prada', 'Saint Laurent', 'Balenciaga']
      }
    },
    {
      id: '2',
      title: 'Fashion Brand Building & Entrepreneurship Bootcamp',
      description: 'Launch and scale your fashion brand with proven strategies from successful entrepreneurs. Learn everything from business planning to international expansion.',
      instructor: {
        name: 'Marcus Rodriguez',
        title: 'Fashion Entrepreneur & Investor',
        avatar: '/api/placeholder/150/150',
        verified: true,
        rating: 4.8,
        students: 12890,
        expertise: ['Brand Strategy', 'E-commerce', 'Investment']
      },
      category: 'business',
      level: 'advanced',
      duration: 36,
      modules: 15,
      price: 399,
      originalPrice: 599,
      rating: 4.8,
      reviews: 892,
      students: 12890,
      lastUpdated: '2024-07-20',
      language: 'English',
      certificate: true,
      trending: true,
      bestseller: false,
      exclusive: true,
      featured: true,
      skills: ['Business Planning', 'Brand Strategy', 'Financial Management', 'Marketing', 'E-commerce'],
      tools: ['Shopify', 'Google Analytics', 'Facebook Ads', 'Klaviyo'],
      prerequisites: ['Business fundamentals', 'Fashion industry knowledge'],
      learningOutcomes: [
        'Create comprehensive business plans for fashion startups',
        'Develop strong brand identity and positioning',
        'Master digital marketing and e-commerce strategies',
        'Understand funding and investment processes'
      ],
      curriculum: [],
      testimonials: [],
      difficulty: 85,
      engagementScore: 91,
      completionRate: 79,
      jobOutcomes: {
        avgSalary: 120000,
        placementRate: 88,
        topCompanies: ['LVMH', 'Kering', 'VF Corporation', 'PVH Corp']
      }
    },
    {
      id: '3',
      title: 'Digital Fashion & 3D Design Revolution',
      description: 'Master cutting-edge digital fashion tools and 3D design software. Create virtual garments, NFT fashion collections, and immersive fashion experiences.',
      instructor: {
        name: 'Dr. Sarah Chen',
        title: 'Digital Fashion Pioneer & Tech Innovator',
        avatar: '/api/placeholder/150/150',
        verified: true,
        rating: 4.9,
        students: 8750,
        expertise: ['3D Design', 'Digital Fashion', 'AR/VR', 'NFTs']
      },
      category: 'technology',
      level: 'advanced',
      duration: 28,
      modules: 12,
      price: 449,
      rating: 4.9,
      reviews: 567,
      students: 8750,
      lastUpdated: '2024-08-01',
      language: 'English',
      certificate: true,
      trending: true,
      bestseller: false,
      exclusive: true,
      featured: false,
      skills: ['3D Modeling', 'Digital Prototyping', 'Virtual Reality', 'NFT Creation', 'Motion Graphics'],
      tools: ['CLO 3D', 'Blender', 'Marvelous Designer', 'Substance Painter', 'Unity'],
      prerequisites: ['Basic computer skills', '3D software familiarity helpful'],
      learningOutcomes: [
        'Create photorealistic 3D fashion models',
        'Design and mint NFT fashion collections',
        'Develop AR/VR fashion experiences',
        'Master digital pattern making and simulation'
      ],
      curriculum: [],
      testimonials: [],
      difficulty: 90,
      engagementScore: 96,
      completionRate: 82,
      jobOutcomes: {
        avgSalary: 95000,
        placementRate: 94,
        topCompanies: ['Meta', 'Nike', 'Adidas', 'The Fabricant']
      }
    },
    {
      id: '4',
      title: 'Fashion Marketing & Social Media Mastery',
      description: 'Build viral fashion campaigns and grow massive social media followings. Learn from top fashion marketers and influencer strategies.',
      instructor: {
        name: 'Luna Kim',
        title: 'Fashion Marketing Director & Influencer',
        avatar: '/api/placeholder/150/150',
        verified: true,
        rating: 4.7,
        students: 18650,
        expertise: ['Social Media', 'Influencer Marketing', 'Brand Campaigns']
      },
      category: 'marketing',
      level: 'intermediate',
      duration: 24,
      modules: 10,
      price: 199,
      originalPrice: 299,
      rating: 4.7,
      reviews: 1456,
      students: 18650,
      lastUpdated: '2024-07-25',
      language: 'English',
      certificate: true,
      trending: false,
      bestseller: true,
      exclusive: false,
      featured: false,
      skills: ['Social Media Strategy', 'Content Creation', 'Influencer Partnerships', 'Campaign Management'],
      tools: ['Instagram', 'TikTok', 'Canva', 'Later', 'Hootsuite'],
      prerequisites: ['Social media familiarity', 'Basic marketing knowledge'],
      learningOutcomes: [
        'Create viral fashion content across platforms',
        'Build and engage large social media audiences',
        'Develop successful influencer partnerships',
        'Measure and optimize campaign performance'
      ],
      curriculum: [],
      testimonials: [],
      difficulty: 65,
      engagementScore: 89,
      completionRate: 91,
      jobOutcomes: {
        avgSalary: 70000,
        placementRate: 85,
        topCompanies: ['Revolve', 'ASOS', 'Fashion Nova', 'Zara']
      }
    }
  ];

  // Mock learning paths
  const learningPaths: LearningPath[] = [
    {
      id: '1',
      title: 'Fashion Designer Career Path',
      description: 'Complete journey from beginner to professional fashion designer',
      category: 'design',
      level: 'Beginner to Advanced',
      courses: ['1', '3', '7', '12'],
      totalDuration: 156,
      estimatedCompletion: '6-8 months',
      skills: ['Fashion Design', 'Pattern Making', 'Technical Drawing', '3D Modeling'],
      careerOutcomes: ['Fashion Designer', 'Creative Director', 'Design Consultant'],
      salary: {
        entry: 55000,
        mid: 85000,
        senior: 150000
      },
      demand: 87,
      growth: 12.5
    },
    {
      id: '2',
      title: 'Fashion Entrepreneur Track',
      description: 'Build and scale your own fashion brand from startup to success',
      category: 'business',
      level: 'Intermediate to Expert',
      courses: ['2', '4', '8', '15'],
      totalDuration: 128,
      estimatedCompletion: '4-6 months',
      skills: ['Business Strategy', 'Brand Building', 'Digital Marketing', 'Financial Management'],
      careerOutcomes: ['Fashion Entrepreneur', 'Brand Manager', 'Business Developer'],
      salary: {
        entry: 70000,
        mid: 120000,
        senior: 250000
      },
      demand: 92,
      growth: 18.7
    }
  ];

  // Mock achievements
  const achievements: Achievement[] = [
    {
      id: '1',
      title: 'First Steps',
      description: 'Complete your first fashion course',
      icon: Star,
      category: 'Progress',
      points: 100,
      rarity: 'common',
      earned: true,
      earnedDate: '2024-07-15',
      requirements: ['Complete any course']
    },
    {
      id: '2',
      title: 'Design Virtuoso',
      description: 'Master 5 design courses',
      icon: Palette,
      category: 'Design',
      points: 500,
      rarity: 'rare',
      earned: true,
      earnedDate: '2024-08-01',
      requirements: ['Complete 5 design courses']
    },
    {
      id: '3',
      title: 'Business Mogul',
      description: 'Complete the entrepreneur track',
      icon: Crown,
      category: 'Business',
      points: 1000,
      rarity: 'epic',
      earned: false,
      progress: 75,
      requirements: ['Complete all entrepreneur track courses']
    },
    {
      id: '4',
      title: 'Innovation Pioneer',
      description: 'Master digital fashion technologies',
      icon: Rocket,
      category: 'Technology',
      points: 1500,
      rarity: 'legendary',
      earned: false,
      progress: 40,
      requirements: ['Complete 3 tech courses', 'Create NFT collection', 'Build AR experience']
    }
  ];

  const instructors: Instructor[] = [
    {
      id: '1',
      name: 'Isabella Moreau',
      title: 'Former Chanel Head Designer',
      bio: 'Isabella spent 15 years at Chanel, leading the design team for ready-to-wear collections. She has dressed celebrities for major red carpet events and her work has been featured in Vogue, Harper\'s Bazaar, and Elle.',
      avatar: '/api/placeholder/150/150',
      verified: true,
      rating: 4.9,
      students: 25420,
      courses: 8,
      experience: 20,
      specialties: ['Haute Couture', 'Pattern Making', 'Fashion History', 'Luxury Brand Design'],
      socialFollowing: {
        instagram: 145000,
        linkedin: 23000,
        youtube: 78000
      },
      achievements: [
        'CFDA Designer of the Year Nominee',
        'Featured in Vogue\'s Top 50 Designers',
        'Guest Judge on Project Runway'
      ],
      certifications: [
        'Master of Fashion Design - Parsons',
        'Luxury Management Certificate - ESSEC',
        'Digital Fashion Innovation - MIT'
      ]
    },
    {
      id: '2',
      name: 'Marcus Rodriguez',
      title: 'Fashion Entrepreneur & Investor',
      bio: 'Marcus founded three successful fashion startups and now invests in emerging fashion brands. He has raised over $50M in funding and has been featured in Forbes 30 Under 30.',
      avatar: '/api/placeholder/150/150',
      verified: true,
      rating: 4.8,
      students: 18750,
      courses: 6,
      experience: 12,
      specialties: ['Brand Strategy', 'E-commerce', 'Venture Capital', 'Digital Marketing'],
      socialFollowing: {
        instagram: 89000,
        linkedin: 67000,
        youtube: 34000
      },
      achievements: [
        'Forbes 30 Under 30',
        'TechCrunch Startup Battlefield Winner',
        'Fashion Tech Summit Keynote Speaker'
      ],
      certifications: [
        'MBA - Wharton School',
        'Digital Marketing Certificate - Google',
        'Venture Capital Program - Stanford'
      ]
    }
  ];

  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesLevel && matchesSearch;
  });

  const handleEnrollCourse = (courseId: string) => {
    toast({
      title: "Enrolled Successfully",
      description: "You've been enrolled in the course. Start learning now!",
    });
  };

  const handleCertificateDownload = (courseId: string) => {
    toast({
      title: "Certificate Downloaded",
      description: "Your certificate has been downloaded successfully",
    });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* LAPERSONA Header */}
      <div className="border-b border-gray-800 bg-gradient-to-r from-purple-900/30 to-pink-900/30">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                LAPERSONA Fashion Academy
              </h1>
              <p className="text-gray-400 text-lg mt-2">
                Master fashion design, business, and technology through world-class education
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-purple-500/20 text-purple-400 px-4 py-2">
                <GraduationCap className="h-4 w-4 mr-2" />
                Level {userProgress.level}
              </Badge>
              <Badge className="bg-yellow-500/20 text-yellow-400 px-4 py-2">
                <Trophy className="h-4 w-4 mr-2" />
                {userProgress.skillPoints} XP
              </Badge>
              <Badge className="bg-green-500/20 text-green-400 px-4 py-2">
                <Activity className="h-4 w-4 mr-2" />
                {userProgress.studyStreak} Day Streak
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          {/* Enhanced Navigation */}
          <TabsList className="grid w-full grid-cols-8 bg-gray-900/50 border border-gray-800 rounded-xl p-2">
            <TabsTrigger value="academy" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <BookOpen className="h-4 w-4 mr-2" />
              Academy
            </TabsTrigger>
            <TabsTrigger value="courses" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Play className="h-4 w-4 mr-2" />
              Courses
            </TabsTrigger>
            <TabsTrigger value="paths" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Target className="h-4 w-4 mr-2" />
              Learning Paths
            </TabsTrigger>
            <TabsTrigger value="instructors" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Users className="h-4 w-4 mr-2" />
              Instructors
            </TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Award className="h-4 w-4 mr-2" />
              Achievements
            </TabsTrigger>
            <TabsTrigger value="progress" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Progress
            </TabsTrigger>
            <TabsTrigger value="certificates" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Award className="h-4 w-4 mr-2" />
              Certificates
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Academy Overview Tab */}
          <TabsContent value="academy" className="space-y-6">
            {/* Personal Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-300 text-sm font-medium">Courses Completed</p>
                      <p className="text-3xl font-bold text-white">{userProgress.completedCourses}</p>
                      <div className="flex items-center mt-2">
                        <CheckCircle className="h-3 w-3 text-purple-400 mr-1" />
                        <span className="text-xs text-purple-400">of {userProgress.totalCourses} enrolled</span>
                      </div>
                    </div>
                    <BookOpen className="h-10 w-10 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-pink-900/50 to-pink-800/50 border-pink-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-pink-300 text-sm font-medium">Study Hours</p>
                      <p className="text-3xl font-bold text-white">{userProgress.totalHours}</p>
                      <div className="flex items-center mt-2">
                        <Clock className="h-3 w-3 text-pink-400 mr-1" />
                        <span className="text-xs text-pink-400">This month</span>
                      </div>
                    </div>
                    <Timer className="h-10 w-10 text-pink-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm font-medium">Certificates</p>
                      <p className="text-3xl font-bold text-white">{userProgress.certificates}</p>
                      <div className="flex items-center mt-2">
                        <Award className="h-3 w-3 text-green-400 mr-1" />
                        <span className="text-xs text-green-400">Verified credentials</span>
                      </div>
                    </div>
                    <GraduationCap className="h-10 w-10 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-yellow-900/50 to-yellow-800/50 border-yellow-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-yellow-300 text-sm font-medium">Current Rank</p>
                      <p className="text-xl font-bold text-white">{userProgress.rank}</p>
                      <div className="flex items-center mt-2">
                        <Crown className="h-3 w-3 text-yellow-400 mr-1" />
                        <span className="text-xs text-yellow-400">Level {userProgress.level}</span>
                      </div>
                    </div>
                    <Trophy className="h-10 w-10 text-yellow-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Featured Learning Paths */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Target className="h-6 w-6 mr-2 text-purple-400" />
                  Recommended Learning Paths
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {learningPaths.map((path) => (
                    <Card key={path.id} className="bg-gray-800/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300 cursor-pointer group">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-white font-bold text-lg mb-2 group-hover:text-purple-400 transition-colors">
                              {path.title}
                            </h3>
                            <p className="text-gray-400 text-sm mb-3">{path.description}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>{path.totalDuration}h</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                <span>{path.estimatedCompletion}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <TrendingUp className="h-3 w-3" />
                                <span>{path.growth}% growth</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <p className="text-gray-400 text-xs mb-2">Skills You'll Learn</p>
                            <div className="flex flex-wrap gap-1">
                              {path.skills.slice(0, 4).map((skill, index) => (
                                <Badge key={index} className="bg-purple-500/20 text-purple-400 text-xs">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="bg-gray-700/50 rounded-lg p-3">
                            <div className="grid grid-cols-3 gap-3 text-center">
                              <div>
                                <p className="text-gray-400 text-xs">Entry Level</p>
                                <p className="text-green-400 font-bold text-sm">${(path.salary.entry / 1000).toFixed(0)}K</p>
                              </div>
                              <div>
                                <p className="text-gray-400 text-xs">Mid Level</p>
                                <p className="text-green-400 font-bold text-sm">${(path.salary.mid / 1000).toFixed(0)}K</p>
                              </div>
                              <div>
                                <p className="text-gray-400 text-xs">Senior Level</p>
                                <p className="text-green-400 font-bold text-sm">${(path.salary.senior / 1000).toFixed(0)}K</p>
                              </div>
                            </div>
                          </div>

                          <Button className="w-full bg-purple-600 hover:bg-purple-700">
                            <ArrowRight className="h-4 w-4 mr-2" />
                            Start Learning Path
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Categories Overview */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Brain className="h-6 w-6 mr-2 text-blue-400" />
                  Course Categories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categories.filter(cat => cat.id !== 'all').map((category) => (
                    <Card key={category.id} className="bg-gray-800/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300 cursor-pointer group">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`p-2 rounded-lg ${category.color}`}>
                            <category.icon className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-white font-semibold group-hover:text-purple-400 transition-colors">
                              {category.name}
                            </h3>
                            <p className="text-gray-400 text-xs">{category.description}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-400">{category.courseCount} courses</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-yellow-400" />
                            <span className="text-yellow-400">{category.avgRating}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="space-y-6">
            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search courses, instructors, or skills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-800 border-gray-700 text-white"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48 bg-gray-800 border-gray-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      <div className="flex items-center gap-2">
                        <category.icon className="h-4 w-4" />
                        {category.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                <SelectTrigger className="w-32 bg-gray-800 border-gray-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                  <SelectItem value="expert">Expert</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <Card key={course.id} className="bg-gray-800/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300 cursor-pointer group">
                  <div className="relative">
                    <div className="h-48 bg-gray-700 rounded-t-lg flex items-center justify-center">
                      <PlayCircle className="h-16 w-16 text-gray-500" />
                    </div>
                    {course.trending && (
                      <Badge className="absolute top-3 left-3 bg-red-500/90 text-white">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        Trending
                      </Badge>
                    )}
                    {course.bestseller && (
                      <Badge className="absolute top-3 right-3 bg-yellow-500/90 text-black">
                        <Crown className="h-3 w-3 mr-1" />
                        Bestseller
                      </Badge>
                    )}
                    {course.exclusive && (
                      <Badge className="absolute top-12 right-3 bg-purple-500/90 text-white">
                        Exclusive
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge className={`text-xs ${
                        course.level === 'beginner' ? 'bg-green-500/20 text-green-400' :
                        course.level === 'intermediate' ? 'bg-blue-500/20 text-blue-400' :
                        course.level === 'advanced' ? 'bg-orange-500/20 text-orange-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                      </Badge>
                      <span className="text-gray-400 text-xs">•</span>
                      <span className="text-gray-400 text-xs">{course.duration}h</span>
                      <span className="text-gray-400 text-xs">•</span>
                      <span className="text-gray-400 text-xs">{course.modules} modules</span>
                    </div>

                    <h3 className="text-white font-bold text-lg mb-2 group-hover:text-purple-400 transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{course.description}</p>

                    <div className="flex items-center gap-3 mb-4">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-purple-600 text-white text-xs">
                          {course.instructor.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-1">
                          <p className="text-white text-sm font-medium">{course.instructor.name}</p>
                          {course.instructor.verified && (
                            <CheckCircle className="h-3 w-3 text-blue-400" />
                          )}
                        </div>
                        <p className="text-gray-400 text-xs">{course.instructor.title}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-400" />
                          <span className="text-white">{course.rating}</span>
                          <span className="text-gray-400">({course.reviews})</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-3 w-3 text-gray-400" />
                          <span className="text-gray-400">{(course.students / 1000).toFixed(1)}K</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-green-400">${course.price}</span>
                        {course.originalPrice && (
                          <span className="text-gray-400 line-through text-sm">${course.originalPrice}</span>
                        )}
                      </div>
                      {course.certificate && (
                        <Badge className="bg-blue-500/20 text-blue-400 text-xs">
                          <Award className="h-3 w-3 mr-1" />
                          Certificate
                        </Badge>
                      )}
                    </div>

                    <div className="space-y-2 mb-4">
                      <p className="text-gray-400 text-xs">Key Skills</p>
                      <div className="flex flex-wrap gap-1">
                        {course.skills.slice(0, 3).map((skill, index) => (
                          <Badge key={index} className="bg-purple-500/20 text-purple-400 text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {course.skills.length > 3 && (
                          <Badge className="bg-gray-500/20 text-gray-400 text-xs">
                            +{course.skills.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        className="flex-1 bg-purple-600 hover:bg-purple-700"
                        onClick={() => { setSelectedCourse(course); setShowCourseModal(true); }}
                      >
                        View Details
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-gray-600"
                        onClick={() => handleEnrollCourse(course.id)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Instructors Tab */}
          <TabsContent value="instructors" className="space-y-6">
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Users className="h-6 w-6 mr-2 text-blue-400" />
                  World-Class Instructors
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {instructors.map((instructor) => (
                    <Card key={instructor.id} className="bg-gray-800/50 border-gray-700">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4 mb-4">
                          <Avatar className="h-20 w-20">
                            <AvatarFallback className="bg-purple-600 text-white text-lg">
                              {instructor.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-white font-bold text-xl">{instructor.name}</h3>
                              {instructor.verified && (
                                <CheckCircle className="h-5 w-5 text-blue-400" />
                              )}
                            </div>
                            <p className="text-purple-400 font-medium">{instructor.title}</p>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 text-yellow-400" />
                                <span>{instructor.rating}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Users className="h-3 w-3" />
                                <span>{(instructor.students / 1000).toFixed(0)}K students</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <BookOpen className="h-3 w-3" />
                                <span>{instructor.courses} courses</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <p className="text-gray-300 text-sm mb-4 line-clamp-3">{instructor.bio}</p>

                        <div className="space-y-3 mb-4">
                          <div>
                            <p className="text-gray-400 text-xs mb-1">Specialties</p>
                            <div className="flex flex-wrap gap-1">
                              {instructor.specialties.map((specialty, index) => (
                                <Badge key={index} className="bg-blue-500/20 text-blue-400 text-xs">
                                  {specialty}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <p className="text-gray-400 text-xs mb-1">Achievements</p>
                            <div className="space-y-1">
                              {instructor.achievements.slice(0, 2).map((achievement, index) => (
                                <div key={index} className="flex items-center gap-2">
                                  <Award className="h-3 w-3 text-yellow-400" />
                                  <span className="text-gray-300 text-xs">{achievement}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="text-center">
                              <p className="text-gray-400 text-xs">Instagram</p>
                              <p className="text-white text-sm font-semibold">{(instructor.socialFollowing.instagram / 1000).toFixed(0)}K</p>
                            </div>
                            <div className="text-center">
                              <p className="text-gray-400 text-xs">LinkedIn</p>
                              <p className="text-white text-sm font-semibold">{(instructor.socialFollowing.linkedin / 1000).toFixed(0)}K</p>
                            </div>
                            <div className="text-center">
                              <p className="text-gray-400 text-xs">YouTube</p>
                              <p className="text-white text-sm font-semibold">{(instructor.socialFollowing.youtube / 1000).toFixed(0)}K</p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline" className="border-gray-600">
                            View Profile
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Award className="h-6 w-6 mr-2 text-yellow-400" />
                  Your Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {achievements.map((achievement) => (
                    <Card key={achievement.id} className={`border-gray-700 ${
                      achievement.earned ? 'bg-gray-800/50' : 'bg-gray-800/20 opacity-60'
                    }`}>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                          <div className={`p-3 rounded-full ${
                            achievement.rarity === 'common' ? 'bg-gray-600' :
                            achievement.rarity === 'rare' ? 'bg-blue-600' :
                            achievement.rarity === 'epic' ? 'bg-purple-600' : 'bg-yellow-600'
                          }`}>
                            <achievement.icon className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-white font-bold">{achievement.title}</h3>
                            <p className="text-gray-400 text-sm">{achievement.description}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mb-3">
                          <Badge className={`text-xs ${
                            achievement.rarity === 'common' ? 'bg-gray-500/20 text-gray-400' :
                            achievement.rarity === 'rare' ? 'bg-blue-500/20 text-blue-400' :
                            achievement.rarity === 'epic' ? 'bg-purple-500/20 text-purple-400' :
                            'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {achievement.rarity.toUpperCase()}
                          </Badge>
                          <span className="text-white font-bold">{achievement.points} XP</span>
                        </div>

                        {achievement.earned ? (
                          <div className="flex items-center justify-between">
                            <span className="text-green-400 text-sm font-medium">Completed!</span>
                            <span className="text-gray-400 text-xs">{achievement.earnedDate}</span>
                          </div>
                        ) : achievement.progress !== undefined ? (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-400">Progress</span>
                              <span className="text-white">{achievement.progress}%</span>
                            </div>
                            <Progress value={achievement.progress} className="h-2" />
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <p className="text-gray-400 text-xs">Requirements:</p>
                            {achievement.requirements.map((req, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <div className="w-1 h-1 bg-gray-500 rounded-full" />
                                <span className="text-gray-500 text-xs">{req}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Course Detail Modal */}
      {showCourseModal && selectedCourse && (
        <Dialog open={showCourseModal} onOpenChange={setShowCourseModal}>
          <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">{selectedCourse.title}</DialogTitle>
              <DialogDescription className="text-gray-400">
                by {selectedCourse.instructor.name} • {selectedCourse.duration} hours • {selectedCourse.level}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="h-64 bg-gray-800 rounded-lg flex items-center justify-center">
                <PlayCircle className="h-16 w-16 text-gray-500" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <div>
                    <h3 className="text-white font-bold text-lg mb-2">Course Description</h3>
                    <p className="text-gray-300 leading-relaxed">{selectedCourse.description}</p>
                  </div>

                  <div>
                    <h3 className="text-white font-bold text-lg mb-2">What You'll Learn</h3>
                    <div className="space-y-2">
                      {selectedCourse.learningOutcomes.map((outcome, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-400" />
                          <span className="text-gray-300 text-sm">{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-white font-bold text-lg mb-2">Skills & Tools</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-gray-400 text-sm mb-1">Skills</p>
                        <div className="flex flex-wrap gap-1">
                          {selectedCourse.skills.map((skill, index) => (
                            <Badge key={index} className="bg-purple-500/20 text-purple-400 text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm mb-1">Tools</p>
                        <div className="flex flex-wrap gap-1">
                          {selectedCourse.tools.map((tool, index) => (
                            <Badge key={index} className="bg-blue-500/20 text-blue-400 text-xs">
                              {tool}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Card className="bg-gray-800/50 border-gray-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-3xl font-bold text-green-400">${selectedCourse.price}</span>
                        {selectedCourse.originalPrice && (
                          <span className="text-gray-400 line-through">${selectedCourse.originalPrice}</span>
                        )}
                      </div>
                      <Button 
                        className="w-full bg-purple-600 hover:bg-purple-700 mb-3"
                        onClick={() => handleEnrollCourse(selectedCourse.id)}
                      >
                        Enroll Now
                      </Button>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Duration</span>
                          <span className="text-white">{selectedCourse.duration} hours</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Modules</span>
                          <span className="text-white">{selectedCourse.modules}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Level</span>
                          <span className="text-white">{selectedCourse.level}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Certificate</span>
                          <div className="flex items-center gap-1">
                            {selectedCourse.certificate ? (
                              <CheckCircle className="h-3 w-3 text-green-400" />
                            ) : (
                              <span className="text-gray-500">No</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-800/50 border-gray-700">
                    <CardContent className="p-4">
                      <h4 className="text-white font-semibold mb-3">Career Outcomes</h4>
                      <div className="space-y-3 text-sm">
                        <div>
                          <p className="text-gray-400">Average Salary</p>
                          <p className="text-green-400 font-bold text-lg">${selectedCourse.jobOutcomes.avgSalary.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Job Placement Rate</p>
                          <p className="text-blue-400 font-bold">{selectedCourse.jobOutcomes.placementRate}%</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-xs mb-1">Top Hiring Companies</p>
                          <div className="space-y-1">
                            {selectedCourse.jobOutcomes.topCompanies.map((company, index) => (
                              <div key={index} className="text-gray-300 text-xs">{company}</div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}