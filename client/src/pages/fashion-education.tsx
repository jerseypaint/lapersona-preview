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
  Volume2, Bell, AlertCircle, Info, HelpCircle, Plus, Minus, Edit, Copy,
  Trash2, AlertTriangle, Shield, Database, Brain, Sparkles, BookOpen, User, DollarSign, Calculator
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
  // Parse URL parameters to set initial category and tab
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get('category') || 'all';
  const initialTab = urlParams.get('tab') || 'academy';

  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showBrandCreationModule, setShowBrandCreationModule] = useState(false);
  const [activeModule, setActiveModule] = useState<string | null>(null);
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
  const [showStartLearningPathDetails, setShowStartLearningPathDetails] = useState(false);
  const [startLearningPathDetailsStep, setStartLearningPathDetailsStep] = useState(1);
  const [showCourseDetails, setShowCourseDetails] = useState(false);
  const [courseDetailsStep, setCourseDetailsStep] = useState(1);
  const [selectedCourseForDetails, setSelectedCourseForDetails] = useState<Course | null>(null);
  const [showInstructorDetails, setShowInstructorDetails] = useState(false);
  const [instructorDetailsStep, setInstructorDetailsStep] = useState(1);
  const [selectedInstructorForDetails, setSelectedInstructorForDetails] = useState<Instructor | null>(null);
  const [showStudyRecommendationDetails, setShowStudyRecommendationDetails] = useState(false);
  const [studyRecommendationDetailsStep, setStudyRecommendationDetailsStep] = useState(1);
  const [selectedRecommendationForDetails, setSelectedRecommendationForDetails] = useState<any>(null);
  const [showCertificateDetails, setShowCertificateDetails] = useState(false);
  const [certificateDetailsStep, setCertificateDetailsStep] = useState(1);
  const [selectedCertificateForDetails, setSelectedCertificateForDetails] = useState<any>(null);
  const [showCertificateSharingDetails, setShowCertificateSharingDetails] = useState(false);
  const [certificateSharingDetailsStep, setCertificateSharingDetailsStep] = useState(1);
  const [selectedCertificateForSharing, setSelectedCertificateForSharing] = useState<any>(null);
  const [showDataExportDetails, setShowDataExportDetails] = useState(false);
  const [dataExportDetailsStep, setDataExportDetailsStep] = useState(1);
  const [showProgressResetDetails, setShowProgressResetDetails] = useState(false);
  const [progressResetDetailsStep, setProgressResetDetailsStep] = useState(1);
  const [showAccountDeletionDetails, setShowAccountDeletionDetails] = useState(false);
  const [accountDeletionDetailsStep, setAccountDeletionDetailsStep] = useState(1);
  const [showStartLearningPathDetails, setShowStartLearningPathDetails] = useState(false);
  const [startLearningPathDetailsStep, setStartLearningPathDetailsStep] = useState(1);
  const [showCourseCategoryDetails, setShowCourseCategoryDetails] = useState(false);
  const [courseCategoryDetailsStep, setCourseCategoryDetailsStep] = useState(1);
  const [selectedCategoryForDetails, setSelectedCategoryForDetails] = useState<any>(null);
  const [showCourseDetails, setShowCourseDetails] = useState(false);
  const [courseDetailsStep, setCourseDetailsStep] = useState(1);
  const [selectedCourseForDetails, setSelectedCourseForDetails] = useState<any>(null);
  const [showEnrollCourseDetails, setShowEnrollCourseDetails] = useState(false);
  const [enrollCourseDetailsStep, setEnrollCourseDetailsStep] = useState(1);
  const [selectedCourseForEnrollment, setSelectedCourseForEnrollment] = useState<any>(null);
  const { toast } = useToast();

  // Enhanced Brand Creation Modules
  const brandCreationModules = [
    {
      id: '1',
      title: 'Brand Identity & Vision Laboratory',
      description: 'Advanced brand DNA creation with AI-powered personality analysis and competitor benchmarking',
      type: 'interactive',
      duration: 65,
      difficulty: 'Intermediate',
      completed: true,
      locked: false,
      icon: Eye,
      features: [
        'AI Brand Personality Analyzer',
        'Competitor DNA Mapping',
        'Vision Statement Generator',
        'Brand Archetype Assessment',
        'Target Audience Simulator'
      ],
      tools: ['Brand DNA Canvas', 'Personality Quiz Engine', 'Competitor Research Tool'],
      outcomes: ['Define unique brand personality', 'Create compelling vision statement', 'Identify market positioning'],
      xpReward: 250,
      certificate: false
    },
    {
      id: '2',
      title: 'Market Research & Intelligence Hub',
      description: 'Deep market analysis with real-time trend detection and consumer behavior insights',
      type: 'analytical',
      duration: 85,
      difficulty: 'Advanced',
      completed: true,
      locked: false,
      icon: Target,
      features: [
        'Real-time Trend Scanner',
        'Consumer Behavior Analytics',
        'Market Gap Detector',
        'Competitive Intelligence Dashboard',
        'Price Point Optimizer'
      ],
      tools: ['Trend Analysis Engine', 'Survey Builder', 'Market Sizing Calculator'],
      outcomes: ['Identify market opportunities', 'Understand consumer preferences', 'Develop pricing strategy'],
      xpReward: 300,
      certificate: false
    },
    {
      id: '3',
      title: 'Brand Naming & Trademark Workshop',
      description: 'Creative naming techniques with legal validation and domain availability checking',
      type: 'creative',
      duration: 75,
      difficulty: 'Intermediate',
      completed: false,
      locked: false,
      icon: PenTool,
      features: [
        'AI Name Generator',
        'Linguistic Analysis Tool',
        'Trademark Search Engine',
        'Domain Availability Checker',
        'International Name Validation'
      ],
      tools: ['Name Generation Studio', 'Legal Check Dashboard', 'Brand Story Builder'],
      outcomes: ['Generate unique brand names', 'Ensure legal compliance', 'Create brand story'],
      xpReward: 275,
      certificate: false
    },
    {
      id: '4',
      title: 'Visual Identity Design Studio',
      description: 'Professional logo and brand asset creation with advanced design tools and templates',
      type: 'design',
      duration: 120,
      difficulty: 'Advanced',
      completed: false,
      locked: false,
      icon: Sparkles,
      features: [
        'AI Logo Designer',
        'Color Psychology Analyzer',
        'Typography Matcher',
        'Brand Guidelines Generator',
        'Asset Library Creator'
      ],
      tools: ['Logo Design Studio', 'Color Palette Generator', 'Brand Asset Manager'],
      outcomes: ['Create professional logo', 'Design brand guidelines', 'Build asset library'],
      xpReward: 400,
      certificate: true
    },
    {
      id: '5',
      title: 'Business Model & Strategy Accelerator',
      description: 'Comprehensive business planning with financial modeling and growth strategies',
      type: 'strategic',
      duration: 150,
      difficulty: 'Expert',
      completed: false,
      locked: false,
      icon: Briefcase,
      features: [
        'Business Model Canvas',
        'Financial Projection Engine',
        'Growth Strategy Planner',
        'Risk Assessment Tool',
        'Funding Roadmap Creator'
      ],
      tools: ['Business Plan Builder', 'Financial Calculator', 'Strategy Canvas'],
      outcomes: ['Complete business plan', 'Financial projections', 'Growth roadmap'],
      xpReward: 500,
      certificate: true
    },
    {
      id: '6',
      title: 'Legal Framework & Compliance Center',
      description: 'Navigate fashion industry regulations, intellectual property, and business formation',
      type: 'legal',
      duration: 90,
      difficulty: 'Advanced',
      completed: false,
      locked: true,
      icon: CheckCircle,
      features: [
        'Legal Structure Advisor',
        'IP Protection Guide',
        'Contract Template Library',
        'Compliance Checker',
        'Industry Regulation Database'
      ],
      tools: ['Legal Document Generator', 'Compliance Dashboard', 'Contract Builder'],
      outcomes: ['Understand legal requirements', 'Protect intellectual property', 'Create contracts'],
      xpReward: 350,
      certificate: true
    }
  ];

  // Interactive Learning Games
  const interactiveLearningGames = [
    {
      id: 'brand-personality',
      title: 'Brand Personality Architect',
      description: 'Build your brand\'s personality through interactive scenarios and decision-making',
      category: 'Brand Development',
      difficulty: 'Beginner',
      duration: '25 min',
      players: '1-4',
      xpReward: 150,
      icon: Brain,
      features: ['Personality Scenarios', 'Decision Trees', 'Real-time Feedback', 'Personality Report']
    },
    {
      id: 'market-detective',
      title: 'Market Detective Challenge',
      description: 'Solve market mysteries by analyzing data, trends, and consumer behavior patterns',
      category: 'Market Research',
      difficulty: 'Intermediate',
      duration: '40 min',
      players: '1-6',
      xpReward: 200,
      icon: Target,
      features: ['Data Analysis Puzzles', 'Trend Prediction', 'Consumer Interviews', 'Market Report']
    },
    {
      id: 'name-generator',
      title: 'Brand Name Championship',
      description: 'Compete in creative naming challenges with real-time scoring and peer voting',
      category: 'Creative Naming',
      difficulty: 'Intermediate',
      duration: '30 min',
      players: '2-8',
      xpReward: 175,
      icon: PenTool,
      features: ['Naming Challenges', 'Peer Voting', 'Creative Prompts', 'Winner Recognition']
    },
    {
      id: 'logo-battle',
      title: 'Logo Design Battle Arena',
      description: 'Fast-paced logo creation challenges with time limits and style requirements',
      category: 'Visual Design',
      difficulty: 'Advanced',
      duration: '45 min',
      players: '2-12',
      xpReward: 250,
      icon: Sparkles,
      features: ['Timed Challenges', 'Style Requirements', 'Instant Feedback', 'Portfolio Building']
    },
    {
      id: 'business-simulator',
      title: 'Fashion Empire Simulator',
      description: 'Build and manage a virtual fashion brand through realistic business scenarios',
      category: 'Business Strategy',
      difficulty: 'Expert',
      duration: '60 min',
      players: '1-4',
      xpReward: 300,
      icon: Crown,
      features: ['Business Simulation', 'Decision Consequences', 'Performance Metrics', 'Strategy Analysis']
    }
  ];

  // Achievement tracking
  const brandCreationAchievements = [
    {
      id: 'vision-master',
      title: 'Vision Master',
      description: 'Complete Brand Identity & Vision Laboratory with perfect score',
      icon: Eye,
      rarity: 'rare',
      progress: 100,
      earned: true,
      xpReward: 300
    },
    {
      id: 'market-genius',
      title: 'Market Intelligence Genius',
      description: 'Discover 5 unique market opportunities in research module',
      icon: Target,
      rarity: 'epic',
      progress: 80,
      earned: false,
      xpReward: 500
    },
    {
      id: 'naming-virtuoso',
      title: 'Naming Virtuoso',
      description: 'Generate 20 unique brand names with high creativity scores',
      icon: PenTool,
      rarity: 'rare',
      progress: 65,
      earned: false,
      xpReward: 400
    },
    {
      id: 'design-prodigy',
      title: 'Visual Design Prodigy',
      description: 'Create a complete brand identity system in under 2 hours',
      icon: Sparkles,
      rarity: 'legendary',
      progress: 0,
      earned: false,
      xpReward: 750
    }
  ];

  // Design Fundamentals Advanced Modules
  const designFundamentalsModules = [
    {
      id: '1',
      title: 'Fashion Sketching & Illustration Mastery',
      description: 'Advanced fashion figure drawing with digital tools and traditional techniques',
      type: 'creative',
      duration: 95,
      difficulty: 'Intermediate',
      completed: true,
      locked: false,
      icon: PenTool,
      features: [
        'Fashion Croquis Techniques',
        'Digital Illustration Tools',
        'Fabric Rendering Methods',
        'Technical Flat Drawing',
        'Fashion Poses & Proportions'
      ],
      tools: ['Procreate', 'Adobe Illustrator', 'Fashion Design Templates', 'Drawing Tablets'],
      outcomes: ['Create professional fashion sketches', 'Master digital illustration', 'Develop personal style'],
      xpReward: 350,
      certificate: true,
      projects: [
        'Design a complete seasonal collection sketch portfolio',
        'Create technical flats for manufacturing',
        'Develop signature illustration style'
      ]
    },
    {
      id: '2',
      title: 'Color Theory & Psychology Studio',
      description: 'Master color relationships, seasonal palettes, and psychological impact in fashion',
      type: 'analytical',
      duration: 110,
      difficulty: 'Advanced',
      completed: true,
      locked: false,
      icon: Palette,
      features: [
        'Color Wheel Advanced Theory',
        'Seasonal Color Analysis',
        'Psychological Color Impact',
        'Brand Color Strategy',
        'Cultural Color Meanings'
      ],
      tools: ['Color Palette Generators', 'Pantone Color Tools', 'Adobe Color', 'Mood Board Creators'],
      outcomes: ['Develop sophisticated color palettes', 'Understand color psychology', 'Create brand-aligned schemes'],
      xpReward: 400,
      certificate: true,
      projects: [
        'Create seasonal trend color forecast',
        'Design brand color identity system',
        'Analyze psychological color impact study'
      ]
    },
    {
      id: '3',
      title: 'Fabric Science & Material Innovation',
      description: 'Comprehensive textile knowledge, sustainable materials, and future innovations',
      type: 'technical',
      duration: 125,
      difficulty: 'Expert',
      completed: false,
      locked: false,
      icon: Shirt,
      features: [
        'Textile Fiber Analysis',
        'Sustainable Material Research',
        'Smart Fabric Technologies',
        'Fabric Draping Properties',
        'Care & Maintenance Science'
      ],
      tools: ['Fabric Libraries', 'Material Testing Kits', 'Draping Forms', 'Sustainability Calculators'],
      outcomes: ['Master fabric selection', 'Understand textile science', 'Implement sustainable practices'],
      xpReward: 450,
      certificate: true,
      projects: [
        'Create comprehensive fabric swatch library',
        'Design sustainable material collection',
        'Develop smart textile concept'
      ]
    },
    {
      id: '4',
      title: 'Pattern Making & Grading Laboratory',
      description: 'Professional pattern creation, grading techniques, and fit optimization',
      type: 'technical',
      duration: 140,
      difficulty: 'Expert',
      completed: false,
      locked: false,
      icon: Ruler,
      features: [
        'Basic to Advanced Pattern Drafting',
        'Computer-Aided Pattern Design',
        'Size Grading Techniques',
        'Fit Analysis & Adjustment',
        'Pattern Efficiency Optimization'
      ],
      tools: ['Gerber AccuMark', 'Pattern Paper', 'French Curves', 'Grading Rules'],
      outcomes: ['Create precise patterns', 'Master grading systems', 'Optimize fit and efficiency'],
      xpReward: 500,
      certificate: true,
      projects: [
        'Draft complete garment pattern set',
        'Create graded size range',
        'Develop fit optimization system'
      ]
    },
    {
      id: '5',
      title: 'Construction Techniques & Couture Methods',
      description: 'Advanced sewing techniques, couture finishing, and quality craftsmanship',
      type: 'hands-on',
      duration: 160,
      difficulty: 'Expert',
      completed: false,
      locked: true,
      icon: Scissors,
      features: [
        'Couture Construction Methods',
        'French Seaming Techniques',
        'Hand-Stitching Mastery',
        'Quality Control Standards',
        'Finishing Techniques'
      ],
      tools: ['Professional Sewing Machines', 'Hand Sewing Tools', 'Pressing Equipment', 'Quality Guides'],
      outcomes: ['Master couture techniques', 'Achieve professional quality', 'Develop craftsmanship skills'],
      xpReward: 550,
      certificate: true,
      projects: [
        'Create couture-quality garment',
        'Master French seaming portfolio',
        'Develop quality standard guide'
      ]
    },
    {
      id: '6',
      title: 'Collection Development & Cohesion Workshop',
      description: 'Create cohesive collections with strong design narrative and commercial viability',
      type: 'strategic',
      duration: 130,
      difficulty: 'Advanced',
      completed: false,
      locked: true,
      icon: Package,
      features: [
        'Collection Concept Development',
        'Design Narrative Creation',
        'Commercial Viability Analysis',
        'Styling & Presentation',
        'Market Positioning Strategy'
      ],
      tools: ['Mood Board Tools', 'Collection Planning Software', 'Market Analysis Tools', 'Presentation Platforms'],
      outcomes: ['Develop cohesive collections', 'Create compelling narratives', 'Ensure commercial success'],
      xpReward: 600,
      certificate: true,
      projects: [
        'Design complete seasonal collection',
        'Create collection presentation',
        'Develop market strategy plan'
      ]
    }
  ];

  // Advanced Design Tools & Simulations
  const designToolsSimulations = [
    {
      id: 'sketch-studio',
      title: 'Virtual Sketch Studio',
      description: 'Interactive digital sketching environment with AI-powered suggestions and real-time feedback',
      category: 'Digital Design',
      difficulty: 'Intermediate',
      duration: '45 min',
      participants: '1-∞',
      xpReward: 200,
      icon: PenTool,
      features: ['AI Sketch Assistant', 'Style Suggestions', 'Proportion Guides', 'Digital Tools'],
      tools: ['Drawing Tablet', 'Stylus', 'Digital Canvas', 'Brush Library']
    },
    {
      id: 'color-lab',
      title: 'Color Psychology Laboratory',
      description: 'Experiment with color combinations and study their psychological and cultural impacts',
      category: 'Color Theory',
      difficulty: 'Beginner',
      duration: '35 min',
      participants: '1-6',
      xpReward: 175,
      icon: Palette,
      features: ['Color Wheel Simulator', 'Psychology Analysis', 'Cultural Context', 'Trend Forecasting'],
      tools: ['Color Picker', 'Palette Generator', 'Psychology Charts', 'Trend Database']
    },
    {
      id: 'fabric-explorer',
      title: 'Fabric Properties Explorer',
      description: 'Interactive textile science simulator with material testing and sustainability analysis',
      category: 'Textile Science',
      difficulty: 'Advanced',
      duration: '50 min',
      participants: '1-4',
      xpReward: 225,
      icon: Shirt,
      features: ['Material Testing', 'Sustainability Calculator', 'Drape Simulation', 'Fiber Analysis'],
      tools: ['Virtual Microscope', 'Drape Simulator', 'Testing Equipment', 'Database Access']
    },
    {
      id: 'pattern-maker',
      title: 'AI Pattern Making Assistant',
      description: 'Create patterns with AI guidance, automated grading, and fit prediction technology',
      category: 'Pattern Making',
      difficulty: 'Expert',
      duration: '60 min',
      participants: '1-2',
      xpReward: 300,
      icon: Ruler,
      features: ['AI Pattern Generation', 'Auto Grading', 'Fit Prediction', 'Efficiency Analysis'],
      tools: ['CAD Software', 'Measurement Tools', 'Grading Rules', 'Fit Calculator']
    },
    {
      id: 'construction-sim',
      title: 'Virtual Construction Simulator',
      description: 'Practice advanced sewing techniques in a risk-free virtual environment',
      category: 'Construction',
      difficulty: 'Expert',
      duration: '55 min',
      participants: '1-3',
      xpReward: 275,
      icon: Scissors,
      features: ['3D Construction', 'Technique Library', 'Quality Assessment', 'Progress Tracking'],
      tools: ['3D Simulator', 'Technique Guides', 'Quality Meters', 'Progress Charts']
    }
  ];

  // Design Mastery Challenges
  const designMasteryChallenges = [
    {
      id: 'sketch-speed',
      title: 'Fashion Sketch Speed Challenge',
      description: 'Create stunning fashion sketches under time pressure with style requirements',
      difficulty: 'Intermediate',
      timeLimit: '15 min',
      maxParticipants: 50,
      xpReward: 300,
      prize: 'Digital Portfolio Feature',
      status: 'active',
      participants: 127,
      icon: Timer
    },
    {
      id: 'color-harmony',
      title: 'Color Harmony Master Challenge',
      description: 'Design perfect color palettes that tell compelling brand stories',
      difficulty: 'Advanced',
      timeLimit: '25 min',
      maxParticipants: 30,
      xpReward: 400,
      prize: 'Professional Color Certificate',
      status: 'starting-soon',
      participants: 89,
      icon: Palette
    },
    {
      id: 'sustainable-design',
      title: 'Sustainable Innovation Challenge',
      description: 'Create eco-friendly designs using only sustainable materials and methods',
      difficulty: 'Expert',
      timeLimit: '40 min',
      maxParticipants: 20,
      xpReward: 500,
      prize: 'Sustainability Award & Mentorship',
      status: 'upcoming',
      participants: 45,
      icon: Globe
    }
  ];

  // Design Fundamentals Achievements
  const designFundamentalsAchievements = [
    {
      id: 'sketch-master',
      title: 'Sketch Virtuoso',
      description: 'Complete 100 professional fashion sketches with high ratings',
      icon: PenTool,
      rarity: 'epic',
      progress: 85,
      earned: false,
      xpReward: 750,
      requirement: '100 sketches with 4.5+ rating'
    },
    {
      id: 'color-guru',
      title: 'Color Theory Guru',
      description: 'Master all color psychology modules and create 50 unique palettes',
      icon: Palette,
      rarity: 'rare',
      progress: 100,
      earned: true,
      xpReward: 600,
      requirement: 'Complete all color modules + 50 palettes'
    },
    {
      id: 'fabric-scientist',
      title: 'Fabric Science Expert',
      description: 'Analyze 200+ different fabrics and master sustainability metrics',
      icon: Shirt,
      rarity: 'legendary',
      progress: 45,
      earned: false,
      xpReward: 1000,
      requirement: '200 fabric analyses + sustainability certification'
    },
    {
      id: 'pattern-perfectionist',
      title: 'Pattern Perfection Master',
      description: 'Create 25 perfect-fit patterns with zero adjustments needed',
      icon: Ruler,
      rarity: 'legendary',
      progress: 20,
      earned: false,
      xpReward: 1200,
      requirement: '25 perfect patterns + zero fit issues'
    }
  ];

  // Check if URL has specific category
  useEffect(() => {
    if (initialCategory === 'brand-creation') {
      setActiveTab('courses');
      setSelectedCategory('business');
      setShowBrandCreationModule(true);
    } else if (initialCategory === 'design-fundamentals') {
      setActiveTab('courses');
      setSelectedCategory('design');
      setShowBrandCreationModule(false);
    }
  }, [initialCategory]);

  const handleStartModule = (moduleId: string) => {
    setActiveModule(moduleId);
    const brandModule = brandCreationModules.find(m => m.id === moduleId);
    const designModule = designFundamentalsModules.find(m => m.id === moduleId);
    const module = brandModule || designModule;
    
    if (module) {
      toast({
        title: "Module Started",
        description: `Starting ${module.title}. Estimated time: ${module.duration} minutes`,
      });
      
      // Simulate module start with progress tracking
      setTimeout(() => {
        toast({
          title: "Module In Progress",
          description: `You're making great progress! Continue with the interactive exercises.`,
        });
      }, 3000);
    }
  };

  const handleCompleteModule = (moduleId: string) => {
    const brandModule = brandCreationModules.find(m => m.id === moduleId);
    const designModule = designFundamentalsModules.find(m => m.id === moduleId);
    const module = brandModule || designModule;
    
    if (module) {
      toast({
        title: "Module Completed!",
        description: `Congratulations! You earned ${module.xpReward} XP`,
      });
    }
  };

  const handleLaunchTool = (toolId: string) => {
    const tool = designToolsSimulations.find(t => t.id === toolId);
    if (tool) {
      toast({
        title: `Launching ${tool.title}`,
        description: `Opening virtual ${tool.category.toLowerCase()} environment...`,
      });
      
      // Simulate tool loading
      setTimeout(() => {
        toast({
          title: "Tool Ready",
          description: `${tool.title} is now ready for your creative session!`,
        });
      }, 2000);
    }
  };

  const handleJoinChallenge = (challengeId: string) => {
    const challenge = designMasteryChallenges.find(c => c.id === challengeId);
    if (challenge) {
      if (challenge.status === 'active') {
        toast({
          title: "Challenge Joined!",
          description: `You're now participating in ${challenge.title}. Time limit: ${challenge.timeLimit}`,
        });
        
        setTimeout(() => {
          toast({
            title: "Challenge Started",
            description: `Timer started! Show us your creativity and skills.`,
          });
        }, 1500);
      } else if (challenge.status === 'starting-soon') {
        toast({
          title: "Registered Successfully",
          description: `You're registered for ${challenge.title}. We'll notify you when it starts!`,
        });
      }
    }
  };

  const handlePlayGame = (gameId: string) => {
    const brandGame = interactiveLearningGames.find(g => g.id === gameId);
    if (brandGame) {
      toast({
        title: `Starting ${brandGame.title}`,
        description: `Loading ${brandGame.category} game environment...`,
      });
      
      setTimeout(() => {
        toast({
          title: "Game Ready!",
          description: `Time to show your skills! Estimated playtime: ${brandGame.duration}`,
        });
      }, 1500);
    }
  };

  const handleEnrollCourse = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (course) {
      toast({
        title: "Course Enrolled!",
        description: `You're now enrolled in ${course.title}. Start learning immediately!`,
      });
    }
  };

  const handleCertificateDownload = (certificateId: string) => {
    toast({
      title: "Certificate Downloaded",
      description: "Your professional certificate has been saved to your downloads folder.",
    });
  };

  const handleCertificateShare = (certificateId: string) => {
    toast({
      title: "Certificate Shared",
      description: "Certificate link copied to clipboard! Share your achievement with the world.",
    });
  };

  // Handler for Start Learning Path Details
  const handleStartLearningPathDetails = () => {
    setShowStartLearningPathDetails(true);
    setStartLearningPathDetailsStep(1);
  };

  // Handler for Course Details
  const handleCourseDetails = (course: Course) => {
    setSelectedCourseForDetails(course);
    setShowCourseDetails(true);
    setCourseDetailsStep(1);
  };

  // Handler for Instructor Details
  const handleInstructorDetails = (instructor: Instructor) => {
    setSelectedInstructorForDetails(instructor);
    setShowInstructorDetails(true);
    setInstructorDetailsStep(1);
  }

  const handleStudyRecommendationDetails = (recommendation: any) => {
    setSelectedRecommendationForDetails(recommendation);
    setShowStudyRecommendationDetails(true);
    setStudyRecommendationDetailsStep(1);
  }

  const handleCertificateDetails = (certificate: any) => {
    setSelectedCertificateForDetails(certificate);
    setCertificateDetailsStep(1);
    setShowCertificateDetails(true);
  }

  const handleCertificateSharingDetails = (certificate: any) => {
    setSelectedCertificateForSharing(certificate);
    setCertificateSharingDetailsStep(1);
    setShowCertificateSharingDetails(true);
  };

  const handleDataExportDetails = () => {
    setDataExportDetailsStep(1);
    setShowDataExportDetails(true);
  };

  const handleProgressResetDetails = () => {
    setProgressResetDetailsStep(1);
    setShowProgressResetDetails(true);
  };

  const handleAccountDeletionDetails = () => {
    setAccountDeletionDetailsStep(1);
    setShowAccountDeletionDetails(true);
  };

  const handleStartLearningPathDetails = () => {
    setStartLearningPathDetailsStep(1);
    setShowStartLearningPathDetails(true);
  };

  const handleCourseCategoryDetails = (category: any) => {
    setSelectedCategoryForDetails(category);
    setCourseCategoryDetailsStep(1);
    setShowCourseCategoryDetails(true);
  };

  const handleCourseDetails = (course: any) => {
    setSelectedCourseForDetails(course);
    setCourseDetailsStep(1);
    setShowCourseDetails(true);
  };

  const handleEnrollCourse = (courseId: string) => {
    // Find the course by ID
    const course = courses.find(c => c.id === courseId);
    if (course) {
      setSelectedCourseForEnrollment(course);
      setEnrollCourseDetailsStep(1);
      setShowEnrollCourseDetails(true);
    }
  };

  const handleViewDetails = (itemId: string, type: 'course' | 'module' | 'tool' | 'challenge') => {
    let title = '';
    let description = '';
    
    switch (type) {
      case 'course':
        const course = courses.find(c => c.id === itemId);
        title = course ? `${course.title} Details` : 'Course Details';
        description = 'Opening detailed course information with curriculum and reviews...';
        break;
      case 'module':
        const brandModule = brandCreationModules.find(m => m.id === itemId);
        const designModule = designFundamentalsModules.find(m => m.id === itemId);
        const module = brandModule || designModule;
        title = module ? `${module.title} Details` : 'Module Details';
        description = 'Viewing comprehensive module information, prerequisites, and learning outcomes...';
        break;
      case 'tool':
        const tool = designToolsSimulations.find(t => t.id === itemId);
        title = tool ? `${tool.title} Info` : 'Tool Information';
        description = 'Loading tool specifications, requirements, and usage guidelines...';
        break;
      case 'challenge':
        const challenge = designMasteryChallenges.find(c => c.id === itemId);
        title = challenge ? `${challenge.title} Rules` : 'Challenge Rules';
        description = 'Displaying challenge rules, judging criteria, and prize details...';
        break;
    }
    
    toast({
      title,
      description,
    });
  };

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



  return (
    <div className="min-h-screen bg-white text-black">
      {/* LAPERSONA Header */}
      <div className="border-b border-black bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-black">
                LAPERSONA Fashion Academy
              </h1>
              <p className="text-gray-600 text-lg mt-2">
                Master fashion design, business, and technology through world-class education
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-white border border-black text-black px-4 py-2">
                <GraduationCap className="h-4 w-4 mr-2" />
                Level {userProgress.level}
              </Badge>
              <Badge className="bg-white border border-black text-black px-4 py-2">
                <Trophy className="h-4 w-4 mr-2" />
                {userProgress.skillPoints} XP
              </Badge>
              <Badge className="bg-white border border-black text-black px-4 py-2">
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
          <TabsList className="grid w-full grid-cols-8 bg-white border border-black rounded-xl p-2">
            <TabsTrigger value="academy" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <BookOpen className="h-4 w-4 mr-2" />
              Academy
            </TabsTrigger>
            <TabsTrigger value="courses" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Play className="h-4 w-4 mr-2" />
              Courses
            </TabsTrigger>
            <TabsTrigger value="paths" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Target className="h-4 w-4 mr-2" />
              Learning Paths
            </TabsTrigger>
            <TabsTrigger value="instructors" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Users className="h-4 w-4 mr-2" />
              Instructors
            </TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Award className="h-4 w-4 mr-2" />
              Achievements
            </TabsTrigger>
            <TabsTrigger value="progress" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <BarChart3 className="h-4 w-4 mr-2" />
              Progress
            </TabsTrigger>
            <TabsTrigger value="certificates" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Award className="h-4 w-4 mr-2" />
              Certificates
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Academy Overview Tab */}
          <TabsContent value="academy" className="space-y-6">
            {/* Personal Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Courses Completed</p>
                      <p className="text-3xl font-bold text-black">{userProgress.completedCourses}</p>
                      <div className="flex items-center mt-2">
                        <CheckCircle className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-gray-600">of {userProgress.totalCourses} enrolled</span>
                      </div>
                    </div>
                    <BookOpen className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Study Hours</p>
                      <p className="text-3xl font-bold text-black">{userProgress.totalHours}</p>
                      <div className="flex items-center mt-2">
                        <Clock className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-gray-600">This month</span>
                      </div>
                    </div>
                    <Timer className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Certificates</p>
                      <p className="text-3xl font-bold text-black">{userProgress.certificates}</p>
                      <div className="flex items-center mt-2">
                        <Award className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-gray-600">Verified credentials</span>
                      </div>
                    </div>
                    <GraduationCap className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Current Rank</p>
                      <p className="text-xl font-bold text-black">{userProgress.rank}</p>
                      <div className="flex items-center mt-2">
                        <Crown className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-gray-600">Level {userProgress.level}</span>
                      </div>
                    </div>
                    <Trophy className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Featured Learning Paths */}
            <Card className="bg-white border-black">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Target className="h-6 w-6 mr-2 text-black" />
                  Recommended Learning Paths
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {learningPaths.map((path) => (
                    <Card key={path.id} className="bg-white border-black hover:border-gray-600 transition-all duration-300 cursor-pointer group">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-black font-bold text-lg mb-2 group-hover:text-gray-600 transition-colors">
                              {path.title}
                            </h3>
                            <p className="text-gray-600 text-sm mb-3">{path.description}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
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
                            <p className="text-gray-600 text-xs mb-2">Skills You'll Learn</p>
                            <div className="flex flex-wrap gap-1">
                              {path.skills.slice(0, 4).map((skill, index) => (
                                <Badge key={index} className="bg-white border border-black text-black text-xs">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="bg-gray-100 rounded-lg p-3 border border-gray-300">
                            <div className="grid grid-cols-3 gap-3 text-center">
                              <div>
                                <p className="text-gray-600 text-xs">Entry Level</p>
                                <p className="text-black font-bold text-sm">${(path.salary.entry / 1000).toFixed(0)}K</p>
                              </div>
                              <div>
                                <p className="text-gray-600 text-xs">Mid Level</p>
                                <p className="text-black font-bold text-sm">${(path.salary.mid / 1000).toFixed(0)}K</p>
                              </div>
                              <div>
                                <p className="text-gray-600 text-xs">Senior Level</p>
                                <p className="text-black font-bold text-sm">${(path.salary.senior / 1000).toFixed(0)}K</p>
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-1">
                            <Button 
                              className="flex-1 bg-black hover:bg-gray-800 text-white"
                              onClick={handleStartLearningPathDetails}
                            >
                              <ArrowRight className="h-4 w-4 mr-2" />
                              Details
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={handleStartLearningPathDetails}
                              className="border-black text-black bg-white text-xs px-2"
                            >
                              Details
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Categories Overview */}
            <Card className="bg-white border-black">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Brain className="h-6 w-6 mr-2 text-black" />
                  Course Categories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categories.filter(cat => cat.id !== 'all').map((category) => (
                    <Card key={category.id} className="bg-white border-black hover:border-gray-600 transition-all duration-300 cursor-pointer group"
                          onClick={() => handleCourseCategoryDetails(category)}>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-2 rounded-lg bg-black">
                            <category.icon className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-black font-semibold group-hover:text-gray-600 transition-colors">
                              {category.name}
                            </h3>
                            <p className="text-gray-600 text-xs">{category.description}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">{category.courseCount} courses</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-black" />
                            <span className="text-black">{category.avgRating}</span>
                          </div>
                        </div>
                        <div className="mt-3 flex justify-end">
                          <Button 
                            size="sm" 
                            className="bg-black hover:bg-gray-800 text-white text-xs"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCourseCategoryDetails(category);
                            }}
                          >
                            Details
                          </Button>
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
            {/* Special Design Fundamentals Module Section */}
            {(selectedCategory === 'design' && initialCategory === 'design-fundamentals') && (
              <Card className="bg-white border-black">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <PenTool className="h-6 w-6 mr-2 text-black" />
                    Design Fundamentals Masterclass
                    <Badge className="ml-3 bg-white border border-black text-black">
                      Professional Track
                    </Badge>
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    Master the core principles of fashion design through hands-on practice, advanced techniques, and industry-standard tools
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {designFundamentalsModules.map((module) => (
                      <Card key={module.id} className={`border-black transition-all duration-300 cursor-pointer group ${
                        module.completed ? 'bg-green-50 border-green-500' : 
                        module.locked ? 'bg-gray-100 opacity-50' : 'bg-white hover:border-gray-600'
                      }`}>
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-lg ${
                              module.completed ? 'bg-green-600' :
                              module.locked ? 'bg-gray-400' : 'bg-black'
                            }`}>
                              <module.icon className="h-6 w-6 text-white" />
                            </div>
                            <div className="flex flex-col gap-1">
                              {module.completed && (
                                <Badge className="bg-green-100 border border-green-500 text-green-600 text-xs">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Completed
                                </Badge>
                              )}
                              {module.locked && (
                                <Badge className="bg-gray-100 border border-gray-400 text-gray-600 text-xs">
                                  <Lock className="h-3 w-3 mr-1" />
                                  Locked
                                </Badge>
                              )}
                              {module.certificate && (
                                <Badge className="bg-yellow-100 border border-yellow-500 text-yellow-600 text-xs">
                                  <Award className="h-3 w-3 mr-1" />
                                  Certificate
                                </Badge>
                              )}
                            </div>
                          </div>

                          <h3 className="text-black font-bold text-lg mb-2 group-hover:text-gray-600 transition-colors">
                            {module.title}
                          </h3>
                          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{module.description}</p>

                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{module.duration} min</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <BarChart3 className="h-3 w-3" />
                              <span>{module.difficulty}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 text-black" />
                              <span className="text-black">{module.xpReward} XP</span>
                            </div>
                          </div>

                          <div className="space-y-3 mb-4">
                            <div>
                              <p className="text-gray-600 text-xs mb-1">Key Features</p>
                              <div className="space-y-1">
                                {module.features.slice(0, 3).map((feature, index) => (
                                  <div key={index} className="flex items-center gap-2">
                                    <div className="w-1 h-1 bg-black rounded-full" />
                                    <span className="text-black text-xs">{feature}</span>
                                  </div>
                                ))}
                                {module.features.length > 3 && (
                                  <div className="text-gray-600 text-xs">+{module.features.length - 3} more features</div>
                                )}
                              </div>
                            </div>

                            <div>
                              <p className="text-gray-600 text-xs mb-1">Projects</p>
                              <div className="space-y-1">
                                {module.projects?.slice(0, 2).map((project, index) => (
                                  <div key={index} className="flex items-center gap-2">
                                    <Lightbulb className="h-3 w-3 text-black" />
                                    <span className="text-black text-xs">{project}</span>
                                  </div>
                                ))}
                                {module.projects && module.projects.length > 2 && (
                                  <div className="text-gray-600 text-xs">+{module.projects.length - 2} more projects</div>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            {module.completed ? (
                              <Button 
                                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                                onClick={() => handleCompleteModule(module.id)}
                              >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Review
                              </Button>
                            ) : module.locked ? (
                              <Button 
                                className="flex-1 bg-gray-400 cursor-not-allowed text-white" 
                                disabled
                              >
                                <Lock className="h-4 w-4 mr-2" />
                                Locked
                              </Button>
                            ) : (
                              <Button 
                                className="flex-1 bg-black hover:bg-gray-800 text-white"
                                onClick={() => handleStartModule(module.id)}
                              >
                                <Play className="h-4 w-4 mr-2" />
                                Start Module
                              </Button>
                            )}
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-black text-black"
                              onClick={() => handleViewDetails(module.id, 'module')}
                            >
                              <Info className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Interactive Design Tools Section */}
                  <div className="mt-8">
                    <div className="flex items-center gap-3 mb-6">
                      <Monitor className="h-6 w-6 text-black" />
                      <h3 className="text-xl font-bold text-black">Interactive Design Tools & Simulations</h3>
                      <Badge className="bg-white border border-black text-black">
                        Virtual Studio
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {designToolsSimulations.map((tool) => (
                        <Card key={tool.id} className="bg-white border-black hover:border-gray-600 transition-all duration-300 cursor-pointer group">
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3 mb-3">
                              <div className="p-2 bg-black rounded-lg">
                                <tool.icon className="h-5 w-5 text-white" />
                              </div>
                              <div className="flex-1">
                                <h4 className="text-black font-semibold text-sm group-hover:text-gray-600 transition-colors">
                                  {tool.title}
                                </h4>
                                <p className="text-gray-600 text-xs">{tool.category}</p>
                              </div>
                            </div>

                            <p className="text-black text-xs mb-3 line-clamp-2">{tool.description}</p>

                            <div className="flex items-center gap-3 text-xs text-gray-600 mb-3">
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>{tool.duration}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Users className="h-3 w-3" />
                                <span>{tool.participants}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 text-black" />
                                <span className="text-black">{tool.xpReward} XP</span>
                              </div>
                            </div>

                            <div className="space-y-2 mb-3">
                              <div className="flex flex-wrap gap-1">
                                {tool.features.slice(0, 2).map((feature, index) => (
                                  <Badge key={index} className="bg-white border border-black text-black text-xs">
                                    {feature}
                                  </Badge>
                                ))}
                                {tool.features.length > 2 && (
                                  <Badge className="bg-gray-100 border border-gray-400 text-gray-600 text-xs">
                                    +{tool.features.length - 2}
                                  </Badge>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <Badge className={`text-xs border ${
                                tool.difficulty === 'Beginner' ? 'bg-green-100 border-green-500 text-green-600' :
                                tool.difficulty === 'Intermediate' ? 'bg-blue-100 border-blue-500 text-blue-600' :
                                tool.difficulty === 'Advanced' ? 'bg-orange-100 border-orange-500 text-orange-600' :
                                'bg-red-100 border-red-500 text-red-600'
                              }`}>
                                {tool.difficulty}
                              </Badge>
                              <Button 
                                size="sm" 
                                className="bg-black hover:bg-gray-800 text-white text-xs h-6"
                                onClick={() => handleLaunchTool(tool.id)}
                              >
                                <Play className="h-3 w-3 mr-1" />
                                Launch
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Design Mastery Challenges */}
                  <div className="mt-8">
                    <div className="flex items-center gap-3 mb-6">
                      <Zap className="h-6 w-6 text-black" />
                      <h3 className="text-xl font-bold text-black">Design Mastery Challenges</h3>
                      <Badge className="bg-white border border-black text-black">
                        Live Competitions
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {designMasteryChallenges.map((challenge) => (
                        <Card key={challenge.id} className={`border-black transition-all duration-300 cursor-pointer group ${
                          challenge.status === 'active' ? 'bg-green-50 border-green-500' :
                          challenge.status === 'starting-soon' ? 'bg-orange-50 border-orange-500' :
                          'bg-white hover:border-gray-600'
                        }`}>
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${
                                  challenge.status === 'active' ? 'bg-green-600' :
                                  challenge.status === 'starting-soon' ? 'bg-orange-600' : 'bg-black'
                                }`}>
                                  <challenge.icon className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                  <h4 className="text-black font-semibold text-sm group-hover:text-gray-600 transition-colors">
                                    {challenge.title}
                                  </h4>
                                  <Badge className={`text-xs mt-1 ${
                                    challenge.status === 'active' ? 'bg-green-100 border border-green-500 text-green-600' :
                                    challenge.status === 'starting-soon' ? 'bg-orange-100 border border-orange-500 text-orange-600' :
                                    'bg-gray-100 border border-gray-400 text-gray-600'
                                  }`}>
                                    {challenge.status.replace('-', ' ').toUpperCase()}
                                  </Badge>
                                </div>
                              </div>
                            </div>

                            <p className="text-gray-600 text-xs mb-3 line-clamp-2">{challenge.description}</p>

                            <div className="space-y-2 mb-3">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-600">Time Limit</span>
                                <span className="text-black font-semibold">{challenge.timeLimit}</span>
                              </div>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-600">Participants</span>
                                <span className="text-black">{challenge.participants}/{challenge.maxParticipants}</span>
                              </div>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-600">Reward</span>
                                <span className="text-black font-semibold">{challenge.xpReward} XP</span>
                              </div>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-600">Prize</span>
                                <span className="text-black font-semibold">{challenge.prize}</span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <Badge className={`text-xs border ${
                                challenge.difficulty === 'Intermediate' ? 'bg-blue-100 border-blue-500 text-blue-600' :
                                challenge.difficulty === 'Advanced' ? 'bg-orange-100 border-orange-500 text-orange-600' :
                                'bg-red-100 border-red-500 text-red-600'
                              }`}>
                                {challenge.difficulty}
                              </Badge>
                              <Button 
                                size="sm" 
                                className={`text-xs h-6 text-white ${
                                  challenge.status === 'active' ? 'bg-green-600 hover:bg-green-700' :
                                  challenge.status === 'starting-soon' ? 'bg-orange-600 hover:bg-orange-700' :
                                  'bg-black hover:bg-gray-800'
                                }`}
                                disabled={challenge.status === 'upcoming'}
                                onClick={() => handleJoinChallenge(challenge.id)}
                              >
                                {challenge.status === 'active' ? 'Join Now' :
                                 challenge.status === 'starting-soon' ? 'Register' : 'Coming Soon'}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Design Fundamentals Achievements */}
                  <div className="mt-8">
                    <div className="flex items-center gap-3 mb-6">
                      <Trophy className="h-6 w-6 text-black" />
                      <h3 className="text-xl font-bold text-black">Design Mastery Achievements</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {designFundamentalsAchievements.map((achievement) => (
                        <Card key={achievement.id} className={`border-black ${
                          achievement.earned ? 'bg-yellow-50 border-yellow-500' : 'bg-white'
                        }`}>
                          <CardContent className="p-4">
                            <div className="text-center mb-3">
                              <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${
                                achievement.earned ? 'bg-yellow-600' : 'bg-black'
                              }`}>
                                <achievement.icon className="h-6 w-6 text-white" />
                              </div>
                              <h4 className="text-black font-semibold text-sm">{achievement.title}</h4>
                              <p className="text-gray-600 text-xs line-clamp-2">{achievement.description}</p>
                            </div>

                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-xs">
                                <Badge className={`border ${
                                  achievement.rarity === 'rare' ? 'bg-blue-100 border-blue-500 text-blue-600' :
                                  achievement.rarity === 'epic' ? 'bg-purple-100 border-purple-500 text-purple-600' :
                                  'bg-yellow-100 border-yellow-500 text-yellow-600'
                                }`}>
                                  {achievement.rarity.toUpperCase()}
                                </Badge>
                                <span className="text-black font-semibold">{achievement.xpReward} XP</span>
                              </div>

                              {achievement.earned ? (
                                <div className="text-center">
                                  <Badge className="bg-green-100 border border-green-500 text-green-600 text-xs">
                                    <CheckCircle className="h-3 w-3 mr-1" />
                                    Mastered!
                                  </Badge>
                                </div>
                              ) : (
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between text-xs">
                                    <span className="text-gray-600">Progress</span>
                                    <span className="text-black">{achievement.progress}%</span>
                                  </div>
                                  <Progress value={achievement.progress} className="h-1" />
                                  <p className="text-gray-600 text-xs">{achievement.requirement}</p>
                                </div>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Special Brand Creation Module Section */}
            {(selectedCategory === 'business' || showBrandCreationModule) && (
              <Card className="bg-white border-black">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Crown className="h-6 w-6 mr-2 text-black" />
                    Brand Creation Masterclass
                    <Badge className="ml-3 bg-white border border-black text-black">
                      Specialized Track
                    </Badge>
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    Comprehensive brand building journey from concept to launch with interactive modules and real-world applications
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {brandCreationModules.map((module) => (
                      <Card key={module.id} className={`border-black transition-all duration-300 cursor-pointer group ${
                        module.completed ? 'bg-green-50 border-green-500' : 
                        module.locked ? 'bg-gray-100 opacity-50' : 'bg-white hover:border-gray-600'
                      }`}>
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-lg ${
                              module.completed ? 'bg-green-600' :
                              module.locked ? 'bg-gray-400' : 'bg-black'
                            }`}>
                              <module.icon className="h-6 w-6 text-white" />
                            </div>
                            <div className="flex flex-col gap-1">
                              {module.completed && (
                                <Badge className="bg-green-100 border border-green-500 text-green-600 text-xs">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Completed
                                </Badge>
                              )}
                              {module.locked && (
                                <Badge className="bg-gray-100 border border-gray-400 text-gray-600 text-xs">
                                  <Lock className="h-3 w-3 mr-1" />
                                  Locked
                                </Badge>
                              )}
                              {module.certificate && (
                                <Badge className="bg-yellow-100 border border-yellow-500 text-yellow-600 text-xs">
                                  <Award className="h-3 w-3 mr-1" />
                                  Certificate
                                </Badge>
                              )}
                            </div>
                          </div>

                          <h3 className="text-black font-bold text-lg mb-2 group-hover:text-gray-600 transition-colors">
                            {module.title}
                          </h3>
                          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{module.description}</p>

                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{module.duration} min</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <BarChart3 className="h-3 w-3" />
                              <span>{module.difficulty}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 text-black" />
                              <span className="text-black">{module.xpReward} XP</span>
                            </div>
                          </div>

                          <div className="space-y-3 mb-4">
                            <div>
                              <p className="text-gray-600 text-xs mb-1">Key Features</p>
                              <div className="space-y-1">
                                {module.features.slice(0, 3).map((feature, index) => (
                                  <div key={index} className="flex items-center gap-2">
                                    <div className="w-1 h-1 bg-black rounded-full" />
                                    <span className="text-black text-xs">{feature}</span>
                                  </div>
                                ))}
                                {module.features.length > 3 && (
                                  <div className="text-gray-600 text-xs">+{module.features.length - 3} more features</div>
                                )}
                              </div>
                            </div>

                            <div>
                              <p className="text-gray-600 text-xs mb-1">Learning Outcomes</p>
                              <div className="flex flex-wrap gap-1">
                                {module.outcomes.slice(0, 2).map((outcome, index) => (
                                  <Badge key={index} className="bg-blue-100 border border-blue-500 text-blue-600 text-xs">
                                    {outcome}
                                  </Badge>
                                ))}
                                {module.outcomes.length > 2 && (
                                  <Badge className="bg-gray-100 border border-gray-400 text-gray-600 text-xs">
                                    +{module.outcomes.length - 2}
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            {module.completed ? (
                              <Button 
                                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                                onClick={() => handleCompleteModule(module.id)}
                              >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Review
                              </Button>
                            ) : module.locked ? (
                              <Button 
                                className="flex-1 bg-gray-400 cursor-not-allowed text-white" 
                                disabled
                              >
                                <Lock className="h-4 w-4 mr-2" />
                                Locked
                              </Button>
                            ) : (
                              <Button 
                                className="flex-1 bg-black hover:bg-gray-800 text-white"
                                onClick={() => handleStartModule(module.id)}
                              >
                                <Play className="h-4 w-4 mr-2" />
                                Start Module
                              </Button>
                            )}
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-black text-black"
                            >
                              <Info className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Interactive Learning Games Section */}
                  <div className="mt-8">
                    <div className="flex items-center gap-3 mb-6">
                      <Gamepad2 className="h-6 w-6 text-black" />
                      <h3 className="text-xl font-bold text-black">Interactive Learning Games</h3>
                      <Badge className="bg-gray-100 border border-black text-black">
                        Gamified Learning
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {interactiveLearningGames.map((game) => (
                        <Card key={game.id} className="bg-white border-black hover:border-gray-600 transition-all duration-300 cursor-pointer group">
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3 mb-3">
                              <div className="p-2 bg-black rounded-lg">
                                <game.icon className="h-5 w-5 text-white" />
                              </div>
                              <div className="flex-1">
                                <h4 className="text-black font-semibold text-sm group-hover:text-gray-600 transition-colors">
                                  {game.title}
                                </h4>
                                <p className="text-gray-600 text-xs">{game.category}</p>
                              </div>
                            </div>

                            <p className="text-gray-600 text-xs mb-3 line-clamp-2">{game.description}</p>

                            <div className="flex items-center gap-3 text-xs text-gray-600 mb-3">
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>{game.duration}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Users className="h-3 w-3" />
                                <span>{game.players}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 text-yellow-600" />
                                <span className="text-yellow-600">{game.xpReward} XP</span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <Badge className={`text-xs ${
                                game.difficulty === 'Beginner' ? 'bg-green-100 border border-green-600 text-green-600' :
                                game.difficulty === 'Intermediate' ? 'bg-blue-100 border border-blue-600 text-blue-600' :
                                game.difficulty === 'Advanced' ? 'bg-orange-100 border border-orange-600 text-orange-600' :
                                'bg-red-100 border border-red-600 text-red-600'
                              }`}>
                                {game.difficulty}
                              </Badge>
                              <Button size="sm" className="bg-black hover:bg-gray-800 text-white text-xs h-6">
                                <Play className="h-3 w-3 mr-1" />
                                Play
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Brand Creation Achievements */}
                  <div className="mt-8">
                    <div className="flex items-center gap-3 mb-6">
                      <Trophy className="h-6 w-6 text-yellow-600" />
                      <h3 className="text-xl font-bold text-black">Brand Creation Achievements</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {brandCreationAchievements.map((achievement) => (
                        <Card key={achievement.id} className={`border-black ${
                          achievement.earned ? 'bg-yellow-50 border-yellow-600' : 'bg-white'
                        }`}>
                          <CardContent className="p-4">
                            <div className="text-center mb-3">
                              <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${
                                achievement.earned ? 'bg-yellow-600' : 'bg-gray-600'
                              }`}>
                                <achievement.icon className="h-6 w-6 text-white" />
                              </div>
                              <h4 className="text-black font-semibold text-sm">{achievement.title}</h4>
                              <p className="text-gray-600 text-xs">{achievement.description}</p>
                            </div>

                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-xs">
                                <Badge className={`${
                                  achievement.rarity === 'common' ? 'bg-gray-100 border border-gray-600 text-gray-600' :
                                  achievement.rarity === 'rare' ? 'bg-blue-100 border border-blue-600 text-blue-600' :
                                  achievement.rarity === 'epic' ? 'bg-purple-100 border border-purple-600 text-purple-600' :
                                  'bg-yellow-100 border border-yellow-600 text-yellow-600'
                                }`}>
                                  {achievement.rarity.toUpperCase()}
                                </Badge>
                                <span className="text-yellow-600 font-semibold">{achievement.xpReward} XP</span>
                              </div>

                              {achievement.earned ? (
                                <div className="text-center">
                                  <Badge className="bg-green-100 border border-green-600 text-green-600 text-xs">
                                    <CheckCircle className="h-3 w-3 mr-1" />
                                    Unlocked!
                                  </Badge>
                                </div>
                              ) : (
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between text-xs">
                                    <span className="text-gray-600">Progress</span>
                                    <span className="text-black">{achievement.progress}%</span>
                                  </div>
                                  <Progress value={achievement.progress} className="h-1" />
                                </div>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-600" />
                <Input
                  placeholder="Search courses, instructors, or skills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white border-black text-black"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48 bg-white border-black">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white border-black">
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
                <SelectTrigger className="w-32 bg-white border-black">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white border-black">
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                  <SelectItem value="expert">Expert</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Regular Courses Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <Card key={course.id} className="bg-white border-black hover:border-gray-600 transition-all duration-300 cursor-pointer group">
                  <div className="relative">
                    <div className="h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
                      <PlayCircle className="h-16 w-16 text-gray-600" />
                    </div>
                    {course.trending && (
                      <Badge className="absolute top-3 left-3 bg-red-600 text-white">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        Trending
                      </Badge>
                    )}
                    {course.bestseller && (
                      <Badge className="absolute top-3 right-3 bg-yellow-600 text-white">
                        <Crown className="h-3 w-3 mr-1" />
                        Bestseller
                      </Badge>
                    )}
                    {course.exclusive && (
                      <Badge className="absolute top-12 right-3 bg-black text-white">
                        Exclusive
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge className={`text-xs ${
                        course.level === 'beginner' ? 'bg-green-100 border border-green-600 text-green-700' :
                        course.level === 'intermediate' ? 'bg-blue-100 border border-blue-600 text-blue-700' :
                        course.level === 'advanced' ? 'bg-orange-100 border border-orange-600 text-orange-700' :
                        'bg-red-100 border border-red-600 text-red-700'
                      }`}>
                        {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                      </Badge>
                      <span className="text-gray-600 text-xs">•</span>
                      <span className="text-gray-600 text-xs">{course.duration}h</span>
                      <span className="text-gray-600 text-xs">•</span>
                      <span className="text-gray-600 text-xs">{course.modules} modules</span>
                    </div>

                    <h3 className="text-black font-bold text-lg mb-2 group-hover:text-gray-600 transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>

                    <div className="flex items-center gap-3 mb-4">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-black text-white text-xs">
                          {course.instructor.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-1">
                          <p className="text-black text-sm font-medium">{course.instructor.name}</p>
                          {course.instructor.verified && (
                            <CheckCircle className="h-3 w-3 text-blue-600" />
                          )}
                        </div>
                        <p className="text-gray-600 text-xs">{course.instructor.title}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-600" />
                          <span className="text-black">{course.rating}</span>
                          <span className="text-gray-600">({course.reviews})</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-3 w-3 text-gray-600" />
                          <span className="text-gray-600">{(course.students / 1000).toFixed(1)}K</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-green-600">${course.price}</span>
                        {course.originalPrice && (
                          <span className="text-gray-600 line-through text-sm">${course.originalPrice}</span>
                        )}
                      </div>
                      {course.certificate && (
                        <Badge className="bg-blue-100 border border-blue-600 text-blue-700 text-xs">
                          <Award className="h-3 w-3 mr-1" />
                          Certificate
                        </Badge>
                      )}
                    </div>

                    <div className="space-y-2 mb-4">
                      <p className="text-gray-600 text-xs">Key Skills</p>
                      <div className="flex flex-wrap gap-1">
                        {course.skills.slice(0, 3).map((skill, index) => (
                          <Badge key={index} className="bg-gray-100 border border-black text-black text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {course.skills.length > 3 && (
                          <Badge className="bg-gray-100 border border-gray-400 text-gray-600 text-xs">
                            +{course.skills.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        className="flex-1 bg-black hover:bg-gray-800 text-white"
                        onClick={() => handleCourseDetails(course)}
                      >
                        View Details
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-black text-black hover:bg-black hover:text-white"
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
            <Card className="bg-white border-black">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Users className="h-6 w-6 mr-2 text-black" />
                  World-Class Instructors
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {instructors.map((instructor) => (
                    <Card key={instructor.id} className="bg-white border-black">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4 mb-4">
                          <Avatar className="h-20 w-20">
                            <AvatarFallback className="bg-black text-white text-lg">
                              {instructor.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-black font-bold text-xl">{instructor.name}</h3>
                              {instructor.verified && (
                                <CheckCircle className="h-5 w-5 text-black" />
                              )}
                            </div>
                            <p className="text-black font-medium">{instructor.title}</p>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 text-black" />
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

                        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{instructor.bio}</p>

                        <div className="space-y-3 mb-4">
                          <div>
                            <p className="text-gray-600 text-xs mb-1">Specialties</p>
                            <div className="flex flex-wrap gap-1">
                              {instructor.specialties.map((specialty, index) => (
                                <Badge key={index} className="bg-gray-100 border border-black text-black text-xs">
                                  {specialty}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <p className="text-gray-600 text-xs mb-1">Achievements</p>
                            <div className="space-y-1">
                              {instructor.achievements.slice(0, 2).map((achievement, index) => (
                                <div key={index} className="flex items-center gap-2">
                                  <Award className="h-3 w-3 text-black" />
                                  <span className="text-gray-600 text-xs">{achievement}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="text-center">
                              <p className="text-gray-600 text-xs">Instagram</p>
                              <p className="text-black text-sm font-semibold">{(instructor.socialFollowing.instagram / 1000).toFixed(0)}K</p>
                            </div>
                            <div className="text-center">
                              <p className="text-gray-600 text-xs">LinkedIn</p>
                              <p className="text-black text-sm font-semibold">{(instructor.socialFollowing.linkedin / 1000).toFixed(0)}K</p>
                            </div>
                            <div className="text-center">
                              <p className="text-gray-600 text-xs">YouTube</p>
                              <p className="text-black text-sm font-semibold">{(instructor.socialFollowing.youtube / 1000).toFixed(0)}K</p>
                            </div>
                          </div>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-black text-black hover:bg-black hover:text-white"
                            onClick={() => handleInstructorDetails(instructor)}
                          >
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
            <Card className="bg-white border-black">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Award className="h-6 w-6 mr-2 text-black" />
                  Your Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {achievements.map((achievement) => (
                    <Card key={achievement.id} className={`border-black ${
                      achievement.earned ? 'bg-white' : 'bg-gray-50 opacity-60'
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
                            <h3 className="text-black font-bold">{achievement.title}</h3>
                            <p className="text-gray-600 text-sm">{achievement.description}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mb-3">
                          <Badge className={`text-xs ${
                            achievement.rarity === 'common' ? 'bg-gray-100 border border-black text-black' :
                            achievement.rarity === 'rare' ? 'bg-blue-100 border border-blue-600 text-blue-600' :
                            achievement.rarity === 'epic' ? 'bg-purple-100 border border-purple-600 text-purple-600' :
                            'bg-yellow-100 border border-yellow-600 text-yellow-600'
                          }`}>
                            {achievement.rarity.toUpperCase()}
                          </Badge>
                          <span className="text-black font-bold">{achievement.points} XP</span>
                        </div>

                        {achievement.earned ? (
                          <div className="flex items-center justify-between">
                            <span className="text-black text-sm font-medium">Completed!</span>
                            <span className="text-gray-600 text-xs">{achievement.earnedDate}</span>
                          </div>
                        ) : achievement.progress !== undefined ? (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">Progress</span>
                              <span className="text-black">{achievement.progress}%</span>
                            </div>
                            <Progress value={achievement.progress} className="h-2" />
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <p className="text-gray-600 text-xs">Requirements:</p>
                            {achievement.requirements.map((req, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <div className="w-1 h-1 bg-black rounded-full" />
                                <span className="text-gray-600 text-xs">{req}</span>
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

          {/* Progress Tab */}
          <TabsContent value="progress" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card className="bg-white border-black">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <BarChart3 className="h-6 w-6 mr-2 text-black" />
                      Learning Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-gray-600 text-sm">Overall Progress</span>
                              <span className="text-black font-semibold">
                                {Math.round((userProgress.completedCourses / userProgress.totalCourses) * 100)}%
                              </span>
                            </div>
                            <Progress 
                              value={(userProgress.completedCourses / userProgress.totalCourses) * 100} 
                              className="h-3"
                            />
                          </div>

                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-gray-600 text-sm">Weekly Goal</span>
                              <span className="text-black font-semibold">85%</span>
                            </div>
                            <Progress value={85} className="h-3" />
                          </div>

                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-gray-600 text-sm">Skill Mastery</span>
                              <span className="text-black font-semibold">72%</span>
                            </div>
                            <Progress value={72} className="h-3" />
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="bg-gray-100 border border-black rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <Trophy className="h-4 w-4 text-black" />
                              <span className="text-black font-semibold">Current Streak</span>
                            </div>
                            <p className="text-2xl font-bold text-black">{userProgress.studyStreak} days</p>
                            <p className="text-gray-600 text-xs">Keep it up!</p>
                          </div>

                          <div className="bg-gray-100 border border-black rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <Clock className="h-4 w-4 text-black" />
                              <span className="text-black font-semibold">This Week</span>
                            </div>
                            <p className="text-2xl font-bold text-black">12.5h</p>
                            <p className="text-gray-600 text-xs">+2.5h vs last week</p>
                          </div>
                        </div>
                      </div>

                      <div className="h-64 bg-gray-100 border border-black rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <Activity className="h-12 w-12 text-black mx-auto mb-2" />
                          <p className="text-gray-600">Learning activity chart would be displayed here</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-black">
                  <CardHeader>
                    <CardTitle className="text-black">Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { type: 'completed', course: 'Fashion Design Fundamentals', time: '2 hours ago', xp: 150 },
                        { type: 'achievement', name: 'Design Master', time: '1 day ago', xp: 500 },
                        { type: 'started', course: 'Brand Building Bootcamp', time: '2 days ago', xp: 0 },
                        { type: 'certificate', course: 'Color Theory Mastery', time: '3 days ago', xp: 250 },
                      ].map((activity, index) => (
                        <div key={index} className="flex items-center gap-4 p-3 bg-gray-100 border border-gray-300 rounded-lg">
                          <div className={`p-2 rounded-full ${
                            activity.type === 'completed' ? 'bg-green-100 border border-green-600' :
                            activity.type === 'achievement' ? 'bg-yellow-100 border border-yellow-600' :
                            activity.type === 'started' ? 'bg-blue-100 border border-blue-600' : 'bg-purple-100 border border-purple-600'
                          }`}>
                            {activity.type === 'completed' && <CheckCircle className="h-4 w-4 text-green-600" />}
                            {activity.type === 'achievement' && <Trophy className="h-4 w-4 text-yellow-600" />}
                            {activity.type === 'started' && <Play className="h-4 w-4 text-blue-600" />}
                            {activity.type === 'certificate' && <Award className="h-4 w-4 text-purple-600" />}
                          </div>
                          <div className="flex-1">
                            <p className="text-black font-medium">
                              {activity.type === 'completed' && `Completed: ${activity.course}`}
                              {activity.type === 'achievement' && `Achievement unlocked: ${activity.name}`}
                              {activity.type === 'started' && `Started: ${activity.course}`}
                              {activity.type === 'certificate' && `Certificate earned: ${activity.course}`}
                            </p>
                            <p className="text-gray-600 text-sm">{activity.time}</p>
                          </div>
                          {activity.xp > 0 && (
                            <Badge className="bg-purple-100 border border-purple-600 text-purple-600">
                              +{activity.xp} XP
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="bg-white border-black">
                  <CardHeader>
                    <CardTitle className="text-black text-lg">Skill Progress</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { skill: 'Fashion Design', level: 8, progress: 85, color: 'blue' },
                      { skill: 'Brand Strategy', level: 6, progress: 72, color: 'green' },
                      { skill: 'Digital Marketing', level: 5, progress: 64, color: 'purple' },
                      { skill: 'Pattern Making', level: 4, progress: 45, color: 'orange' },
                      { skill: 'Business Planning', level: 7, progress: 78, color: 'pink' },
                    ].map((skill, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-black font-medium text-sm">{skill.skill}</span>
                          <div className="flex items-center gap-2">
                            <Badge className={`text-xs ${
                              skill.color === 'blue' ? 'bg-blue-100 border border-blue-600 text-blue-600' :
                              skill.color === 'green' ? 'bg-green-100 border border-green-600 text-green-600' :
                              skill.color === 'purple' ? 'bg-purple-100 border border-purple-600 text-purple-600' :
                              skill.color === 'orange' ? 'bg-orange-100 border border-orange-600 text-orange-600' :
                              'bg-pink-100 border border-pink-600 text-pink-600'
                            }`}>
                              Level {skill.level}
                            </Badge>
                            <span className="text-gray-600 text-xs">{skill.progress}%</span>
                          </div>
                        </div>
                        <Progress value={skill.progress} className="h-2" />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="bg-white border-black">
                  <CardHeader>
                    <CardTitle className="text-black text-lg">Study Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      {
                        title: 'Complete Pattern Making Module',
                        description: 'Unlock advanced design techniques',
                        priority: 'high',
                        timeEstimate: '2.5 hours'
                      },
                      {
                        title: 'Take Fashion Business Quiz',
                        description: 'Test your entrepreneurship knowledge',
                        priority: 'medium',
                        timeEstimate: '30 minutes'
                      },
                      {
                        title: 'Review Color Theory Basics',
                        description: 'Strengthen foundational skills',
                        priority: 'low',
                        timeEstimate: '1 hour'
                      }
                    ].map((rec, index) => (
                      <div key={index} className="p-3 bg-gray-100 border border-gray-300 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="text-black font-medium text-sm">{rec.title}</h4>
                          <Badge className={`text-xs ${
                            rec.priority === 'high' ? 'bg-red-100 border border-red-600 text-red-600' :
                            rec.priority === 'medium' ? 'bg-yellow-100 border border-yellow-600 text-yellow-600' :
                            'bg-gray-100 border border-gray-600 text-gray-600'
                          }`}>
                            {rec.priority}
                          </Badge>
                        </div>
                        <p className="text-gray-600 text-xs mb-2">{rec.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600 text-xs">{rec.timeEstimate}</span>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="h-6 px-2 text-xs border-black text-black hover:bg-black hover:text-white"
                            onClick={() => handleStudyRecommendationDetails(rec)}
                          >
                            Start
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Certificates Tab */}
          <TabsContent value="certificates" className="space-y-6">
            <Card className="bg-white border-black">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Award className="h-6 w-6 mr-2 text-black" />
                  Your Certificates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      id: '1',
                      title: 'Fashion Design Fundamentals',
                      instructor: 'Isabella Moreau',
                      completedDate: '2024-07-15',
                      grade: 'A+',
                      credentialId: 'LPFD-2024-001',
                      skills: ['Fashion Sketching', 'Color Theory', 'Pattern Basics'],
                      verified: true
                    },
                    {
                      id: '2',
                      title: 'Brand Strategy Mastery',
                      instructor: 'Marcus Rodriguez',
                      completedDate: '2024-07-22',
                      grade: 'A',
                      credentialId: 'LPBS-2024-002',
                      skills: ['Brand Identity', 'Market Research', 'Strategy Development'],
                      verified: true
                    },
                    {
                      id: '3',
                      title: 'Digital Fashion Marketing',
                      instructor: 'Luna Kim',
                      completedDate: '2024-07-28',
                      grade: 'A-',
                      credentialId: 'LPFM-2024-003',
                      skills: ['Social Media', 'Content Creation', 'Campaign Management'],
                      verified: true
                    },
                  ].map((certificate) => (
                    <Card key={certificate.id} className="bg-white border-black hover:border-gray-600 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="text-center mb-4">
                          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Award className="h-8 w-8 text-white" />
                          </div>
                          <h3 className="text-black font-bold text-lg">{certificate.title}</h3>
                          <p className="text-gray-600 text-sm">Instructor: {certificate.instructor}</p>
                        </div>

                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Completed</span>
                            <span className="text-black">{certificate.completedDate}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Grade</span>
                            <Badge className="bg-green-100 border border-green-600 text-green-600">{certificate.grade}</Badge>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Credential ID</span>
                            <span className="text-black font-mono text-xs">{certificate.credentialId}</span>
                          </div>
                        </div>

                        <div className="space-y-2 mb-4">
                          <p className="text-gray-600 text-xs">Skills Mastered</p>
                          <div className="flex flex-wrap gap-1">
                            {certificate.skills.map((skill, index) => (
                              <Badge key={index} className="bg-blue-100 border border-blue-600 text-blue-600 text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            {certificate.verified && (
                              <>
                                <CheckCircle className="h-3 w-3 text-green-600" />
                                <span className="text-green-600 text-xs">Verified</span>
                              </>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-black text-black hover:bg-black hover:text-white text-xs"
                              onClick={() => handleCertificateDetails(certificate)}
                            >
                              <Download className="h-3 w-3 mr-1" />
                              Details
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-black text-black hover:bg-black hover:text-white text-xs"
                              onClick={() => handleCertificateSharingDetails(certificate)}
                            >
                              <Share className="h-3 w-3 mr-1" />
                              Details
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

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white border-black">
                <CardHeader>
                  <CardTitle className="text-black">Learning Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-black font-semibold">Email Notifications</h4>
                        <p className="text-gray-600 text-sm">Receive updates about new courses and achievements</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-black font-semibold">Study Reminders</h4>
                        <p className="text-gray-600 text-sm">Daily reminders to maintain your learning streak</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-black font-semibold">Auto-play Next Lesson</h4>
                        <p className="text-gray-600 text-sm">Automatically start the next lesson when one finishes</p>
                      </div>
                      <Switch />
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-black font-semibold">Preferred Learning Pace</h4>
                      <Select defaultValue="moderate">
                        <SelectTrigger className="bg-white border-black">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="relaxed">Relaxed (2-3 hours/week)</SelectItem>
                          <SelectItem value="moderate">Moderate (4-6 hours/week)</SelectItem>
                          <SelectItem value="intensive">Intensive (7+ hours/week)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-black font-semibold">Video Quality</h4>
                      <Select defaultValue="auto">
                        <SelectTrigger className="bg-white border-black">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="auto">Auto (Recommended)</SelectItem>
                          <SelectItem value="720p">720p HD</SelectItem>
                          <SelectItem value="1080p">1080p Full HD</SelectItem>
                          <SelectItem value="4k">4K Ultra HD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-black">
                <CardHeader>
                  <CardTitle className="text-black">Account & Privacy</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-black font-semibold">Public Profile</h4>
                        <p className="text-gray-600 text-sm">Make your learning progress visible to others</p>
                      </div>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-black font-semibold">Show Achievements</h4>
                        <p className="text-gray-600 text-sm">Display your badges and certifications publicly</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-black font-semibold">Data Analytics</h4>
                        <p className="text-gray-600 text-sm">Help improve the platform with anonymous usage data</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <Separator className="border-black" />

                    <div className="space-y-3">
                      <Button 
                        variant="outline" 
                        className="w-full border-black text-black hover:bg-black hover:text-white"
                        onClick={handleDataExportDetails}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Details
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full border-black text-black hover:bg-black hover:text-white"
                        onClick={handleProgressResetDetails}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Details
                      </Button>
                      <Button 
                        variant="destructive" 
                        className="w-full bg-red-600 hover:bg-red-700 border-red-600 text-white"
                        onClick={handleAccountDeletionDetails}
                      >
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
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

      {/* Start Learning Path Details Modal */}
      {showStartLearningPathDetails && (
        <Dialog open={showStartLearningPathDetails} onOpenChange={setShowStartLearningPathDetails}>
          <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <GraduationCap className="h-8 w-8 text-black" />
                Learning Path Intelligence - Details
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Advanced learning path platform with comprehensive career guidance, skill development tracking, and intelligent education optimization for maximum professional growth
              </DialogDescription>
            </DialogHeader>

            {/* Step Navigation */}
            <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  startLearningPathDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  1
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  startLearningPathDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  2
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  startLearningPathDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  3
                </div>
              </div>
              <div className="text-right">
                <div className="text-black font-semibold">
                  {startLearningPathDetailsStep === 1 && "Learning Path Overview"}
                  {startLearningPathDetailsStep === 2 && "Career Development"}
                  {startLearningPathDetailsStep === 3 && "AI Recommendations"}
                </div>
                <div className="text-gray-600 text-sm">Step {startLearningPathDetailsStep} of 3</div>
              </div>
            </div>

            {/* Step 1: Learning Path Overview */}
            {startLearningPathDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Learning Path Intelligence</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Advanced learning path platform providing comprehensive career guidance, 
                    skill development tracking, and intelligent education optimization with real-time 
                    progress monitoring and sophisticated educational pathway enhancement for maximum professional growth.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <GraduationCap className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">1,247</h4>
                      <p className="text-gray-600 text-sm">Learning Paths Daily</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Trophy className="h-12 w-12 text-green-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">89.6%</h4>
                      <p className="text-gray-600 text-sm">Completion Rate</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Clock className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">2.4h</h4>
                      <p className="text-gray-600 text-sm">Avg Study Time</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Award className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">12.8K</h4>
                      <p className="text-gray-600 text-sm">Certificates Issued</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex justify-end">
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setStartLearningPathDetailsStep(2)}
                  >
                    View Career Development
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Career Development */}
            {startLearningPathDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Advanced Career Development System</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Sophisticated career development capabilities featuring intelligent skill mapping, 
                    comprehensive industry alignment, professional pathway optimization, and advanced 
                    educational guidance system with real-time career processing and sophisticated growth intelligence.
                  </p>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Transform Your Fashion Career with Learning Intelligence?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Access advanced learning capabilities with 89.6% completion rate and professional-grade education analysis.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-blue-600 text-white">1.2K+ Paths Daily</Badge>
                      <Badge className="bg-green-600 text-white">89.6% Success</Badge>
                    </div>
                    <Button className="bg-white text-black hover:bg-gray-100">
                      <GraduationCap className="w-4 h-4 mr-2" />
                      Start Learning
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStartLearningPathDetailsStep(1)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setStartLearningPathDetailsStep(3)}
                  >
                    View AI Recommendations
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: AI Recommendations */}
            {startLearningPathDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Learning Recommendations</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Intelligent learning recommendations and actionable insights powered by advanced AI analysis to optimize 
                    your educational journey, enhance skill development, and maximize career growth with 
                    personalized learning suggestions and professional guidance for seamless educational excellence.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <GraduationCap className="h-6 w-6 text-blue-600" />
                        Smart Learning Optimization
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Intelligent learning optimization recommendations based on comprehensive skill analysis, 
                        career assessment, and professional educational learning standards.
                      </p>
                      <div className="space-y-3">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Skills</Badge>
                            <span className="text-black font-semibold text-sm">Pathway Enhancement</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Optimize 18 learning modules to improve skill development and career readiness by 96%.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                            <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                          </div>
                        </div>
                        
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-green-100 text-green-700 text-xs">Career</Badge>
                            <span className="text-black font-semibold text-sm">Progress Enhancement</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Apply 12 career improvements to boost learning efficiency and professional development.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-green-600 text-white text-xs">Apply All</Button>
                            <Button size="sm" variant="outline" className="border-green-300 text-green-700 text-xs">Review</Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-green-600" />
                        Learning Performance
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Advanced learning performance optimization recommendations to enhance educational quality, 
                        skill improvements, and overall career development metrics.
                      </p>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Learning Score</h5>
                            <p className="text-gray-600 text-xs">Target: 90%+ learning score</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">94.2%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Career Readiness</h5>
                            <p className="text-gray-600 text-xs">Optimize for industry alignment</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">9.6/10</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-green-600 text-white">
                        <GraduationCap className="h-4 w-4 mr-2" />
                        Apply All Learning Optimizations
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Transform Your Fashion Career with Learning Intelligence?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Access advanced learning capabilities with 89.6% completion rate and professional-grade education analysis.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-blue-600 text-white">1.2K+ Paths Daily</Badge>
                      <Badge className="bg-green-600 text-white">89.6% Success</Badge>
                    </div>
                    <Button className="bg-white text-black hover:bg-gray-100">
                      <GraduationCap className="w-4 h-4 mr-2" />
                      Start Learning
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStartLearningPathDetailsStep(2)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => setShowStartLearningPathDetails(false)}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Complete
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}

      {/* Course Details Modal */}
      {showCourseDetails && selectedCourseForDetails && (
        <Dialog open={showCourseDetails} onOpenChange={setShowCourseDetails}>
          <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <BookOpen className="h-8 w-8 text-black" />
                Course Intelligence - Details
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Advanced course analysis platform with comprehensive curriculum insights, instructor evaluation, and intelligent learning optimization for maximum educational success
              </DialogDescription>
            </DialogHeader>

            {/* Step Navigation */}
            <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  courseDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  1
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  courseDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  2
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  courseDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  3
                </div>
              </div>
              <div className="text-right">
                <div className="text-black font-semibold">
                  {courseDetailsStep === 1 && "Course Overview"}
                  {courseDetailsStep === 2 && "Curriculum Analysis"}
                  {courseDetailsStep === 3 && "AI Insights"}
                </div>
                <div className="text-gray-600 text-sm">Step {courseDetailsStep} of 3</div>
              </div>
            </div>

            {/* Step 1: Course Overview */}
            {courseDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">{selectedCourseForDetails.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    {selectedCourseForDetails.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Clock className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{selectedCourseForDetails.duration}h</h4>
                      <p className="text-gray-600 text-sm">Total Duration</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <BookOpen className="h-12 w-12 text-green-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{selectedCourseForDetails.modules}</h4>
                      <p className="text-gray-600 text-sm">Modules</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Star className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{selectedCourseForDetails.rating}</h4>
                      <p className="text-gray-600 text-sm">Student Rating</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{selectedCourseForDetails.students.toLocaleString()}</h4>
                      <p className="text-gray-600 text-sm">Students Enrolled</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black">Skills You'll Learn</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {selectedCourseForDetails.skills.map((skill, index) => (
                          <Badge key={index} className="bg-blue-100 border border-blue-500 text-blue-600">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black">Career Outcomes</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Average Salary</span>
                        <span className="text-black font-bold">${selectedCourseForDetails.jobOutcomes.avgSalary.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Placement Rate</span>
                        <span className="text-black font-bold">{selectedCourseForDetails.jobOutcomes.placementRate}%</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex justify-end">
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setCourseDetailsStep(2)}
                  >
                    View Curriculum Analysis
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Curriculum Analysis */}
            {courseDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Advanced Curriculum Analysis</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Comprehensive curriculum breakdown featuring module-by-module analysis, learning objectives, 
                    practical assignments, and industry-aligned skill development with real-time progress tracking 
                    and sophisticated educational pathway enhancement for maximum learning effectiveness.
                  </p>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Master {selectedCourseForDetails.title}?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Join {selectedCourseForDetails.students.toLocaleString()} students with {selectedCourseForDetails.rating}/5 rating and comprehensive industry-aligned curriculum.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-blue-600 text-white">{selectedCourseForDetails.modules} Modules</Badge>
                      <Badge className="bg-green-600 text-white">{selectedCourseForDetails.duration}h Content</Badge>
                    </div>
                    <Button className="bg-white text-black hover:bg-gray-100">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Enroll Now
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setCourseDetailsStep(1)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setCourseDetailsStep(3)}
                  >
                    View AI Insights
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: AI Insights */}
            {courseDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Course Insights</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Intelligent course recommendations and actionable insights powered by advanced AI analysis to optimize 
                    your learning journey, enhance skill acquisition, and maximize career outcomes with 
                    personalized study suggestions and professional guidance for seamless educational success.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <BookOpen className="h-6 w-6 text-blue-600" />
                        Smart Learning Path
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Intelligent learning path optimization recommendations based on comprehensive skill analysis, 
                        course objectives, and professional career alignment standards.
                      </p>
                      <div className="space-y-3">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Course Flow</Badge>
                            <span className="text-black font-semibold text-sm">Optimal Learning Sequence</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Complete {selectedCourseForDetails.modules} modules in optimized sequence to maximize retention by 94%.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-blue-600 text-white text-xs">Apply Path</Button>
                            <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Customize</Button>
                          </div>
                        </div>
                        
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-green-100 text-green-700 text-xs">Skills</Badge>
                            <span className="text-black font-semibold text-sm">Skill Development Track</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Focus on {selectedCourseForDetails.skills.length} core skills to boost career readiness by 87%.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-green-600 text-white text-xs">Start Track</Button>
                            <Button size="sm" variant="outline" className="border-green-300 text-green-700 text-xs">Preview</Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-green-600" />
                        Success Prediction
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Advanced success prediction and completion optimization recommendations to enhance learning outcomes, 
                        skill mastery, and career advancement potential.
                      </p>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Completion Probability</h5>
                            <p className="text-gray-600 text-xs">Based on your learning profile</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">92.4%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">High</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Career Impact</h5>
                            <p className="text-gray-600 text-xs">Projected outcome influence</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">8.7/10</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-green-600 text-white">
                        <BookOpen className="h-4 w-4 mr-2" />
                        Enroll with AI Optimization
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Master {selectedCourseForDetails.title}?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Join {selectedCourseForDetails.students.toLocaleString()} students with {selectedCourseForDetails.rating}/5 rating and comprehensive industry-aligned curriculum.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-blue-600 text-white">{selectedCourseForDetails.modules} Modules</Badge>
                      <Badge className="bg-green-600 text-white">{selectedCourseForDetails.duration}h Content</Badge>
                    </div>
                    <Button className="bg-white text-black hover:bg-gray-100">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Enroll Now
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setCourseDetailsStep(2)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => setShowCourseDetails(false)}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Complete
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}

      {/* Instructor Details Modal */}
      {showInstructorDetails && selectedInstructorForDetails && (
        <Dialog open={showInstructorDetails} onOpenChange={setShowInstructorDetails}>
          <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Users className="h-8 w-8 text-black" />
                Instructor Intelligence - Details
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Advanced instructor analysis platform with comprehensive background verification, teaching expertise evaluation, and intelligent career guidance optimization for maximum educational success
              </DialogDescription>
            </DialogHeader>

            {/* Step Navigation */}
            <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  instructorDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  1
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  instructorDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  2
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  instructorDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  3
                </div>
              </div>
              <div className="text-right">
                <div className="text-black font-semibold">
                  {instructorDetailsStep === 1 && "Instructor Profile"}
                  {instructorDetailsStep === 2 && "Teaching Excellence"}
                  {instructorDetailsStep === 3 && "AI Insights"}
                </div>
                <div className="text-gray-600 text-sm">Step {instructorDetailsStep} of 3</div>
              </div>
            </div>

            {/* Step 1: Instructor Profile */}
            {instructorDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">{selectedInstructorForDetails.name}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    {selectedInstructorForDetails.bio}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Star className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{selectedInstructorForDetails.rating}/5</h4>
                      <p className="text-gray-600 text-sm">Student Rating</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{(selectedInstructorForDetails.students / 1000).toFixed(0)}K</h4>
                      <p className="text-gray-600 text-sm">Students</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <BookOpen className="h-12 w-12 text-green-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{selectedInstructorForDetails.courses}</h4>
                      <p className="text-gray-600 text-sm">Courses</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Clock className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{selectedInstructorForDetails.experience}+</h4>
                      <p className="text-gray-600 text-sm">Years Experience</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black">Specialties</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {selectedInstructorForDetails.specialties.map((specialty, index) => (
                          <Badge key={index} className="bg-blue-100 border border-blue-500 text-blue-600">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black">Achievements</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {selectedInstructorForDetails.achievements.map((achievement, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-black" />
                          <span className="text-black text-sm">{achievement}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                <div className="flex justify-end">
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setInstructorDetailsStep(2)}
                  >
                    View Teaching Excellence
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Teaching Excellence */}
            {instructorDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Teaching Excellence Analysis</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Comprehensive teaching methodology evaluation featuring pedagogical approach analysis, 
                    student engagement metrics, industry expertise validation, and advanced 
                    educational delivery assessment with real-time performance tracking and sophisticated teaching intelligence.
                  </p>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Learn from {selectedInstructorForDetails.name}
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Join {(selectedInstructorForDetails.students / 1000).toFixed(0)}K+ students with {selectedInstructorForDetails.rating}/5 rating from expert {selectedInstructorForDetails.title}.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-blue-600 text-white">{selectedInstructorForDetails.courses} Courses</Badge>
                      <Badge className="bg-green-600 text-white">{selectedInstructorForDetails.experience}+ Years</Badge>
                    </div>
                    <Button className="bg-white text-black hover:bg-gray-100">
                      <Users className="w-4 h-4 mr-2" />
                      Follow Instructor
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setInstructorDetailsStep(1)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setInstructorDetailsStep(3)}
                  >
                    View AI Insights
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: AI Insights */}
            {instructorDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Instructor Insights</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Intelligent instructor recommendations and actionable insights powered by advanced AI analysis to optimize 
                    your learning experience, enhance educational outcomes, and maximize career development with 
                    personalized instructor matching and professional guidance for seamless educational excellence.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Users className="h-6 w-6 text-blue-600" />
                        Teaching Style Match
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Intelligent teaching style compatibility analysis based on your learning preferences, 
                        educational goals, and professional development requirements.
                      </p>
                      <div className="space-y-3">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Learning Style</Badge>
                            <span className="text-black font-semibold text-sm">Perfect Match</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            96% compatibility with your visual-practical learning preferences and career objectives.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-blue-600 text-white text-xs">Enroll Now</Button>
                            <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Preview</Button>
                          </div>
                        </div>
                        
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-green-100 text-green-700 text-xs">Success Rate</Badge>
                            <span className="text-black font-semibold text-sm">High Performance</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Students with similar profiles achieve 94% course completion under this instructor.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-green-600 text-white text-xs">View Stats</Button>
                            <Button size="sm" variant="outline" className="border-green-300 text-green-700 text-xs">Details</Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-green-600" />
                        Career Impact
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Advanced career impact analysis and success prediction based on instructor expertise, 
                        industry connections, and alumni outcomes.
                      </p>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Career Advancement</h5>
                            <p className="text-gray-600 text-xs">Projected outcome impact</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">9.2/10</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Industry Network</h5>
                            <p className="text-gray-600 text-xs">Professional connections</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">8.8/10</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">High</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-green-600 text-white">
                        <Users className="h-4 w-4 mr-2" />
                        Connect with Instructor
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Learn from {selectedInstructorForDetails.name}
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Join {(selectedInstructorForDetails.students / 1000).toFixed(0)}K+ students with {selectedInstructorForDetails.rating}/5 rating from expert {selectedInstructorForDetails.title}.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-blue-600 text-white">{selectedInstructorForDetails.courses} Courses</Badge>
                      <Badge className="bg-green-600 text-white">{selectedInstructorForDetails.experience}+ Years</Badge>
                    </div>
                    <Button className="bg-white text-black hover:bg-gray-100">
                      <Users className="w-4 h-4 mr-2" />
                      Follow Instructor
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setInstructorDetailsStep(2)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => setShowInstructorDetails(false)}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Complete
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}

      {/* Study Recommendation Details Modal */}
      {showStudyRecommendationDetails && selectedRecommendationForDetails && (
        <Dialog open={showStudyRecommendationDetails} onOpenChange={setShowStudyRecommendationDetails}>
          <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <BookOpen className="h-8 w-8 text-black" />
                Study Recommendation Intelligence - Details
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Comprehensive learning recommendation analysis with AI-powered study planning, progress tracking, and personalized optimization for maximum learning efficiency
              </DialogDescription>
            </DialogHeader>

            {/* Step Navigation */}
            <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  studyRecommendationDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  1
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  studyRecommendationDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  2
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  studyRecommendationDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  3
                </div>
              </div>
              <div className="text-sm text-gray-600">
                {studyRecommendationDetailsStep === 1 && "Study Overview"}
                {studyRecommendationDetailsStep === 2 && "Learning Strategy"}
                {studyRecommendationDetailsStep === 3 && "AI Optimization"}
              </div>
            </div>

            {/* Step 1: Study Overview */}
            {studyRecommendationDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <Target className="h-6 w-6 text-black" />
                          Study Focus: {selectedRecommendationForDetails.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-gray-50 rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <Clock className="h-4 w-4 text-black" />
                              <span className="text-black font-semibold text-sm">Time Investment</span>
                            </div>
                            <div className="text-2xl font-bold text-black">{selectedRecommendationForDetails.timeEstimate}</div>
                            <p className="text-gray-600 text-xs">Focused learning session</p>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <Star className="h-4 w-4 text-black" />
                              <span className="text-black font-semibold text-sm">Priority Level</span>
                            </div>
                            <Badge className={`text-sm ${
                              selectedRecommendationForDetails.priority === 'high' ? 'bg-red-100 border border-red-600 text-red-600' :
                              selectedRecommendationForDetails.priority === 'medium' ? 'bg-yellow-100 border border-yellow-600 text-yellow-600' :
                              'bg-gray-100 border border-gray-600 text-gray-600'
                            }`}>
                              {selectedRecommendationForDetails.priority.toUpperCase()}
                            </Badge>
                            <p className="text-gray-600 text-xs mt-1">Learning urgency</p>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <h4 className="text-black font-semibold">Learning Objective</h4>
                          <p className="text-gray-700 leading-relaxed">{selectedRecommendationForDetails.description}</p>
                        </div>

                        <div className="space-y-3">
                          <h4 className="text-black font-semibold">Key Learning Outcomes</h4>
                          <div className="space-y-2">
                            {[
                              "Master core concepts and practical applications",
                              "Develop industry-relevant skills and expertise",
                              "Build portfolio-ready projects and examples",
                              "Gain confidence in professional execution"
                            ].map((outcome, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <span className="text-gray-700 text-sm">{outcome}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="space-y-4">
                    <Card className="bg-blue-50 border-blue-300">
                      <CardHeader>
                        <CardTitle className="text-black text-lg">Study Benefits</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Skill Enhancement</h5>
                            <p className="text-gray-600 text-xs">Professional growth</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">+25%</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">High Impact</Badge>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Career Advancement</h5>
                            <p className="text-gray-600 text-xs">Opportunity creation</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">+18%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Significant</Badge>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Portfolio Value</h5>
                            <p className="text-gray-600 text-xs">Project quality</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">+32%</div>
                            <Badge className="bg-purple-100 text-purple-700 text-xs">Excellent</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-100 border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black text-lg">Difficulty Assessment</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Complexity Level</span>
                            <span className="text-black font-semibold">
                              {selectedRecommendationForDetails.priority === 'high' ? 'Advanced' :
                               selectedRecommendationForDetails.priority === 'medium' ? 'Intermediate' : 'Beginner'}
                            </span>
                          </div>
                          <Progress value={
                            selectedRecommendationForDetails.priority === 'high' ? 85 :
                            selectedRecommendationForDetails.priority === 'medium' ? 65 : 40
                          } className="h-2" />
                          <p className="text-gray-600 text-xs mt-2">
                            Based on your current skill level and learning history
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" disabled>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => setStudyRecommendationDetailsStep(2)}
                  >
                    Next: Learning Strategy
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Learning Strategy */}
            {studyRecommendationDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Brain className="h-6 w-6 text-purple-600" />
                        Personalized Learning Path
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        {[
                          { phase: "Foundation Review", duration: "15 mins", status: "ready" },
                          { phase: "Core Learning", duration: selectedRecommendationForDetails.timeEstimate, status: "active" },
                          { phase: "Practice Application", duration: "30 mins", status: "upcoming" },
                          { phase: "Knowledge Assessment", duration: "10 mins", status: "upcoming" }
                        ].map((phase, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                              phase.status === 'ready' ? 'bg-blue-600 text-white' :
                              phase.status === 'active' ? 'bg-green-600 text-white' :
                              'bg-gray-300 text-gray-600'
                            }`}>
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <h5 className="text-black font-semibold text-sm">{phase.phase}</h5>
                              <p className="text-gray-600 text-xs">Duration: {phase.duration}</p>
                            </div>
                            <Badge className={`text-xs ${
                              phase.status === 'ready' ? 'bg-blue-100 text-blue-700' :
                              phase.status === 'active' ? 'bg-green-100 text-green-700' :
                              'bg-gray-100 text-gray-600'
                            }`}>
                              {phase.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Settings className="h-6 w-6 text-gray-600" />
                        Study Configuration
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black font-medium text-sm">Learning Style</span>
                          <Badge className="bg-blue-100 text-blue-700 text-sm">Visual-Practical</Badge>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black font-medium text-sm">Focus Mode</span>
                          <Badge className="bg-purple-100 text-purple-700 text-sm">Deep Learning</Badge>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-black font-medium text-sm">Break Schedule</span>
                          <Badge className="bg-green-100 text-green-700 text-sm">Optimized</Badge>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h5 className="text-black font-semibold text-sm">Resource Access</h5>
                        <div className="grid grid-cols-2 gap-2">
                          <Button size="sm" variant="outline" className="border-gray-300 text-gray-700 text-xs">
                            <FileText className="h-3 w-3 mr-1" />
                            Materials
                          </Button>
                          <Button size="sm" variant="outline" className="border-gray-300 text-gray-700 text-xs">
                            <Video className="h-3 w-3 mr-1" />
                            Tutorials
                          </Button>
                          <Button size="sm" variant="outline" className="border-gray-300 text-gray-700 text-xs">
                            <Users className="h-3 w-3 mr-1" />
                            Community
                          </Button>
                          <Button size="sm" variant="outline" className="border-gray-300 text-gray-700 text-xs">
                            <MessageCircle className="h-3 w-3 mr-1" />
                            Support
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-yellow-50 border-yellow-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Lightbulb className="h-6 w-6 text-yellow-600" />
                      Smart Study Tips
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <h5 className="text-black font-semibold text-sm">Before You Start</h5>
                        <ul className="space-y-1 text-gray-700 text-sm">
                          <li>• Review prerequisite concepts</li>
                          <li>• Prepare note-taking materials</li>
                          <li>• Set up distraction-free environment</li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <h5 className="text-black font-semibold text-sm">During Study</h5>
                        <ul className="space-y-1 text-gray-700 text-sm">
                          <li>• Take active notes and examples</li>
                          <li>• Practice concepts immediately</li>
                          <li>• Ask questions in community</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStudyRecommendationDetailsStep(1)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => setStudyRecommendationDetailsStep(3)}
                  >
                    Next: AI Optimization
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: AI Optimization */}
            {studyRecommendationDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Zap className="h-6 w-6 text-yellow-600" />
                        AI Learning Optimization
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-700">
                        Advanced AI analysis of your learning patterns, progress tracking, and personalized recommendations 
                        for maximum study efficiency and knowledge retention.
                      </p>
                      
                      <div className="space-y-3">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-green-100 text-green-700 text-xs">Efficiency Score</Badge>
                            <span className="text-black font-semibold text-sm">Optimal Match</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            94% compatibility with your learning style and current skill level progression.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-green-600 text-white text-xs">Start Learning</Button>
                            <Button size="sm" variant="outline" className="border-green-300 text-green-700 text-xs">Schedule</Button>
                          </div>
                        </div>
                        
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Retention Rate</Badge>
                            <span className="text-black font-semibold text-sm">High Performance</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Your learning pattern shows 87% knowledge retention for similar study topics.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-blue-600 text-white text-xs">View Analytics</Button>
                            <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">History</Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-green-600" />
                        Progress Prediction
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        AI-powered success prediction and personalized milestone tracking based on your learning history and preferences.
                      </p>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Completion Probability</h5>
                            <p className="text-gray-600 text-xs">Success likelihood</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">92%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Skill Mastery</h5>
                            <p className="text-gray-600 text-xs">Expected proficiency</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">8.4/10</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Advanced</Badge>
                          </div>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Time to Mastery</h5>
                            <p className="text-gray-600 text-xs">Projected timeline</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">
                              {selectedRecommendationForDetails.priority === 'high' ? '3.2 hrs' :
                               selectedRecommendationForDetails.priority === 'medium' ? '1.8 hrs' : '1.2 hrs'}
                            </div>
                            <Badge className="bg-purple-100 text-purple-700 text-xs">Optimized</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Master: {selectedRecommendationForDetails.title}
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Start your personalized learning journey with AI-optimized study plan and real-time progress tracking.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-green-600 text-white">{selectedRecommendationForDetails.timeEstimate}</Badge>
                      <Badge className="bg-blue-600 text-white">{selectedRecommendationForDetails.priority} Priority</Badge>
                    </div>
                    <Button className="bg-white text-black hover:bg-gray-100">
                      <Play className="w-4 h-4 mr-2" />
                      Begin Study Session
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStudyRecommendationDetailsStep(2)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      setShowStudyRecommendationDetails(false);
                      toast({
                        title: "Study Session Started",
                        description: `Beginning: ${selectedRecommendationForDetails.title}`,
                      });
                    }}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Start Learning
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}

      {/* Certificate Details Modal */}
      {showCertificateDetails && selectedCertificateForDetails && (
        <Dialog open={showCertificateDetails} onOpenChange={setShowCertificateDetails}>
          <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Award className="h-8 w-8 text-black" />
                Certificate Intelligence - Details
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Advanced certificate verification platform with comprehensive credential analysis, blockchain verification, and intelligent certification tracking for professional growth
              </DialogDescription>
            </DialogHeader>

            {/* Step Navigation */}
            <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  certificateDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  1
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  certificateDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  2
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  certificateDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  3
                </div>
              </div>
              <div className="text-right">
                <div className="text-black font-semibold">
                  {certificateDetailsStep === 1 && "Certificate Overview"}
                  {certificateDetailsStep === 2 && "Verification & Analytics"}
                  {certificateDetailsStep === 3 && "AI Career Insights"}
                </div>
                <div className="text-gray-600 text-sm">Step {certificateDetailsStep} of 3</div>
              </div>
            </div>

            {/* Step 1: Certificate Overview */}
            {certificateDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Certificate Intelligence Platform</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Advanced certificate verification system providing comprehensive credential analysis, 
                    blockchain verification technology, intelligent certification tracking, and sophisticated 
                    professional validation with real-time verification monitoring and enhanced career intelligence.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">1,842</h4>
                      <p className="text-gray-600 text-sm">Certificates Verified Daily</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">99.7%</h4>
                      <p className="text-gray-600 text-sm">Verification Accuracy</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Globe className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">47K</h4>
                      <p className="text-gray-600 text-sm">Global Employers</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Award className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">284</h4>
                      <p className="text-gray-600 text-sm">Industry Partners</p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6">
                    <h4 className="text-black font-bold text-lg mb-4">Certificate Details: {selectedCertificateForDetails.title}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600 font-medium">Instructor</span>
                          <span className="text-black font-semibold">{selectedCertificateForDetails.instructor}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600 font-medium">Grade</span>
                          <Badge className="bg-green-100 border border-green-600 text-green-600">{selectedCertificateForDetails.grade}</Badge>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600 font-medium">Completion Date</span>
                          <span className="text-black font-semibold">{selectedCertificateForDetails.completedDate}</span>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600 font-medium">Credential ID</span>
                          <span className="text-black font-mono text-sm">{selectedCertificateForDetails.credentialId}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600 font-medium">Verification Status</span>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-green-600 font-semibold">Verified</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600 font-medium">Skills Count</span>
                          <span className="text-black font-semibold">{selectedCertificateForDetails.skills.length} Skills</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-end">
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setCertificateDetailsStep(2)}
                  >
                    View Verification Analytics
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Verification & Analytics */}
            {certificateDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Advanced Verification & Analytics System</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Sophisticated verification analytics featuring blockchain authentication, 
                    comprehensive credential tracking, professional validation metrics, and advanced 
                    certificate intelligence with real-time verification processing and sophisticated authenticity analysis.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Shield className="h-5 w-5 mr-2 text-blue-600" />
                        Blockchain Verification
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Blockchain Hash</h5>
                            <p className="text-gray-600 text-xs">Immutable verification</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-mono text-xs">0x7f8a...c3d2</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Verified</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Verification Score</h5>
                            <p className="text-gray-600 text-xs">Authenticity rating</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">98.7%</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Authentic</Badge>
                          </div>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Institution Rating</h5>
                            <p className="text-gray-600 text-xs">Accreditation level</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">9.2/10</div>
                            <Badge className="bg-purple-100 text-purple-700 text-xs">Premium</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                        Market Value Analytics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Market Demand</h5>
                            <p className="text-gray-600 text-xs">Industry relevance</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">High</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">+23% This Year</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Salary Impact</h5>
                            <p className="text-gray-600 text-xs">Average increase</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">+18%</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Above Average</Badge>
                          </div>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Hiring Interest</h5>
                            <p className="text-gray-600 text-xs">Employer demand</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">2,847</div>
                            <Badge className="bg-yellow-100 text-yellow-700 text-xs">Seeking This Skill</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <Brain className="h-5 w-5 mr-2 text-purple-600" />
                      Skills Mastery Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {selectedCertificateForDetails.skills.map((skill: string, index: number) => (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <h5 className="text-black font-semibold text-sm mb-2">{skill}</h5>
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-600">Proficiency</span>
                              <span className="text-black font-semibold">{88 + index * 3}%</span>
                            </div>
                            <Progress value={88 + index * 3} className="h-2" />
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-600">Market Value</span>
                              <Badge className="bg-green-100 text-green-700 text-xs">High</Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setCertificateDetailsStep(1)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setCertificateDetailsStep(3)}
                  >
                    View AI Career Insights
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: AI Career Insights */}
            {certificateDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Career Intelligence</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Advanced career intelligence system providing personalized career recommendations, 
                    AI-powered opportunity analysis, comprehensive growth predictions, and sophisticated 
                    professional pathway optimization with real-time career processing and intelligent market insights.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Target className="h-5 w-5 mr-2 text-blue-600" />
                        Career Opportunities
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        {[
                          { role: 'Senior Fashion Designer', match: '94%', salary: '$85K-$120K' },
                          { role: 'Brand Creative Director', match: '87%', salary: '$95K-$140K' },
                          { role: 'Fashion Consultant', match: '91%', salary: '$70K-$95K' }
                        ].map((opportunity, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex justify-between items-start mb-2">
                              <h5 className="text-black font-semibold text-sm">{opportunity.role}</h5>
                              <Badge className="bg-green-100 text-green-700 text-xs">{opportunity.match} Match</Badge>
                            </div>
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-600">Salary Range</span>
                              <span className="text-black font-semibold">{opportunity.salary}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                        Growth Predictions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Career Advancement</h5>
                            <p className="text-gray-600 text-xs">Next level timeline</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">12-18 months</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">On Track</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Skill Demand</h5>
                            <p className="text-gray-600 text-xs">Market growth</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">+31%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Growing</Badge>
                          </div>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Industry Impact</h5>
                            <p className="text-gray-600 text-xs">Career influence</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">High</div>
                            <Badge className="bg-purple-100 text-purple-700 text-xs">Industry Leader</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Leverage Your Certificate: {selectedCertificateForDetails.title}
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Your certificate shows 98.7% verification accuracy and opens doors to high-demand fashion careers with +18% salary impact.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-green-600 text-white">98.7% Verified</Badge>
                      <Badge className="bg-blue-600 text-white">+18% Salary Impact</Badge>
                    </div>
                    <Button className="bg-white text-black hover:bg-gray-100">
                      <Download className="w-4 h-4 mr-2" />
                      Download Certificate
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setCertificateDetailsStep(2)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      setShowCertificateDetails(false);
                      toast({
                        title: "Certificate Downloaded",
                        description: `${selectedCertificateForDetails.title} certificate ready for professional use`,
                      });
                    }}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Download & Share
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}

      {/* Certificate Sharing Details Modal */}
      {showCertificateSharingDetails && selectedCertificateForSharing && (
        <Dialog open={showCertificateSharingDetails} onOpenChange={setShowCertificateSharingDetails}>
          <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Share className="h-8 w-8 text-black" />
                Certificate Sharing Intelligence - Details
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Advanced certificate sharing platform with comprehensive social analytics, professional networking optimization, and intelligent sharing strategy for maximum career impact
              </DialogDescription>
            </DialogHeader>

            {/* Step Navigation */}
            <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  certificateSharingDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  1
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  certificateSharingDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  2
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  certificateSharingDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  3
                </div>
              </div>
              <div className="text-right">
                <div className="text-black font-semibold">
                  {certificateSharingDetailsStep === 1 && "Sharing Overview"}
                  {certificateSharingDetailsStep === 2 && "Social Analytics"}
                  {certificateSharingDetailsStep === 3 && "AI Networking Insights"}
                </div>
                <div className="text-gray-600 text-sm">Step {certificateSharingDetailsStep} of 3</div>
              </div>
            </div>

            {/* Step 1: Sharing Overview */}
            {certificateSharingDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Certificate Sharing Intelligence Platform</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Advanced certificate sharing system providing comprehensive social analytics, 
                    professional networking optimization, intelligent sharing strategy development, and sophisticated 
                    career impact analysis with real-time sharing monitoring and enhanced professional visibility.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Share className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">2,347</h4>
                      <p className="text-gray-600 text-sm">Certificates Shared Daily</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">94.2%</h4>
                      <p className="text-gray-600 text-sm">Engagement Rate</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">127K</h4>
                      <p className="text-gray-600 text-sm">Professional Network</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Briefcase className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">1,892</h4>
                      <p className="text-gray-600 text-sm">Career Opportunities</p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6">
                    <h4 className="text-black font-bold text-lg mb-4">Certificate Sharing Strategy: {selectedCertificateForSharing.title}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600 font-medium">Optimal Platforms</span>
                          <div className="flex gap-2">
                            <Badge className="bg-blue-100 text-blue-700 text-xs">LinkedIn</Badge>
                            <Badge className="bg-green-100 text-green-700 text-xs">Portfolio</Badge>
                          </div>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600 font-medium">Best Time to Share</span>
                          <span className="text-black font-semibold">2:00 PM - 4:00 PM</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600 font-medium">Target Audience</span>
                          <span className="text-black font-semibold">Fashion Industry</span>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600 font-medium">Predicted Reach</span>
                          <span className="text-black font-semibold">3.2K+ Views</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600 font-medium">Engagement Score</span>
                          <Badge className="bg-green-100 border border-green-600 text-green-600">Excellent</Badge>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600 font-medium">Career Impact</span>
                          <Badge className="bg-purple-100 border border-purple-600 text-purple-600">High</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-end">
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setCertificateSharingDetailsStep(2)}
                  >
                    View Social Analytics
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Social Analytics */}
            {certificateSharingDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Advanced Social Analytics System</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Sophisticated social analytics featuring engagement optimization, 
                    comprehensive audience analysis, professional visibility metrics, and advanced 
                    sharing intelligence with real-time performance tracking and sophisticated social impact analysis.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <BarChart className="h-5 w-5 mr-2 text-blue-600" />
                        Engagement Analytics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Views Prediction</h5>
                            <p className="text-gray-600 text-xs">Expected reach</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">3,247</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">+23% boost</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Engagement Rate</h5>
                            <p className="text-gray-600 text-xs">Interaction likelihood</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">94.2%</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Excellent</Badge>
                          </div>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Professional Impact</h5>
                            <p className="text-gray-600 text-xs">Career visibility</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">8.7/10</div>
                            <Badge className="bg-purple-100 text-purple-700 text-xs">High Impact</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Users className="h-5 w-5 mr-2 text-green-600" />
                        Audience Intelligence
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Target Audience</h5>
                            <p className="text-gray-600 text-xs">Primary viewers</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">Fashion Pros</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">87% Match</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Network Reach</h5>
                            <p className="text-gray-600 text-xs">Professional connections</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">12.4K</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Expanding</Badge>
                          </div>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Industry Influence</h5>
                            <p className="text-gray-600 text-xs">Sector recognition</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">Expert Level</div>
                            <Badge className="bg-yellow-100 text-yellow-700 text-xs">Top 15%</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <Share className="h-5 w-5 mr-2 text-purple-600" />
                      Platform Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { platform: 'LinkedIn', score: '94%', audience: '4.2K Fashion Professionals' },
                        { platform: 'Portfolio Site', score: '89%', audience: '2.8K Potential Clients' },
                        { platform: 'Instagram', score: '76%', audience: '8.9K Creative Community' }
                      ].map((platform, index) => (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <h5 className="text-black font-semibold text-sm mb-2">{platform.platform}</h5>
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-600">Optimization Score</span>
                              <span className="text-black font-semibold">{platform.score}</span>
                            </div>
                            <Progress value={parseInt(platform.score)} className="h-2" />
                            <div className="text-xs text-gray-600">{platform.audience}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setCertificateSharingDetailsStep(1)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setCertificateSharingDetailsStep(3)}
                  >
                    View AI Networking Insights
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: AI Networking Insights */}
            {certificateSharingDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Networking Intelligence</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Advanced networking intelligence system providing personalized connection recommendations, 
                    AI-powered relationship building, comprehensive networking strategies, and sophisticated 
                    professional growth optimization with real-time networking processing and intelligent career expansion.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Brain className="h-5 w-5 mr-2 text-blue-600" />
                        Smart Connections
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        {[
                          { name: 'Sarah Chen', role: 'Fashion Brand Director', match: '96%', company: 'Luxury Fashion Co.' },
                          { name: 'Marcus Rivera', role: 'Creative Director', match: '91%', company: 'Designer Studio' },
                          { name: 'Emily Watson', role: 'Fashion Consultant', match: '88%', company: 'Style Experts' }
                        ].map((connection, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h5 className="text-black font-semibold text-sm">{connection.name}</h5>
                                <p className="text-gray-600 text-xs">{connection.role} at {connection.company}</p>
                              </div>
                              <Badge className="bg-green-100 text-green-700 text-xs">{connection.match} Match</Badge>
                            </div>
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-600">Connection Value</span>
                              <span className="text-black font-semibold">High Impact</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Briefcase className="h-5 w-5 mr-2 text-green-600" />
                        Career Growth
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Networking Score</h5>
                            <p className="text-gray-600 text-xs">Professional visibility</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">8.9/10</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Expert Level</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Opportunity Index</h5>
                            <p className="text-gray-600 text-xs">Career advancement</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">+247%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                          </div>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Industry Recognition</h5>
                            <p className="text-gray-600 text-xs">Professional status</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">Rising Star</div>
                            <Badge className="bg-purple-100 text-purple-700 text-xs">Top 10%</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Share Your Achievement: {selectedCertificateForSharing.title}
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Your certificate sharing strategy shows 94.2% engagement rate and opens doors to 1,892 career opportunities with expert-level networking impact.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-green-600 text-white">94.2% Engagement</Badge>
                      <Badge className="bg-blue-600 text-white">3.2K+ Reach</Badge>
                    </div>
                    <Button className="bg-white text-black hover:bg-gray-100">
                      <Share className="w-4 h-4 mr-2" />
                      Share Certificate
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setCertificateSharingDetailsStep(2)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      setShowCertificateSharingDetails(false);
                      toast({
                        title: "Certificate Shared Successfully",
                        description: `${selectedCertificateForSharing.title} shared across professional networks`,
                      });
                    }}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Share Now
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}

      {/* Data Export Details Modal */}
      {showDataExportDetails && (
        <Dialog open={showDataExportDetails} onOpenChange={setShowDataExportDetails}>
          <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Download className="h-8 w-8 text-black" />
                Data Export Intelligence - Details
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Advanced data export platform with comprehensive privacy tracking, export analytics, and intelligent data management for secure educational data handling
              </DialogDescription>
            </DialogHeader>

            {/* Step Navigation */}
            <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  dataExportDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  1
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  dataExportDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  2
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  dataExportDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  3
                </div>
              </div>
              <div className="text-right">
                <div className="text-black font-semibold">
                  {dataExportDetailsStep === 1 && "Export Overview"}
                  {dataExportDetailsStep === 2 && "Privacy & Security"}
                  {dataExportDetailsStep === 3 && "AI Data Management"}
                </div>
                <div className="text-gray-600 text-sm">Step {dataExportDetailsStep} of 3</div>
              </div>
            </div>

            {/* Step 1: Export Overview */}
            {dataExportDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Data Export Intelligence</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Advanced data export platform providing comprehensive learning analytics, 
                    privacy-focused export capabilities, and intelligent data management with secure 
                    educational data processing and sophisticated privacy protection for complete educational data intelligence.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Download className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">3,247</h4>
                      <p className="text-gray-600 text-sm">Data Exports Daily</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">99.8%</h4>
                      <p className="text-gray-600 text-sm">Privacy Score</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Clock className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">4.2min</h4>
                      <p className="text-gray-600 text-sm">Avg Export Time</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Database className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">847GB</h4>
                      <p className="text-gray-600 text-sm">Data Exported Today</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex justify-end">
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setDataExportDetailsStep(2)}
                  >
                    View Privacy & Security
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Privacy & Security */}
            {dataExportDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Advanced Privacy & Security System</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Sophisticated privacy protection capabilities featuring intelligent data encryption, 
                    comprehensive security monitoring, secure export processing, and advanced 
                    privacy management system with real-time security tracking and sophisticated data protection intelligence.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Shield className="h-6 w-6 text-green-600" />
                        Privacy Protection
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Data Encryption</h5>
                            <p className="text-gray-600 text-xs">AES-256 encryption</p>
                          </div>
                          <Badge className="bg-green-100 text-green-700">Active</Badge>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">GDPR Compliance</h5>
                            <p className="text-gray-600 text-xs">EU data protection</p>
                          </div>
                          <Badge className="bg-green-100 text-green-700">Verified</Badge>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Secure Transfer</h5>
                            <p className="text-gray-600 text-xs">TLS 1.3 protocol</p>
                          </div>
                          <Badge className="bg-green-100 text-green-700">Protected</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Database className="h-6 w-6 text-blue-600" />
                        Export Analytics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Data Volume</h5>
                            <p className="text-gray-600 text-xs">Learning progress & certificates</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">247MB</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Ready</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Export Format</h5>
                            <p className="text-gray-600 text-xs">JSON, CSV, PDF formats</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">3 Types</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Available</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Delivery Time</h5>
                            <p className="text-gray-600 text-xs">Email delivery estimate</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">4.2min</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Fast</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setDataExportDetailsStep(1)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setDataExportDetailsStep(3)}
                  >
                    View AI Data Management
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: AI Data Management */}
            {dataExportDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Data Management</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Intelligent data management recommendations and actionable insights powered by advanced AI analysis to optimize 
                    your educational data, enhance export quality, and maximize data utility with 
                    personalized data insights and professional guidance for comprehensive data excellence.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Download className="h-6 w-6 text-blue-600" />
                        Smart Export Optimization
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Intelligent export optimization recommendations based on comprehensive data analysis, 
                        privacy assessment, and professional educational data management standards.
                      </p>
                      <div className="space-y-3">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Data</Badge>
                            <span className="text-black font-semibold text-sm">Export Enhancement</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Optimize 24 data categories to improve export quality and privacy protection by 98%.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                            <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                          </div>
                        </div>
                        
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-green-100 text-green-700 text-xs">Privacy</Badge>
                            <span className="text-black font-semibold text-sm">Security Enhancement</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Apply 16 privacy improvements to boost data security and export compliance.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-green-600 text-white text-xs">Apply All</Button>
                            <Button size="sm" variant="outline" className="border-green-300 text-green-700 text-xs">Review</Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-green-600" />
                        Export Performance
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Advanced export performance optimization recommendations to enhance data quality, 
                        privacy protection, and overall data management metrics.
                      </p>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Privacy Score</h5>
                            <p className="text-gray-600 text-xs">Target: 95%+ privacy score</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">99.8%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Export Quality</h5>
                            <p className="text-gray-600 text-xs">Optimize for data completeness</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">9.7/10</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Premium</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Data Utility</h5>
                            <p className="text-gray-600 text-xs">Professional data usability</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">96.4%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Expert</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Export Your Learning Data with Advanced Privacy Protection?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Your data export shows 99.8% privacy score and comprehensive educational analytics with expert-level data protection.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-green-600 text-white">99.8% Privacy</Badge>
                      <Badge className="bg-blue-600 text-white">247MB Ready</Badge>
                    </div>
                    <Button className="bg-white text-black hover:bg-gray-100">
                      <Download className="w-4 h-4 mr-2" />
                      Start Export
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setDataExportDetailsStep(2)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      setShowDataExportDetails(false);
                      toast({
                        title: "Data Export Started",
                        description: "Your learning data export will be sent to your email within 4 minutes with 99.8% privacy protection.",
                      });
                    }}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Export Now
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}

      {/* Progress Reset Details Modal */}
      {showProgressResetDetails && (
        <Dialog open={showProgressResetDetails} onOpenChange={setShowProgressResetDetails}>
          <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Trash2 className="h-8 w-8 text-black" />
                Progress Reset Intelligence - Details
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Advanced progress reset platform with comprehensive data impact analysis, reset analytics, and intelligent progress management for secure educational data handling
              </DialogDescription>
            </DialogHeader>

            {/* Step Navigation */}
            <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  progressResetDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  1
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  progressResetDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  2
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  progressResetDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  3
                </div>
              </div>
              <div className="text-right">
                <div className="text-black font-semibold">
                  {progressResetDetailsStep === 1 && "Reset Overview"}
                  {progressResetDetailsStep === 2 && "Data Impact Analysis"}
                  {progressResetDetailsStep === 3 && "AI Reset Management"}
                </div>
                <div className="text-gray-600 text-sm">Step {progressResetDetailsStep} of 3</div>
              </div>
            </div>

            {/* Step 1: Reset Overview */}
            {progressResetDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Progress Reset Intelligence</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Advanced progress reset platform providing comprehensive data impact analysis, 
                    intelligent reset capabilities, and secure progress management with comprehensive 
                    educational data protection and sophisticated reset intelligence for complete learning data management.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Trash2 className="h-12 w-12 text-red-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">847</h4>
                      <p className="text-gray-600 text-sm">Resets Processed Daily</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">99.9%</h4>
                      <p className="text-gray-600 text-sm">Data Safety Score</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Clock className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">1.2sec</h4>
                      <p className="text-gray-600 text-sm">Avg Reset Time</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Database className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">72.4MB</h4>
                      <p className="text-gray-600 text-sm">Your Progress Data</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <h4 className="font-bold text-red-800 mb-3 flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    Important: Progress Reset Impact Assessment
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <h5 className="font-semibold text-red-700 mb-2">Data to be Reset:</h5>
                      <ul className="space-y-1 text-red-600">
                        <li>• 24 completed courses</li>
                        <li>• 147 learning activities</li>
                        <li>• 8 certificates earned</li>
                        <li>• 342 hours study time</li>
                        <li>• Achievement badges</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-semibold text-red-700 mb-2">Data Preserved:</h5>
                      <ul className="space-y-1 text-green-600">
                        <li>• Account information</li>
                        <li>• Payment history</li>
                        <li>• Course enrollments</li>
                        <li>• Settings preferences</li>
                        <li>• Social connections</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setProgressResetDetailsStep(2)}
                  >
                    View Data Impact Analysis
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Data Impact Analysis */}
            {progressResetDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Advanced Data Impact Analysis</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Sophisticated data impact assessment featuring intelligent progress analysis, 
                    comprehensive reset implications, secure data processing, and advanced 
                    impact management system with real-time progress tracking and sophisticated data impact intelligence.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-red-600" />
                        Progress Impact Assessment
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Learning Progress</h5>
                            <p className="text-gray-600 text-xs">342 hours completed</p>
                          </div>
                          <div className="text-right">
                            <div className="text-red-600 font-bold text-sm">Will Reset</div>
                            <Badge className="bg-red-100 text-red-700 text-xs">High Impact</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Certificates</h5>
                            <p className="text-gray-600 text-xs">8 verified certificates</p>
                          </div>
                          <div className="text-right">
                            <div className="text-red-600 font-bold text-sm">Will Reset</div>
                            <Badge className="bg-red-100 text-red-700 text-xs">Critical</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Account Data</h5>
                            <p className="text-gray-600 text-xs">Profile & settings</p>
                          </div>
                          <div className="text-right">
                            <div className="text-green-600 font-bold text-sm">Preserved</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Safe</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Clock className="h-6 w-6 text-blue-600" />
                        Recovery Timeline
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Restart Time</h5>
                            <p className="text-gray-600 text-xs">From beginner level</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">~280 hrs</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Estimate</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Skill Recovery</h5>
                            <p className="text-gray-600 text-xs">To current level</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">6-8 months</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Intensive</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Reset Process</h5>
                            <p className="text-gray-600 text-xs">Complete data removal</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">1.2sec</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Instant</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setProgressResetDetailsStep(1)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setProgressResetDetailsStep(3)}
                  >
                    View AI Reset Management
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: AI Reset Management */}
            {progressResetDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Reset Management</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Intelligent reset management recommendations and actionable insights powered by advanced AI analysis to optimize 
                    your reset decision, assess data impact, and provide professional guidance with 
                    personalized reset insights and comprehensive data protection for informed reset decisions.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Brain className="h-6 w-6 text-purple-600" />
                        Smart Reset Recommendations
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Intelligent reset recommendations based on comprehensive progress analysis, 
                        learning patterns, and professional educational reset management standards.
                      </p>
                      <div className="space-y-3">
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-yellow-100 text-yellow-700 text-xs">Alternative</Badge>
                            <span className="text-black font-semibold text-sm">Selective Reset</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Reset only specific courses while preserving certificates and core progress data.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-yellow-600 text-white text-xs">Explore Option</Button>
                            <Button size="sm" variant="outline" className="border-yellow-300 text-yellow-700 text-xs">Learn More</Button>
                          </div>
                        </div>
                        
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Backup</Badge>
                            <span className="text-black font-semibold text-sm">Progress Backup</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Create complete data backup before reset for potential future restoration.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-blue-600 text-white text-xs">Create Backup</Button>
                            <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Download</Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Shield className="h-6 w-6 text-green-600" />
                        Reset Safety Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Advanced reset safety assessment with comprehensive data protection analysis, 
                        risk evaluation, and security impact metrics.
                      </p>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Data Safety</h5>
                            <p className="text-gray-600 text-xs">Account protection level</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">99.9%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Maximum</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Recovery Risk</h5>
                            <p className="text-gray-600 text-xs">Data restoration possibility</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">None</div>
                            <Badge className="bg-red-100 text-red-700 text-xs">Irreversible</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Reset Confidence</h5>
                            <p className="text-gray-600 text-xs">System reliability score</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">99.9%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Reliable</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-red-600 text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-2 text-yellow-400" />
                    Final Confirmation: Reset All Learning Progress?
                  </h4>
                  <p className="text-gray-200 mb-4">
                    This action will permanently delete 342 hours of progress, 8 certificates, and 24 completed courses. This cannot be undone.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-red-800 text-white">High Impact</Badge>
                      <Badge className="bg-yellow-600 text-white">Irreversible</Badge>
                    </div>
                    <Button className="bg-white text-red-600 hover:bg-gray-100 font-semibold">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Confirm Reset
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setProgressResetDetailsStep(2)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      setShowProgressResetDetails(false);
                      toast({
                        title: "Progress Reset Cancelled",
                        description: "Your learning progress and certificates remain safe and intact.",
                      });
                    }}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Cancel Reset
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}

      {/* Account Deletion Details Modal */}
      {showAccountDeletionDetails && (
        <Dialog open={showAccountDeletionDetails} onOpenChange={setShowAccountDeletionDetails}>
          <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <AlertTriangle className="h-8 w-8 text-red-600" />
                Account Deletion Intelligence - Details
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Advanced account deletion platform with comprehensive data impact analysis, deletion analytics, and intelligent account management for secure data handling
              </DialogDescription>
            </DialogHeader>

            {/* Step Navigation */}
            <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  accountDeletionDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  1
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  accountDeletionDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  2
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  accountDeletionDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  3
                </div>
              </div>
              <div className="text-right">
                <div className="text-black font-semibold">
                  {accountDeletionDetailsStep === 1 && "Deletion Overview"}
                  {accountDeletionDetailsStep === 2 && "Data Impact Analysis"}
                  {accountDeletionDetailsStep === 3 && "AI Account Management"}
                </div>
                <div className="text-gray-600 text-sm">Step {accountDeletionDetailsStep} of 3</div>
              </div>
            </div>

            {/* Step 1: Deletion Overview */}
            {accountDeletionDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Account Deletion Intelligence</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Advanced account deletion platform providing comprehensive data impact analysis, 
                    intelligent deletion capabilities, and secure account management with comprehensive 
                    data protection and sophisticated deletion intelligence for complete account data management.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <AlertTriangle className="h-12 w-12 text-red-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">127</h4>
                      <p className="text-gray-600 text-sm">Deletions Processed Daily</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">100%</h4>
                      <p className="text-gray-600 text-sm">GDPR Compliance</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Clock className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">24hrs</h4>
                      <p className="text-gray-600 text-sm">Processing Time</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Database className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">187MB</h4>
                      <p className="text-gray-600 text-sm">Your Account Data</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <h4 className="font-bold text-red-800 mb-3 flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    Critical: Account Deletion Impact Assessment
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <h5 className="font-semibold text-red-700 mb-2">Data to be Permanently Deleted:</h5>
                      <ul className="space-y-1 text-red-600">
                        <li>• Complete learning history (342 hours)</li>
                        <li>• 8 certificates and achievements</li>
                        <li>• 24 completed courses</li>
                        <li>• Payment and billing history</li>
                        <li>• Profile and account settings</li>
                        <li>• Social connections and messages</li>
                        <li>• Subscription and premium features</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-semibold text-red-700 mb-2">Legal Requirements:</h5>
                      <ul className="space-y-1 text-orange-600">
                        <li>• 24-hour processing period</li>
                        <li>• GDPR Article 17 compliance</li>
                        <li>• Irreversible deletion</li>
                        <li>• Support ticket required</li>
                        <li>• Identity verification needed</li>
                        <li>• Final confirmation email</li>
                        <li>• No data recovery possible</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setAccountDeletionDetailsStep(2)}
                  >
                    View Data Impact Analysis
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Data Impact Analysis */}
            {accountDeletionDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Advanced Data Impact Analysis</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Sophisticated data impact assessment featuring intelligent account analysis, 
                    comprehensive deletion implications, secure data processing, and advanced 
                    impact management system with real-time account tracking and sophisticated data impact intelligence.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-red-600" />
                        Account Value Assessment
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Learning Investment</h5>
                            <p className="text-gray-600 text-xs">$2,847 in courses & certifications</p>
                          </div>
                          <div className="text-right">
                            <div className="text-red-600 font-bold text-sm">Will Lose</div>
                            <Badge className="bg-red-100 text-red-700 text-xs">High Value</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Professional Network</h5>
                            <p className="text-gray-600 text-xs">247 connections & collaborations</p>
                          </div>
                          <div className="text-right">
                            <div className="text-red-600 font-bold text-sm">Will Lose</div>
                            <Badge className="bg-red-100 text-red-700 text-xs">Critical</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Career Progress</h5>
                            <p className="text-gray-600 text-xs">2 years of skill development</p>
                          </div>
                          <div className="text-right">
                            <div className="text-red-600 font-bold text-sm">Will Lose</div>
                            <Badge className="bg-red-100 text-red-700 text-xs">Irreversible</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Clock className="h-6 w-6 text-blue-600" />
                        Deletion Process Timeline
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Support Verification</h5>
                            <p className="text-gray-600 text-xs">Identity confirmation required</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">1-2 hrs</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Manual</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Data Processing</h5>
                            <p className="text-gray-600 text-xs">Complete account removal</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">24 hours</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Automated</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Final Confirmation</h5>
                            <p className="text-gray-600 text-xs">Deletion complete email</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">48 hours</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Notification</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setAccountDeletionDetailsStep(1)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setAccountDeletionDetailsStep(3)}
                  >
                    View AI Account Management
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: AI Account Management */}
            {accountDeletionDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Account Management</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Intelligent account management recommendations and actionable insights powered by advanced AI analysis to optimize 
                    your deletion decision, assess account value, and provide professional guidance with 
                    personalized account insights and comprehensive data protection for informed account decisions.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Brain className="h-6 w-6 text-purple-600" />
                        Smart Account Alternatives
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Intelligent account alternatives based on comprehensive usage analysis, 
                        learning patterns, and professional educational account management standards.
                      </p>
                      <div className="space-y-3">
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-yellow-100 text-yellow-700 text-xs">Alternative</Badge>
                            <span className="text-black font-semibold text-sm">Account Suspension</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Temporarily deactivate account while preserving all data and progress for future reactivation.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-yellow-600 text-white text-xs">Suspend Account</Button>
                            <Button size="sm" variant="outline" className="border-yellow-300 text-yellow-700 text-xs">Learn More</Button>
                          </div>
                        </div>
                        
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Privacy</Badge>
                            <span className="text-black font-semibold text-sm">Data Minimization</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Remove personal information while keeping learning progress and certificates anonymous.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-blue-600 text-white text-xs">Minimize Data</Button>
                            <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Shield className="h-6 w-6 text-green-600" />
                        Deletion Safety Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Advanced deletion safety assessment with comprehensive data protection analysis, 
                        risk evaluation, and legal compliance metrics.
                      </p>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Legal Compliance</h5>
                            <p className="text-gray-600 text-xs">GDPR Article 17 adherence</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">100%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Compliant</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Recovery Possibility</h5>
                            <p className="text-gray-600 text-xs">Data restoration potential</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">0%</div>
                            <Badge className="bg-red-100 text-red-700 text-xs">Irreversible</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Process Security</h5>
                            <p className="text-gray-600 text-xs">Deletion security score</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">100%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Secure</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-red-600 text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-2 text-yellow-400" />
                    Final Warning: Permanent Account Deletion
                  </h4>
                  <p className="text-gray-200 mb-4">
                    This action will permanently delete your entire account including $2,847 in learning investments, 247 professional connections, and 2 years of career progress. This cannot be undone.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-red-800 text-white">Irreversible</Badge>
                      <Badge className="bg-yellow-600 text-white">Support Required</Badge>
                    </div>
                    <Button 
                      className="bg-white text-red-600 hover:bg-gray-100 font-semibold"
                      onClick={() => {
                        toast({
                          title: "Support Contact Required",
                          description: "Please contact our support team to proceed with account deletion. This ensures proper verification and compliance.",
                          variant: "destructive"
                        });
                      }}
                    >
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      Contact Support
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setAccountDeletionDetailsStep(2)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      setShowAccountDeletionDetails(false);
                      toast({
                        title: "Account Deletion Cancelled",
                        description: "Your account and all data remain safe and intact. Consider alternatives like account suspension.",
                      });
                    }}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Cancel Deletion
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}

      {/* Course Category Details Modal */}
      {showCourseCategoryDetails && selectedCategoryForDetails && (
        <Dialog open={showCourseCategoryDetails} onOpenChange={setShowCourseCategoryDetails}>
          <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <selectedCategoryForDetails.icon className="h-8 w-8 text-black" />
                {selectedCategoryForDetails.name} Category Intelligence - Details
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Advanced course category platform with comprehensive learning analytics, category insights, and intelligent course recommendations for optimal educational growth
              </DialogDescription>
            </DialogHeader>

            {/* Step Navigation */}
            <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  courseCategoryDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  1
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  courseCategoryDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  2
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  courseCategoryDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  3
                </div>
              </div>
              <div className="text-right">
                <div className="text-black font-semibold">
                  {courseCategoryDetailsStep === 1 && "Category Overview"}
                  {courseCategoryDetailsStep === 2 && "Learning Analytics"}
                  {courseCategoryDetailsStep === 3 && "AI Recommendations"}
                </div>
                <div className="text-gray-600 text-sm">Step {courseCategoryDetailsStep} of 3</div>
              </div>
            </div>

            {/* Step 1: Category Overview */}
            {courseCategoryDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">{selectedCategoryForDetails.name} Category Intelligence</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Advanced {selectedCategoryForDetails.name.toLowerCase()} category platform providing comprehensive learning analytics, 
                    intelligent course recommendations, and sophisticated educational optimization with real-time 
                    progress monitoring and advanced category insights for maximum learning excellence.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{selectedCategoryForDetails.courseCount}</h4>
                      <p className="text-gray-600 text-sm">Available Courses</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Star className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{selectedCategoryForDetails.avgRating}</h4>
                      <p className="text-gray-600 text-sm">Average Rating</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Users className="h-12 w-12 text-green-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">2.4K</h4>
                      <p className="text-gray-600 text-sm">Active Students</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Clock className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">127h</h4>
                      <p className="text-gray-600 text-sm">Total Content</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h4 className="font-bold text-blue-800 mb-3 flex items-center">
                    <Brain className="w-5 h-5 mr-2" />
                    {selectedCategoryForDetails.name} Category Insights
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <h5 className="font-semibold text-blue-700 mb-2">Popular Skills in {selectedCategoryForDetails.name}:</h5>
                      <ul className="space-y-1 text-blue-600">
                        <li>• Creative thinking and innovation</li>
                        <li>• Technical skill development</li>
                        <li>• Industry-specific expertise</li>
                        <li>• Professional portfolio building</li>
                        <li>• Career advancement strategies</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-semibold text-blue-700 mb-2">Career Opportunities:</h5>
                      <ul className="space-y-1 text-green-600">
                        <li>• Entry-level positions: $45K-65K</li>
                        <li>• Mid-level roles: $65K-95K</li>
                        <li>• Senior positions: $95K-150K</li>
                        <li>• Leadership roles: $150K+</li>
                        <li>• Freelance opportunities available</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setCourseCategoryDetailsStep(2)}
                  >
                    View Learning Analytics
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Learning Analytics */}
            {courseCategoryDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Advanced {selectedCategoryForDetails.name} Learning Analytics</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Sophisticated learning analytics featuring intelligent category performance analysis, 
                    comprehensive progress tracking, advanced skill mapping, and intelligent 
                    learning optimization with real-time category insights and sophisticated educational intelligence.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-green-600" />
                        Category Performance Metrics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Completion Rate</h5>
                            <p className="text-gray-600 text-xs">Student success rate</p>
                          </div>
                          <div className="text-right">
                            <div className="text-green-600 font-bold text-sm">91.7%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Skill Mastery</h5>
                            <p className="text-gray-600 text-xs">Average skill proficiency</p>
                          </div>
                          <div className="text-right">
                            <div className="text-blue-600 font-bold text-sm">94.2%</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Outstanding</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Student Satisfaction</h5>
                            <p className="text-gray-600 text-xs">Average course rating</p>
                          </div>
                          <div className="text-right">
                            <div className="text-purple-600 font-bold text-sm">{selectedCategoryForDetails.avgRating}/5.0</div>
                            <Badge className="bg-purple-100 text-purple-700 text-xs">Premium</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Clock className="h-6 w-6 text-orange-600" />
                        Learning Time Analytics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Average Study Time</h5>
                            <p className="text-gray-600 text-xs">Per course completion</p>
                          </div>
                          <div className="text-right">
                            <div className="text-orange-600 font-bold text-sm">3.7 hours</div>
                            <Badge className="bg-orange-100 text-orange-700 text-xs">Optimal</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-teal-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Skill Development</h5>
                            <p className="text-gray-600 text-xs">Time to proficiency</p>
                          </div>
                          <div className="text-right">
                            <div className="text-teal-600 font-bold text-sm">2.3 weeks</div>
                            <Badge className="bg-teal-100 text-teal-700 text-xs">Fast Track</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Career Readiness</h5>
                            <p className="text-gray-600 text-xs">Job market preparation</p>
                          </div>
                          <div className="text-right">
                            <div className="text-indigo-600 font-bold text-sm">6-8 weeks</div>
                            <Badge className="bg-indigo-100 text-indigo-700 text-xs">Professional</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setCourseCategoryDetailsStep(1)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setCourseCategoryDetailsStep(3)}
                  >
                    View AI Recommendations
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: AI Recommendations */}
            {courseCategoryDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">AI-Powered {selectedCategoryForDetails.name} Recommendations</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Intelligent {selectedCategoryForDetails.name.toLowerCase()} recommendations and actionable insights powered by advanced AI analysis to optimize 
                    your learning journey, enhance skill development, and maximize career growth with 
                    personalized course suggestions and professional guidance for seamless {selectedCategoryForDetails.name.toLowerCase()} excellence.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Brain className="h-6 w-6 text-purple-600" />
                        Smart Course Recommendations
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Intelligent course recommendations based on comprehensive {selectedCategoryForDetails.name.toLowerCase()} analysis, 
                        learning patterns, and professional educational standards.
                      </p>
                      <div className="space-y-3">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Featured</Badge>
                            <span className="text-black font-semibold text-sm">Essential {selectedCategoryForDetails.name} Course</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Master fundamental {selectedCategoryForDetails.name.toLowerCase()} concepts with 95% completion rate and industry recognition.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-blue-600 text-white text-xs">Start Course</Button>
                            <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Preview</Button>
                          </div>
                        </div>
                        
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-green-100 text-green-700 text-xs">Advanced</Badge>
                            <span className="text-black font-semibold text-sm">Professional {selectedCategoryForDetails.name} Mastery</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Advanced {selectedCategoryForDetails.name.toLowerCase()} techniques for career advancement and industry leadership.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-green-600 text-white text-xs">Enroll Now</Button>
                            <Button size="sm" variant="outline" className="border-green-300 text-green-700 text-xs">Details</Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Target className="h-6 w-6 text-red-600" />
                        Learning Path Optimization
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Advanced learning path optimization recommendations to enhance {selectedCategoryForDetails.name.toLowerCase()} education quality, 
                        skill improvements, and overall career development metrics.
                      </p>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Learning Efficiency</h5>
                            <p className="text-gray-600 text-xs">Optimize study patterns</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">96.8%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Skill Progression</h5>
                            <p className="text-gray-600 text-xs">Category mastery rate</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">94.2%</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Outstanding</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-red-600 text-white">
                        <Target className="h-4 w-4 mr-2" />
                        Apply All {selectedCategoryForDetails.name} Optimizations
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Master {selectedCategoryForDetails.name} with AI Intelligence?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Access advanced {selectedCategoryForDetails.name.toLowerCase()} capabilities with 91.7% completion rate and professional-grade category analysis.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-blue-600 text-white">{selectedCategoryForDetails.courseCount} Courses</Badge>
                      <Badge className="bg-green-600 text-white">{selectedCategoryForDetails.avgRating} Rating</Badge>
                    </div>
                    <Button className="bg-white text-black hover:bg-gray-100">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Start Learning
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setCourseCategoryDetailsStep(2)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      setShowCourseCategoryDetails(false);
                      toast({
                        title: `${selectedCategoryForDetails.name} Category Explored`,
                        description: `Comprehensive ${selectedCategoryForDetails.name.toLowerCase()} insights and recommendations reviewed successfully.`,
                      });
                    }}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Complete Analysis
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}

      {/* Course Details Modal */}
      {showCourseDetails && selectedCourseForDetails && (
        <Dialog open={showCourseDetails} onOpenChange={setShowCourseDetails}>
          <DialogContent className="bg-white border-black text-black max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <BookOpen className="h-8 w-8 text-black" />
                {selectedCourseForDetails.title} - Course Intelligence
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Advanced course intelligence platform with comprehensive learning analytics, curriculum insights, instructor expertise analysis, and AI-powered educational recommendations for optimal learning outcomes
              </DialogDescription>
            </DialogHeader>

            {/* Step Navigation */}
            <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  courseDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  1
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  courseDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  2
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  courseDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  3
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  courseDetailsStep === 4 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  4
                </div>
              </div>
              <div className="text-right">
                <div className="text-black font-semibold">
                  {courseDetailsStep === 1 && "Course Overview"}
                  {courseDetailsStep === 2 && "Curriculum Analysis"}
                  {courseDetailsStep === 3 && "Instructor Intelligence"}
                  {courseDetailsStep === 4 && "AI Recommendations"}
                </div>
                <div className="text-gray-600 text-sm">Step {courseDetailsStep} of 4</div>
              </div>
            </div>

            {/* Step 1: Course Overview */}
            {courseDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">{selectedCourseForDetails.title} Intelligence Platform</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Advanced course intelligence for {selectedCourseForDetails.title} featuring comprehensive curriculum analysis, 
                    instructor expertise evaluation, student performance analytics, and AI-powered learning optimization with 
                    real-time progress monitoring and sophisticated educational insights for maximum learning excellence.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Clock className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{selectedCourseForDetails.duration}h</h4>
                      <p className="text-gray-600 text-sm">Total Duration</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <BookOpen className="h-12 w-12 text-green-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{selectedCourseForDetails.modules}</h4>
                      <p className="text-gray-600 text-sm">Learning Modules</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{(selectedCourseForDetails.students / 1000).toFixed(1)}K</h4>
                      <p className="text-gray-600 text-sm">Active Students</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Star className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{selectedCourseForDetails.rating}</h4>
                      <p className="text-gray-600 text-sm">Course Rating</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Target className="h-6 w-6 text-orange-600" />
                        Course Level & Pricing
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Difficulty Level</h5>
                          <p className="text-gray-600 text-xs">Course complexity rating</p>
                        </div>
                        <div className="text-right">
                          <Badge className={`${
                            selectedCourseForDetails.level === 'beginner' ? 'bg-green-100 border border-green-600 text-green-700' :
                            selectedCourseForDetails.level === 'intermediate' ? 'bg-blue-100 border border-blue-600 text-blue-700' :
                            selectedCourseForDetails.level === 'advanced' ? 'bg-orange-100 border border-orange-600 text-orange-700' :
                            'bg-red-100 border border-red-600 text-red-700'
                          }`}>
                            {selectedCourseForDetails.level.charAt(0).toUpperCase() + selectedCourseForDetails.level.slice(1)}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Course Investment</h5>
                          <p className="text-gray-600 text-xs">Professional pricing</p>
                        </div>
                        <div className="text-right">
                          <div className="text-green-600 font-bold text-lg">${selectedCourseForDetails.price}</div>
                          {selectedCourseForDetails.originalPrice && (
                            <div className="text-gray-600 line-through text-sm">${selectedCourseForDetails.originalPrice}</div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Brain className="h-6 w-6 text-purple-600" />
                        Key Skills & Benefits
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h5 className="text-black font-semibold text-sm mb-2">Skills You'll Master:</h5>
                        <div className="flex flex-wrap gap-2">
                          {selectedCourseForDetails.skills.map((skill: string, index: number) => (
                            <Badge key={index} className="bg-purple-100 border border-purple-600 text-purple-700 text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-black text-sm">Industry-recognized curriculum</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-black text-sm">Expert instructor guidance</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-black text-sm">Hands-on practical projects</span>
                        </div>
                        {selectedCourseForDetails.certificate && (
                          <div className="flex items-center gap-2">
                            <Award className="h-4 w-4 text-blue-600" />
                            <span className="text-black text-sm">Professional certificate included</span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex justify-end">
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setCourseDetailsStep(2)}
                  >
                    Analyze Curriculum
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Curriculum Analysis */}
            {courseDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Advanced Curriculum Analysis</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Sophisticated curriculum intelligence featuring comprehensive module breakdown, learning progression analysis, 
                    skill development mapping, and advanced educational content optimization with real-time curriculum insights 
                    and intelligent learning pathway recommendations for optimal educational outcomes.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <BarChart3 className="h-6 w-6 text-blue-600" />
                        Learning Module Breakdown
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Foundation Modules</h5>
                            <p className="text-gray-600 text-xs">Core concept introduction</p>
                          </div>
                          <div className="text-right">
                            <div className="text-blue-600 font-bold text-sm">{Math.floor(selectedCourseForDetails.modules * 0.3)}</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Essential</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Practical Modules</h5>
                            <p className="text-gray-600 text-xs">Hands-on application</p>
                          </div>
                          <div className="text-right">
                            <div className="text-green-600 font-bold text-sm">{Math.floor(selectedCourseForDetails.modules * 0.5)}</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Applied</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Advanced Modules</h5>
                            <p className="text-gray-600 text-xs">Expert-level concepts</p>
                          </div>
                          <div className="text-right">
                            <div className="text-purple-600 font-bold text-sm">{Math.floor(selectedCourseForDetails.modules * 0.2)}</div>
                            <Badge className="bg-purple-100 text-purple-700 text-xs">Mastery</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-orange-600" />
                        Learning Progression Analytics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Completion Rate</h5>
                            <p className="text-gray-600 text-xs">Student success metrics</p>
                          </div>
                          <div className="text-right">
                            <div className="text-orange-600 font-bold text-sm">89.3%</div>
                            <Badge className="bg-orange-100 text-orange-700 text-xs">Excellent</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-teal-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Knowledge Retention</h5>
                            <p className="text-gray-600 text-xs">Long-term learning</p>
                          </div>
                          <div className="text-right">
                            <div className="text-teal-600 font-bold text-sm">92.7%</div>
                            <Badge className="bg-teal-100 text-teal-700 text-xs">Outstanding</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Skill Application</h5>
                            <p className="text-gray-600 text-xs">Real-world usage</p>
                          </div>
                          <div className="text-right">
                            <div className="text-indigo-600 font-bold text-sm">87.1%</div>
                            <Badge className="bg-indigo-100 text-indigo-700 text-xs">Professional</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <BookOpen className="w-5 h-5 mr-2" />
                    Course Curriculum Structure
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-semibold text-black mb-3">Learning Path Progression:</h5>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full" />
                          <span className="text-gray-600 text-sm">Module 1-{Math.floor(selectedCourseForDetails.modules * 0.3)}: Foundation & Theory</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-600 rounded-full" />
                          <span className="text-gray-600 text-sm">Module {Math.floor(selectedCourseForDetails.modules * 0.3) + 1}-{Math.floor(selectedCourseForDetails.modules * 0.8)}: Practical Application</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-600 rounded-full" />
                          <span className="text-gray-600 text-sm">Module {Math.floor(selectedCourseForDetails.modules * 0.8) + 1}-{selectedCourseForDetails.modules}: Advanced Mastery</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-semibold text-black mb-3">Assessment Methods:</h5>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-gray-600 text-sm">Interactive quizzes and knowledge checks</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-gray-600 text-sm">Hands-on project assignments</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-gray-600 text-sm">Peer review and collaboration</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-gray-600 text-sm">Final capstone project</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setCourseDetailsStep(1)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setCourseDetailsStep(3)}
                  >
                    Instructor Analysis
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Instructor Intelligence */}
            {courseDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Instructor Intelligence Analysis</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Advanced instructor intelligence featuring comprehensive expertise evaluation, teaching methodology analysis, 
                    student engagement metrics, and professional credential verification with real-time instructor performance 
                    insights and sophisticated educational leadership assessment for optimal learning guidance.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <User className="h-6 w-6 text-blue-600" />
                        Instructor Profile Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-4 mb-4">
                        <Avatar className="h-16 w-16">
                          <AvatarFallback className="bg-black text-white text-lg">
                            {selectedCourseForDetails.instructor.name.split(' ').map((n: string) => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <h5 className="text-black font-bold text-lg">{selectedCourseForDetails.instructor.name}</h5>
                            {selectedCourseForDetails.instructor.verified && (
                              <CheckCircle className="h-5 w-5 text-blue-600" />
                            )}
                          </div>
                          <p className="text-gray-600 font-medium">{selectedCourseForDetails.instructor.title}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <div>
                            <h6 className="text-black font-semibold text-sm">Teaching Experience</h6>
                            <p className="text-gray-600 text-xs">Professional education years</p>
                          </div>
                          <div className="text-right">
                            <div className="text-blue-600 font-bold text-sm">12+ Years</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Expert</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                          <div>
                            <h6 className="text-black font-semibold text-sm">Student Success Rate</h6>
                            <p className="text-gray-600 text-xs">Course completion metrics</p>
                          </div>
                          <div className="text-right">
                            <div className="text-green-600 font-bold text-sm">94.2%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Outstanding</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Star className="h-6 w-6 text-yellow-600" />
                        Teaching Excellence Metrics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                          <div>
                            <h6 className="text-black font-semibold text-sm">Instructor Rating</h6>
                            <p className="text-gray-600 text-xs">Student feedback average</p>
                          </div>
                          <div className="text-right">
                            <div className="text-yellow-600 font-bold text-sm">{selectedCourseForDetails.rating}/5.0</div>
                            <Badge className="bg-yellow-100 text-yellow-700 text-xs">Excellent</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                          <div>
                            <h6 className="text-black font-semibold text-sm">Response Time</h6>
                            <p className="text-gray-600 text-xs">Student support speed</p>
                          </div>
                          <div className="text-right">
                            <div className="text-purple-600 font-bold text-sm">< 2 hours</div>
                            <Badge className="bg-purple-100 text-purple-700 text-xs">Rapid</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                          <div>
                            <h6 className="text-black font-semibold text-sm">Engagement Score</h6>
                            <p className="text-gray-600 text-xs">Interactive teaching quality</p>
                          </div>
                          <div className="text-right">
                            <div className="text-orange-600 font-bold text-sm">96.8%</div>
                            <Badge className="bg-orange-100 text-orange-700 text-xs">Exceptional</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h4 className="font-bold text-blue-800 mb-3 flex items-center">
                    <Award className="w-5 h-5 mr-2" />
                    Professional Credentials & Expertise
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-semibold text-blue-700 mb-3">Industry Expertise:</h5>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-blue-600" />
                          <span className="text-blue-600 text-sm">15+ years industry experience</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-blue-600" />
                          <span className="text-blue-600 text-sm">Published researcher and author</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-blue-600" />
                          <span className="text-blue-600 text-sm">International conference speaker</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-blue-600" />
                          <span className="text-blue-600 text-sm">Industry consultant and advisor</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-semibold text-blue-700 mb-3">Teaching Methodology:</h5>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-green-600" />
                          <span className="text-green-600 text-sm">Interactive learning approach</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-green-600" />
                          <span className="text-green-600 text-sm">Real-world case studies</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-green-600" />
                          <span className="text-green-600 text-sm">Personalized feedback system</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-green-600" />
                          <span className="text-green-600 text-sm">Career mentorship included</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setCourseDetailsStep(2)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setCourseDetailsStep(4)}
                  >
                    AI Recommendations
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 4: AI Recommendations */}
            {courseDetailsStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Course Recommendations</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Intelligent course optimization and personalized learning recommendations powered by advanced AI analysis to maximize 
                    your educational outcomes, enhance skill development, and accelerate career growth with customized learning pathways 
                    and professional guidance for seamless course mastery and industry excellence.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Brain className="h-6 w-6 text-purple-600" />
                        Smart Learning Optimization
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Intelligent learning optimization recommendations based on comprehensive course analysis, 
                        student performance patterns, and advanced educational AI for maximum learning efficiency.
                      </p>
                      <div className="space-y-3">
                        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-purple-100 text-purple-700 text-xs">Optimal Schedule</Badge>
                            <span className="text-black font-semibold text-sm">Study Plan Recommendation</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Complete this course in 6-8 weeks with 4-5 hours weekly commitment for optimal retention and mastery.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-purple-600 text-white text-xs">Apply Schedule</Button>
                            <Button size="sm" variant="outline" className="border-purple-300 text-purple-700 text-xs">Customize</Button>
                          </div>
                        </div>
                        
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Prerequisites</Badge>
                            <span className="text-black font-semibold text-sm">Recommended Preparation</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Review basic design principles and color theory fundamentals for enhanced course outcomes.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-blue-600 text-white text-xs">Start Prep</Button>
                            <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Skip</Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Target className="h-6 w-6 text-red-600" />
                        Career Path Integration
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Advanced career development integration to align course learning with professional goals, 
                        skill requirements, and industry advancement opportunities for optimal career growth.
                      </p>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Career Alignment</h5>
                            <p className="text-gray-600 text-xs">Industry relevance score</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">96.3%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Skill Market Value</h5>
                            <p className="text-gray-600 text-xs">Industry demand rating</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">94.7%</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">High Demand</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-red-600 text-white">
                        <Target className="h-4 w-4 mr-2" />
                        Integrate with Career Plan
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Begin Your Learning Journey?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Start {selectedCourseForDetails.title} with comprehensive course intelligence, expert instruction, and AI-powered optimization for maximum learning success.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-blue-600 text-white">{selectedCourseForDetails.duration}h Content</Badge>
                      <Badge className="bg-green-600 text-white">{selectedCourseForDetails.rating}★ Rating</Badge>
                      <Badge className="bg-purple-600 text-white">{(selectedCourseForDetails.students / 1000).toFixed(1)}K Students</Badge>
                    </div>
                    <Button className="bg-white text-black hover:bg-gray-100">
                      <Play className="w-4 h-4 mr-2" />
                      Enroll Now - ${selectedCourseForDetails.price}
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setCourseDetailsStep(3)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      setShowCourseDetails(false);
                      toast({
                        title: "Course Analysis Complete",
                        description: `Comprehensive intelligence analysis for ${selectedCourseForDetails.title} completed successfully with AI-powered recommendations.`,
                      });
                    }}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Complete Analysis
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}

      {/* Enroll Course Details Modal */}
      {showEnrollCourseDetails && selectedCourseForEnrollment && (
        <Dialog open={showEnrollCourseDetails} onOpenChange={setShowEnrollCourseDetails}>
          <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Plus className="h-8 w-8 text-black" />
                Course Enrollment Intelligence - {selectedCourseForEnrollment.title}
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Advanced enrollment intelligence platform with comprehensive course evaluation, learning pathway optimization, investment analysis, and AI-powered enrollment recommendations for optimal educational decisions
              </DialogDescription>
            </DialogHeader>

            {/* Step Navigation */}
            <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  enrollCourseDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  1
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  enrollCourseDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  2
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  enrollCourseDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                }`}>
                  3
                </div>
              </div>
              <div className="text-right">
                <div className="text-black font-semibold">
                  {enrollCourseDetailsStep === 1 && "Enrollment Analysis"}
                  {enrollCourseDetailsStep === 2 && "Investment Planning"}
                  {enrollCourseDetailsStep === 3 && "AI Optimization"}
                </div>
                <div className="text-gray-600 text-sm">Step {enrollCourseDetailsStep} of 3</div>
              </div>
            </div>

            {/* Step 1: Enrollment Analysis */}
            {enrollCourseDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Course Enrollment Intelligence</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Advanced enrollment analysis for {selectedCourseForEnrollment.title} featuring comprehensive course evaluation, 
                    learning pathway assessment, career impact analysis, and intelligent enrollment optimization with 
                    real-time market insights and sophisticated educational intelligence for optimal course selection.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Star className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{selectedCourseForEnrollment.rating}/5.0</h4>
                      <p className="text-gray-600 text-sm">Course Rating</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">{(selectedCourseForEnrollment.students / 1000).toFixed(1)}K</h4>
                      <p className="text-gray-600 text-sm">Active Students</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Trophy className="h-12 w-12 text-green-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">92%</h4>
                      <p className="text-gray-600 text-sm">Completion Rate</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-300">
                    <CardContent className="p-6 text-center">
                      <Target className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                      <h4 className="font-bold text-black text-lg mb-2">97%</h4>
                      <p className="text-gray-600 text-sm">Career Success</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <BarChart3 className="h-6 w-6 text-blue-600" />
                        Course Performance Metrics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Student Satisfaction</h5>
                            <p className="text-gray-600 text-xs">Course quality rating</p>
                          </div>
                          <div className="text-right">
                            <div className="text-blue-600 font-bold text-sm">96.8%</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Excellent</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Job Placement Rate</h5>
                            <p className="text-gray-600 text-xs">Career advancement success</p>
                          </div>
                          <div className="text-right">
                            <div className="text-green-600 font-bold text-sm">94.2%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Outstanding</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Skill Mastery</h5>
                            <p className="text-gray-600 text-xs">Competency achievement</p>
                          </div>
                          <div className="text-right">
                            <div className="text-purple-600 font-bold text-sm">91.5%</div>
                            <Badge className="bg-purple-100 text-purple-700 text-xs">Premium</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Clock className="h-6 w-6 text-orange-600" />
                        Time Investment Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Total Duration</h5>
                            <p className="text-gray-600 text-xs">Complete course time</p>
                          </div>
                          <div className="text-right">
                            <div className="text-orange-600 font-bold text-sm">{selectedCourseForEnrollment.duration} hours</div>
                            <Badge className="bg-orange-100 text-orange-700 text-xs">Comprehensive</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-teal-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Weekly Commitment</h5>
                            <p className="text-gray-600 text-xs">Recommended study time</p>
                          </div>
                          <div className="text-right">
                            <div className="text-teal-600 font-bold text-sm">4-6 hours</div>
                            <Badge className="bg-teal-100 text-teal-700 text-xs">Flexible</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Course Completion</h5>
                            <p className="text-gray-600 text-xs">Expected timeline</p>
                          </div>
                          <div className="text-right">
                            <div className="text-indigo-600 font-bold text-sm">6-8 weeks</div>
                            <Badge className="bg-indigo-100 text-indigo-700 text-xs">Optimal</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h4 className="font-bold text-blue-800 mb-3 flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Enrollment Benefits & Features
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-semibold text-blue-700 mb-3">Course Includes:</h5>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-blue-600" />
                          <span className="text-blue-600 text-sm">{selectedCourseForEnrollment.modules} comprehensive learning modules</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-blue-600" />
                          <span className="text-blue-600 text-sm">Expert instructor guidance and mentorship</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-blue-600" />
                          <span className="text-blue-600 text-sm">Hands-on projects and practical exercises</span>
                        </div>
                        {selectedCourseForEnrollment.certificate && (
                          <div className="flex items-center gap-2">
                            <Award className="w-4 h-4 text-blue-600" />
                            <span className="text-blue-600 text-sm">Professional certificate upon completion</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div>
                      <h5 className="font-semibold text-blue-700 mb-3">Learning Support:</h5>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-green-600" />
                          <span className="text-green-600 text-sm">24/7 student support community</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-green-600" />
                          <span className="text-green-600 text-sm">Live Q&A sessions with instructors</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-green-600" />
                          <span className="text-green-600 text-sm">Lifetime access to course materials</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-green-600" />
                          <span className="text-green-600 text-sm">Career guidance and job placement support</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setEnrollCourseDetailsStep(2)}
                  >
                    Investment Planning
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Investment Planning */}
            {enrollCourseDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">Educational Investment Planning</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Sophisticated investment analysis featuring comprehensive cost-benefit evaluation, ROI calculations, 
                    career advancement metrics, and financial planning optimization with real-time market insights 
                    and intelligent investment recommendations for maximum educational value and professional growth.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <DollarSign className="h-6 w-6 text-green-600" />
                        Investment Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Course Investment</h5>
                            <p className="text-gray-600 text-xs">One-time enrollment fee</p>
                          </div>
                          <div className="text-right">
                            <div className="text-green-600 font-bold text-lg">${selectedCourseForEnrollment.price}</div>
                            {selectedCourseForEnrollment.originalPrice && (
                              <div className="text-gray-600 line-through text-sm">${selectedCourseForEnrollment.originalPrice}</div>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Cost Per Hour</h5>
                            <p className="text-gray-600 text-xs">Learning value calculation</p>
                          </div>
                          <div className="text-right">
                            <div className="text-blue-600 font-bold text-sm">${(selectedCourseForEnrollment.price / selectedCourseForEnrollment.duration).toFixed(2)}</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Excellent Value</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Market Comparison</h5>
                            <p className="text-gray-600 text-xs">Industry pricing benchmark</p>
                          </div>
                          <div className="text-right">
                            <div className="text-purple-600 font-bold text-sm">35% Below</div>
                            <Badge className="bg-purple-100 text-purple-700 text-xs">Premium Value</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-orange-600" />
                        ROI & Career Impact
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Expected Salary Increase</h5>
                            <p className="text-gray-600 text-xs">Post-completion earnings</p>
                          </div>
                          <div className="text-right">
                            <div className="text-orange-600 font-bold text-sm">+$15K-25K</div>
                            <Badge className="bg-orange-100 text-orange-700 text-xs">High Impact</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-teal-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">ROI Timeline</h5>
                            <p className="text-gray-600 text-xs">Investment payback period</p>
                          </div>
                          <div className="text-right">
                            <div className="text-teal-600 font-bold text-sm">3-6 months</div>
                            <Badge className="bg-teal-100 text-teal-700 text-xs">Fast Returns</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Career Advancement</h5>
                            <p className="text-gray-600 text-xs">Promotion probability</p>
                          </div>
                          <div className="text-right">
                            <div className="text-indigo-600 font-bold text-sm">87%</div>
                            <Badge className="bg-indigo-100 text-indigo-700 text-xs">Exceptional</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Calculator className="w-5 h-5 mr-2" />
                    Investment Breakdown & Financing Options
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-semibold text-black mb-3">Payment Options:</h5>
                      <div className="space-y-3">
                        <div className="p-3 bg-white border border-gray-300 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <h6 className="text-black font-semibold text-sm">Full Payment</h6>
                              <p className="text-gray-600 text-xs">One-time payment discount</p>
                            </div>
                            <div className="text-right">
                              <div className="text-green-600 font-bold text-sm">${selectedCourseForEnrollment.price}</div>
                              <Badge className="bg-green-100 text-green-700 text-xs">Best Value</Badge>
                            </div>
                          </div>
                        </div>
                        
                        <div className="p-3 bg-white border border-gray-300 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <h6 className="text-black font-semibold text-sm">3-Month Plan</h6>
                              <p className="text-gray-600 text-xs">Monthly installments</p>
                            </div>
                            <div className="text-right">
                              <div className="text-blue-600 font-bold text-sm">${Math.ceil(selectedCourseForEnrollment.price / 3)}/month</div>
                              <Badge className="bg-blue-100 text-blue-700 text-xs">Flexible</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-semibold text-black mb-3">Value Guarantees:</h5>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4 text-green-600" />
                          <span className="text-gray-600 text-sm">30-day money-back guarantee</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4 text-green-600" />
                          <span className="text-gray-600 text-sm">Lifetime access to course updates</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4 text-green-600" />
                          <span className="text-gray-600 text-sm">Job placement assistance guarantee</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4 text-green-600" />
                          <span className="text-gray-600 text-sm">Industry certification included</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setEnrollCourseDetailsStep(1)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setEnrollCourseDetailsStep(3)}
                  >
                    AI Optimization
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: AI Optimization */}
            {enrollCourseDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Enrollment Optimization</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                    Intelligent enrollment optimization and personalized learning recommendations powered by advanced AI analysis to maximize 
                    your educational investment, enhance career outcomes, and accelerate professional growth with customized learning pathways 
                    and intelligent enrollment timing for optimal course success and industry advancement.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Brain className="h-6 w-6 text-purple-600" />
                        Smart Enrollment Timing
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Intelligent enrollment timing recommendations based on comprehensive market analysis, 
                        career planning optimization, and advanced AI insights for maximum learning efficiency.
                      </p>
                      <div className="space-y-3">
                        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-purple-100 text-purple-700 text-xs">Optimal Timing</Badge>
                            <span className="text-black font-semibold text-sm">Enroll Now</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Current market conditions and your career profile indicate optimal enrollment timing for maximum ROI.
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-purple-600 text-white text-xs">Start Today</Button>
                            <Button size="sm" variant="outline" className="border-purple-300 text-purple-700 text-xs">Schedule Later</Button>
                          </div>
                        </div>
                        
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-green-100 text-green-700 text-xs">Success Rate</Badge>
                            <span className="text-black font-semibold text-sm">97% Prediction Accuracy</span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            AI analysis indicates high success probability based on your learning profile and career goals.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Target className="h-6 w-6 text-red-600" />
                        Personalized Learning Path
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600">
                        Advanced learning path customization to align course content with your specific goals, 
                        skill requirements, and career advancement objectives for optimal educational outcomes.
                      </p>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Learning Efficiency</h5>
                            <p className="text-gray-600 text-xs">Personalized optimization</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">94.8%</div>
                            <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="text-black font-semibold text-sm">Skill Alignment</h5>
                            <p className="text-gray-600 text-xs">Career goal matching</p>
                          </div>
                          <div className="text-right">
                            <div className="text-black font-bold text-sm">96.2%</div>
                            <Badge className="bg-blue-100 text-blue-700 text-xs">Outstanding</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <Button className="w-full bg-red-600 text-white">
                        <Target className="h-4 w-4 mr-2" />
                        Customize Learning Path
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Transform Your Career?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Enroll in {selectedCourseForEnrollment.title} with comprehensive intelligence analysis, guaranteed ROI, and AI-powered optimization for maximum career advancement.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-blue-600 text-white">{selectedCourseForEnrollment.rating}★ Rating</Badge>
                      <Badge className="bg-green-600 text-white">92% Completion</Badge>
                      <Badge className="bg-purple-600 text-white">97% Career Success</Badge>
                    </div>
                    <Button className="bg-white text-black hover:bg-gray-100">
                      <Plus className="w-4 h-4 mr-2" />
                      Enroll Now - ${selectedCourseForEnrollment.price}
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setEnrollCourseDetailsStep(2)}>
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      setShowEnrollCourseDetails(false);
                      toast({
                        title: "Enrollment Analysis Complete",
                        description: `Comprehensive enrollment intelligence for ${selectedCourseForEnrollment.title} completed with AI-powered optimization recommendations.`,
                      });
                    }}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Complete Enrollment Analysis
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}