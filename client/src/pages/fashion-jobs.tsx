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
  Lightbulb, Rocket, Code, Brain, Cpu, Database, Monitor, Smartphone, Trophy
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
  const [showJobDetailsModal, setShowJobDetailsModal] = useState(false);
  const [showCompanyJobsModal, setShowCompanyJobsModal] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<any>(null);
  const [showSkillsLearningModal, setShowSkillsLearningModal] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<any>(null);
  const [showProfessionalProfileModal, setShowProfessionalProfileModal] = useState(false);
  const [selectedProfessional, setSelectedProfessional] = useState<any>(null);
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
  
  // Learn Skill Modal States
  const [isLearnSkillModalOpen, setIsLearnSkillModalOpen] = useState(false);
  const [learnSkillStep, setLearnSkillStep] = useState(1);
  const [selectedLearnSkillData, setSelectedLearnSkillData] = useState<any>(null);
  const [skillLearningData, setSkillLearningData] = useState({
    learningPaths: {
      "AI/ML": {
        title: "AI/ML in Fashion",
        description: "Master artificial intelligence and machine learning applications in fashion design, trend prediction, and personalization",
        currentLevel: "Beginner",
        targetLevel: "Advanced",
        completionTime: "12-16 weeks",
        difficulty: "Advanced",
        prerequisites: ["Basic Programming", "Statistics", "Design Fundamentals"],
        learningModules: [
          {
            module: "Fashion AI Fundamentals",
            duration: "3 weeks",
            topics: ["Introduction to AI in Fashion", "Machine Learning Basics", "Computer Vision for Style", "Pattern Recognition"],
            practicalProjects: ["Build Style Classifier", "Color Palette Generator", "Trend Detection Algorithm"],
            completed: false,
            progress: 0,
            skills: ["Python", "TensorFlow", "Fashion Analytics"],
            difficulty: "Intermediate"
          },
          {
            module: "Advanced Fashion ML",
            duration: "4 weeks", 
            topics: ["Deep Learning for Design", "Generative Models", "Recommendation Systems", "Predictive Analytics"],
            practicalProjects: ["Design Generation AI", "Personal Style Recommender", "Sales Forecasting Model"],
            completed: false,
            progress: 0,
            skills: ["PyTorch", "GANs", "Recommendation Engines"],
            difficulty: "Advanced"
          },
          {
            module: "AI-Driven Design Tools",
            duration: "3 weeks",
            topics: ["3D Design Automation", "Virtual Try-On Technology", "Size Prediction", "Fabric Analysis"],
            practicalProjects: ["Virtual Fitting Room", "Size Chart AI", "Fabric Classification System"],
            completed: false,
            progress: 0,
            skills: ["3D Modeling", "Computer Vision", "UI/UX Design"],
            difficulty: "Advanced"
          },
          {
            module: "Industry Applications",
            duration: "3 weeks",
            topics: ["Fashion Supply Chain AI", "Customer Behavior Analysis", "Inventory Optimization", "Price Intelligence"],
            practicalProjects: ["Supply Chain Dashboard", "Customer Journey Mapper", "Dynamic Pricing Tool"],
            completed: false,
            progress: 0,
            skills: ["Business Intelligence", "Data Analytics", "Dashboard Development"],
            difficulty: "Intermediate"
          },
          {
            module: "Portfolio & Career Preparation",
            duration: "3 weeks",
            topics: ["Building AI Fashion Portfolio", "Industry Case Studies", "Interview Preparation", "Career Networking"],
            practicalProjects: ["Complete Portfolio Website", "Case Study Presentations", "Mock Interviews"],
            completed: false,
            progress: 0,
            skills: ["Portfolio Development", "Presentation", "Professional Networking"],
            difficulty: "Beginner"
          }
        ],
        careerOutcomes: [
          {
            role: "AI Fashion Designer",
            averageSalary: "$140K - $180K",
            growthRate: "22%",
            companies: ["Nike", "Adidas", "H&M", "Zara", "LAPERSONA"],
            jobOpenings: 157,
            demandLevel: "Very High"
          },
          {
            role: "Fashion Data Scientist", 
            averageSalary: "$110K - $150K",
            growthRate: "18%",
            companies: ["Amazon Fashion", "Stitch Fix", "Farfetch", "ASOS"],
            jobOpenings: 89,
            demandLevel: "High"
          },
          {
            role: "ML Fashion Consultant",
            averageSalary: "$95K - $130K",
            growthRate: "25%",
            companies: ["McKinsey", "BCG", "Deloitte", "PwC"],
            jobOpenings: 76,
            demandLevel: "Growing"
          }
        ],
        certifications: [
          {
            name: "Google AI for Fashion",
            provider: "Google",
            duration: "6 months",
            cost: "$49/month",
            recognitionLevel: "Industry Standard",
            completionRate: 76
          },
          {
            name: "AWS Fashion ML Specialty",
            provider: "Amazon",
            duration: "4 months", 
            cost: "$150 exam fee",
            recognitionLevel: "Professional",
            completionRate: 68
          },
          {
            name: "Facebook Fashion AI Certificate",
            provider: "Meta",
            duration: "8 weeks",
            cost: "Free",
            recognitionLevel: "Entry Level",
            completionRate: 89
          }
        ],
        mentorship: {
          available: true,
          mentors: [
            {
              name: "Dr. Sarah Chen",
              title: "Head of AI at LAPERSONA",
              experience: "12 years",
              specialties: ["Computer Vision", "Fashion Tech", "Startup Leadership"],
              rating: 4.9,
              sessions: 247,
              responseTime: "< 4 hours",
              rate: "$150/hour",
              availability: "Weekends"
            },
            {
              name: "Marcus AI Johnson",
              title: "Principal Data Scientist at Nike",
              experience: "8 years", 
              specialties: ["Machine Learning", "Product Analytics", "Sports Fashion"],
              rating: 4.7,
              sessions: 189,
              responseTime: "< 6 hours",
              rate: "$120/hour",
              availability: "Evenings"
            }
          ],
          groupSessions: {
            available: true,
            nextSession: "Feb 18, 2025",
            topic: "Building Your First Fashion AI Model",
            participants: 23,
            duration: "2 hours",
            cost: "$25"
          }
        },
        community: {
          totalMembers: 2847,
          activeDiscussions: 156,
          weeklyEvents: 4,
          jobPlacements: 89,
          averageSalaryIncrease: "34%",
          topChannels: ["#ai-fashion-projects", "#career-advice", "#daily-updates", "#mentorship"]
        },
        resources: {
          courses: 47,
          tutorials: 234,
          projects: 89,
          datasets: 23,
          tools: ["TensorFlow", "PyTorch", "Jupyter", "Fashion-MNIST", "OpenCV"],
          libraries: ["scikit-learn", "pandas", "matplotlib", "seaborn", "plotly"],
          platforms: ["Google Colab", "AWS SageMaker", "Azure ML", "Databricks"]
        }
      },
      "Sustainability": {
        title: "Sustainable Fashion Practices",
        description: "Learn eco-friendly design principles, circular economy models, and sustainable material innovation",
        currentLevel: "Beginner",
        targetLevel: "Expert",
        completionTime: "10-12 weeks",
        difficulty: "Intermediate",
        prerequisites: ["Fashion Fundamentals", "Material Science Basics"],
        learningModules: [
          {
            module: "Sustainability Fundamentals",
            duration: "2 weeks",
            topics: ["Circular Economy", "Life Cycle Assessment", "Environmental Impact", "Sustainable Materials"],
            practicalProjects: ["Sustainability Audit", "Material Database", "Impact Calculator"],
            completed: false,
            progress: 0,
            skills: ["Environmental Analysis", "Material Research", "Impact Assessment"],
            difficulty: "Beginner"
          },
          {
            module: "Eco-Design Principles",
            duration: "3 weeks",
            topics: ["Zero Waste Design", "Upcycling Techniques", "Biodegradable Materials", "Renewable Resources"],
            practicalProjects: ["Zero Waste Pattern", "Upcycled Collection", "Bio-Material Experiment"],
            completed: false,
            progress: 0,
            skills: ["Eco-Design", "Pattern Making", "Material Innovation"],
            difficulty: "Intermediate"
          },
          {
            module: "Supply Chain Sustainability",
            duration: "3 weeks",
            topics: ["Ethical Manufacturing", "Fair Trade", "Carbon Footprint", "Transparent Sourcing"],
            practicalProjects: ["Supply Chain Map", "Carbon Calculator", "Supplier Assessment Tool"],
            completed: false,
            progress: 0,
            skills: ["Supply Chain Analysis", "Vendor Management", "Compliance"],
            difficulty: "Intermediate"
          },
          {
            module: "Consumer Education",
            duration: "2 weeks",
            topics: ["Sustainable Marketing", "Consumer Behavior", "Brand Storytelling", "Impact Communication"],
            practicalProjects: ["Sustainability Campaign", "Consumer Survey", "Impact Report"],
            completed: false,
            progress: 0,
            skills: ["Marketing", "Communication", "Research"],
            difficulty: "Beginner"
          },
          {
            module: "Innovation & Future",
            duration: "2 weeks",
            topics: ["Emerging Technologies", "Lab-Grown Materials", "Recycling Innovation", "Future Trends"],
            practicalProjects: ["Innovation Prototype", "Trend Forecast", "Patent Research"],
            completed: false,
            progress: 0,
            skills: ["Innovation", "Research", "Prototyping"],
            difficulty: "Advanced"
          }
        ],
        careerOutcomes: [
          {
            role: "Sustainability Consultant",
            averageSalary: "$85K - $120K",
            growthRate: "20%",
            companies: ["Patagonia", "Eileen Fisher", "Reformation", "Everlane"],
            jobOpenings: 94,
            demandLevel: "Growing"
          },
          {
            role: "Circular Design Specialist",
            averageSalary: "$75K - $105K",
            growthRate: "28%",
            companies: ["Stella McCartney", "Gabriela Hearst", "Kotn"],
            jobOpenings: 67,
            demandLevel: "High"
          }
        ],
        certifications: [
          {
            name: "Sustainable Fashion Certificate",
            provider: "Fashion Institute of Technology",
            duration: "6 months",
            cost: "$2,400",
            recognitionLevel: "Professional",
            completionRate: 82
          },
          {
            name: "Circular Economy in Fashion",
            provider: "Ellen MacArthur Foundation", 
            duration: "4 weeks",
            cost: "Free",
            recognitionLevel: "Industry Recognition",
            completionRate: 91
          }
        ]
      },
      "Digital Marketing": {
        title: "Digital Fashion Marketing",
        description: "Master social media strategy, influencer marketing, and data-driven campaign optimization for fashion brands",
        currentLevel: "Beginner",
        targetLevel: "Expert",
        completionTime: "8-10 weeks",
        difficulty: "Intermediate",
        prerequisites: ["Marketing Basics", "Social Media Familiarity"],
        learningModules: [
          {
            module: "Fashion Social Media Strategy",
            duration: "2 weeks",
            topics: ["Platform Selection", "Content Planning", "Visual Storytelling", "Brand Voice Development"],
            practicalProjects: ["Social Media Audit", "Content Calendar", "Brand Style Guide"],
            completed: false,
            progress: 0,
            skills: ["Social Media Strategy", "Content Creation", "Brand Development"],
            difficulty: "Beginner"
          },
          {
            module: "Influencer Marketing",
            duration: "3 weeks",
            topics: ["Influencer Selection", "Campaign Management", "ROI Measurement", "Legal Compliance"],
            practicalProjects: ["Influencer Campaign", "Performance Dashboard", "Contract Templates"],
            completed: false,
            progress: 0,
            skills: ["Influencer Relations", "Campaign Management", "Analytics"],
            difficulty: "Intermediate"
          },
          {
            module: "Fashion E-commerce Marketing",
            duration: "2 weeks", 
            topics: ["Product Photography", "SEO Optimization", "Conversion Optimization", "Email Marketing"],
            practicalProjects: ["Product Photoshoot", "SEO Audit", "Email Campaign"],
            completed: false,
            progress: 0,
            skills: ["E-commerce", "SEO", "Email Marketing"],
            difficulty: "Intermediate"
          },
          {
            module: "Data Analytics & Insights",
            duration: "2 weeks",
            topics: ["Marketing Analytics", "Customer Segmentation", "A/B Testing", "Performance Tracking"],
            practicalProjects: ["Analytics Dashboard", "Customer Analysis", "Campaign Optimization"],
            completed: false,
            progress: 0,
            skills: ["Data Analysis", "Google Analytics", "Performance Optimization"],
            difficulty: "Intermediate"
          },
          {
            module: "Emerging Trends & Technologies",
            duration: "1 week",
            topics: ["AR/VR Marketing", "AI-Powered Personalization", "Voice Search", "Social Commerce"],
            practicalProjects: ["AR Filter Creation", "Personalization Strategy", "Voice Optimization"],
            completed: false,
            progress: 0,
            skills: ["Emerging Technologies", "Innovation", "Future Planning"],
            difficulty: "Advanced"
          }
        ],
        careerOutcomes: [
          {
            role: "Digital Marketing Manager",
            averageSalary: "$70K - $100K",
            growthRate: "15%",
            companies: ["Fashion brands", "Marketing agencies", "E-commerce platforms"],
            jobOpenings: 156,
            demandLevel: "High"
          },
          {
            role: "Social Media Strategist",
            averageSalary: "$55K - $85K",
            growthRate: "18%",
            companies: ["Social media agencies", "Fashion brands", "Influencer platforms"],
            jobOpenings: 203,
            demandLevel: "Very High"
          }
        ]
      }
    },
    skillAssessment: {
      totalQuestions: 45,
      estimatedTime: "15 minutes",
      categories: ["Technical Skills", "Creative Ability", "Industry Knowledge", "Problem Solving", "Communication"],
      previousScore: 76,
      improvementAreas: ["Advanced Analytics", "Emerging Technologies", "Leadership Skills"],
      strengths: ["Creative Thinking", "Project Management", "Team Collaboration"]
    },
    personalizedPlan: {
      goalSetting: {
        currentRole: "Fashion Designer",
        targetRole: "Senior AI Fashion Designer", 
        timeline: "12 months",
        salaryTarget: "$140K",
        skillGaps: ["AI/ML", "Data Analytics", "3D Design"],
        prioritySkills: ["AI/ML", "Sustainability"]
      },
      weeklyPlan: {
        hoursPerWeek: 8,
        studySchedule: ["Monday: 2hrs AI Theory", "Wednesday: 2hrs Practical Projects", "Friday: 2hrs Sustainability", "Saturday: 2hrs Portfolio Work"],
        milestones: [
          { week: 4, goal: "Complete AI Fundamentals", status: "upcoming" },
          { week: 8, goal: "Build First AI Model", status: "upcoming" },
          { week: 12, goal: "Complete Sustainability Module", status: "upcoming" },
          { week: 16, goal: "Portfolio Review & Career Prep", status: "upcoming" }
        ]
      }
    },
    progressTracking: {
      overallProgress: 23,
      completedModules: 2,
      totalModules: 13,
      hoursCompleted: 34,
      totalHours: 120,
      certificatesEarned: 0,
      projectsCompleted: 3,
      skillsImproved: ["Basic AI Concepts", "Design Thinking"],
      nextMilestone: {
        name: "Complete Fashion AI Fundamentals",
        dueDate: "March 15, 2025",
        progress: 45,
        remainingTasks: 3
      }
    }
  });
  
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

  const handleViewCompanyJobs = (company: any) => {
    setSelectedCompany(company);
    setShowCompanyJobsModal(true);
  };

  const handleContinueLearning = (skill: any) => {
    setSelectedSkill(skill);
    setShowSkillsLearningModal(true);
  };

  const handleConnectToProfessional = (professional: any) => {
    setSelectedProfessional(professional);
    setShowProfessionalProfileModal(true);
  };

  const handleLearnSkill = (skillData: any) => {
    setSelectedLearnSkillData(skillData);
    setIsLearnSkillModalOpen(true);
    setLearnSkillStep(1);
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
    <div className="min-h-screen bg-white text-black">
      {/* LAPERSONA Header */}
      <div className="border-b border-gray-300 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-black">
                LAPERSONA Career Hub
              </h1>
              <p className="text-gray-600 text-lg mt-2">
                Discover revolutionary fashion careers and shape the future of style
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-black text-white px-4 py-2">
                <Sparkles className="h-4 w-4 mr-2" />
                {fashionJobs.filter(job => job.featured).length} Featured Jobs
              </Badge>
              <Badge className="bg-black text-white px-4 py-2">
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
          <TabsList className="grid w-full grid-cols-8 bg-gray-100 border border-gray-300 rounded-xl p-2">
            <TabsTrigger value="discover" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Search className="h-4 w-4 mr-2" />
              Discover
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="companies" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Building className="h-4 w-4 mr-2" />
              Companies
            </TabsTrigger>
            <TabsTrigger value="salary" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <DollarSign className="h-4 w-4 mr-2" />
              Salary
            </TabsTrigger>
            <TabsTrigger value="skills" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Brain className="h-4 w-4 mr-2" />
              Skills
            </TabsTrigger>
            <TabsTrigger value="networking" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Users className="h-4 w-4 mr-2" />
              Network
            </TabsTrigger>
            <TabsTrigger value="applications" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Archive className="h-4 w-4 mr-2" />
              My Applications
            </TabsTrigger>
            <TabsTrigger value="career-guide" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Lightbulb className="h-4 w-4 mr-2" />
              Career Guide
            </TabsTrigger>
          </TabsList>

          {/* Discover Jobs Tab */}
          <TabsContent value="discover" className="space-y-8">
            {/* Advanced Search & Filters */}
            <Card className="bg-white border-gray-300">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Search className="h-5 w-5 mr-2 text-black" />
                  Advanced Job Search
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label className="text-black">Search Jobs</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Job title, company, skills..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-white border-black text-black"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-black">Category</Label>
                    <Select value={filterCategory} onValueChange={setFilterCategory}>
                      <SelectTrigger className="bg-white border-black">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-black">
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
                    <Label className="text-black">Location</Label>
                    <Select value={filterLocation} onValueChange={setFilterLocation}>
                      <SelectTrigger className="bg-white border-black">
                        <SelectValue placeholder="All Locations" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-black">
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
                  <Label className="text-black">Salary Range: ${filterSalary[0].toLocaleString()} - ${filterSalary[1].toLocaleString()}</Label>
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
              <Card className="bg-white border-gray-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Total Jobs</p>
                      <p className="text-3xl font-bold text-black">{filteredJobs.length}</p>
                    </div>
                    <Briefcase className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Remote Jobs</p>
                      <p className="text-3xl font-bold text-black">{filteredJobs.filter(job => job.remote).length}</p>
                    </div>
                    <Home className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Avg Salary</p>
                      <p className="text-3xl font-bold text-black">
                        ${Math.round(filteredJobs.reduce((sum, job) => sum + (job.salaryRange.min + job.salaryRange.max) / 2, 0) / filteredJobs.length / 1000)}K
                      </p>
                    </div>
                    <DollarSign className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Featured</p>
                      <p className="text-3xl font-bold text-black">{filteredJobs.filter(job => job.featured).length}</p>
                    </div>
                    <Star className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Job Listings */}
            <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
              {filteredJobs.map((job) => (
                <Card 
                  key={job.id} 
                  className={`group bg-white border-gray-300 ${
                    job.featured ? 'ring-2 ring-black' : ''
                  } ${viewMode === 'list' ? 'flex' : ''}`}
                >
                  <div className={`${viewMode === 'list' ? 'flex-shrink-0' : ''} relative`}>
                    {job.featured && (
                      <div className="absolute -top-2 -right-2 z-10">
                        <Badge className="bg-black text-white">
                          <Crown className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      </div>
                    )}
                    {job.urgent && (
                      <div className="absolute -top-2 -left-2 z-10">
                        <Badge className="bg-black text-white">
                          <Zap className="h-3 w-3 mr-1" />
                          Urgent
                        </Badge>
                      </div>
                    )}
                    
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-xl bg-black flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                            {job.logo}
                          </div>
                          <div>
                            <CardTitle className="text-black text-xl">
                              {job.title}
                            </CardTitle>
                            <div className="flex items-center gap-2 mt-1">
                              <p className="text-gray-600 font-medium">{job.company}</p>
                              {job.verified && (
                                <CheckCircle className="h-4 w-4 text-black" />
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
                            className="p-2 h-8 w-8 text-gray-600"
                          >
                            <Bookmark className={`h-4 w-4 ${savedJobs.includes(job.id) ? 'fill-current text-black' : ''}`} />
                          </Button>
                          <div className="mt-2">
                            <div className="text-black font-bold text-lg">{job.salary}</div>
                            <div className="text-xs text-gray-500">Match: {job.matchScore}%</div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                  </div>

                  <div className="flex-1">
                    <CardContent className="space-y-6">
                      <p className="text-gray-600 leading-relaxed line-clamp-3">
                        {job.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {job.tags.slice(0, 4).map((tag) => (
                          <Badge key={tag} className="bg-gray-100 text-black border border-gray-300">
                            {tag}
                          </Badge>
                        ))}
                        {job.tags.length > 4 && (
                          <Badge className="bg-gray-100 text-gray-600 border border-gray-300">
                            +{job.tags.length - 4} more
                          </Badge>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="text-center">
                          <div className="text-gray-500 text-xs mb-1">Type</div>
                          <div className="text-black text-sm font-medium capitalize">{job.type}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-500 text-xs mb-1">Level</div>
                          <div className="text-black text-sm font-medium capitalize">{job.level}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-500 text-xs mb-1">Remote</div>
                          <div className="text-black text-sm font-medium">{job.remote ? 'Yes' : 'No'}</div>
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

                      <div className="flex items-center gap-3 pt-4 border-t border-gray-300">
                        <Button 
                          variant="outline"
                          size="sm"
                          className="flex-1 border-black text-black bg-white"
                          onClick={() => {
                            setSelectedJob(job);
                            setShowJobDetailsModal(true);
                          }}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                        <Button 
                          size="sm" 
                          onClick={() => handleApply(job)}
                          className="flex-1 bg-black text-white"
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
              <Card className="bg-white border-gray-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Applications Sent</p>
                      <p className="text-3xl font-bold text-black">{careerAnalytics.totalApplications}</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-gray-600">+15% this month</span>
                      </div>
                    </div>
                    <Send className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Response Rate</p>
                      <p className="text-3xl font-bold text-black">{careerAnalytics.responseRate}%</p>
                      <div className="flex items-center mt-2">
                        <CheckCircle className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-gray-600">Above average</span>
                      </div>
                    </div>
                    <CheckCircle className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Market Value</p>
                      <p className="text-3xl font-bold text-black">${careerAnalytics.marketValue.toLocaleString()}</p>
                      <div className="flex items-center mt-2">
                        <DollarSign className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-gray-600">+8% vs last year</span>
                      </div>
                    </div>
                    <TrendingUp className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Skills Progress</p>
                      <p className="text-3xl font-bold text-black">{careerAnalytics.skillsProgress}%</p>
                      <div className="flex items-center mt-2">
                        <Brain className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-gray-600">Career level: {careerAnalytics.careerLevel}</span>
                      </div>
                    </div>
                    <Brain className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-black" />
                    Career Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Application Success Rate</span>
                      <span className="text-black font-semibold">{careerAnalytics.responseRate}%</span>
                    </div>
                    <Progress value={careerAnalytics.responseRate} className="h-2" />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Profile Completeness</span>
                      <span className="text-black font-semibold">92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Skills Match Score</span>
                      <span className="text-black font-semibold">{careerAnalytics.skillsProgress}%</span>
                    </div>
                    <Progress value={careerAnalytics.skillsProgress} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Target className="h-5 w-5 mr-2 text-black" />
                    Skills to Improve
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {careerAnalytics.skillsToImprove.map((skill, index) => (
                      <div key={skill} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            index === 0 ? 'bg-black' :
                            index === 1 ? 'bg-gray-500' : 'bg-gray-300'
                          }`} />
                          <span className="text-black">{skill}</span>
                        </div>
                        <Button size="sm" variant="outline" className="border-black text-black bg-white" onClick={() => handleLearnSkill({
                          skill: skill,
                          priority: index + 1,
                          currentLevel: "Beginner",
                          targetLevel: "Advanced"
                        })}>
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
                <Card key={company.name} className="bg-white border-gray-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center text-white font-bold text-xl">
                          {company.logo}
                        </div>
                        <div>
                          <h3 className="text-black font-semibold text-lg">{company.name}</h3>
                          <p className="text-gray-600">{company.industry}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-gray-100 text-black border border-gray-300">
                          {company.tier}
                        </Badge>
                        <div className="flex items-center gap-1 mt-2">
                          <Star className="h-3 w-3 text-black fill-current" />
                          <span className="text-black text-sm">{company.rating}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Open Positions</span>
                        <span className="text-black font-medium">{company.jobs}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Response Rate</span>
                        <span className="text-black font-medium">{Math.floor(Math.random() * 30) + 60}%</span>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-4">
                      <Button 
                        size="sm" 
                        className="flex-1 bg-black text-white"
                        onClick={() => handleViewCompanyJobs(company)}
                      >
                        View Jobs
                      </Button>
                      <Button size="sm" variant="outline" className="border-black text-black bg-white">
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
            <Card className="bg-white border-gray-300">
              <CardHeader>
                <CardTitle className="text-black flex items-center text-2xl">
                  <DollarSign className="h-8 w-8 mr-3 text-black" />
                  Fashion Industry Salary Intelligence
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  Comprehensive salary data and negotiation insights for fashion careers
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-black">$127K</div>
                    <div className="text-gray-600 text-sm">Average Salary</div>
                  </div>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-black">$89K</div>
                    <div className="text-gray-600 text-sm">Your Level</div>
                  </div>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold text-black">15%</div>
                    <div className="text-gray-600 text-sm">YoY Growth</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { role: "AI Fashion Designer", salary: "$140K - $180K", growth: "+22%", demand: "Very High" },
                    { role: "Fashion Data Scientist", salary: "$110K - $150K", growth: "+18%", demand: "High" },
                    { role: "Digital Fashion Creator", salary: "$90K - $130K", growth: "+25%", demand: "Very High" },
                    { role: "Sustainability Consultant", salary: "$85K - $120K", growth: "+20%", demand: "Growing" }
                  ].map((role) => (
                    <Card key={role.role} className="border border-gray-300 bg-white">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="text-black font-medium">{role.role}</h4>
                          <Badge className="bg-gray-100 text-black border border-gray-300">
                            {role.demand}
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Salary Range</span>
                            <span className="text-black font-medium">{role.salary}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">YoY Growth</span>
                            <span className="text-black font-medium">{role.growth}</span>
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
            <Card className="bg-white border-gray-300">
              <CardHeader>
                <CardTitle className="text-black flex items-center text-2xl">
                  <Brain className="h-8 w-8 mr-3 text-black" />
                  Fashion Skills Academy
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  Master the skills driving the future of fashion
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { skill: "AI/ML in Fashion", progress: 45, icon: Brain, color: "text-black" },
                    { skill: "3D Design", progress: 78, icon: Monitor, color: "text-black" },
                    { skill: "Sustainability", progress: 89, icon: Globe, color: "text-black" },
                    { skill: "Data Analytics", progress: 62, icon: BarChart3, color: "text-black" }
                  ].map((skill) => (
                    <Card key={skill.skill} className="bg-gray-50 border-gray-300">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-4">
                          <skill.icon className={`h-6 w-6 ${skill.color}`} />
                          <h4 className="text-black font-medium">{skill.skill}</h4>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Progress</span>
                            <span className="text-black">{skill.progress}%</span>
                          </div>
                          <Progress value={skill.progress} className="h-2" />
                        </div>
                        <Button 
                          size="sm" 
                          className="w-full mt-4 bg-black text-white"
                          onClick={() => handleContinueLearning(skill)}
                        >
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
            <Card className="bg-white border-gray-300">
              <CardHeader>
                <CardTitle className="text-black flex items-center text-2xl">
                  <Users className="h-8 w-8 mr-3 text-black" />
                  Fashion Professional Network
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg">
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
                    <Card key={person.name} className="bg-white border-gray-300">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white font-bold">
                            {person.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <h4 className="text-black font-semibold">{person.name}</h4>
                            <p className="text-gray-600 text-sm">{person.role}</p>
                          </div>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Connections</span>
                            <span className="text-black">{person.connections}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Mutual</span>
                            <span className="text-black">{person.mutual} shared</span>
                          </div>
                        </div>
                        <Button 
                          size="sm" 
                          className="w-full mt-4 bg-black text-white"
                          onClick={() => handleConnectToProfessional(person)}
                        >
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
              <Card className="bg-white border-gray-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Total Applied</p>
                      <p className="text-3xl font-bold text-black">{careerAnalytics.totalApplications}</p>
                    </div>
                    <Send className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white border-gray-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Interviews</p>
                      <p className="text-3xl font-bold text-black">{careerAnalytics.interviewsScheduled}</p>
                    </div>
                    <Calendar className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white border-gray-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Offers</p>
                      <p className="text-3xl font-bold text-black">{careerAnalytics.offerReceived}</p>
                    </div>
                    <Gift className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white border-gray-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Success Rate</p>
                      <p className="text-3xl font-bold text-black">{careerAnalytics.responseRate}%</p>
                    </div>
                    <TrendingUp className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white border-gray-300">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Archive className="h-5 w-5 mr-2 text-black" />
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
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${
                        app.type === 'success' ? 'bg-black' : 'bg-gray-400'
                      }`} />
                      <div>
                        <h4 className="text-black font-medium">{app.role}</h4>
                        <p className="text-gray-600 text-sm">{app.company} • {app.date}</p>
                      </div>
                    </div>
                    <Badge className="bg-gray-100 text-black border border-gray-300">
                      {app.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Career Guide Tab */}
          <TabsContent value="career-guide" className="space-y-6">
            <Card className="bg-white border-gray-300">
              <CardHeader>
                <CardTitle className="text-black flex items-center text-2xl">
                  <Lightbulb className="h-8 w-8 mr-3 text-black" />
                  Fashion Career Mastery Guide
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  Your complete roadmap to fashion industry success
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <Card className="bg-gray-50 border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Rocket className="h-5 w-5 mr-2 text-black" />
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
                        <div key={stage.stage} className="p-4 bg-white border border-gray-200 rounded-lg">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold bg-black">
                              {index + 1}
                            </div>
                            <div>
                              <h4 className="text-black font-semibold">{stage.stage}</h4>
                              <p className="text-gray-600 text-sm">{stage.duration}</p>
                            </div>
                          </div>
                          <p className="text-gray-600 text-sm mb-2">{stage.focus}</p>
                          <div className="text-black font-medium text-sm">{stage.salary}</div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-50 border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Target className="h-5 w-5 mr-2 text-black" />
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
                        <div key={strategy.title} className="p-4 bg-white border border-gray-200 rounded-lg">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="text-black font-medium">{strategy.title}</h4>
                            <Badge className="bg-gray-100 text-black border border-gray-300 text-xs">
                              {strategy.priority}
                            </Badge>
                          </div>
                          <p className="text-gray-600 text-sm">{strategy.description}</p>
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
          <DialogContent className="bg-white border-gray-300 text-black max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-white font-bold">
                  {selectedJob.logo}
                </div>
                Apply to {selectedJob.company}
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                {selectedJob.title} - {selectedJob.salary}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <h4 className="text-black font-medium mb-2">Job Requirements</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  {selectedJob.requirements.slice(0, 3).map((req, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-3 w-3 text-black flex-shrink-0" />
                      <span>{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-black text-sm">Application Type</Label>
                  <div className="mt-2 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Palette className="h-4 w-4 text-black" />
                      <span className="text-black text-sm">Portfolio Required</span>
                    </div>
                  </div>
                </div>
                <div>
                  <Label className="text-black text-sm">Match Score</Label>
                  <div className="mt-2 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-black" />
                      <span className="text-black text-sm">{selectedJob.matchScore}% Match</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-black text-sm">Cover Message</Label>
                <Textarea
                  placeholder="Tell the employer why you're perfect for this role..."
                  className="mt-2 bg-white border-black text-black min-h-[100px]"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowApplicationModal(false)}
                  className="flex-1 border-black text-black bg-white"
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
                  className="flex-1 bg-black text-white"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Submit Application
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Job Details Modal */}
      {showJobDetailsModal && selectedJob && (
        <Dialog open={showJobDetailsModal} onOpenChange={setShowJobDetailsModal}>
          <DialogContent className="bg-white border-black max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black flex items-center text-2xl">
                <Briefcase className="h-7 w-7 mr-3 text-black" />
                {selectedJob.title}
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4" />
                    {selectedJob.company}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {selectedJob.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Posted {selectedJob.postedTime}
                  </div>
                  {selectedJob.urgent && (
                    <Badge className="bg-red-500 text-white px-2 py-1 text-xs">
                      URGENT
                    </Badge>
                  )}
                  {selectedJob.verified && (
                    <Badge className="bg-black text-white px-2 py-1 text-xs flex items-center gap-1">
                      <Verified className="h-3 w-3" />
                      VERIFIED
                    </Badge>
                  )}
                </div>
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-8 py-6">
              {/* Job Overview Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg border border-black text-center">
                  <DollarSign className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-xl font-bold text-black">{selectedJob.salary}</div>
                  <div className="text-sm text-gray-600">Annual Salary</div>
                  <div className="text-xs text-gray-500 mt-1">${selectedJob.salaryRange?.min || 80}K - ${selectedJob.salaryRange?.max || 120}K</div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-black text-center">
                  <Clock className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-xl font-bold text-black capitalize">{selectedJob.type}</div>
                  <div className="text-sm text-gray-600">Employment</div>
                  <div className="text-xs text-gray-500 mt-1">{selectedJob.remote ? 'Remote OK' : 'On-site'}</div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-black text-center">
                  <Eye className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-xl font-bold text-black">{selectedJob.views?.toLocaleString() || '2,847'}</div>
                  <div className="text-sm text-gray-600">Views</div>
                  <div className="text-xs text-gray-500 mt-1">This week</div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-black text-center">
                  <Users className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-xl font-bold text-black">{selectedJob.applicants}</div>
                  <div className="text-sm text-gray-600">Applicants</div>
                  <div className="text-xs text-gray-500 mt-1">So far</div>
                </div>
              </div>

              {/* Main Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Job Details */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Job Description */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <FileText className="h-5 w-5 mr-2" />
                      Job Description
                    </h3>
                    <p className="text-gray-700 leading-relaxed mb-6">
                      {selectedJob.description || `We are seeking a talented ${selectedJob.title} to join our innovative team at ${selectedJob.company}. This role offers an exciting opportunity to work at the intersection of fashion and technology, creating cutting-edge solutions that shape the future of the industry.`}
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Key Responsibilities
                        </h4>
                        <ul className="space-y-2">
                          {[
                            "Lead fashion design projects from concept to production",
                            "Collaborate with cross-functional teams on product development",
                            "Analyze market trends and consumer behavior",
                            "Create technical specifications and design documentation",
                            "Present design concepts to stakeholders"
                          ].map((responsibility, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                              <ArrowRight className="w-3 h-3 text-black mt-1 flex-shrink-0" />
                              {responsibility}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <Star className="h-4 w-4 mr-2" />
                          Requirements
                        </h4>
                        <ul className="space-y-2">
                          {selectedJob.requirements.map((req, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                              <CheckCircle className="w-3 h-3 text-black mt-1 flex-shrink-0" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Benefits & Perks */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <Gift className="h-5 w-5 mr-2" />
                      Benefits & Perks
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {(selectedJob.benefits || [
                        "Comprehensive health, dental, and vision insurance",
                        "Flexible working arrangements and remote options",
                        "Professional development budget ($5,000 annually)",
                        "Stock options and equity participation",
                        "Unlimited PTO and sabbatical opportunities",
                        "Fashion industry discounts and perks"
                      ]).map((benefit, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                          <Sparkles className="w-4 h-4 text-black flex-shrink-0" />
                          <span className="text-sm text-black">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Application Process */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <Target className="h-5 w-5 mr-2" />
                      Application Process
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
                        <div>
                          <div className="font-semibold text-black">Submit Application</div>
                          <div className="text-sm text-gray-600">Portfolio and resume required</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
                        <div>
                          <div className="font-semibold text-black">Phone Screening</div>
                          <div className="text-sm text-gray-600">30-minute call with HR team</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
                        <div>
                          <div className="font-semibold text-black">Design Challenge</div>
                          <div className="text-sm text-gray-600">Creative project presentation</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">4</div>
                        <div>
                          <div className="font-semibold text-black">Final Interview</div>
                          <div className="text-sm text-gray-600">Meet with team and leadership</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Company & Additional Info */}
                <div className="space-y-6">
                  {/* Company Information */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center text-white font-bold">
                        {selectedJob.company.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-black">{selectedJob.company}</h3>
                        <p className="text-sm text-gray-600">{selectedJob.industry || 'Fashion Technology'}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Company Size</span>
                        <span className="text-black font-medium">{selectedJob.companySize || '500-1000 employees'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Work Environment</span>
                        <span className="text-black font-medium">{selectedJob.workEnvironment || 'Hybrid'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Career Growth</span>
                        <span className="text-black font-medium">{selectedJob.careerGrowth || 'Excellent'}</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-gray-300 text-gray-600">
                          <Globe className="h-3 w-3 mr-1" />
                          Website
                        </Button>
                        <Button size="sm" variant="outline" className="border-gray-300 text-gray-600">
                          <Linkedin className="h-3 w-3 mr-1" />
                          LinkedIn
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Skills Match Analysis */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-lg font-bold text-black mb-4 flex items-center">
                      <Target className="h-5 w-5 mr-2" />
                      Skills Match Analysis
                    </h3>
                    <div className="space-y-4">
                      {[
                        { skill: "Fashion Design", match: 92, level: "Expert", color: "bg-black" },
                        { skill: "Adobe Creative Suite", match: 88, level: "Advanced", color: "bg-gray-700" },
                        { skill: "Trend Forecasting", match: 75, level: "Intermediate", color: "bg-gray-600" },
                        { skill: "Digital Marketing", match: 83, level: "Advanced", color: "bg-gray-500" },
                        { skill: "Project Management", match: 69, level: "Intermediate", color: "bg-gray-400" }
                      ].map((item) => (
                        <div key={item.skill}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-black font-medium text-sm">{item.skill}</span>
                            <div className="flex items-center gap-2">
                              <Badge className="bg-gray-100 text-black border border-gray-300 text-xs">
                                {item.level}
                              </Badge>
                              <span className="text-sm text-gray-600">{item.match}%</span>
                            </div>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${item.color}`}
                              style={{ width: `${item.match}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle className="h-4 w-4 text-black" />
                        <span className="font-semibold text-black text-sm">Strong Match</span>
                      </div>
                      <p className="text-xs text-gray-600">Your skills align well with this position. Consider highlighting your fashion design and Adobe experience.</p>
                    </div>
                  </div>

                  {/* Job Tags */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-lg font-bold text-black mb-4">Job Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {(selectedJob.tags || ['Fashion Design', 'Creative Direction', 'Adobe Suite', 'Trend Analysis', 'Team Leadership']).map((tag, index) => (
                        <Badge key={index} className="bg-gray-100 text-black border border-gray-300 text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Similar Jobs */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-lg font-bold text-black mb-4">Similar Jobs</h3>
                    <div className="space-y-3">
                      {[
                        { title: "Senior Fashion Designer", company: "Zara", salary: "$95K" },
                        { title: "Creative Director", company: "H&M", salary: "$120K" },
                        { title: "Fashion Product Manager", company: "ASOS", salary: "$85K" }
                      ].map((job, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="font-medium text-black text-sm">{job.title}</div>
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-xs text-gray-600">{job.company}</span>
                            <span className="text-xs font-medium text-black">{job.salary}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6 border-t border-gray-300">
                <Button
                  variant="outline"
                  onClick={() => setShowJobDetailsModal(false)}
                  className="flex-1 border-black text-black bg-white"
                >
                  <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                  Back to Jobs
                </Button>
                <Button
                  variant="outline"
                  className="border-black text-black bg-white px-6"
                  onClick={() => {
                    // Handle save job functionality
                    toast({
                      title: "Job Saved",
                      description: "This job has been added to your saved jobs list.",
                    });
                  }}
                >
                  <Bookmark className="h-4 w-4 mr-2" />
                  Save Job
                </Button>
                <Button
                  onClick={() => {
                    setShowJobDetailsModal(false);
                    handleApply(selectedJob);
                  }}
                  className="flex-1 bg-black text-white"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Apply Now
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Company Jobs Modal */}
      {showCompanyJobsModal && selectedCompany && (
        <Dialog open={showCompanyJobsModal} onOpenChange={setShowCompanyJobsModal}>
          <DialogContent className="bg-white border-black max-w-7xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black flex items-center text-3xl">
                <Building className="h-8 w-8 mr-3 text-black" />
                {selectedCompany.name} - All Open Positions
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                <div className="flex items-center gap-6 mt-3">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4" />
                    {selectedCompany.industry} Industry
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    {selectedCompany.jobs} Open Positions
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-black fill-current" />
                    {selectedCompany.rating} Company Rating
                  </div>
                  <Badge className="bg-gray-100 text-black border border-gray-300">
                    {selectedCompany.tier} Partner
                  </Badge>
                </div>
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-8 py-6">
              {/* Company Overview Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-300 text-center">
                  <Briefcase className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">{selectedCompany.jobs}</div>
                  <div className="text-sm text-gray-600">Open Positions</div>
                  <div className="text-xs text-gray-500 mt-1">Across all departments</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-300 text-center">
                  <Clock className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">{Math.floor(Math.random() * 30) + 60}%</div>
                  <div className="text-sm text-gray-600">Response Rate</div>
                  <div className="text-xs text-gray-500 mt-1">Average hiring time</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-300 text-center">
                  <TrendingUp className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">{Math.floor(Math.random() * 40) + 60}%</div>
                  <div className="text-sm text-gray-600">Growth Rate</div>
                  <div className="text-xs text-gray-500 mt-1">Year over year</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-300 text-center">
                  <Globe className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">{Math.floor(Math.random() * 20) + 15}</div>
                  <div className="text-sm text-gray-600">Locations</div>
                  <div className="text-xs text-gray-500 mt-1">Global presence</div>
                </div>
              </div>

              {/* Company Information */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Company Details */}
                <div className="lg:col-span-1 space-y-6">
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <Building className="h-5 w-5 mr-2" />
                      Company Information
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-16 rounded-xl bg-black flex items-center justify-center text-white font-bold text-2xl">
                          {selectedCompany.logo}
                        </div>
                        <div>
                          <h4 className="text-black font-semibold text-lg">{selectedCompany.name}</h4>
                          <p className="text-gray-600">{selectedCompany.industry}</p>
                        </div>
                      </div>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Company Size</span>
                          <span className="text-black font-medium">{Math.floor(Math.random() * 50) + 10}K+ employees</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Founded</span>
                          <span className="text-black font-medium">{Math.floor(Math.random() * 50) + 1970}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Headquarters</span>
                          <span className="text-black font-medium">
                            {selectedCompany.name === 'LAPERSONA' ? 'San Francisco, CA' :
                             selectedCompany.name === 'Meta' ? 'Menlo Park, CA' :
                             selectedCompany.name === 'Nike' ? 'Portland, OR' :
                             selectedCompany.name === 'LVMH' ? 'Paris, France' :
                             selectedCompany.name === 'Patagonia' ? 'Ventura, CA' : 'Los Angeles, CA'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Valuation</span>
                          <span className="text-black font-medium">${Math.floor(Math.random() * 100) + 10}B</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Company Culture */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <Heart className="h-5 w-5 mr-2" />
                      Company Culture
                    </h3>
                    <div className="space-y-3">
                      {[
                        'Innovation-first mindset',
                        'Collaborative team environment', 
                        'Work-life balance priority',
                        'Continuous learning culture',
                        'Diversity & inclusion focus'
                      ].map((value, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-black flex-shrink-0" />
                          <span className="text-gray-600 text-sm">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits Overview */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <Gift className="h-5 w-5 mr-2" />
                      Employee Benefits
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { icon: Shield, text: 'Health Insurance' },
                        { icon: Calendar, text: 'Flexible PTO' },
                        { icon: Wallet, text: 'Stock Options' },
                        { icon: Brain, text: 'Learning Budget' },
                        { icon: Home, text: 'Remote Work' },
                        { icon: Gift, text: 'Product Perks' }
                      ].map((benefit, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <benefit.icon className="h-4 w-4 text-black" />
                          <span className="text-gray-600 text-xs">{benefit.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Job Listings */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold text-black flex items-center">
                        <Briefcase className="h-5 w-5 mr-2" />
                        Open Positions ({selectedCompany.jobs})
                      </h3>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-black text-black bg-white">
                          <Filter className="h-4 w-4 mr-2" />
                          Filter
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black bg-white">
                          <Search className="h-4 w-4 mr-2" />
                          Search
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {fashionJobs
                        .filter(job => job.company.includes(selectedCompany.name.split(' ')[0]) || 
                                      (selectedCompany.name === 'LAPERSONA' && job.company.includes('LAPERSONA')) ||
                                      (selectedCompany.name === 'Meta' && job.company.includes('Meta')) ||
                                      (selectedCompany.name === 'Nike' && job.company.includes('Nike')) ||
                                      (selectedCompany.name === 'LVMH' && job.company.includes('LVMH')) ||
                                      (selectedCompany.name === 'Patagonia' && job.company.includes('Patagonia')) ||
                                      (selectedCompany.name === 'Revolve' && job.company.includes('Revolve'))
                        ).concat(
                          // Add some additional mock jobs for the selected company
                          Array.from({ length: Math.max(0, selectedCompany.jobs - 2) }, (_, i) => ({
                            id: `company-${selectedCompany.name}-${i + 10}`,
                            title: [
                              'Creative Director', 'Brand Manager', 'Product Designer', 
                              'Marketing Specialist', 'Data Analyst', 'Operations Manager',
                              'UX Designer', 'Content Creator', 'Social Media Manager',
                              'Fashion Stylist', 'Supply Chain Analyst', 'Business Developer'
                            ][i % 12],
                            company: selectedCompany.name,
                            location: ['Remote', 'New York, NY', 'Los Angeles, CA', 'San Francisco, CA'][i % 4],
                            type: ['full-time', 'part-time', 'contract', 'freelance'][i % 4] as any,
                            salary: `$${60 + (i * 10)},000 - $${90 + (i * 15)},000`,
                            postedTime: ['1 hour ago', '3 hours ago', '1 day ago', '2 days ago'][i % 4],
                            description: `Join our innovative team and contribute to groundbreaking projects in the fashion industry.`,
                            requirements: ['Experience required', 'Portfolio needed', 'Team collaboration'],
                            benefits: ['Health insurance', 'Flexible schedule', 'Stock options'],
                            category: 'design',
                            level: ['entry', 'mid', 'senior'][i % 3] as any,
                            remote: i % 2 === 0,
                            urgent: i % 5 === 0,
                            verified: true,
                            logo: selectedCompany.logo,
                            applicationMethod: 'portfolio' as any,
                            views: Math.floor(Math.random() * 3000) + 500,
                            applicants: Math.floor(Math.random() * 100) + 10,
                            tags: ['Fashion', 'Creative', 'Innovation'],
                            featured: i % 3 === 0,
                            salaryRange: { min: 60000 + (i * 10000), max: 90000 + (i * 15000) },
                            companySize: '1,000+',
                            industry: selectedCompany.industry,
                            workEnvironment: 'Hybrid',
                            careerGrowth: 'Good',
                            experienceLevel: '2+ years',
                            skills: ['Innovation', 'Collaboration', 'Communication'],
                            perks: ['Flexible work', 'Learning budget', 'Health benefits'],
                            companyRating: selectedCompany.rating,
                            jobScore: 80 + i,
                            matchScore: 70 + (i * 2)
                          }))
                        ).slice(0, selectedCompany.jobs).map((job, index) => (
                          <div key={job.id || index} className="bg-gray-50 border border-gray-300 rounded-lg p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                  <h4 className="text-black font-semibold text-lg">{job.title}</h4>
                                  {job.urgent && (
                                    <Badge className="bg-red-100 text-red-800 border border-red-300 text-xs">
                                      URGENT
                                    </Badge>
                                  )}
                                  {job.featured && (
                                    <Badge className="bg-black text-white text-xs">
                                      FEATURED
                                    </Badge>
                                  )}
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                                  <div className="flex items-center gap-1">
                                    <MapPin className="h-3 w-3" />
                                    {job.location}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {job.postedTime}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <DollarSign className="h-3 w-3" />
                                    {job.salary}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Eye className="h-3 w-3" />
                                    {job.views?.toLocaleString() || '1,234'} views
                                  </div>
                                </div>
                                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                  {job.description}
                                </p>
                                <div className="flex items-center gap-2 mb-4">
                                  {job.tags?.slice(0, 3).map((tag, tagIndex) => (
                                    <Badge key={tagIndex} className="bg-gray-100 text-black border border-gray-300 text-xs">
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-2xl font-bold text-black mb-1">{job.matchScore || Math.floor(Math.random() * 30) + 70}%</div>
                                <div className="text-xs text-gray-600">Match Score</div>
                              </div>
                            </div>
                            
                            <div className="flex gap-3">
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="border-black text-black bg-white"
                                onClick={() => {
                                  setSelectedJob(job as FashionJob);
                                  setShowJobDetailsModal(true);
                                  setShowCompanyJobsModal(false);
                                }}
                              >
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </Button>
                              <Button 
                                size="sm" 
                                className="bg-black text-white"
                                onClick={() => {
                                  setSelectedJob(job as FashionJob);
                                  setShowCompanyJobsModal(false);
                                  handleApply(job as FashionJob);
                                }}
                              >
                                <Send className="h-4 w-4 mr-2" />
                                Apply Now
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="border-black text-black bg-white"
                                onClick={() => handleSaveJob(job.id)}
                              >
                                <Bookmark className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Company Statistics */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2" />
                      Hiring Statistics
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-black">{Math.floor(Math.random() * 500) + 200}</div>
                        <div className="text-sm text-gray-600">Applications This Month</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-black">{Math.floor(Math.random() * 50) + 30}</div>
                        <div className="text-sm text-gray-600">Interviews Scheduled</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-black">{Math.floor(Math.random() * 20) + 10}</div>
                        <div className="text-sm text-gray-600">Positions Filled</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-black">{Math.floor(Math.random() * 30) + 70}%</div>
                        <div className="text-sm text-gray-600">Offer Acceptance Rate</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6 border-t border-gray-300">
                <Button
                  variant="outline"
                  onClick={() => setShowCompanyJobsModal(false)}
                  className="flex-1 border-black text-black bg-white"
                >
                  <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                  Back to Companies
                </Button>
                <Button
                  variant="outline"
                  className="border-black text-black bg-white px-6"
                  onClick={() => {
                    toast({
                      title: "Company Followed",
                      description: `You will now receive updates about new jobs at ${selectedCompany.name}.`,
                    });
                  }}
                >
                  <Bell className="h-4 w-4 mr-2" />
                  Follow Company
                </Button>
                <Button
                  className="bg-black text-white px-6"
                  onClick={() => {
                    toast({
                      title: "Job Alert Created",
                      description: `We'll notify you about new opportunities at ${selectedCompany.name}.`,
                    });
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Job Alert
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Skills Learning Modal */}
      {showSkillsLearningModal && selectedSkill && (
        <Dialog open={showSkillsLearningModal} onOpenChange={setShowSkillsLearningModal}>
          <DialogContent className="bg-white border-black max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black flex items-center text-3xl">
                <selectedSkill.icon className="h-8 w-8 mr-3 text-black" />
                {selectedSkill.skill} Mastery Program
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                <div className="flex items-center gap-6 mt-3">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    Current Progress: {selectedSkill.progress}%
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Estimated Time: {Math.floor((100 - selectedSkill.progress) / 10)} weeks
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    {selectedSkill.progress < 50 ? 'Beginner' : selectedSkill.progress < 80 ? 'Intermediate' : 'Advanced'} Level
                  </div>
                  <Badge className="bg-gray-100 text-black border border-gray-300">
                    {selectedSkill.progress >= 90 ? 'Expert Track' : 'Active Learning'}
                  </Badge>
                </div>
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-8 py-6">
              {/* Progress Overview Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-300 text-center">
                  <Trophy className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">{Math.floor(selectedSkill.progress / 10)}</div>
                  <div className="text-sm text-gray-600">Modules Completed</div>
                  <div className="text-xs text-gray-500 mt-1">Out of 10 total modules</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-300 text-center">
                  <Clock className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">{Math.floor(selectedSkill.progress * 2.5)}h</div>
                  <div className="text-sm text-gray-600">Time Invested</div>
                  <div className="text-xs text-gray-500 mt-1">Learning hours logged</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-300 text-center">
                  <Award className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">{Math.floor(selectedSkill.progress / 20)}</div>
                  <div className="text-sm text-gray-600">Certificates</div>
                  <div className="text-xs text-gray-500 mt-1">Industry recognized</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-300 text-center">
                  <Users className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">{Math.floor(Math.random() * 500) + 200}</div>
                  <div className="text-sm text-gray-600">Peers Learning</div>
                  <div className="text-xs text-gray-500 mt-1">In this program</div>
                </div>
              </div>

              {/* Main Learning Content */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Learning Path */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <Rocket className="h-5 w-5 mr-2" />
                      Learning Path & Curriculum
                    </h3>
                    
                    <div className="space-y-4">
                      {[
                        { 
                          module: "Fundamentals & Theory",
                          progress: selectedSkill.progress > 10 ? 100 : (selectedSkill.progress * 10),
                          status: selectedSkill.progress > 10 ? 'completed' : 'current',
                          duration: "2 weeks",
                          topics: ["Core concepts", "Industry standards", "Best practices"]
                        },
                        { 
                          module: "Practical Applications",
                          progress: selectedSkill.progress > 30 ? 100 : Math.max(0, (selectedSkill.progress - 10) * 5),
                          status: selectedSkill.progress > 30 ? 'completed' : selectedSkill.progress > 10 ? 'current' : 'locked',
                          duration: "3 weeks",
                          topics: ["Hands-on projects", "Case studies", "Real-world scenarios"]
                        },
                        { 
                          module: "Advanced Techniques",
                          progress: selectedSkill.progress > 60 ? 100 : Math.max(0, (selectedSkill.progress - 30) * 3.33),
                          status: selectedSkill.progress > 60 ? 'completed' : selectedSkill.progress > 30 ? 'current' : 'locked',
                          duration: "4 weeks",
                          topics: ["Expert methods", "Innovation techniques", "Industry secrets"]
                        },
                        { 
                          module: "Specialization & Mastery",
                          progress: Math.max(0, (selectedSkill.progress - 60) * 2.5),
                          status: selectedSkill.progress > 60 ? 'current' : 'locked',
                          duration: "3 weeks",
                          topics: ["Specialization tracks", "Mastery projects", "Professional certification"]
                        }
                      ].map((module, index) => (
                        <div key={index} className={`p-4 rounded-lg border ${
                          module.status === 'completed' ? 'bg-green-50 border-green-300' :
                          module.status === 'current' ? 'bg-blue-50 border-blue-300' :
                          'bg-gray-50 border-gray-300'
                        }`}>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                                module.status === 'completed' ? 'bg-green-500 text-white' :
                                module.status === 'current' ? 'bg-blue-500 text-white' :
                                'bg-gray-300 text-gray-600'
                              }`}>
                                {module.status === 'completed' ? '✓' : index + 1}
                              </div>
                              <div>
                                <h4 className="text-black font-semibold">{module.module}</h4>
                                <p className="text-gray-600 text-sm">{module.duration} • {module.topics.join(', ')}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-medium text-black">{Math.round(module.progress)}%</div>
                              <div className="text-xs text-gray-500 capitalize">{module.status}</div>
                            </div>
                          </div>
                          <Progress value={module.progress} className="h-2" />
                          <div className="mt-3 flex gap-2">
                            {module.status !== 'locked' && (
                              <Button size="sm" className="bg-black text-white">
                                {module.status === 'completed' ? 'Review' : 'Continue'}
                              </Button>
                            )}
                            {module.status === 'completed' && (
                              <Button size="sm" variant="outline" className="border-black text-black bg-white">
                                <Download className="h-4 w-4 mr-2" />
                                Certificate
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Learning Resources */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <BookmarkPlus className="h-5 w-5 mr-2" />
                      Learning Resources & Tools
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { type: "Video Courses", count: 25, icon: Video, description: "Interactive video lessons" },
                        { type: "Practice Projects", count: 12, icon: Code, description: "Hands-on coding exercises" },
                        { type: "Industry Articles", count: 50, icon: FileText, description: "Latest industry insights" },
                        { type: "Expert Interviews", count: 8, icon: Users, description: "Industry leader conversations" },
                        { type: "Assessments", count: 15, icon: CheckCircle, description: "Knowledge check quizzes" },
                        { type: "Community Forums", count: 1, icon: MessageCircle, description: "Peer discussion groups" }
                      ].map((resource, index) => (
                        <div key={index} className="bg-gray-50 border border-gray-300 rounded-lg p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <resource.icon className="h-5 w-5 text-black" />
                            <div>
                              <h4 className="text-black font-medium">{resource.type}</h4>
                              <p className="text-gray-600 text-sm">{resource.description}</p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-black font-semibold">{resource.count} Available</span>
                            <Button size="sm" variant="outline" className="border-black text-black bg-white text-xs">
                              Access
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sidebar Content */}
                <div className="lg:col-span-1 space-y-6">
                  {/* Current Focus */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <Target className="h-5 w-5 mr-2" />
                      Current Focus
                    </h3>
                    <div className="space-y-4">
                      <div className="bg-blue-50 border border-blue-300 rounded-lg p-4">
                        <h4 className="font-semibold text-black mb-2">Next Milestone</h4>
                        <p className="text-gray-700 text-sm mb-3">
                          {selectedSkill.progress < 25 ? 'Complete fundamentals assessment' :
                           selectedSkill.progress < 50 ? 'Build your first project' :
                           selectedSkill.progress < 75 ? 'Master advanced techniques' :
                           'Achieve professional certification'}
                        </p>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-blue-600" />
                          <span className="text-blue-600">Due in {Math.floor(Math.random() * 7) + 1} days</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <h4 className="font-semibold text-black">Weekly Goals</h4>
                        {[
                          `Complete ${Math.floor(Math.random() * 3) + 1} learning modules`,
                          `Practice ${Math.floor(Math.random() * 5) + 3} hours`,
                          'Join community discussion',
                          'Submit practice project'
                        ].map((goal, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-black" />
                            <span className="text-gray-600 text-sm">{goal}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Skills Network */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <Users className="h-5 w-5 mr-2" />
                      Learning Community
                    </h3>
                    <div className="space-y-4">
                      {[
                        { name: "Alex Chen", level: "Expert", status: "Mentor" },
                        { name: "Maria Rodriguez", level: "Advanced", status: "Study Buddy" },
                        { name: "James Kim", level: "Intermediate", status: "Peer" }
                      ].map((person, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold">
                              {person.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <h4 className="text-black font-medium text-sm">{person.name}</h4>
                              <p className="text-gray-600 text-xs">{person.level} • {person.status}</p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline" className="border-black text-black bg-white text-xs">
                            Connect
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Achievement Badges */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <Award className="h-5 w-5 mr-2" />
                      Achievements
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { name: "Quick Learner", icon: "🚀", earned: selectedSkill.progress > 20 },
                        { name: "Consistent", icon: "📈", earned: selectedSkill.progress > 40 },
                        { name: "Practitioner", icon: "🔧", earned: selectedSkill.progress > 60 },
                        { name: "Expert", icon: "👑", earned: selectedSkill.progress > 80 }
                      ].map((badge, index) => (
                        <div key={index} className={`p-3 rounded-lg border text-center ${
                          badge.earned ? 'bg-yellow-50 border-yellow-300' : 'bg-gray-50 border-gray-300'
                        }`}>
                          <div className="text-2xl mb-1">{badge.earned ? badge.icon : '🔒'}</div>
                          <div className={`text-xs font-medium ${
                            badge.earned ? 'text-black' : 'text-gray-500'
                          }`}>{badge.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Learning Stats */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2" />
                      Learning Analytics
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-600">Weekly Streak</span>
                          <span className="text-black font-medium">{Math.floor(Math.random() * 12) + 3} days</span>
                        </div>
                        <Progress value={(Math.floor(Math.random() * 12) + 3) * 8.33} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-600">Monthly Goal</span>
                          <span className="text-black font-medium">{Math.floor(selectedSkill.progress * 0.8)}%</span>
                        </div>
                        <Progress value={selectedSkill.progress * 0.8} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-600">Skill Mastery</span>
                          <span className="text-black font-medium">{selectedSkill.progress}%</span>
                        </div>
                        <Progress value={selectedSkill.progress} className="h-2" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6 border-t border-gray-300">
                <Button
                  variant="outline"
                  onClick={() => setShowSkillsLearningModal(false)}
                  className="flex-1 border-black text-black bg-white"
                >
                  <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                  Back to Skills
                </Button>
                <Button
                  variant="outline"
                  className="border-black text-black bg-white px-6"
                  onClick={() => {
                    toast({
                      title: "Progress Saved",
                      description: `Your learning progress in ${selectedSkill.skill} has been saved.`,
                    });
                  }}
                >
                  <Bookmark className="h-4 w-4 mr-2" />
                  Save Progress
                </Button>
                <Button
                  className="bg-black text-white px-6"
                  onClick={() => {
                    toast({
                      title: "Learning Session Started",
                      description: `Starting your next ${selectedSkill.skill} learning session.`,
                    });
                    setShowSkillsLearningModal(false);
                  }}
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Learning
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Professional Profile Modal */}
      {showProfessionalProfileModal && selectedProfessional && (
        <Dialog open={showProfessionalProfileModal} onOpenChange={setShowProfessionalProfileModal}>
          <DialogContent className="bg-white border-black max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black flex items-center text-3xl">
                <Users className="h-8 w-8 mr-3 text-black" />
                {selectedProfessional.name} - Professional Profile
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                <div className="flex items-center gap-6 mt-3">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4" />
                    {selectedProfessional.role}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    {selectedProfessional.connections} Connections
                  </div>
                  <div className="flex items-center gap-2">
                    <Heart className="h-4 w-4" />
                    {selectedProfessional.mutual} Mutual Connections
                  </div>
                  <Badge className="bg-gray-100 text-black border border-gray-300">
                    {selectedProfessional.name.includes('Sarah') ? 'Industry Leader' :
                     selectedProfessional.name.includes('Marcus') ? 'Innovation Expert' :
                     selectedProfessional.name.includes('Elena') ? 'Sustainability Pioneer' :
                     selectedProfessional.name.includes('David') ? 'Tech Investor' :
                     selectedProfessional.name.includes('Aria') ? 'Digital Visionary' : 'Brand Strategist'}
                  </Badge>
                </div>
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-8 py-6">
              {/* Profile Overview Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-300 text-center">
                  <Award className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">{Math.floor(Math.random() * 15) + 8}</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                  <div className="text-xs text-gray-500 mt-1">In fashion industry</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-300 text-center">
                  <TrendingUp className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">{Math.floor(Math.random() * 50) + 20}</div>
                  <div className="text-sm text-gray-600">Projects Led</div>
                  <div className="text-xs text-gray-500 mt-1">Successful campaigns</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-300 text-center">
                  <MessageCircle className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">{Math.floor(Math.random() * 100) + 50}%</div>
                  <div className="text-sm text-gray-600">Response Rate</div>
                  <div className="text-xs text-gray-500 mt-1">To messages</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-300 text-center">
                  <Globe className="h-6 w-6 text-black mx-auto mb-2" />
                  <div className="text-2xl font-bold text-black">{Math.floor(Math.random() * 20) + 5}</div>
                  <div className="text-sm text-gray-600">Countries</div>
                  <div className="text-xs text-gray-500 mt-1">Global reach</div>
                </div>
              </div>

              {/* Main Profile Content */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Professional Information */}
                <div className="lg:col-span-2 space-y-6">
                  {/* About Section */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <User className="h-5 w-5 mr-2" />
                      Professional Summary
                    </h3>
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-20 h-20 rounded-full bg-black flex items-center justify-center text-white font-bold text-2xl">
                        {selectedProfessional.name.split(' ').map((n: string) => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-black font-semibold text-xl mb-2">{selectedProfessional.name}</h4>
                        <p className="text-gray-600 text-lg mb-3">{selectedProfessional.role}</p>
                        <p className="text-gray-700 leading-relaxed">
                          {selectedProfessional.name.includes('Sarah') ? 
                            "Visionary creative director with over 12 years of experience transforming fashion brands through innovative AI-driven design solutions. Led the creative vision for LAPERSONA's breakthrough virtual styling platform, resulting in 300% user engagement growth. Passionate about merging technology with sustainable fashion practices." :
                           selectedProfessional.name.includes('Marcus') ?
                            "Technology leader pioneering the intersection of artificial intelligence and fashion innovation at Nike. Spearheaded the development of AI-powered athletic wear customization platforms, generating $50M+ in new revenue streams. Expert in machine learning applications for fashion trend prediction and consumer behavior analysis." :
                           selectedProfessional.name.includes('Elena') ?
                            "Sustainability advocate driving environmental innovation across Patagonia's global operations. Developed award-winning circular fashion initiatives that reduced waste by 40% while maintaining premium quality standards. Leading voice in sustainable materials research and ethical manufacturing practices." :
                           selectedProfessional.name.includes('David') ?
                            "Strategic investor specializing in fashion technology startups and emerging market trends. Portfolio includes 25+ successful fashion tech companies with combined valuation exceeding $2B. Recognized thought leader in fashion commerce innovation and digital transformation strategies." :
                           selectedProfessional.name.includes('Aria') ?
                            "Digital fashion pioneer creating immersive virtual experiences that bridge physical and digital fashion worlds. Founded three successful fashion tech startups, including a virtual try-on platform acquired for $120M. Expert in AR/VR applications, NFT fashion, and metaverse commerce strategies." :
                            "Luxury brand strategist with expertise in premium market positioning and high-end consumer engagement. Developed multi-million dollar campaigns for top-tier fashion houses, consistently delivering 200%+ ROI. Specializes in brand storytelling, influencer partnerships, and exclusive market development."}
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <Rocket className="h-4 w-4 mr-2" />
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {[
                            selectedProfessional.name.includes('Sarah') ? 
                              "Led $50M AI fashion platform development" :
                              selectedProfessional.name.includes('Marcus') ?
                              "Pioneered Nike's AI customization technology" :
                              selectedProfessional.name.includes('Elena') ?
                              "Reduced Patagonia's carbon footprint by 40%" :
                              selectedProfessional.name.includes('David') ?
                              "Invested in 25+ successful fashion startups" :
                              selectedProfessional.name.includes('Aria') ?
                              "Founded virtual fashion platform (acquired $120M)" :
                              "Generated $200M+ luxury brand revenue",
                            
                            selectedProfessional.name.includes('Sarah') ? 
                              "300% increase in user engagement rates" :
                              selectedProfessional.name.includes('Marcus') ?
                              "Generated $50M+ in new revenue streams" :
                              selectedProfessional.name.includes('Elena') ?
                              "Launched award-winning sustainability initiatives" :
                              selectedProfessional.name.includes('David') ?
                              "Portfolio valuation exceeding $2B" :
                              selectedProfessional.name.includes('Aria') ?
                              "Created immersive AR/VR fashion experiences" :
                              "Delivered 200%+ ROI on luxury campaigns",
                            
                            selectedProfessional.name.includes('Sarah') ? 
                              "Featured in Vogue's Tech Innovators list" :
                              selectedProfessional.name.includes('Marcus') ?
                              "Patent holder for AI fashion algorithms" :
                              selectedProfessional.name.includes('Elena') ?
                              "Keynote speaker at 50+ sustainability events" :
                              selectedProfessional.name.includes('David') ?
                              "Named Top Fashion Tech Investor 2023" :
                              selectedProfessional.name.includes('Aria') ?
                              "Pioneer in NFT fashion marketplace development" :
                              "Strategy advisor to Fortune 500 brands"
                          ].map((achievement, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                              <Star className="w-3 h-3 text-black mt-1 flex-shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <Target className="h-4 w-4 mr-2" />
                          Core Expertise
                        </h4>
                        <ul className="space-y-2">
                          {[
                            selectedProfessional.name.includes('Sarah') ? 
                              ["AI-Driven Design", "Creative Direction", "Fashion Technology", "Team Leadership"] :
                              selectedProfessional.name.includes('Marcus') ?
                              ["Machine Learning", "Fashion AI", "Product Innovation", "Technology Strategy"] :
                              selectedProfessional.name.includes('Elena') ?
                              ["Sustainable Fashion", "Circular Economy", "Environmental Strategy", "Supply Chain"] :
                              selectedProfessional.name.includes('David') ?
                              ["Venture Capital", "Fashion Tech", "Market Analysis", "Strategic Investment"] :
                              selectedProfessional.name.includes('Aria') ?
                              ["Digital Fashion", "AR/VR Technology", "NFT Development", "Virtual Commerce"] :
                              ["Luxury Branding", "Market Strategy", "Consumer Psychology", "Brand Positioning"]
                          ][0].map((skill, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                              <CheckCircle className="w-3 h-3 text-black mt-1 flex-shrink-0" />
                              {skill}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Experience Timeline */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <Briefcase className="h-5 w-5 mr-2" />
                      Professional Experience
                    </h3>
                    <div className="space-y-6">
                      {[
                        {
                          title: selectedProfessional.role,
                          company: selectedProfessional.name.includes('Sarah') ? 'LAPERSONA' :
                                  selectedProfessional.name.includes('Marcus') ? 'Nike' :
                                  selectedProfessional.name.includes('Elena') ? 'Patagonia' :
                                  selectedProfessional.name.includes('David') ? 'Fashion Tech Ventures' :
                                  selectedProfessional.name.includes('Aria') ? 'Digital Fashion Labs' : 'Luxury Brand Consulting',
                          duration: "2021 - Present",
                          description: "Leading innovative projects in fashion technology and sustainability"
                        },
                        {
                          title: selectedProfessional.name.includes('Sarah') ? 'Senior Design Director' :
                                selectedProfessional.name.includes('Marcus') ? 'AI Research Lead' :
                                selectedProfessional.name.includes('Elena') ? 'Sustainability Manager' :
                                selectedProfessional.name.includes('David') ? 'Investment Principal' :
                                selectedProfessional.name.includes('Aria') ? 'VR Product Manager' : 'Brand Strategy Director',
                          company: selectedProfessional.name.includes('Sarah') ? 'Future Fashion Co.' :
                                  selectedProfessional.name.includes('Marcus') ? 'Adidas Innovation Lab' :
                                  selectedProfessional.name.includes('Elena') ? 'Stella McCartney' :
                                  selectedProfessional.name.includes('David') ? 'Sequoia Capital' :
                                  selectedProfessional.name.includes('Aria') ? 'Meta Reality Labs' : 'LVMH Group',
                          duration: "2018 - 2021",
                          description: "Drove strategic initiatives and cross-functional collaboration"
                        },
                        {
                          title: selectedProfessional.name.includes('Sarah') ? 'Creative Lead' :
                                selectedProfessional.name.includes('Marcus') ? 'Machine Learning Engineer' :
                                selectedProfessional.name.includes('Elena') ? 'Environmental Analyst' :
                                selectedProfessional.name.includes('David') ? 'Strategy Consultant' :
                                selectedProfessional.name.includes('Aria') ? 'Product Designer' : 'Marketing Manager',
                          company: selectedProfessional.name.includes('Sarah') ? 'Zara Tech' :
                                  selectedProfessional.name.includes('Marcus') ? 'Google AI' :
                                  selectedProfessional.name.includes('Elena') ? 'H&M Conscious' :
                                  selectedProfessional.name.includes('David') ? 'McKinsey & Company' :
                                  selectedProfessional.name.includes('Aria') ? 'Apple Design' : 'Chanel',
                          duration: "2015 - 2018",
                          description: "Built foundational expertise in industry best practices"
                        }
                      ].map((role, index) => (
                        <div key={index} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div className="w-3 h-3 bg-black rounded-full"></div>
                            {index < 2 && <div className="w-px h-16 bg-gray-300 mt-2"></div>}
                          </div>
                          <div className="flex-1 pb-4">
                            <h4 className="text-black font-semibold">{role.title}</h4>
                            <p className="text-gray-600 text-sm mb-1">{role.company} • {role.duration}</p>
                            <p className="text-gray-700 text-sm">{role.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Publications & Speaking */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <BookmarkPlus className="h-5 w-5 mr-2" />
                      Publications & Speaking
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        {
                          type: "Conference Keynote",
                          title: selectedProfessional.name.includes('Sarah') ? 
                            "AI in Fashion: The Creative Revolution" :
                            selectedProfessional.name.includes('Marcus') ?
                            "Machine Learning for Fashion Innovation" :
                            selectedProfessional.name.includes('Elena') ?
                            "Sustainable Fashion: A Global Imperative" :
                            selectedProfessional.name.includes('David') ?
                            "Investment Trends in Fashion Technology" :
                            selectedProfessional.name.includes('Aria') ?
                            "The Future of Digital Fashion" :
                            "Luxury Brand Strategy in Digital Age",
                          venue: "Fashion Tech Summit 2023"
                        },
                        {
                          type: "Research Paper",
                          title: selectedProfessional.name.includes('Sarah') ? 
                            "Computational Creativity in Fashion Design" :
                            selectedProfessional.name.includes('Marcus') ?
                            "AI Algorithms for Trend Prediction" :
                            selectedProfessional.name.includes('Elena') ?
                            "Circular Economy Models in Fashion" :
                            selectedProfessional.name.includes('David') ?
                            "Fashion Tech Investment Landscape" :
                            selectedProfessional.name.includes('Aria') ?
                            "Virtual Fashion Consumer Behavior" :
                            "Premium Brand Positioning Strategies",
                          venue: "Journal of Fashion Technology"
                        },
                        {
                          type: "Panel Discussion",
                          title: "The Future of Fashion Innovation",
                          venue: "Vogue Business Summit"
                        },
                        {
                          type: "Whitepaper",
                          title: selectedProfessional.name.includes('Sarah') ? 
                            "Design Automation in Fashion" :
                            selectedProfessional.name.includes('Marcus') ?
                            "AI-Powered Fashion Recommendations" :
                            selectedProfessional.name.includes('Elena') ?
                            "Sustainable Materials Innovation" :
                            selectedProfessional.name.includes('David') ?
                            "Fashion Startup Success Metrics" :
                            selectedProfessional.name.includes('Aria') ?
                            "NFT Fashion Market Analysis" :
                            "Luxury Consumer Psychology",
                          venue: "Fashion Innovation Institute"
                        }
                      ].map((publication, index) => (
                        <div key={index} className="bg-gray-50 border border-gray-300 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <FileText className="h-5 w-5 text-black mt-1" />
                            <div>
                              <h4 className="text-black font-medium text-sm">{publication.title}</h4>
                              <p className="text-gray-600 text-xs mb-1">{publication.type}</p>
                              <p className="text-gray-500 text-xs">{publication.venue}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sidebar Content */}
                <div className="lg:col-span-1 space-y-6">
                  {/* Contact Information */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <Mail className="h-5 w-5 mr-2" />
                      Contact & Social
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 text-black" />
                        <div>
                          <p className="text-black text-sm">{selectedProfessional.name.toLowerCase().replace(' ', '.') + '@company.com'}</p>
                          <p className="text-gray-600 text-xs">Professional Email</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Linkedin className="h-4 w-4 text-black" />
                        <div>
                          <p className="text-black text-sm">linkedin.com/in/{selectedProfessional.name.toLowerCase().replace(' ', '')}</p>
                          <p className="text-gray-600 text-xs">LinkedIn Profile</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Twitter className="h-4 w-4 text-black" />
                        <div>
                          <p className="text-black text-sm">@{selectedProfessional.name.split(' ')[0].toLowerCase()}fashion</p>
                          <p className="text-gray-600 text-xs">Twitter Handle</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Globe className="h-4 w-4 text-black" />
                        <div>
                          <p className="text-black text-sm">{selectedProfessional.name.toLowerCase().replace(' ', '') + '.com'}</p>
                          <p className="text-gray-600 text-xs">Personal Website</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Connection Insights */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <Users className="h-5 w-5 mr-2" />
                      Connection Insights
                    </h3>
                    <div className="space-y-4">
                      <div className="bg-blue-50 border border-blue-300 rounded-lg p-4">
                        <h4 className="font-semibold text-black mb-2">Why Connect?</h4>
                        <p className="text-gray-700 text-sm">
                          {selectedProfessional.name.includes('Sarah') ? 
                            "Sarah's expertise in AI-driven fashion design could provide valuable insights for your creative projects and technology integration strategies." :
                           selectedProfessional.name.includes('Marcus') ?
                            "Marcus's deep knowledge of fashion AI and machine learning could accelerate your technology innovation initiatives and product development." :
                           selectedProfessional.name.includes('Elena') ?
                            "Elena's sustainability leadership could help advance your environmental initiatives and sustainable fashion practices." :
                           selectedProfessional.name.includes('David') ?
                            "David's investment expertise and startup network could provide funding opportunities and strategic business connections." :
                           selectedProfessional.name.includes('Aria') ?
                            "Aria's digital fashion pioneering could help you navigate virtual commerce and emerging metaverse opportunities." :
                            "James's luxury brand strategy expertise could elevate your premium market positioning and high-end consumer engagement."}
                        </p>
                      </div>
                      
                      <div className="space-y-3">
                        <h4 className="font-semibold text-black">Mutual Connections</h4>
                        {[
                          'Alexandra Kim - Fashion Tech Advisor',
                          'Michael Chen - Creative Director at LAPERSONA',
                          'Sofia Rodriguez - Sustainability Consultant'
                        ].slice(0, selectedProfessional.mutual > 20 ? 3 : 2).map((connection, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-xs">
                              {connection.split(' ')[0][0]}{connection.split(' ')[1][0]}
                            </div>
                            <span className="text-gray-600 text-sm">{connection}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Activity & Engagement */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <Activity className="h-5 w-5 mr-2" />
                      Recent Activity
                    </h3>
                    <div className="space-y-4">
                      {[
                        {
                          type: "Post",
                          content: selectedProfessional.name.includes('Sarah') ? 
                            "Excited to share our latest AI fashion design breakthrough..." :
                            selectedProfessional.name.includes('Marcus') ?
                            "Nike's new ML algorithms are revolutionizing personalization..." :
                            selectedProfessional.name.includes('Elena') ?
                            "Patagonia's latest sustainability milestone achieved..." :
                            selectedProfessional.name.includes('David') ?
                            "Investment trends in fashion tech looking promising..." :
                            selectedProfessional.name.includes('Aria') ?
                            "The virtual fashion landscape is evolving rapidly..." :
                            "Luxury brand strategies in the digital age...",
                          time: "2 days ago"
                        },
                        {
                          type: "Article Share",
                          content: "The Future of Sustainable Fashion Technology",
                          time: "1 week ago"
                        },
                        {
                          type: "Event",
                          content: "Speaking at Fashion Innovation Conference 2024",
                          time: "2 weeks ago"
                        }
                      ].map((activity, index) => (
                        <div key={index} className="border-l-2 border-gray-200 pl-4">
                          <div className="flex justify-between items-start mb-1">
                            <span className="text-black font-medium text-sm">{activity.type}</span>
                            <span className="text-gray-500 text-xs">{activity.time}</span>
                          </div>
                          <p className="text-gray-600 text-sm">{activity.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Collaboration Opportunities */}
                  <div className="bg-white p-6 rounded-lg border border-black">
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                      <Rocket className="h-5 w-5 mr-2" />
                      Collaboration Ideas
                    </h3>
                    <div className="space-y-3">
                      {[
                        selectedProfessional.name.includes('Sarah') ? 
                          "AI Design Workshop" :
                          selectedProfessional.name.includes('Marcus') ?
                          "ML Fashion Project" :
                          selectedProfessional.name.includes('Elena') ?
                          "Sustainability Initiative" :
                          selectedProfessional.name.includes('David') ?
                          "Investment Strategy Session" :
                          selectedProfessional.name.includes('Aria') ?
                          "Virtual Fashion Platform" :
                          "Luxury Brand Campaign",
                        "Industry Research Partnership",
                        "Conference Co-Speaking",
                        "Mentorship Exchange"
                      ].map((opportunity, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Target className="h-4 w-4 text-black" />
                          <span className="text-gray-600 text-sm">{opportunity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6 border-t border-gray-300">
                <Button
                  variant="outline"
                  onClick={() => setShowProfessionalProfileModal(false)}
                  className="flex-1 border-black text-black bg-white"
                >
                  <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                  Back to Network
                </Button>
                <Button
                  variant="outline"
                  className="border-black text-black bg-white px-6"
                  onClick={() => {
                    toast({
                      title: "Profile Saved",
                      description: `${selectedProfessional.name}'s profile has been saved to your contacts.`,
                    });
                  }}
                >
                  <Bookmark className="h-4 w-4 mr-2" />
                  Save Profile
                </Button>
                <Button
                  className="bg-black text-white px-6"
                  onClick={() => {
                    toast({
                      title: "Connection Request Sent",
                      description: `Your connection request has been sent to ${selectedProfessional.name}.`,
                    });
                    setShowProfessionalProfileModal(false);
                  }}
                >
                  <Send className="h-4 w-4 mr-2" />
                  Send Connection Request
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Comprehensive Learn Skill Modal */}
      <Dialog open={isLearnSkillModalOpen} onOpenChange={() => setIsLearnSkillModalOpen(false)}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Brain className="h-6 w-6" />
              Fashion Skills Academy
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  learnSkillStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <span className={`text-sm ${learnSkillStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Skill Overview
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${learnSkillStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  learnSkillStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <span className={`text-sm ${learnSkillStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Learning Path
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${learnSkillStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  learnSkillStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  3
                </div>
                <span className={`text-sm ${learnSkillStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Mentorship & Community
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${learnSkillStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  learnSkillStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  4
                </div>
                <span className={`text-sm ${learnSkillStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Career Outcomes
                </span>
              </div>
            </div>

            {/* Current Progress Banner */}
            <div className="rounded-lg p-4 border-l-4 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-black text-lg">Your Learning Progress</h4>
                  <p className="text-sm text-gray-600">{skillLearningData.progressTracking.hoursCompleted} hours completed • {skillLearningData.progressTracking.completedModules} of {skillLearningData.progressTracking.totalModules} modules</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-purple-100 text-purple-800">
                    <Trophy className="h-3 w-3 mr-1" />
                    {skillLearningData.progressTracking.certificatesEarned} Certificates
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-800">
                    <Activity className="h-3 w-3 mr-1" />
                    {skillLearningData.progressTracking.overallProgress}% Complete
                  </Badge>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Overall Progress</span>
                  <span className="font-medium text-purple-600">{skillLearningData.progressTracking.overallProgress}%</span>
                </div>
                <Progress value={skillLearningData.progressTracking.overallProgress} className="h-3" />
              </div>
            </div>

            {selectedLearnSkillData && (
              <>
                {/* Step 1: Skill Overview */}
                {learnSkillStep === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Skill Learning Overview</h3>
                    
                    {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths] && (
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="p-4 bg-white border border-gray-200 rounded-lg">
                            <h4 className="font-semibold text-black text-lg mb-3">
                              {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].title}
                            </h4>
                            <p className="text-gray-600 mb-4">
                              {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].description}
                            </p>
                            
                            <div className="space-y-3">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Current Level:</span>
                                <span className="font-medium text-black">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].currentLevel}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Target Level:</span>
                                <span className="font-medium text-green-600">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].targetLevel}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Completion Time:</span>
                                <span className="font-medium text-blue-600">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].completionTime}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Difficulty:</span>
                                <Badge className={`${
                                  skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].difficulty === 'Advanced' ? 'bg-red-100 text-red-800' :
                                  skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-green-100 text-green-800'
                                }`}>
                                  {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].difficulty}
                                </Badge>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <h5 className="font-medium text-yellow-800 mb-3">📚 Prerequisites</h5>
                            <div className="space-y-2">
                              {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].prerequisites.map((prereq, index) => (
                                <div key={index} className="flex items-center gap-2">
                                  <CheckCircle className="h-4 w-4 text-yellow-600" />
                                  <span className="text-yellow-700 text-sm">{prereq}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                            <h5 className="font-medium text-green-800 mb-3">🎯 Learning Benefits</h5>
                            <div className="space-y-2 text-sm text-green-700">
                              <div>• Master cutting-edge industry skills</div>
                              <div>• Increase your market value significantly</div>
                              <div>• Access to exclusive job opportunities</div>
                              <div>• Build a portfolio of practical projects</div>
                              <div>• Connect with industry professionals</div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-semibold text-black">What You'll Learn</h4>
                          
                          <div className="space-y-3">
                            {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].learningModules.slice(0, 3).map((module, index) => (
                              <div key={index} className="p-3 bg-white border border-gray-200 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                  <h5 className="font-medium text-black">{module.module}</h5>
                                  <Badge className="bg-gray-100 text-gray-700 text-xs">{module.duration}</Badge>
                                </div>
                                <p className="text-sm text-gray-600 mb-2">Key topics:</p>
                                <div className="flex flex-wrap gap-1">
                                  {module.topics.slice(0, 2).map((topic, topicIndex) => (
                                    <span key={topicIndex} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                                      {topic}
                                    </span>
                                  ))}
                                  {module.topics.length > 2 && (
                                    <span className="px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded">
                                      +{module.topics.length - 2} more
                                    </span>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <h5 className="font-medium text-blue-800 mb-3">💼 Career Impact</h5>
                            <div className="space-y-2 text-sm text-blue-700">
                              <div className="flex justify-between">
                                <span>Salary Increase Potential:</span>
                                <span className="font-medium">+25-40%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Job Opportunities:</span>
                                <span className="font-medium">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].careerOutcomes[0].jobOpenings}+ openings</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Market Demand:</span>
                                <span className="font-medium">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].careerOutcomes[0].demandLevel}</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                            <h5 className="font-medium text-purple-800 mb-3">🏆 Success Metrics</h5>
                            <div className="grid grid-cols-2 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-purple-700">89%</div>
                                <div className="text-xs text-purple-600">Job Placement Rate</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-700">34%</div>
                                <div className="text-xs text-purple-600">Avg Salary Increase</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-700">4.8★</div>
                                <div className="text-xs text-purple-600">Course Rating</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-700">2,847</div>
                                <div className="text-xs text-purple-600">Alumni Network</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Step 2: Learning Path */}
                {learnSkillStep === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Comprehensive Learning Path</h3>
                    
                    {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths] && (
                      <div className="space-y-4">
                        {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].learningModules.map((module, index) => (
                          <div key={index} className="p-4 bg-white border border-gray-200 rounded-lg">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-medium">
                                  {index + 1}
                                </div>
                                <div>
                                  <h4 className="font-semibold text-black text-lg">{module.module}</h4>
                                  <p className="text-gray-600 text-sm">{module.duration} • {module.difficulty} Level</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <Badge className="bg-gray-100 text-gray-700">
                                  {module.topics.length} Topics
                                </Badge>
                                <div className="text-sm text-gray-600 mt-1">{module.practicalProjects.length} Projects</div>
                              </div>
                            </div>

                            <div className="grid md:grid-cols-3 gap-4">
                              <div>
                                <h5 className="font-medium text-black mb-2">📚 Key Topics</h5>
                                <div className="space-y-1">
                                  {module.topics.map((topic, topicIndex) => (
                                    <div key={topicIndex} className="flex items-start gap-2 text-sm">
                                      <CheckCircle className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
                                      <span className="text-gray-700">{topic}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h5 className="font-medium text-black mb-2">🛠️ Practical Projects</h5>
                                <div className="space-y-1">
                                  {module.practicalProjects.map((project, projectIndex) => (
                                    <div key={projectIndex} className="flex items-start gap-2 text-sm">
                                      <Rocket className="h-3 w-3 text-blue-500 mt-1 flex-shrink-0" />
                                      <span className="text-gray-700">{project}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h5 className="font-medium text-black mb-2">🎯 Skills Gained</h5>
                                <div className="flex flex-wrap gap-1">
                                  {module.skills.map((skill, skillIndex) => (
                                    <span key={skillIndex} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                                <div className="mt-3">
                                  <div className="text-xs text-gray-600 mb-1">Progress</div>
                                  <Progress value={module.progress} className="h-2" />
                                </div>
                              </div>
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span>Status: {module.completed ? "✅ Completed" : "📚 Available"}</span>
                                <span>Progress: {module.progress}%</span>
                              </div>
                              <Button size="sm" className={`${
                                module.completed ? 'bg-green-100 text-green-800' : 'bg-black text-white'
                              }`}>
                                {module.completed ? "Review Module" : "Start Learning"}
                              </Button>
                            </div>
                          </div>
                        ))}

                        {/* Skill Assessment */}
                        <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h4 className="font-semibold text-black text-lg">📊 Skill Assessment</h4>
                              <p className="text-gray-600">Evaluate your current knowledge level</p>
                            </div>
                            <Badge className="bg-purple-100 text-purple-800">
                              {skillLearningData.skillAssessment.totalQuestions} Questions
                            </Badge>
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600">Assessment Areas:</span>
                                  <span className="font-medium text-black">{skillLearningData.skillAssessment.categories.length} Categories</span>
                                </div>
                                <div className="flex flex-wrap gap-1">
                                  {skillLearningData.skillAssessment.categories.map((category, index) => (
                                    <span key={index} className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded">
                                      {category}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <div>
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600">Previous Score:</span>
                                  <span className="font-medium text-blue-600">{skillLearningData.skillAssessment.previousScore}%</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600">Estimated Time:</span>
                                  <span className="font-medium text-black">{skillLearningData.skillAssessment.estimatedTime}</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4">
                            <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                              <Target className="h-4 w-4 mr-2" />
                              Take Skill Assessment
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Step 3: Mentorship & Community */}
                {learnSkillStep === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Mentorship & Learning Community</h3>
                    
                    {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths] && 
                     skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].mentorship && (
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-black">Expert Mentors</h4>
                          
                          <div className="space-y-4">
                            {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].mentorship.mentors.map((mentor, index) => (
                              <div key={index} className="p-4 bg-white border border-gray-200 rounded-lg">
                                <div className="flex items-start gap-3 mb-3">
                                  <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-bold">
                                    {mentor.name.split(' ').map(n => n[0]).join('')}
                                  </div>
                                  <div className="flex-1">
                                    <h5 className="font-semibold text-black">{mentor.name}</h5>
                                    <p className="text-gray-600 text-sm">{mentor.title}</p>
                                    <div className="flex items-center gap-2 mt-1">
                                      <div className="flex items-center gap-1">
                                        <Star className="h-3 w-3 text-yellow-500 fill-current" />
                                        <span className="text-xs text-gray-600">{mentor.rating}</span>
                                      </div>
                                      <div className="text-xs text-gray-500">•</div>
                                      <div className="text-xs text-gray-600">{mentor.sessions} sessions</div>
                                    </div>
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                                  <div>
                                    <span className="text-gray-600">Experience:</span>
                                    <div className="font-medium text-black">{mentor.experience}</div>
                                  </div>
                                  <div>
                                    <span className="text-gray-600">Response Time:</span>
                                    <div className="font-medium text-green-600">{mentor.responseTime}</div>
                                  </div>
                                  <div>
                                    <span className="text-gray-600">Rate:</span>
                                    <div className="font-medium text-blue-600">{mentor.rate}</div>
                                  </div>
                                  <div>
                                    <span className="text-gray-600">Available:</span>
                                    <div className="font-medium text-purple-600">{mentor.availability}</div>
                                  </div>
                                </div>

                                <div className="mb-3">
                                  <p className="text-gray-600 text-xs mb-2">Specialties:</p>
                                  <div className="flex flex-wrap gap-1">
                                    {mentor.specialties.map((specialty, specIndex) => (
                                      <span key={specIndex} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                                        {specialty}
                                      </span>
                                    ))}
                                  </div>
                                </div>

                                <Button size="sm" className="w-full bg-black text-white">
                                  <Users className="h-4 w-4 mr-2" />
                                  Book Session
                                </Button>
                              </div>
                            ))}
                          </div>

                          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <h5 className="font-medium text-blue-800 mb-3">📅 Group Learning Sessions</h5>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-blue-700">Next Session:</span>
                                <span className="font-medium text-black">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].mentorship.groupSessions.nextSession}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-blue-700">Topic:</span>
                                <span className="font-medium text-black">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].mentorship.groupSessions.topic}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-blue-700">Participants:</span>
                                <span className="font-medium text-blue-600">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].mentorship.groupSessions.participants} registered</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-blue-700">Duration:</span>
                                <span className="font-medium text-black">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].mentorship.groupSessions.duration}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-blue-700">Cost:</span>
                                <span className="font-medium text-green-600">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].mentorship.groupSessions.cost}</span>
                              </div>
                            </div>
                            <Button size="sm" className="w-full mt-3 bg-blue-600 text-white">
                              <Calendar className="h-4 w-4 mr-2" />
                              Join Group Session
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-semibold text-black">Learning Community</h4>
                          
                          <div className="p-4 bg-white border border-gray-200 rounded-lg">
                            <h5 className="font-semibold text-black mb-3">👥 Community Stats</h5>
                            <div className="grid grid-cols-2 gap-4 text-center mb-4">
                              <div>
                                <div className="text-xl font-bold text-black">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].community?.totalMembers}</div>
                                <div className="text-xs text-gray-600">Total Members</div>
                              </div>
                              <div>
                                <div className="text-xl font-bold text-blue-600">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].community?.activeDiscussions}</div>
                                <div className="text-xs text-gray-600">Active Discussions</div>
                              </div>
                              <div>
                                <div className="text-xl font-bold text-green-600">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].community?.weeklyEvents}</div>
                                <div className="text-xs text-gray-600">Weekly Events</div>
                              </div>
                              <div>
                                <div className="text-xl font-bold text-purple-600">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].community?.jobPlacements}</div>
                                <div className="text-xs text-gray-600">Job Placements</div>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Avg Salary Increase:</span>
                                <span className="font-medium text-green-600">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].community?.averageSalaryIncrease}</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                            <h5 className="font-medium text-black mb-3">💬 Top Community Channels</h5>
                            <div className="space-y-2">
                              {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].community?.topChannels.map((channel, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white rounded border">
                                  <span className="text-sm font-mono text-gray-700">{channel}</span>
                                  <Badge className="bg-gray-100 text-gray-600 text-xs">
                                    {Math.floor(Math.random() * 50) + 10} online
                                  </Badge>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <h5 className="font-medium text-yellow-800 mb-3">🏆 Certifications Available</h5>
                            <div className="space-y-3">
                              {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].certifications?.map((cert, index) => (
                                <div key={index} className="p-3 bg-white rounded border">
                                  <div className="flex items-start justify-between mb-2">
                                    <div>
                                      <h6 className="font-medium text-black text-sm">{cert.name}</h6>
                                      <p className="text-gray-600 text-xs">by {cert.provider}</p>
                                    </div>
                                    <Badge className="bg-yellow-100 text-yellow-800 text-xs">
                                      {cert.recognitionLevel}
                                    </Badge>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div>
                                      <span className="text-gray-600">Duration:</span>
                                      <div className="font-medium text-black">{cert.duration}</div>
                                    </div>
                                    <div>
                                      <span className="text-gray-600">Cost:</span>
                                      <div className="font-medium text-green-600">{cert.cost}</div>
                                    </div>
                                  </div>
                                  <div className="mt-2">
                                    <div className="flex items-center justify-between text-xs">
                                      <span className="text-gray-600">Completion Rate</span>
                                      <span className="font-medium text-blue-600">{cert.completionRate}%</span>
                                    </div>
                                    <Progress value={cert.completionRate} className="h-1 mt-1" />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <Button className="w-full bg-black text-white">
                            <Users className="h-4 w-4 mr-2" />
                            Join Learning Community
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Step 4: Career Outcomes */}
                {learnSkillStep === 4 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Career Outcomes & Opportunities</h3>
                    
                    {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths] && (
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-black">Career Opportunities</h4>
                          
                          <div className="space-y-4">
                            {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].careerOutcomes.map((outcome, index) => (
                              <div key={index} className="p-4 bg-white border border-gray-200 rounded-lg">
                                <div className="flex items-start justify-between mb-3">
                                  <div>
                                    <h5 className="font-semibold text-black text-lg">{outcome.role}</h5>
                                    <p className="text-gray-600 text-sm">Average Salary: {outcome.averageSalary}</p>
                                  </div>
                                  <div className="text-right">
                                    <Badge className={`${
                                      outcome.demandLevel === 'Very High' ? 'bg-green-100 text-green-800' :
                                      outcome.demandLevel === 'High' ? 'bg-blue-100 text-blue-800' :
                                      'bg-yellow-100 text-yellow-800'
                                    }`}>
                                      {outcome.demandLevel}
                                    </Badge>
                                    <div className="text-sm text-gray-600 mt-1">{outcome.jobOpenings} openings</div>
                                  </div>
                                </div>

                                <div className="space-y-3">
                                  <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Growth Rate:</span>
                                    <span className="font-medium text-green-600">{outcome.growthRate} YoY</span>
                                  </div>

                                  <div>
                                    <p className="text-gray-600 text-sm mb-2">Hiring Companies:</p>
                                    <div className="flex flex-wrap gap-1">
                                      {outcome.companies.map((company, companyIndex) => (
                                        <span key={companyIndex} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                                          {company}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                </div>

                                <Button size="sm" className="w-full mt-3 bg-black text-white">
                                  <Search className="h-4 w-4 mr-2" />
                                  View {outcome.jobOpenings} Job Openings
                                </Button>
                              </div>
                            ))}
                          </div>

                          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                            <h5 className="font-medium text-green-800 mb-3">🎯 Your Personalized Career Plan</h5>
                            <div className="space-y-3 text-sm">
                              <div className="flex justify-between">
                                <span className="text-green-700">Current Role:</span>
                                <span className="font-medium text-black">{skillLearningData.personalizedPlan.goalSetting.currentRole}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-green-700">Target Role:</span>
                                <span className="font-medium text-black">{skillLearningData.personalizedPlan.goalSetting.targetRole}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-green-700">Timeline:</span>
                                <span className="font-medium text-blue-600">{skillLearningData.personalizedPlan.goalSetting.timeline}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-green-700">Salary Target:</span>
                                <span className="font-medium text-green-600">{skillLearningData.personalizedPlan.goalSetting.salaryTarget}</span>
                              </div>
                            </div>

                            <div className="mt-3">
                              <p className="text-green-700 text-xs mb-2">Priority Skills to Master:</p>
                              <div className="flex flex-wrap gap-1">
                                {skillLearningData.personalizedPlan.goalSetting.prioritySkills.map((skill, skillIndex) => (
                                  <span key={skillIndex} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-semibold text-black">Learning Resources</h4>
                          
                          <div className="p-4 bg-white border border-gray-200 rounded-lg">
                            <h5 className="font-semibold text-black mb-3">📚 Available Resources</h5>
                            <div className="grid grid-cols-2 gap-4 text-center mb-4">
                              <div>
                                <div className="text-xl font-bold text-blue-600">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].resources?.courses}</div>
                                <div className="text-xs text-gray-600">Courses</div>
                              </div>
                              <div>
                                <div className="text-xl font-bold text-green-600">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].resources?.tutorials}</div>
                                <div className="text-xs text-gray-600">Tutorials</div>
                              </div>
                              <div>
                                <div className="text-xl font-bold text-purple-600">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].resources?.projects}</div>
                                <div className="text-xs text-gray-600">Projects</div>
                              </div>
                              <div>
                                <div className="text-xl font-bold text-yellow-600">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].resources?.datasets}</div>
                                <div className="text-xs text-gray-600">Datasets</div>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div>
                                <p className="text-gray-600 text-sm mb-2">Development Tools:</p>
                                <div className="flex flex-wrap gap-1">
                                  {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].resources?.tools.slice(0, 3).map((tool, toolIndex) => (
                                    <span key={toolIndex} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                                      {tool}
                                    </span>
                                  ))}
                                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                                    +{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].resources?.tools.length! - 3} more
                                  </span>
                                </div>
                              </div>

                              <div>
                                <p className="text-gray-600 text-sm mb-2">Learning Platforms:</p>
                                <div className="flex flex-wrap gap-1">
                                  {skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].resources?.platforms.slice(0, 2).map((platform, platformIndex) => (
                                    <span key={platformIndex} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">
                                      {platform}
                                    </span>
                                  ))}
                                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                                    +{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].resources?.platforms.length! - 2} more
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <h5 className="font-medium text-blue-800 mb-3">📅 Weekly Learning Schedule</h5>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-blue-700">Time Commitment:</span>
                                <span className="font-medium text-black">{skillLearningData.personalizedPlan.weeklyPlan.hoursPerWeek} hours/week</span>
                              </div>
                            </div>

                            <div className="mt-3">
                              <p className="text-blue-700 text-xs mb-2">Suggested Schedule:</p>
                              <div className="space-y-1">
                                {skillLearningData.personalizedPlan.weeklyPlan.studySchedule.map((schedule, scheduleIndex) => (
                                  <div key={scheduleIndex} className="text-xs text-blue-600 bg-blue-100 p-2 rounded">
                                    {schedule}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                            <h5 className="font-medium text-purple-800 mb-3">🎯 Learning Milestones</h5>
                            <div className="space-y-2">
                              {skillLearningData.personalizedPlan.weeklyPlan.milestones.map((milestone, milestoneIndex) => (
                                <div key={milestoneIndex} className="flex items-center justify-between p-2 bg-white rounded border">
                                  <div>
                                    <div className="text-sm font-medium text-black">Week {milestone.week}</div>
                                    <div className="text-xs text-gray-600">{milestone.goal}</div>
                                  </div>
                                  <Badge className={`text-xs ${
                                    milestone.status === 'upcoming' ? 'bg-purple-100 text-purple-800' :
                                    milestone.status === 'completed' ? 'bg-green-100 text-green-800' :
                                    'bg-yellow-100 text-yellow-800'
                                  }`}>
                                    {milestone.status}
                                  </Badge>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                            <h5 className="font-medium text-black mb-3">📊 Next Milestone</h5>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Goal:</span>
                                <span className="font-medium text-black">{skillLearningData.progressTracking.nextMilestone.name}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Due Date:</span>
                                <span className="font-medium text-blue-600">{skillLearningData.progressTracking.nextMilestone.dueDate}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Tasks Remaining:</span>
                                <span className="font-medium text-yellow-600">{skillLearningData.progressTracking.nextMilestone.remainingTasks}</span>
                              </div>
                            </div>
                            <div className="mt-3">
                              <div className="flex items-center justify-between text-sm mb-1">
                                <span className="text-gray-600">Progress</span>
                                <span className="font-medium text-black">{skillLearningData.progressTracking.nextMilestone.progress}%</span>
                              </div>
                              <Progress value={skillLearningData.progressTracking.nextMilestone.progress} className="h-2" />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Final Action Summary */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-black mb-3">🚀 Ready to Start Learning?</h4>
                      <div className="grid md:grid-cols-4 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-black">{skillLearningData.progressTracking.totalModules}</div>
                          <div className="text-sm text-gray-600">Learning Modules</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">{skillLearningData.progressTracking.totalHours}</div>
                          <div className="text-sm text-gray-600">Total Hours</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">{skillLearningData.learningPaths[selectedLearnSkillData.skill as keyof typeof skillLearningData.learningPaths].careerOutcomes[0].jobOpenings}+</div>
                          <div className="text-sm text-gray-600">Job Opportunities</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">34%</div>
                          <div className="text-sm text-gray-600">Avg Salary Increase</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {learnSkillStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setLearnSkillStep(learnSkillStep - 1)}
                    className="border-gray-300"
                  >
                    <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {learnSkillStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to begin your journey?</div>
                    <div className="text-xl font-bold text-black">{skillLearningData.personalizedPlan.goalSetting.timeline} to success</div>
                  </div>
                )}
                
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    if (learnSkillStep < 4) {
                      setLearnSkillStep(learnSkillStep + 1);
                    } else {
                      // Start learning process
                      toast({
                        title: "Learning Path Started!",
                        description: `Your ${selectedLearnSkillData?.skill} learning journey has begun. Check your dashboard for progress tracking.`,
                      });
                      setIsLearnSkillModalOpen(false);
                      setLearnSkillStep(1);
                    }
                  }}
                >
                  {learnSkillStep === 4 ? (
                    <>
                      <Rocket className="h-4 w-4 mr-2" />
                      Start Learning Path
                    </>
                  ) : (
                    <>
                      Next
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}