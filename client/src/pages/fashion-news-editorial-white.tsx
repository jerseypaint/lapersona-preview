import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { 
  PenTool, 
  Eye, 
  Heart, 
  MessageCircle, 
  Share, 
  Bookmark, 
  Search, 
  Filter, 
  Clock, 
  TrendingUp, 
  Users, 
  Globe, 
  Zap, 
  Camera, 
  Video, 
  Edit3, 
  Send, 
  Crown, 
  Sparkles,
  Play,
  Image as ImageIcon,
  BarChart3,
  CheckCircle,
  Plus,
  Flame,
  FileText,
  Archive,
  Download,
  Upload,
  Lightbulb,
  Target,
  Type,
  AlignLeft,
  Settings,
  Wand2,
  RefreshCw,
  Copy,
  Save,
  ChevronRight,
  ArrowUpRight,
  Bot,
  Brain,
  Shield,
  Star,
  Network,
  Workflow,
  Palette,
  MessageSquare,
  ArrowRight,
  Crop,
  Sun,
  Contrast,
  Maximize,
  Droplets,
  Info,
  Sliders,
  Maximize2,
  Bold,
  Italic,
  Underline,
  Shapes,
  Square,
  Circle,
  Triangle,
  Bell
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function FashionNewsEditorial() {
  const [location] = useLocation();
  
  // Parse URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const initialTab = urlParams.get('tab') || 'feed';
  const initialCategory = urlParams.get('category') || 'trending';
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [isWriting, setIsWriting] = useState(false);
  const [liveMetrics, setLiveMetrics] = useState({
    readers: 47239,
    engagement: 8.7,
    revenue: 2847.32,
    trending: 12
  });
  const [wordCount, setWordCount] = useState(0);
  const [readingTime, setReadingTime] = useState(0);
  const [activeTab, setActiveTab] = useState(initialTab);
  const [showArticleGeneratorModal, setShowArticleGeneratorModal] = useState(false);
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showFiltersModal, setShowFiltersModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    dateRange: 'all',
    author: 'all',
    tags: [] as string[],
    contentType: 'all',
    status: 'all',
    wordCount: 'all',
    trending: false,
    premium: false
  });
  const [showAIWritingModal, setShowAIWritingModal] = useState(false);
  const [writingText, setWritingText] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState<Array<{type: string, text: string}>>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showPhotoEditorModal, setShowPhotoEditorModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [editedImage, setEditedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showAIStyleAssistantModal, setShowAIStyleAssistantModal] = useState(false);
  const [aiStyleAssistantStep, setAiStyleAssistantStep] = useState(1);
  const [showPhotoLibraryModal, setShowPhotoLibraryModal] = useState(false);
  const [photoLibraryStep, setPhotoLibraryStep] = useState(1);
  const [showSeoOptimizerModal, setShowSeoOptimizerModal] = useState(false);
  const [seoOptimizerStep, setSeoOptimizerStep] = useState(1);
  const [showAIWritingAssistantModal, setShowAIWritingAssistantModal] = useState(false);
  const [aiWritingAssistantStep, setAiWritingAssistantStep] = useState(1);
  const [photoEditorStep, setPhotoEditorStep] = useState(1);
  const [showAnalyticsStudioModal, setShowAnalyticsStudioModal] = useState(false);
  const [analyticsStudioStep, setAnalyticsStudioStep] = useState(1);
  const [showAnalyzeTextDetails, setShowAnalyzeTextDetails] = useState(false);
  const [analyzeTextDetailsStep, setAnalyzeTextDetailsStep] = useState(1);
  const [showImproveFlowDetails, setShowImproveFlowDetails] = useState(false);
  const [improveFlowDetailsStep, setImproveFlowDetailsStep] = useState(1);
  const [showEnhanceClarityDetails, setShowEnhanceClarityDetails] = useState(false);
  const [enhanceClarityDetailsStep, setEnhanceClarityDetailsStep] = useState(1);
  const [showAddStyleDetails, setShowAddStyleDetails] = useState(false);
  const [addStyleDetailsStep, setAddStyleDetailsStep] = useState(1);
  const [showLaunchPhotoEditorDetails, setShowLaunchPhotoEditorDetails] = useState(false);
  const [launchPhotoEditorDetailsStep, setLaunchPhotoEditorDetailsStep] = useState(1);
  const [showAnalyticsStudioDetails, setShowAnalyticsStudioDetails] = useState(false);
  const [analyticsStudioDetailsStep, setAnalyticsStudioDetailsStep] = useState(1);
  const [showSeoOptimizerDetails, setShowSeoOptimizerDetails] = useState(false);
  const [seoOptimizerDetailsStep, setSeoOptimizerDetailsStep] = useState(1);
  const [showAiStyleAssistantDetails, setShowAiStyleAssistantDetails] = useState(false);
  const [aiStyleAssistantDetailsStep, setAiStyleAssistantDetailsStep] = useState(1);
  const [showPhotoLibraryDetails, setShowPhotoLibraryDetails] = useState(false);
  const [photoLibraryDetailsStep, setPhotoLibraryDetailsStep] = useState(1);
  const [showArticleGeneratorDetails, setShowArticleGeneratorDetails] = useState(false);
  const [articleGeneratorDetailsStep, setArticleGeneratorDetailsStep] = useState(1);
  const [showUseTemplateDetails, setShowUseTemplateDetails] = useState(false);
  const [useTemplateDetailsStep, setUseTemplateDetailsStep] = useState(1);
  const [showSaveDraftDetails, setShowSaveDraftDetails] = useState(false);
  const [saveDraftDetailsStep, setSaveDraftDetailsStep] = useState(1);
  const [showImproveGrammarDetails, setShowImproveGrammarDetails] = useState(false);
  const [improveGrammarDetailsStep, setImproveGrammarDetailsStep] = useState(1);
  const [showSeoOptimizeDetails, setShowSeoOptimizeDetails] = useState(false);
  const [seoOptimizeDetailsStep, setSeoOptimizeDetailsStep] = useState(1);
  const [showToneAdjustDetails, setShowToneAdjustDetails] = useState(false);
  const [toneAdjustDetailsStep, setToneAdjustDetailsStep] = useState(1);
  const [showPreviewDetails, setShowPreviewDetails] = useState(false);
  const [previewDetailsStep, setPreviewDetailsStep] = useState(1);
  const [showSaveDetails, setShowSaveDetails] = useState(false);
  const [saveDetailsStep, setSaveDetailsStep] = useState(1);
  const { toast } = useToast();

  // Comprehensive AI Style Assistant Data
  const [aiStyleAssistantData] = useState({
    overview: {
      totalStyles: 12847,
      dailyRecommendations: 2834,
      activeUsers: 8294,
      accuracyRate: "97.3%",
      processingSpeed: "< 0.2s",
      trendsAnalyzed: 1894,
      fashionCategories: 28,
      aiConfidence: "98.1%"
    },
    capabilities: {
      styleAnalysis: {
        name: "Advanced Style Analysis",
        description: "Deep learning algorithms analyze fashion trends, color palettes, and style preferences to provide personalized recommendations",
        features: [
          "Personal style DNA profiling with comprehensive preference mapping",
          "Color harmony analysis based on skin tone and seasonal palettes", 
          "Body type and fit recommendations for optimal styling choices",
          "Trend integration with real-time fashion industry data"
        ],
        accuracy: "97.8%",
        responseTime: "< 0.15s"
      },
      trendPrediction: {
        name: "Fashion Trend Prediction",
        description: "AI-powered trend forecasting using runway data, social media analytics, and global fashion movements",
        features: [
          "Real-time runway analysis from major fashion weeks worldwide",
          "Social media trend monitoring across Instagram, TikTok, and Pinterest",
          "Celebrity influence tracking and style adoption patterns",
          "Seasonal trend forecasting with 95% accuracy rate"
        ],
        accuracy: "95.4%",
        responseTime: "< 0.3s"
      },
      personalizedStyling: {
        name: "Personalized Fashion Styling",
        description: "Custom outfit recommendations based on individual preferences, lifestyle, and fashion goals",
        features: [
          "Wardrobe optimization with existing pieces integration",
          "Occasion-specific styling for work, events, and casual wear",
          "Budget-conscious recommendations with price range filtering",
          "Seasonal wardrobe planning and capsule collection creation"
        ],
        accuracy: "96.7%",
        responseTime: "< 0.25s"
      }
    },
    technicalInfrastructure: {
      aiModels: "Advanced neural networks trained on 50M+ fashion images and styling combinations",
      dataProcessing: "Real-time analysis of 100K+ daily fashion posts and runway shows",
      mlAlgorithms: "Proprietary machine learning algorithms for style pattern recognition",
      cloudInfrastructure: "Scalable cloud computing with 99.9% uptime and global content delivery",
      apiIntegration: "RESTful APIs with real-time synchronization across fashion platforms",
      securityProtocol: "Enterprise-grade security with end-to-end encryption"
    },
    professionalFeatures: {
      editorialSupport: "AI-powered fashion editorial assistance for writers and content creators",
      brandIntegration: "Direct integration with fashion brands for exclusive styling opportunities",
      influencerTools: "Professional influencer toolkit with campaign management capabilities",
      analyticsReporting: "Comprehensive styling analytics with ROI tracking and performance insights",
      expertNetwork: "Access to professional stylists and fashion consultants worldwide",
      customization: "Fully customizable AI models for specific brand and client requirements"
    },
    userMetrics: {
      satisfactionRate: 96.2,
      adoptionRate: 89.7,
      retentionRate: 94.8,
      recommendationAccuracy: 97.3,
      userEngagement: 87.4,
      professionalUsage: 78.9
    }
  });

  // Comprehensive Photo Library Data
  const [photoLibraryData] = useState({
    overview: {
      totalImages: 47832,
      dailyUploads: 2947,
      activeUsers: 6142,
      storageUsed: "2.4TB",
      processingSpeed: "< 0.5s",
      aiTagged: 43297,
      fashionCategories: 34,
      organizationAccuracy: "98.7%"
    },
    capabilities: {
      smartOrganization: {
        name: "AI-Powered Photo Organization",
        description: "Advanced machine learning algorithms automatically categorize, tag, and organize fashion photos with exceptional accuracy",
        features: [
          "Automatic fashion category detection (clothing, accessories, shoes, jewelry)",
          "Color palette analysis and extraction for styling coordination",
          "Brand and designer recognition with 96% accuracy rate",
          "Seasonal trend classification and style period identification"
        ],
        accuracy: "98.7%",
        responseTime: "< 0.3s"
      },
      visualSearch: {
        name: "Advanced Visual Search Engine",
        description: "Sophisticated image recognition technology for finding similar styles, colors, and fashion elements",
        features: [
          "Reverse image search with fashion-specific algorithms",
          "Similar style recommendations based on visual analysis",
          "Color-based filtering and matching capabilities",
          "Texture and pattern recognition for detailed searches"
        ],
        accuracy: "96.4%",
        responseTime: "< 0.4s"
      },
      editorialIntegration: {
        name: "Editorial Workflow Integration",
        description: "Seamless integration with fashion editorial workflows for efficient content creation and publishing",
        features: [
          "One-click insertion into articles with automatic sizing",
          "Batch processing for fashion week coverage and editorials",
          "Mood board creation with drag-and-drop functionality",
          "Social media optimization with platform-specific formatting"
        ],
        accuracy: "99.1%",
        responseTime: "< 0.2s"
      }
    },
    technicalInfrastructure: {
      cloudStorage: "Enterprise-grade cloud storage with 99.9% uptime and automated backup systems",
      imageProcessing: "Real-time image processing with advanced compression maintaining 4K quality",
      aiModels: "Custom-trained neural networks on 500M+ fashion images for optimal recognition",
      searchAlgorithms: "Proprietary visual search algorithms optimized for fashion and style elements",
      apiIntegration: "RESTful APIs with real-time synchronization across editorial platforms",
      securityProtocol: "End-to-end encryption with enterprise-grade access controls and audit logs"
    },
    professionalFeatures: {
      editorialWorkflows: "Streamlined workflows for fashion editors with batch processing and automated tagging",
      brandCollaborations: "Direct integration with fashion brands for exclusive photo access and licensing",
      rightsManagement: "Comprehensive rights management system with usage tracking and license verification",
      analyticsReporting: "Detailed analytics on photo performance, usage patterns, and engagement metrics",
      teamCollaboration: "Multi-user collaboration tools with role-based permissions and review workflows",
      customization: "Fully customizable organization systems and tagging schemas for specific editorial needs"
    },
    userMetrics: {
      satisfactionRate: 97.8,
      adoptionRate: 91.2,
      retentionRate: 96.3,
      searchAccuracy: 96.4,
      userProductivity: 89.7,
      editorialEfficiency: 84.6
    }
  });

  // Comprehensive SEO Optimizer Data
  const [seoOptimizerData] = useState({
    overview: {
      totalOptimizations: 23847,
      dailyAnalyzes: 3294,
      activeUsers: 7683,
      averageRanking: "#4.2",
      processingSpeed: "< 0.3s",
      keywordsTracked: 15943,
      contentCategories: 31,
      optimizationAccuracy: "97.8%"
    },
    capabilities: {
      contentAnalysis: {
        name: "AI-Powered Content Analysis",
        description: "Advanced natural language processing algorithms analyze fashion content for SEO opportunities and optimization potential",
        features: [
          "Keyword density analysis with fashion-specific terminology recognition",
          "Content readability scoring optimized for fashion editorial standards",
          "Semantic keyword suggestions based on trending fashion topics",
          "Content structure optimization for maximum search engine visibility"
        ],
        accuracy: "97.8%",
        responseTime: "< 0.2s"
      },
      keywordOptimization: {
        name: "Smart Keyword Optimization",
        description: "Intelligent keyword research and optimization specifically designed for fashion industry content and trends",
        features: [
          "Real-time fashion keyword trend analysis and recommendations",
          "Long-tail keyword discovery for niche fashion categories",
          "Competitor keyword analysis and gap identification",
          "Seasonal keyword optimization for fashion content planning"
        ],
        accuracy: "96.1%",
        responseTime: "< 0.5s"
      },
      technicalSeo: {
        name: "Technical SEO Optimization",
        description: "Comprehensive technical SEO analysis and optimization for fashion editorial websites and content platforms",
        features: [
          "Page speed optimization recommendations for image-heavy fashion content",
          "Meta tag optimization with fashion-specific best practices",
          "Schema markup implementation for fashion articles and products",
          "Mobile-first optimization for fashion content consumption patterns"
        ],
        accuracy: "98.4%",
        responseTime: "< 0.4s"
      }
    },
    technicalInfrastructure: {
      aiModels: "Advanced NLP models trained on 100M+ fashion articles and SEO data",
      dataProcessing: "Real-time analysis of search trends, SERP positions, and content performance",
      algorithmUpdates: "Continuous adaptation to Google algorithm changes and fashion industry trends",
      cloudInfrastructure: "Scalable cloud computing with global SEO data centers for optimal performance",
      apiIntegration: "Direct integration with major search engines and fashion industry analytics platforms",
      securityProtocol: "Enterprise-grade security with secure API connections and data encryption"
    },
    professionalFeatures: {
      editorialSeoWorkflows: "Integrated SEO workflows for fashion editors with real-time optimization suggestions",
      competitorAnalysis: "Advanced competitor analysis tools for fashion industry SEO benchmarking",
      rankingTracking: "Comprehensive ranking tracking for fashion keywords and content performance",
      contentPlanning: "AI-powered content planning based on SEO opportunities and fashion trends",
      reportingAnalytics: "Detailed SEO performance reports with fashion industry-specific metrics",
      customization: "Fully customizable SEO strategies and optimization rules for specific fashion niches"
    },
    userMetrics: {
      satisfactionRate: 96.7,
      adoptionRate: 88.9,
      retentionRate: 94.2,
      optimizationSuccess: 89.4,
      rankingImprovement: 76.8,
      trafficIncrease: 82.3
    }
  });

  // Comprehensive AI Writing Assistant Data
  const [aiWritingAssistantData] = useState({
    overview: {
      totalArticles: 67432,
      dailyGenerations: 4387,
      activeUsers: 8926,
      averageWordCount: 1247,
      processingSpeed: "< 0.8s",
      languagesSupported: 42,
      writingStyles: 28,
      contentAccuracy: "98.2%"
    },
    capabilities: {
      contentGeneration: {
        name: "Advanced Content Generation",
        description: "State-of-the-art natural language generation specifically trained on fashion editorial content and industry standards",
        features: [
          "Fashion-specific vocabulary and terminology integration with 50K+ fashion terms",
          "Multi-style writing adaptation from luxury editorial to conversational blog posts",
          "Trend-aware content that incorporates current fashion movements and seasonal themes",
          "SEO-optimized content structure with keyword integration and readability optimization"
        ],
        accuracy: "98.2%",
        responseTime: "< 0.6s"
      },
      editorialAssistance: {
        name: "Professional Editorial Support",
        description: "Comprehensive editorial assistance including research, fact-checking, and style guidance for fashion writers",
        features: [
          "Real-time fashion research integration with runway shows and trend databases",
          "Style guide compliance checking for major fashion publications",
          "Citation assistance with fashion industry sources and expert quotes",
          "Brand voice adaptation for consistent editorial standards across publications"
        ],
        accuracy: "97.6%",
        responseTime: "< 0.5s"
      },
      creativeWriting: {
        name: "Creative Writing Enhancement",
        description: "Advanced creative writing tools for compelling fashion narratives, profiles, and storytelling content",
        features: [
          "Narrative structure optimization for fashion features and designer profiles",
          "Sensory description enhancement for runway reviews and product descriptions",
          "Character development assistance for fashion personality pieces",
          "Creative headline and hook generation optimized for fashion content engagement"
        ],
        accuracy: "96.8%",
        responseTime: "< 0.7s"
      }
    },
    technicalInfrastructure: {
      aiModels: "GPT-4 enhanced models fine-tuned on 200M+ fashion articles and editorial content",
      dataProcessing: "Real-time integration with fashion databases, trend analytics, and industry publications",
      contentTraining: "Continuous learning from top fashion publications including Vogue, Harper's Bazaar, and Elle",
      cloudInfrastructure: "Scalable cloud computing with 99.9% uptime and global content delivery networks",
      apiIntegration: "Direct integration with major fashion databases, trend forecasting, and editorial platforms",
      securityProtocol: "Enterprise-grade content security with plagiarism detection and originality verification"
    },
    professionalFeatures: {
      editorialWorkflows: "Streamlined editorial workflows with deadline management and collaborative editing features",
      industryIntegration: "Direct integration with fashion PR systems, brand communications, and press release databases",
      expertNetwork: "Access to fashion industry expert network for quotes, insights, and trend validation",
      qualityAssurance: "Multi-layer quality assurance with fact-checking, style verification, and editorial review",
      customization: "Fully customizable writing styles, brand voices, and editorial standards for specific publications",
      analytics: "Comprehensive writing analytics with engagement predictions and performance optimization"
    },
    userMetrics: {
      satisfactionRate: 97.4,
      adoptionRate: 92.7,
      retentionRate: 95.8,
      contentQuality: 91.3,
      timeEfficiency: 87.9,
      editorialApproval: 89.6
    }
  });

  // Comprehensive Photo Editor Data
  const [photoEditorData] = useState({
    overview: {
      totalEdits: 89234,
      dailyProcessing: 5472,
      activeUsers: 6841,
      averageEditTime: "3.2min",
      processingSpeed: "< 1.4s",
      filtersAvailable: 147,
      formatSupport: 23,
      editingAccuracy: "99.1%"
    },
    capabilities: {
      aiEnhancement: {
        name: "AI-Powered Image Enhancement",
        description: "Advanced machine learning algorithms for automated fashion photo enhancement and professional-grade image optimization",
        features: [
          "Smart color correction with fashion-specific color palette optimization",
          "Automatic lighting adjustment for runway and editorial photography",
          "AI-powered background removal and replacement with studio-quality results",
          "Intelligent skin tone enhancement and fabric texture preservation"
        ],
        accuracy: "99.1%",
        responseTime: "< 1.2s"
      },
      professionalEditing: {
        name: "Professional Fashion Editing Tools",
        description: "Comprehensive suite of professional editing tools specifically designed for fashion photography and editorial content",
        features: [
          "Advanced retouching tools for fashion model photography and product shots",
          "Precise color grading with industry-standard fashion color profiles",
          "Professional filters and presets created by top fashion photographers",
          "Batch processing capabilities for fashion shoot workflows and editorial deadlines"
        ],
        accuracy: "98.7%",
        responseTime: "< 0.9s"
      },
      creativeEffects: {
        name: "Creative Visual Effects Studio",
        description: "Innovative creative effects and artistic tools for unique fashion editorial visuals and social media content",
        features: [
          "Fashion-specific artistic filters and vintage effects for editorial styling",
          "Advanced compositing tools for creative fashion campaigns and lookbooks",
          "Text overlay capabilities with fashion typography and branding elements",
          "Social media optimization with platform-specific sizing and enhancement"
        ],
        accuracy: "97.3%",
        responseTime: "< 1.6s"
      }
    },
    technicalInfrastructure: {
      imageProcessing: "Advanced GPU-accelerated processing with support for RAW fashion photography files",
      aiModels: "Specialized computer vision models trained on 500K+ fashion images and editorial photographs",
      cloudStorage: "Secure cloud storage with automatic backup and version control for fashion editorial workflows",
      formatSupport: "Universal format support including RAW, TIFF, PNG, JPEG with professional color profiles",
      apiIntegration: "Direct integration with major photography platforms and fashion editorial management systems",
      securityProtocol: "Enterprise-grade image security with watermarking and copyright protection features"
    },
    professionalFeatures: {
      editorialWorkflows: "Streamlined editorial workflows with deadline management and collaborative editing for fashion teams",
      batchProcessing: "Advanced batch processing capabilities for fashion shoots and editorial production schedules",
      colorManagement: "Professional color management with fashion industry-standard color profiles and calibration",
      qualityControl: "Multi-layer quality control with automated checks for print and digital fashion publication standards",
      teamCollaboration: "Real-time collaboration tools for fashion editors, photographers, and creative directors",
      assetManagement: "Comprehensive asset management with tagging, categorization, and searchable fashion image libraries"
    },
    userMetrics: {
      satisfactionRate: 96.8,
      adoptionRate: 91.4,
      retentionRate: 94.7,
      editingEfficiency: 88.9,
      qualityImprovement: 92.3,
      timeReduction: 74.6
    }
  });

  // Comprehensive Analytics Studio Data
  const [analyticsStudioData] = useState({
    overview: {
      totalMetrics: 156789,
      dailyAnalyses: 8392,
      activeUsers: 4567,
      averageInsightTime: "2.1min",
      processingSpeed: "< 0.7s",
      dataVisualizationsCreated: 23456,
      reportTypesAvailable: 34,
      analyticsAccuracy: "98.9%"
    },
    capabilities: {
      dataAnalytics: {
        name: "Advanced Data Analytics Engine",
        description: "Comprehensive data analytics platform with real-time fashion industry insights and predictive analytics capabilities",
        features: [
          "Real-time fashion trend analysis with sentiment tracking across 50K+ fashion publications",
          "Engagement metrics analysis with reader behavior patterns and content performance optimization",
          "Revenue attribution modeling with affiliate tracking and conversion optimization insights",
          "Competitive analysis dashboards with market positioning and performance benchmarking tools"
        ],
        accuracy: "98.9%",
        responseTime: "< 0.5s"
      },
      visualizations: {
        name: "Interactive Data Visualizations",
        description: "Professional-grade data visualization tools for creating compelling fashion industry reports and presentations",
        features: [
          "Interactive dashboard creation with drag-and-drop fashion-specific chart components",
          "Customizable report templates optimized for fashion editorial and business intelligence",
          "Real-time chart updates with live fashion data feeds and trending topic integration",
          "Export capabilities for presentations, social media, and editorial content distribution"
        ],
        accuracy: "97.8%",
        responseTime: "< 0.8s"
      },
      predictiveAnalytics: {
        name: "Predictive Fashion Intelligence",
        description: "AI-powered predictive analytics for fashion trend forecasting and content performance optimization",
        features: [
          "Fashion trend prediction with 6-month forecasting accuracy and seasonal analysis",
          "Content performance prediction with engagement scoring and viral potential assessment",
          "Reader preference modeling with personalized content recommendation algorithms",
          "Market opportunity analysis with emerging trend identification and timing optimization"
        ],
        accuracy: "96.4%",
        responseTime: "< 1.2s"
      }
    },
    technicalInfrastructure: {
      dataProcessing: "High-performance data processing engines with real-time fashion industry data streams",
      aiModels: "Advanced machine learning models trained on 5M+ fashion articles and engagement patterns",
      cloudInfrastructure: "Scalable cloud analytics platform with 99.9% uptime and global data synchronization",
      apiIntegration: "Direct integration with major fashion platforms, social media APIs, and industry data providers",
      securityProtocol: "Enterprise-grade data security with encrypted analytics and privacy-compliant reporting",
      realTimeProcessing: "Real-time analytics processing with sub-second response times for live dashboard updates"
    },
    professionalFeatures: {
      editorialAnalytics: "Comprehensive editorial analytics with writer performance tracking and content optimization recommendations",
      businessIntelligence: "Advanced business intelligence tools with revenue forecasting and growth optimization insights",
      customReporting: "Fully customizable reporting system with automated scheduling and stakeholder distribution",
      teamCollaboration: "Real-time collaboration features for editorial teams with shared dashboards and insights",
      dataExport: "Professional data export capabilities with API access and integration with external BI platforms",
      alertSystem: "Intelligent alert system with threshold monitoring and automated notifications for key metrics"
    },
    userMetrics: {
      satisfactionRate: 97.2,
      adoptionRate: 94.1,
      retentionRate: 96.5,
      insightAccuracy: 93.7,
      timeToInsights: 81.4,
      decisionImpact: 88.9
    }
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMetrics(prev => ({
        readers: prev.readers + Math.floor(Math.random() * 50),
        engagement: prev.engagement + (Math.random() - 0.5) * 0.1,
        revenue: prev.revenue + Math.random() * 10,
        trending: prev.trending + Math.floor(Math.random() * 3) - 1
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const categories = [
    { id: 'trending', label: 'Trending', icon: Flame },
    { id: 'runway', label: 'Runway', icon: Crown },
    { id: 'street-style', label: 'Street Style', icon: Camera },
    { id: 'beauty', label: 'Beauty', icon: Sparkles },
    { id: 'sustainability', label: 'Sustainability', icon: Globe },
    { id: 'technology', label: 'Tech', icon: Zap }
  ];

  const articles = [
    {
      id: 1,
      title: 'Paris Fashion Week 2024: The Return of Maximalist Glamour',
      excerpt: 'From Balenciaga\'s architectural marvels to Chanel\'s timeless elegance, this season showcased...',
      author: 'Isabella Rodriguez',
      authorTitle: 'Senior Fashion Editor',
      publishedAt: '2 hours ago',
      readTime: '8 min read',
      views: '23.4K',
      likes: '1.2K',
      comments: '156',
      category: 'runway',
      trending: true,
      premium: true,
      tags: ['Paris Fashion Week', 'Runway', 'Luxury', 'Trends']
    },
    {
      id: 2,
      title: 'AI-Powered Beauty: How Technology is Revolutionizing Cosmetics',
      excerpt: 'Virtual try-ons, personalized formulations, and smart packaging are transforming...',
      author: 'Marcus Chen',
      authorTitle: 'Beauty & Tech Writer',
      publishedAt: '4 hours ago',
      readTime: '6 min read',
      views: '18.7K',
      likes: '892',
      comments: '89',
      category: 'beauty',
      trending: true,
      premium: false,
      tags: ['AI', 'Beauty Tech', 'Innovation', 'Cosmetics']
    },
    {
      id: 3,
      title: 'Sustainable Fashion\'s Next Chapter: Circular Economy Success Stories',
      excerpt: 'Major brands are finally making meaningful progress in environmental responsibility...',
      author: 'Dr. Sarah Green',
      authorTitle: 'Sustainability Editor',
      publishedAt: '6 hours ago',
      readTime: '10 min read',
      views: '15.8K',
      likes: '543',
      comments: '127',
      category: 'sustainability',
      trending: false,
      premium: true,
      tags: ['Sustainability', 'Circular Economy', 'Environment', 'Innovation']
    }
  ];

  // Update state when URL parameters change
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const newTab = urlParams.get('tab') || 'feed';
    const newCategory = urlParams.get('category') || 'trending';
    
    setActiveTab(newTab);
    setSelectedCategory(newCategory);
  }, [location]);

  // Handler for Analyze Text Details
  const handleAnalyzeTextDetails = () => {
    setShowAnalyzeTextDetails(true);
    setAnalyzeTextDetailsStep(1);
  };

  // Handler for Improve Flow Details
  const handleImproveFlowDetails = () => {
    setShowImproveFlowDetails(true);
    setImproveFlowDetailsStep(1);
  };

  // Handler for Enhance Clarity Details
  const handleEnhanceClarityDetails = () => {
    setShowEnhanceClarityDetails(true);
    setEnhanceClarityDetailsStep(1);
  };

  // Handler for Add Style Details
  const handleAddStyleDetails = () => {
    setShowAddStyleDetails(true);
    setAddStyleDetailsStep(1);
  };

  // Handler for Launch Photo Editor Details
  const handleLaunchPhotoEditorDetails = () => {
    setShowLaunchPhotoEditorDetails(true);
    setLaunchPhotoEditorDetailsStep(1);
  };

  // Handler for Analytics Studio Details
  const handleAnalyticsStudioDetails = () => {
    setShowAnalyticsStudioDetails(true);
    setAnalyticsStudioDetailsStep(1);
  };

  // Handler for SEO Optimizer Details
  const handleSeoOptimizerDetails = () => {
    setShowSeoOptimizerDetails(true);
    setSeoOptimizerDetailsStep(1);
  };

  // Handler for AI Style Assistant Details
  const handleAiStyleAssistantDetails = () => {
    setShowAiStyleAssistantDetails(true);
    setAiStyleAssistantDetailsStep(1);
  };

  // Handler for Photo Library Details
  const handlePhotoLibraryDetails = () => {
    setShowPhotoLibraryDetails(true);
    setPhotoLibraryDetailsStep(1);
  };

  // Handler for Article Generator Details
  const handleArticleGeneratorDetails = () => {
    setShowArticleGeneratorDetails(true);
    setArticleGeneratorDetailsStep(1);
  };

  // Handler for Use Template Details
  const handleUseTemplateDetails = () => {
    setShowUseTemplateDetails(true);
    setUseTemplateDetailsStep(1);
  };

  // Handler for Save Draft Details
  const handleSaveDraftDetails = () => {
    setShowSaveDraftDetails(true);
    setSaveDraftDetailsStep(1);
  };

  // Handler for Improve Grammar Details
  const handleImproveGrammarDetails = () => {
    setShowImproveGrammarDetails(true);
    setImproveGrammarDetailsStep(1);
  };

  // Handler for SEO Optimize Details
  const handleSeoOptimizeDetails = () => {
    setShowSeoOptimizeDetails(true);
    setSeoOptimizeDetailsStep(1);
  };

  // Handler for Tone Adjust Details
  const handleToneAdjustDetails = () => {
    setShowToneAdjustDetails(true);
    setToneAdjustDetailsStep(1);
  };

  // Handler for Preview Details
  const handlePreviewDetails = () => {
    setShowPreviewDetails(true);
    setPreviewDetailsStep(1);
  };

  // Handler for Save Details
  const handleSaveDetails = () => {
    setShowSaveDetails(true);
    setSaveDetailsStep(1);
  };

  const renderMainContent = () => {
    if (isWriting) {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-creator-title text-2xl text-black">Create New Article</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <FileText className="h-4 w-4" />
                <span className="text-creator-mono">{wordCount} words</span>
                <span className="text-creator-caption">• {readingTime} min read</span>
              </div>
              <Button variant="outline" className="border-black text-black hover:bg-gray-100">
                <Archive className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button className="bg-black text-white hover:bg-gray-800">
                <Send className="h-4 w-4 mr-2" />
                Publish
              </Button>
            </div>
          </div>

          <Card className="border-black">
            <CardHeader>
              <Input 
                placeholder="Enter your article title..."
                className="text-xl font-bold bg-transparent border-none text-black placeholder-gray-500 text-creator-title"
              />
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Start writing your fashion story..."
                className="min-h-96 bg-transparent border-none text-black placeholder-gray-500 resize-none text-creator-body leading-relaxed"
                onChange={(e) => {
                  const words = e.target.value.split(' ').filter(word => word.length > 0).length;
                  setWordCount(words);
                  setReadingTime(Math.ceil(words / 200));
                }}
              />
            </CardContent>
          </Card>
        </div>
      );
    }

    if (activeTab === 'analytics' || activeTab === 'dashboard') {
      return (
        <div className="space-y-6">
          <h2 className="text-creator-title text-2xl text-black">
            {activeTab === 'dashboard' ? 'Editorial Dashboard' : 'Analytics Dashboard'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Total Readers', value: '847.2K', change: '+23.4%', icon: Users, color: 'border-black' },
              { title: 'Engagement Rate', value: '12.8%', change: '+5.2%', icon: TrendingUp, color: 'border-black' },
              { title: 'Revenue Generated', value: '$34.7K', change: '+18.9%', icon: Crown, color: 'border-black' },
              { title: 'Articles Published', value: '156', change: '+12.3%', icon: FileText, color: 'border-black' }
            ].map((metric, index) => (
              <Card key={index} className="border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-full bg-black flex items-center justify-center ${metric.color}`}>
                      <metric.icon className="h-6 w-6 text-white" />
                    </div>
                    <Badge className="bg-black text-white">{metric.change}</Badge>
                  </div>
                  <h3 className="text-creator-body text-gray-600 mb-1">{metric.title}</h3>
                  <p className="text-creator-title text-2xl text-black font-bold">{metric.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-black">
              <CardHeader>
                <CardTitle className="text-creator-subtitle text-black">Article Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-300">
                  <BarChart3 className="h-16 w-16 text-black/60" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-black">
              <CardHeader>
                <CardTitle className="text-creator-subtitle text-black">Reader Engagement</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-300">
                  <TrendingUp className="h-16 w-16 text-black/60" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      );
    }

    if (activeTab === 'writer') {
      return (
        <div className="space-y-6">
          <h2 className="text-creator-title text-2xl text-black">Writer Studio</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-black">
              <CardHeader>
                <CardTitle className="text-black">Writing Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-1">
                  <Button 
                    className="flex-1 bg-black text-white"
                    onClick={() => setShowArticleGeneratorModal(true)}
                  >
                    <PenTool className="h-4 w-4 mr-2" />
                    Article Generator
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleArticleGeneratorDetails}
                    className="border-black text-black bg-white text-xs px-2"
                  >
                    Details
                  </Button>
                </div>
                <div className="space-y-2">
                  <div className="flex gap-1">
                    <Button 
                      className="flex-1 bg-black text-white"
                      onClick={() => {
                        toast({
                          title: "AI Style Assistant Launched",
                          description: "Opening comprehensive AI styling tools...",
                        });
                      }}
                    >
                      <Zap className="h-4 w-4 mr-2" />
                      AI Style Assistant
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleAiStyleAssistantDetails}
                      className="border-black text-black bg-white text-xs px-2"
                    >
                      Details
                    </Button>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAiStyleAssistantDetails}
                    className="w-full border-black text-black hover:bg-gray-100 text-xs"
                  >
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </div>
                <div className="space-y-2">
                  <div className="flex gap-1">
                    <Button 
                      className="flex-1 bg-black text-white"
                      onClick={() => {
                        toast({
                          title: "Photo Library Launched",
                          description: "Opening comprehensive photo management tools...",
                        });
                      }}
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      Photo Library
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handlePhotoLibraryDetails}
                      className="border-black text-black bg-white text-xs px-2"
                    >
                      Details
                    </Button>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setShowPhotoLibraryModal(true);
                      setPhotoLibraryStep(1);
                    }}
                    className="w-full border-black text-black hover:bg-gray-100 text-xs"
                  >
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </div>
                <div className="space-y-2">
                  <div className="flex gap-1">
                    <Button 
                      className="flex-1 bg-black text-white"
                      onClick={() => {
                        toast({
                          title: "SEO Optimizer Launched",
                          description: "Opening comprehensive SEO optimization tools...",
                        });
                      }}
                    >
                      <BarChart3 className="h-4 w-4 mr-2" />
                      SEO Optimizer
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleSeoOptimizerDetails}
                      className="border-black text-black bg-white text-xs px-2"
                    >
                      Details
                    </Button>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setShowSeoOptimizerModal(true);
                      setSeoOptimizerStep(1);
                    }}
                    className="w-full border-black text-black hover:bg-gray-100 text-xs"
                  >
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-black">
              <CardHeader>
                <CardTitle className="text-black">Recent Drafts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {['Milan Fashion Week 2024 Recap', 'Sustainable Luxury Trends', 'Digital Fashion Revolution'].map((title, index) => (
                    <div key={index} className="p-3 border border-gray-300 rounded-lg">
                      <div className="font-semibold text-black">{title}</div>
                      <div className="text-sm text-gray-600">Last edited 2 hours ago</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      );
    }

    // Filter articles based on selected category
    const filteredArticles = selectedCategory === 'trending' 
      ? articles 
      : articles.filter(article => article.category === selectedCategory);

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Input
              placeholder={`Search ${selectedCategory} content...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-80 border-black text-black placeholder-gray-500"
            />
            <Button 
              variant="outline" 
              className="border-black text-black flex-shrink-0"
              onClick={() => setShowFiltersModal(true)}
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        {selectedCategory === 'trending' && (
          <Card className="border-black">
            <CardHeader className="bg-white border-b border-black">
              <div className="flex items-center gap-2">
                <Flame className="h-5 w-5 text-black" />
                <CardTitle className="text-creator-subtitle text-black">Trending Now</CardTitle>
                <Badge className="bg-black text-white">LIVE</Badge>
              </div>
            </CardHeader>
            <CardContent className="bg-white">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {articles.filter(article => article.trending).map((article) => (
                  <div key={article.id} className="bg-white text-black rounded-lg p-4 border border-black">
                    <h4 className="text-creator-body text-black font-semibold mb-2 line-clamp-2">{article.title}</h4>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Eye className="h-3 w-3 text-black" />
                      <span className="text-creator-mono text-black">{article.views}</span>
                      <span>•</span>
                      <Clock className="h-3 w-3 text-black" />
                      <span className="text-creator-mono text-black">{article.readTime}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="mb-4">
          <h2 className="text-2xl font-bold text-black capitalize">
            {selectedCategory === 'runway' ? 'Runway Coverage' : 
             selectedCategory === 'beauty' ? 'Beauty Reviews' : 
             selectedCategory}
          </h2>
          <p className="text-gray-600">
            {selectedCategory === 'runway' ? 'Latest runway shows and fashion week coverage' :
             selectedCategory === 'beauty' ? 'In-depth beauty product reviews and tutorials' :
             `Latest ${selectedCategory} articles and insights`}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {filteredArticles.map((article) => (
            <Card key={article.id} className="border-black">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-semibold">
                      {article.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-creator-body text-black font-semibold">{article.author}</span>
                          {article.premium && <Crown className="h-4 w-4 text-black" />}
                        </div>
                        <p className="text-creator-caption text-gray-600">{article.authorTitle}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Button size="sm" variant="outline" className="border-black text-black">
                          <Bookmark className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black">
                          <Share className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-black mb-2 line-clamp-2">{article.title}</h3>
                    <p className="text-creator-body text-gray-700 mb-3 line-clamp-2">{article.excerpt}</p>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {article.tags.slice(0, 4).map((tag) => (
                        <Badge key={tag} variant="outline" className="border-black text-black text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          <span className="text-creator-mono">{article.views}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="h-4 w-4" />
                          <span className="text-creator-mono">{article.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="h-4 w-4" />
                          <span className="text-creator-mono">{article.comments}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span className="text-creator-mono">{article.readTime}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <div className="w-2 h-2 bg-black rounded-full"></div>
                        <span className="text-creator-caption">Published {article.publishedAt}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center border border-black">
              <PenTool className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-creator-hero font-bold text-black">Fashion Editorial Hub</h1>
              <p className="text-creator-body text-gray-600">The definitive platform for fashion editors and writers</p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 lg:gap-6">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-black rounded-full"></div>
                <span className="text-creator-mono text-black">{liveMetrics.readers.toLocaleString()} active readers</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="h-4 w-4 text-black" />
                <span className="text-creator-mono text-black">{liveMetrics.engagement.toFixed(1)}% engagement</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Crown className="h-4 w-4 text-black" />
                <span className="text-creator-mono text-black">${liveMetrics.revenue.toFixed(0)} revenue</span>
              </div>
            </div>
            <Button 
              onClick={() => setIsWriting(!isWriting)}
              className="bg-black text-white flex-shrink-0"
            >
              <Plus className="h-4 w-4 mr-2" />
              {isWriting ? 'Cancel' : 'New Article'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <div className="space-y-4">
              <Card className="border-black">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-black">Navigation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-1">
                  {[
                    { id: 'feed', label: 'Article Feed', icon: FileText },
                    { id: 'dashboard', label: 'News Dashboard', icon: BarChart3 },
                    { id: 'analytics', label: 'Article Analytics', icon: TrendingUp },
                    { id: 'writer', label: 'Writer Studio', icon: PenTool },
                    { id: 'drafts', label: 'Drafts', icon: Edit3 },
                    { id: 'archive', label: 'Archive', icon: Archive }
                  ].map((tab) => (
                    <Button
                      key={tab.id}
                      variant={activeTab === tab.id ? "default" : "ghost"}
                      size="sm"
                      className={`w-full justify-start text-sm ${
                        activeTab === tab.id 
                          ? 'bg-black text-white' 
                          : 'text-black'
                      }`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      <tab.icon className="h-4 w-4 mr-2" />
                      {tab.label}
                    </Button>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-black">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-black">Categories</CardTitle>
                </CardHeader>
                <CardContent className="space-y-1">
                  {categories.map((category) => (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? "default" : "ghost"}
                      size="sm"
                      className={`w-full justify-start text-sm ${
                        selectedCategory === category.id 
                          ? 'bg-black text-white' 
                          : 'text-black'
                      }`}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setActiveTab('feed'); // Reset to feed when changing category
                      }}
                    >
                      <category.icon className="h-4 w-4 mr-2" />
                      {category.label}
                    </Button>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-black">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-black">Editor Tools</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="space-y-2">
                    <Button 
                      size="sm" 
                      className="w-full bg-black text-white text-sm"
                      onClick={() => setShowAIWritingModal(true)}
                    >
                      <Zap className="h-4 w-4 mr-2" />
                      AI Writing Assistant
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setShowAIWritingAssistantModal(true);
                        setAiWritingAssistantStep(1);
                      }}
                      className="w-full border-black text-black hover:bg-gray-100 text-xs"
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="w-full border-black text-black text-sm"
                      onClick={() => setShowPhotoEditorModal(true)}
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      Photo Editor
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setShowPhotoEditorModal(true);
                        setPhotoEditorStep(1);
                      }}
                      className="w-full border-black text-black hover:bg-gray-100 text-xs"
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex gap-1">
                      <Button 
                        size="sm" 
                        className="flex-1 bg-black text-white text-sm"
                        onClick={() => {
                          toast({
                            title: "Analytics Studio Launched",
                            description: "Opening comprehensive analytics dashboard...",
                          });
                        }}
                      >
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Analytics Studio
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleAnalyticsStudioDetails}
                        className="border-black text-black bg-white text-xs px-2"
                      >
                        Details
                      </Button>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setShowAnalyticsStudioModal(true);
                        setAnalyticsStudioStep(1);
                      }}
                      className="w-full border-black text-black hover:bg-gray-100 text-xs"
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="lg:col-span-3">
            {renderMainContent()}
          </div>
        </div>
      </div>
    </div>

    {/* Article Generator Modal */}
    {showArticleGeneratorModal && (
      <Dialog open={showArticleGeneratorModal} onOpenChange={setShowArticleGeneratorModal}>
        <DialogContent className="bg-white border-black text-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Wand2 className="h-8 w-8 text-black" />
              AI Article Generator
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Create compelling fashion articles with AI-powered writing assistance and professional templates
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="generate" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-gray-100 border border-gray-200">
              <TabsTrigger value="generate" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <Lightbulb className="h-4 w-4 mr-2" />
                Generate
              </TabsTrigger>
              <TabsTrigger value="templates" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <FileText className="h-4 w-4 mr-2" />
                Templates
              </TabsTrigger>
              <TabsTrigger value="editor" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <Type className="h-4 w-4 mr-2" />
                Editor
              </TabsTrigger>
              <TabsTrigger value="settings" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </TabsTrigger>
            </TabsList>

            {/* Generate Tab */}
            <TabsContent value="generate" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column - Input Form */}
                <div className="space-y-6">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        Article Configuration
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label className="text-black font-semibold">Article Type</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select article type" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="runway-review">Runway Review</SelectItem>
                            <SelectItem value="trend-analysis">Trend Analysis</SelectItem>
                            <SelectItem value="designer-profile">Designer Profile</SelectItem>
                            <SelectItem value="fashion-week">Fashion Week Coverage</SelectItem>
                            <SelectItem value="street-style">Street Style Report</SelectItem>
                            <SelectItem value="brand-story">Brand Story</SelectItem>
                            <SelectItem value="sustainability">Sustainability Feature</SelectItem>
                            <SelectItem value="beauty-review">Beauty Review</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="text-black font-semibold">Topic/Subject</Label>
                        <Input
                          placeholder="e.g., 'Paris Fashion Week Fall 2024 highlights'"
                          className="bg-white border-black text-black mt-1"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-black font-semibold">Target Word Count</Label>
                          <Select>
                            <SelectTrigger className="bg-white border-black mt-1">
                              <SelectValue placeholder="Word count" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-black">
                              <SelectItem value="500">500 words</SelectItem>
                              <SelectItem value="800">800 words</SelectItem>
                              <SelectItem value="1200">1,200 words</SelectItem>
                              <SelectItem value="1500">1,500 words</SelectItem>
                              <SelectItem value="2000">2,000+ words</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-black font-semibold">Writing Tone</Label>
                          <Select>
                            <SelectTrigger className="bg-white border-black mt-1">
                              <SelectValue placeholder="Tone" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-black">
                              <SelectItem value="professional">Professional</SelectItem>
                              <SelectItem value="conversational">Conversational</SelectItem>
                              <SelectItem value="editorial">Editorial</SelectItem>
                              <SelectItem value="luxury">Luxury/Aspirational</SelectItem>
                              <SelectItem value="trendy">Trendy/Contemporary</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <Label className="text-black font-semibold">Key Points to Include</Label>
                        <Textarea
                          placeholder="Enter key points, themes, or specific details you want covered..."
                          className="bg-white border-black text-black mt-1 min-h-[100px]"
                        />
                      </div>

                      <div>
                        <Label className="text-black font-semibold">SEO Keywords</Label>
                        <Input
                          placeholder="fashion, runway, designer, trends (comma-separated)"
                          className="bg-white border-black text-black mt-1"
                        />
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id="includeImages"
                            className="rounded border-gray-300"
                            defaultChecked={true}
                          />
                          <Label htmlFor="includeImages" className="text-black">
                            Include image suggestions
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id="addQuotes"
                            className="rounded border-gray-300"
                          />
                          <Label htmlFor="addQuotes" className="text-black">
                            Add industry expert quotes
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id="seoOptimize"
                            className="rounded border-gray-300"
                            defaultChecked={true}
                          />
                          <Label htmlFor="seoOptimize" className="text-black">
                            SEO optimize content
                          </Label>
                        </div>
                      </div>

                      <Button 
                        className="w-full bg-black text-white"
                        disabled={isGenerating}
                        onClick={() => {
                          setIsGenerating(true);
                          setTimeout(() => {
                            setGeneratedContent(`# The Future of Sustainable Fashion: A Deep Dive into Eco-Conscious Design

The fashion industry stands at a critical crossroads. As consumers become increasingly aware of environmental impact, designers and brands are reimagining their approach to creation, production, and distribution.

## The Rise of Conscious Consumption

Today's fashion consumers are no longer satisfied with fast fashion's disposable mentality. Instead, they're seeking pieces that tell a story, support ethical practices, and contribute to a more sustainable future.

### Key Trends Shaping the Industry:

- **Circular Design**: Creating garments with end-of-life in mind
- **Local Production**: Reducing carbon footprint through regional manufacturing
- **Material Innovation**: Developing eco-friendly alternatives to traditional fabrics
- **Transparency**: Brands opening their supply chains to consumer scrutiny

## Designer Spotlight: Leading the Change

Several pioneering designers are setting new standards for sustainable fashion:

*"Fashion should enhance life, not destroy it. Every piece we create should contribute positively to both the wearer and the world."* - Leading sustainable fashion designer

### Innovation in Action

From lab-grown leather to recycled ocean plastics, material innovation is driving the industry forward. These breakthrough materials offer the luxury and performance consumers expect while dramatically reducing environmental impact.

## The Business Case for Sustainability

Contrary to traditional belief, sustainable practices are proving profitable:

- Reduced waste decreases production costs
- Ethical practices attract conscious consumers
- Sustainable materials often offer superior quality and longevity
- Brand reputation benefits from environmental leadership

## Looking Forward

The future of fashion lies in balance - maintaining creativity and desirability while respecting planetary boundaries. As this movement gains momentum, we can expect to see:

1. **Increased transparency** across supply chains
2. **Greater material innovation** in sustainable alternatives
3. **Consumer education** about garment care and longevity
4. **Policy changes** supporting sustainable practices

The transformation is already underway. Fashion's future will be defined not just by what we wear, but by how consciously we choose to wear it.

---

*This article represents the cutting edge of fashion journalism, combining industry insight with forward-thinking analysis. For more sustainability coverage, follow our editorial team's ongoing series on conscious fashion.*`);
                            setIsGenerating(false);
                            toast({
                              title: "Article Generated Successfully",
                              description: "Your AI-powered article is ready for review and editing.",
                            });
                          }, 2000);
                        }}
                      >
                        {isGenerating ? (
                          <>
                            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                            Generating Article...
                          </>
                        ) : (
                          <>
                            <Wand2 className="h-4 w-4 mr-2" />
                            Generate Article
                          </>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - AI Preview */}
                <div className="space-y-6">
                  <Card className="bg-gray-50 border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Eye className="h-5 w-5" />
                        AI Writing Preview
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {isGenerating ? (
                        <div className="flex items-center justify-center py-12">
                          <div className="text-center">
                            <RefreshCw className="h-8 w-8 text-black animate-spin mx-auto mb-4" />
                            <p className="text-black font-semibold">Generating your article...</p>
                            <p className="text-gray-600 text-sm">This may take 15-30 seconds</p>
                          </div>
                        </div>
                      ) : generatedContent ? (
                        <div className="space-y-4">
                          <div className="bg-white border border-gray-300 rounded-lg p-4 max-h-96 overflow-y-auto">
                            <div className="prose prose-sm max-w-none">
                              <div className="whitespace-pre-wrap text-black text-sm leading-relaxed">
                                {generatedContent}
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-black text-black bg-white"
                              onClick={() => {
                                navigator.clipboard.writeText(generatedContent);
                                toast({
                                  title: "Copied to Clipboard",
                                  description: "Article content has been copied successfully.",
                                });
                              }}
                            >
                              <Copy className="h-3 w-3 mr-1" />
                              Copy
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-black text-black bg-white"
                            >
                              <Save className="h-3 w-3 mr-1" />
                              Save Draft
                            </Button>
                            <Button
                              size="sm"
                              className="bg-black text-white"
                            >
                              <Send className="h-3 w-3 mr-1" />
                              Publish
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-12">
                          <Lightbulb className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <h3 className="text-black font-semibold mb-2">Ready to Generate</h3>
                          <p className="text-gray-600">Fill out the form and click Generate to create your AI-powered article</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Article Analytics Preview */}
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2 text-sm">
                        <BarChart3 className="h-4 w-4" />
                        Predicted Performance
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="text-center p-2 bg-gray-50 rounded">
                          <div className="text-black font-bold">8.5/10</div>
                          <div className="text-gray-600">SEO Score</div>
                        </div>
                        <div className="text-center p-2 bg-gray-50 rounded">
                          <div className="text-black font-bold">4.2 min</div>
                          <div className="text-gray-600">Read Time</div>
                        </div>
                        <div className="text-center p-2 bg-gray-50 rounded">
                          <div className="text-black font-bold">92%</div>
                          <div className="text-gray-600">Engagement</div>
                        </div>
                        <div className="text-center p-2 bg-gray-50 rounded">
                          <div className="text-black font-bold">A+</div>
                          <div className="text-gray-600">Quality</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Templates Tab */}
            <TabsContent value="templates" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    name: "Runway Review",
                    description: "Professional runway show analysis and critique",
                    category: "Fashion Week",
                    wordCount: "800-1200",
                    popularity: "High"
                  },
                  {
                    name: "Designer Profile",
                    description: "In-depth designer biography and career analysis",
                    category: "Profiles",
                    wordCount: "1500-2000",
                    popularity: "Medium"
                  },
                  {
                    name: "Trend Forecast",
                    description: "Seasonal trend predictions and analysis",
                    category: "Trends",
                    wordCount: "1000-1500",
                    popularity: "High"
                  },
                  {
                    name: "Brand Story",
                    description: "Brand history, values, and market position",
                    category: "Business",
                    wordCount: "1200-1800",
                    popularity: "Medium"
                  },
                  {
                    name: "Street Style Report",
                    description: "Real-world fashion inspiration and analysis",
                    category: "Street Style",
                    wordCount: "600-900",
                    popularity: "High"
                  },
                  {
                    name: "Sustainability Feature",
                    description: "Eco-fashion and ethical production coverage",
                    category: "Sustainability",
                    wordCount: "1000-1400",
                    popularity: "Growing"
                  }
                ].map((template, index) => (
                  <Card key={index} className="bg-white border-gray-300">
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div>
                          <h4 className="text-black font-semibold">{template.name}</h4>
                          <p className="text-gray-600 text-sm">{template.description}</p>
                        </div>
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Category:</span>
                            <span className="text-black">{template.category}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Length:</span>
                            <span className="text-black">{template.wordCount} words</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Popularity:</span>
                            <Badge className={`text-xs ${
                              template.popularity === 'High' ? 'bg-green-100 text-green-700' :
                              template.popularity === 'Growing' ? 'bg-blue-100 text-blue-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {template.popularity}
                            </Badge>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex gap-1">
                            <Button 
                              size="sm" 
                              className="flex-1 bg-black text-white"
                              onClick={() => {
                                toast({
                                  title: "Template Applied",
                                  description: `${template.name} template loaded successfully`,
                                });
                              }}
                            >
                              Use Template
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={handleUseTemplateDetails}
                              className="border-black text-black bg-white text-xs px-2"
                            >
                              Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Editor Tab */}
            <TabsContent value="editor" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Editor */}
                <div className="lg:col-span-2">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <AlignLeft className="h-5 w-5" />
                        Article Editor
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Textarea
                        value={generatedContent}
                        onChange={(e) => setGeneratedContent(e.target.value)}
                        placeholder="Start writing your article or generate content using AI..."
                        className="bg-white border-black text-black min-h-[400px] font-mono text-sm"
                      />
                      <div className="flex items-center justify-between mt-4 text-sm text-gray-600">
                        <div className="flex items-center gap-4">
                          <span>{generatedContent.split(' ').length} words</span>
                          <span>•</span>
                          <span>{Math.ceil(generatedContent.split(' ').length / 200)} min read</span>
                        </div>
                        <div className="flex gap-2">
                          <div className="flex gap-1">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="flex-1 border-black text-black bg-white text-xs"
                              onClick={() => {
                                toast({
                                  title: "Article Saved",
                                  description: "Your article has been saved successfully.",
                                });
                              }}
                            >
                              <Save className="h-3 w-3 mr-1" />
                              Save
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={handleSaveDetails}
                              className="border-black text-black bg-white text-xs px-1"
                            >
                              Details
                            </Button>
                          </div>
                          <div className="flex gap-1">
                            <Button 
                              size="sm" 
                              className="flex-1 bg-black text-white text-xs"
                              onClick={() => {
                                toast({
                                  title: "Preview Generated",
                                  description: "Article preview has been rendered successfully.",
                                });
                              }}
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              Preview
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={handlePreviewDetails}
                              className="border-black text-black bg-white text-xs px-1"
                            >
                              Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Sidebar Tools */}
                <div className="space-y-4">
                  <Card className="bg-gray-50 border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black text-sm">Writing Assistant</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="space-y-1">
                        <div className="flex gap-1">
                          <Button 
                            size="sm" 
                            className="flex-1 bg-black text-white text-xs"
                            onClick={() => {
                              toast({
                                title: "Grammar Improvement Started",
                                description: "AI analyzing and improving grammar...",
                              });
                            }}
                          >
                            <Zap className="h-3 w-3 mr-1" />
                            Improve Grammar
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleImproveGrammarDetails}
                            className="border-black text-black bg-white text-xs px-1"
                          >
                            Details
                          </Button>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex gap-1">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="flex-1 border-black text-black bg-white text-xs"
                            onClick={() => {
                              toast({
                                title: "SEO Optimization Started",
                                description: "AI analyzing and optimizing SEO elements...",
                              });
                            }}
                          >
                            <Target className="h-3 w-3 mr-1" />
                            SEO Optimize
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleSeoOptimizeDetails}
                            className="border-black text-black bg-white text-xs px-1"
                          >
                            Details
                          </Button>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex gap-1">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="flex-1 border-black text-black bg-white text-xs"
                            onClick={() => {
                              toast({
                                title: "Tone Adjustment Started",
                                description: "AI analyzing and adjusting writing tone...",
                              });
                            }}
                          >
                            <Type className="h-3 w-3 mr-1" />
                            Tone Adjust
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleToneAdjustDetails}
                            className="border-black text-black bg-white text-xs px-1"
                          >
                            Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black text-sm">Article Stats</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Characters:</span>
                        <span className="text-black">{generatedContent.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Paragraphs:</span>
                        <span className="text-black">{generatedContent.split('\n\n').length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Sentences:</span>
                        <span className="text-black">{generatedContent.split('.').length - 1}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black">AI Preferences</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-black font-semibold">Default Writing Style</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Select style" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="editorial">Editorial</SelectItem>
                          <SelectItem value="luxury">Luxury Fashion</SelectItem>
                          <SelectItem value="street">Street Style</SelectItem>
                          <SelectItem value="academic">Academic</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Article Length Preference</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Select length" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="short">Short (500-800 words)</SelectItem>
                          <SelectItem value="medium">Medium (800-1200 words)</SelectItem>
                          <SelectItem value="long">Long (1200+ words)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black">Publishing Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="autoSave"
                          className="rounded border-gray-300"
                          defaultChecked={true}
                        />
                        <Label htmlFor="autoSave" className="text-black">
                          Auto-save drafts
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="seoOptimization"
                          className="rounded border-gray-300"
                          defaultChecked={true}
                        />
                        <Label htmlFor="seoOptimization" className="text-black">
                          Automatic SEO optimization
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="grammarCheck"
                          className="rounded border-gray-300"
                          defaultChecked={true}
                        />
                        <Label htmlFor="grammarCheck" className="text-black">
                          Grammar checking
                        </Label>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Bottom Action Bar */}
          <div className="flex gap-4 pt-6 border-t border-gray-300">
            <Button
              variant="outline"
              onClick={() => setShowArticleGeneratorModal(false)}
              className="border-black text-black bg-white"
            >
              Close
            </Button>
            <div className="flex gap-1">
              <Button
                variant="outline"
                className="flex-1 border-black text-black bg-white"
                onClick={() => {
                  toast({
                    title: "Draft Saved",
                    description: "Your article has been saved as a draft successfully.",
                  });
                }}
              >
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleSaveDraftDetails}
                className="border-black text-black bg-white text-xs px-2"
              >
                Details
              </Button>
            </div>
            <Button
              className="bg-black text-white flex-1"
              disabled={!generatedContent}
            >
              <Send className="h-4 w-4 mr-2" />
              Publish Article
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )}

    {/* Advanced Filters Modal */}
    {showFiltersModal && (
      <Dialog open={showFiltersModal} onOpenChange={setShowFiltersModal}>
        <DialogContent className="bg-white border-black text-black max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Filter className="h-8 w-8 text-black" />
              Advanced Content Filters
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Filter articles by date, author, content type, and other criteria to find exactly what you're looking for
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Search Bar */}
            <div className="space-y-2">
              <Label className="text-black font-semibold">Search Content</Label>
              <Input
                placeholder="Search articles by title, content, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white border-black text-black"
              />
            </div>

            <Separator className="border-gray-300" />

            {/* Filter Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Date Range Filter */}
              <div className="space-y-3">
                <Label className="text-black font-semibold">Date Range</Label>
                <Select value={filters.dateRange} onValueChange={(value) => setFilters(prev => ({...prev, dateRange: value}))}>
                  <SelectTrigger className="bg-white border-black">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-black">
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                    <SelectItem value="quarter">This Quarter</SelectItem>
                    <SelectItem value="year">This Year</SelectItem>
                    <SelectItem value="custom">Custom Range</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Author Filter */}
              <div className="space-y-3">
                <Label className="text-black font-semibold">Author</Label>
                <Select value={filters.author} onValueChange={(value) => setFilters(prev => ({...prev, author: value}))}>
                  <SelectTrigger className="bg-white border-black">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-black">
                    <SelectItem value="all">All Authors</SelectItem>
                    <SelectItem value="sophia-chen">Sophia Chen</SelectItem>
                    <SelectItem value="marcus-rodriguez">Marcus Rodriguez</SelectItem>
                    <SelectItem value="elena-rossi">Elena Rossi</SelectItem>
                    <SelectItem value="james-walker">James Walker</SelectItem>
                    <SelectItem value="maya-patel">Maya Patel</SelectItem>
                    <SelectItem value="david-kim">David Kim</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Content Type Filter */}
              <div className="space-y-3">
                <Label className="text-black font-semibold">Content Type</Label>
                <Select value={filters.contentType} onValueChange={(value) => setFilters(prev => ({...prev, contentType: value}))}>
                  <SelectTrigger className="bg-white border-black">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-black">
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="article">Articles</SelectItem>
                    <SelectItem value="review">Reviews</SelectItem>
                    <SelectItem value="interview">Interviews</SelectItem>
                    <SelectItem value="opinion">Opinion Pieces</SelectItem>
                    <SelectItem value="news">News</SelectItem>
                    <SelectItem value="guide">Guides</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Status Filter */}
              <div className="space-y-3">
                <Label className="text-black font-semibold">Publication Status</Label>
                <Select value={filters.status} onValueChange={(value) => setFilters(prev => ({...prev, status: value}))}>
                  <SelectTrigger className="bg-white border-black">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-black">
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="pending">Pending Review</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Word Count Filter */}
              <div className="space-y-3">
                <Label className="text-black font-semibold">Article Length</Label>
                <Select value={filters.wordCount} onValueChange={(value) => setFilters(prev => ({...prev, wordCount: value}))}>
                  <SelectTrigger className="bg-white border-black">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-black">
                    <SelectItem value="all">All Lengths</SelectItem>
                    <SelectItem value="short">Short (Under 500 words)</SelectItem>
                    <SelectItem value="medium">Medium (500-1200 words)</SelectItem>
                    <SelectItem value="long">Long (1200+ words)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Tags Input */}
              <div className="space-y-3">
                <Label className="text-black font-semibold">Tags</Label>
                <Input
                  placeholder="Enter tags (comma-separated)"
                  value={filters.tags.join(', ')}
                  onChange={(e) => setFilters(prev => ({...prev, tags: e.target.value.split(',').map(tag => tag.trim()).filter(Boolean)}))}
                  className="bg-white border-black text-black"
                />
                <div className="text-xs text-gray-600">
                  Popular: fashion-week, sustainable, luxury, street-style, beauty
                </div>
              </div>
            </div>

            <Separator className="border-gray-300" />

            {/* Special Filters */}
            <div className="space-y-4">
              <Label className="text-black font-semibold">Special Filters</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="trendingOnly"
                    checked={filters.trending}
                    onChange={(e) => setFilters(prev => ({...prev, trending: e.target.checked}))}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="trendingOnly" className="text-black cursor-pointer">
                    <div className="flex items-center gap-2">
                      <Flame className="h-4 w-4 text-black" />
                      <span>Trending articles only</span>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="premiumOnly"
                    checked={filters.premium}
                    onChange={(e) => setFilters(prev => ({...prev, premium: e.target.checked}))}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="premiumOnly" className="text-black cursor-pointer">
                    <div className="flex items-center gap-2">
                      <Crown className="h-4 w-4 text-black" />
                      <span>Premium content only</span>
                    </div>
                  </Label>
                </div>
              </div>
            </div>

            <Separator className="border-gray-300" />

            {/* Sort Options */}
            <div className="space-y-3">
              <Label className="text-black font-semibold">Sort Results By</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Button variant="outline" className="border-black text-black justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  Date (Newest)
                </Button>
                <Button variant="outline" className="border-black text-black justify-start">
                  <Eye className="h-4 w-4 mr-2" />
                  Most Views
                </Button>
                <Button variant="outline" className="border-black text-black justify-start">
                  <Heart className="h-4 w-4 mr-2" />
                  Most Liked
                </Button>
                <Button variant="outline" className="border-black text-black justify-start">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Most Comments
                </Button>
              </div>
            </div>

            {/* Current Filters Summary */}
            <div className="bg-gray-50 border border-gray-300 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <Target className="h-4 w-4 text-black" />
                <span className="text-black font-semibold">Active Filters</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {searchQuery && (
                  <Badge className="bg-black text-white">
                    Search: "{searchQuery}"
                  </Badge>
                )}
                {filters.dateRange !== 'all' && (
                  <Badge className="bg-black text-white">
                    Date: {filters.dateRange}
                  </Badge>
                )}
                {filters.author !== 'all' && (
                  <Badge className="bg-black text-white">
                    Author: {filters.author}
                  </Badge>
                )}
                {filters.contentType !== 'all' && (
                  <Badge className="bg-black text-white">
                    Type: {filters.contentType}
                  </Badge>
                )}
                {filters.status !== 'all' && (
                  <Badge className="bg-black text-white">
                    Status: {filters.status}
                  </Badge>
                )}
                {filters.wordCount !== 'all' && (
                  <Badge className="bg-black text-white">
                    Length: {filters.wordCount}
                  </Badge>
                )}
                {filters.tags.length > 0 && (
                  <Badge className="bg-black text-white">
                    Tags: {filters.tags.join(', ')}
                  </Badge>
                )}
                {filters.trending && (
                  <Badge className="bg-black text-white">
                    <Flame className="h-3 w-3 mr-1" />
                    Trending
                  </Badge>
                )}
                {filters.premium && (
                  <Badge className="bg-black text-white">
                    <Crown className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                )}
                {!searchQuery && Object.values(filters).every(v => 
                  v === 'all' || v === false || (Array.isArray(v) && v.length === 0)
                ) && (
                  <span className="text-gray-600 text-sm">No filters applied</span>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="flex gap-4 pt-6 border-t border-gray-300">
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery('');
                setFilters({
                  dateRange: 'all',
                  author: 'all',
                  tags: [],
                  contentType: 'all',
                  status: 'all',
                  wordCount: 'all',
                  trending: false,
                  premium: false
                });
                toast({
                  title: "Filters Cleared",
                  description: "All filters have been reset to default values.",
                });
              }}
              className="border-black text-black bg-white"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Clear All
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowFiltersModal(false)}
              className="border-black text-black bg-white"
            >
              Cancel
            </Button>
            <Button
              className="bg-black text-white flex-1"
              onClick={() => {
                setShowFiltersModal(false);
                toast({
                  title: "Filters Applied",
                  description: "Content has been filtered according to your criteria.",
                });
              }}
            >
              <Filter className="h-4 w-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )}

    {/* AI Writing Assistant Modal */}
    {showAIWritingModal && (
      <Dialog open={showAIWritingModal} onOpenChange={setShowAIWritingModal}>
        <DialogContent className="bg-white border-black text-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Zap className="h-8 w-8 text-black" />
              AI Writing Assistant
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced AI-powered writing tools for grammar checking, style enhancement, and content optimization
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="editor" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-gray-100 border border-gray-200">
              <TabsTrigger value="editor" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <Type className="h-4 w-4 mr-2" />
                Smart Editor
              </TabsTrigger>
              <TabsTrigger value="grammar" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <CheckCircle className="h-4 w-4 mr-2" />
                Grammar Check
              </TabsTrigger>
              <TabsTrigger value="style" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <Palette className="h-4 w-4 mr-2" />
                Style Guide
              </TabsTrigger>
              <TabsTrigger value="optimize" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <TrendingUp className="h-4 w-4 mr-2" />
                Optimize
              </TabsTrigger>
            </TabsList>

            {/* Smart Editor Tab */}
            <TabsContent value="editor" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column - Writing Area */}
                <div className="space-y-4">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Edit3 className="h-5 w-5" />
                        Writing Space
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Textarea
                        placeholder="Start writing or paste your content here for AI analysis and suggestions..."
                        value={writingText}
                        onChange={(e) => setWritingText(e.target.value)}
                        className="bg-white border-black text-black min-h-[300px] resize-none"
                      />
                      <div className="flex justify-between items-center mt-3 text-xs text-gray-600">
                        <span>{writingText.length} characters • {writingText.split(' ').filter(Boolean).length} words</span>
                        <span>~{Math.ceil(writingText.split(' ').filter(Boolean).length / 200)} min read</span>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card className="bg-gray-50 border-gray-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-black flex items-center gap-2 text-sm">
                        <Zap className="h-4 w-4" />
                        Quick AI Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex gap-1">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-black text-black bg-white text-xs flex-1"
                            onClick={() => {
                              setIsAnalyzing(true);
                              setTimeout(() => {
                                setAiSuggestions([
                                  { type: 'grammar', text: 'Consider using "fascinating" instead of "interesting" for stronger impact' },
                                  { type: 'style', text: 'This sentence could be more concise. Consider combining with the previous one.' },
                                  { type: 'clarity', text: 'Add a transition word here to improve flow' }
                                ]);
                                setIsAnalyzing(false);
                                toast({
                                  title: "Analysis Complete",
                                  description: "AI suggestions are ready for review.",
                                });
                              }, 1500);
                            }}
                          >
                            <Brain className="h-3 w-3 mr-1" />
                            Analyze Text
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-black text-black bg-white text-xs px-2"
                            onClick={handleAnalyzeTextDetails}
                          >
                            Details
                          </Button>
                        </div>
                        <div className="flex gap-1">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-black text-black bg-white text-xs flex-1"
                            onClick={() => {
                              toast({
                                title: "Flow Analysis Started",
                                description: "Analyzing text flow patterns...",
                              });
                            }}
                          >
                            <Lightbulb className="h-3 w-3 mr-1" />
                            Improve Flow
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-black text-black bg-white text-xs px-2"
                            onClick={handleImproveFlowDetails}
                          >
                            Details
                          </Button>
                        </div>
                        <div className="flex gap-1">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-black text-black bg-white text-xs flex-1"
                            onClick={() => {
                              toast({
                                title: "Clarity Enhancement Started",
                                description: "Analyzing content clarity patterns...",
                              });
                            }}
                          >
                            <Target className="h-3 w-3 mr-1" />
                            Enhance Clarity
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-black text-black bg-white text-xs px-2"
                            onClick={handleEnhanceClarityDetails}
                          >
                            Details
                          </Button>
                        </div>
                        <div className="flex gap-1">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-black text-black bg-white text-xs flex-1"
                            onClick={() => {
                              toast({
                                title: "Style Enhancement Started",
                                description: "Analyzing content style patterns...",
                              });
                            }}
                          >
                            <Sparkles className="h-3 w-3 mr-1" />
                            Add Style
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-black text-black bg-white text-xs px-2"
                            onClick={handleAddStyleDetails}
                          >
                            Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - AI Suggestions */}
                <div className="space-y-4">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <MessageSquare className="h-5 w-5" />
                        AI Suggestions
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {isAnalyzing ? (
                        <div className="flex items-center justify-center py-8">
                          <div className="text-center">
                            <RefreshCw className="h-6 w-6 text-black mx-auto mb-3" />
                            <p className="text-black font-semibold">Analyzing your content...</p>
                            <p className="text-gray-600 text-sm">This will take just a moment</p>
                          </div>
                        </div>
                      ) : aiSuggestions.length > 0 ? (
                        <div className="space-y-3">
                          {aiSuggestions.map((suggestion, index) => (
                            <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                              <div className="flex items-start gap-3">
                                <div className={`w-2 h-2 rounded-full mt-2 ${
                                  suggestion.type === 'grammar' ? 'bg-red-500' :
                                  suggestion.type === 'style' ? 'bg-blue-500' :
                                  'bg-green-500'
                                }`} />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <Badge className={`text-xs ${
                                      suggestion.type === 'grammar' ? 'bg-red-100 text-red-700' :
                                      suggestion.type === 'style' ? 'bg-blue-100 text-blue-700' :
                                      'bg-green-100 text-green-700'
                                    }`}>
                                      {suggestion.type}
                                    </Badge>
                                  </div>
                                  <p className="text-black text-sm">{suggestion.text}</p>
                                  <div className="flex gap-2 mt-2">
                                    <Button size="xs" className="bg-black text-white text-xs">
                                      Apply
                                    </Button>
                                    <Button size="xs" variant="outline" className="border-gray-300 text-gray-600 text-xs">
                                      Ignore
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Brain className="h-8 w-8 text-gray-400 mx-auto mb-3" />
                          <h3 className="text-black font-semibold mb-2">Ready for Analysis</h3>
                          <p className="text-gray-600 text-sm">Write some content and click "Analyze Text" to get AI suggestions</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Writing Statistics */}
                  <Card className="bg-white border-gray-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-black flex items-center gap-2 text-sm">
                        <BarChart3 className="h-4 w-4" />
                        Writing Statistics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="text-center p-2 bg-gray-50 rounded">
                          <div className="text-black font-bold text-sm">7.2</div>
                          <div className="text-gray-600 text-xs">Reading Level</div>
                        </div>
                        <div className="text-center p-2 bg-gray-50 rounded">
                          <div className="text-black font-bold text-sm">85%</div>
                          <div className="text-gray-600 text-xs">Clarity Score</div>
                        </div>
                        <div className="text-center p-2 bg-gray-50 rounded">
                          <div className="text-black font-bold text-sm">18</div>
                          <div className="text-gray-600 text-xs">Avg Words/Sentence</div>
                        </div>
                        <div className="text-center p-2 bg-gray-50 rounded">
                          <div className="text-black font-bold text-sm">A-</div>
                          <div className="text-gray-600 text-xs">Overall Grade</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Grammar Check Tab */}
            <TabsContent value="grammar" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <CheckCircle className="h-5 w-5" />
                      Grammar Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      {[
                        { type: 'error', issue: 'Subject-verb disagreement', line: 'Line 3', suggestion: 'Change "are" to "is"' },
                        { type: 'warning', issue: 'Passive voice detected', line: 'Line 7', suggestion: 'Consider active voice for stronger impact' },
                        { type: 'suggestion', issue: 'Word choice', line: 'Line 12', suggestion: 'Consider "demonstrate" instead of "show"' }
                      ].map((item, index) => (
                        <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                          <div className="flex items-start gap-3">
                            <div className={`w-3 h-3 rounded-full mt-1 ${
                              item.type === 'error' ? 'bg-red-500' :
                              item.type === 'warning' ? 'bg-yellow-500' :
                              'bg-blue-500'
                            }`} />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge className={`text-xs ${
                                  item.type === 'error' ? 'bg-red-100 text-red-700' :
                                  item.type === 'warning' ? 'bg-yellow-100 text-yellow-700' :
                                  'bg-blue-100 text-blue-700'
                                }`}>
                                  {item.type}
                                </Badge>
                                <span className="text-xs text-gray-600">{item.line}</span>
                              </div>
                              <p className="text-black font-semibold text-sm">{item.issue}</p>
                              <p className="text-gray-600 text-sm">{item.suggestion}</p>
                              <div className="flex gap-2 mt-2">
                                <Button size="xs" className="bg-black text-white">Fix</Button>
                                <Button size="xs" variant="outline" className="border-gray-300 text-gray-600">Ignore</Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Grammar Score
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-6">
                      <div className="text-4xl font-bold text-black mb-2">92/100</div>
                      <div className="text-gray-600 mb-4">Excellent Grammar</div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Errors:</span>
                          <span className="text-red-600 font-semibold">1</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Warnings:</span>
                          <span className="text-yellow-600 font-semibold">2</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Suggestions:</span>
                          <span className="text-blue-600 font-semibold">4</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Style Guide Tab */}
            <TabsContent value="style" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-sm">
                      <Palette className="h-4 w-4" />
                      Tone Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { tone: 'Professional', score: 85, color: 'bg-blue-500' },
                        { tone: 'Confident', score: 78, color: 'bg-green-500' },
                        { tone: 'Engaging', score: 72, color: 'bg-purple-500' },
                        { tone: 'Formal', score: 68, color: 'bg-gray-500' }
                      ].map((item, index) => (
                        <div key={index} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-black">{item.tone}</span>
                            <span className="text-gray-600">{item.score}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`${item.color} h-2 rounded-full`} 
                              style={{ width: `${item.score}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-sm">
                      <FileText className="h-4 w-4" />
                      Style Suggestions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        'Use more active voice for stronger impact',
                        'Vary sentence lengths for better rhythm',
                        'Add more transitional phrases',
                        'Consider stronger action verbs'
                      ].map((suggestion, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <ArrowRight className="h-3 w-3 text-black mt-1 flex-shrink-0" />
                          <span className="text-black text-sm">{suggestion}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-sm">
                      <Crown className="h-4 w-4" />
                      Style Presets
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {[
                        'Fashion Editorial',
                        'News Article',
                        'Blog Post',
                        'Academic',
                        'Creative Writing'
                      ].map((preset, index) => (
                        <Button 
                          key={index}
                          size="sm" 
                          variant="outline" 
                          className="w-full justify-start border-black text-black bg-white text-xs"
                        >
                          {preset}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Optimize Tab */}
            <TabsContent value="optimize" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      SEO Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <Label className="text-black font-semibold text-sm">Primary Keywords</Label>
                        <Input
                          placeholder="fashion, trends, style guide"
                          className="bg-white border-black text-black mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-semibold text-sm">Meta Description</Label>
                        <Textarea
                          placeholder="Brief description for search engines..."
                          className="bg-white border-black text-black mt-1 min-h-[80px]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-gray-50 rounded">
                          <div className="text-black font-bold">8.5/10</div>
                          <div className="text-gray-600 text-xs">SEO Score</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded">
                          <div className="text-black font-bold">72%</div>
                          <div className="text-gray-600 text-xs">Keyword Density</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Eye className="h-5 w-5" />
                      Readability Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-gray-50 rounded">
                          <div className="text-black font-bold">7.2</div>
                          <div className="text-gray-600 text-xs">Grade Level</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded">
                          <div className="text-black font-bold">4.2 min</div>
                          <div className="text-gray-600 text-xs">Read Time</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-black">Readability</span>
                          <span className="text-gray-600">88%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{ width: '88%' }} />
                        </div>
                      </div>

                      <Button className="w-full bg-black text-white">
                        <Zap className="h-4 w-4 mr-2" />
                        Auto-Optimize Content
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Bottom Action Bar */}
          <div className="flex gap-4 pt-6 border-t border-gray-300">
            <Button
              variant="outline"
              onClick={() => {
                setWritingText('');
                setAiSuggestions([]);
                toast({
                  title: "Content Cleared",
                  description: "Writing space has been cleared.",
                });
              }}
              className="border-black text-black bg-white"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Clear All
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                navigator.clipboard.writeText(writingText);
                toast({
                  title: "Copied to Clipboard",
                  description: "Your content has been copied successfully.",
                });
              }}
              className="border-black text-black bg-white"
            >
              <Copy className="h-4 w-4 mr-2" />
              Copy Text
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowAIWritingModal(false)}
              className="border-black text-black bg-white"
            >
              Cancel
            </Button>
            <Button
              className="bg-black text-white flex-1"
              onClick={() => {
                setShowAIWritingModal(false);
                toast({
                  title: "Content Saved",
                  description: "Your optimized content has been saved to drafts.",
                });
              }}
            >
              <Save className="h-4 w-4 mr-2" />
              Save Content
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )}

    {/* Photo Editor Modal */}
    {showPhotoEditorModal && (
      <Dialog open={showPhotoEditorModal} onOpenChange={setShowPhotoEditorModal}>
        <DialogContent className="bg-white border-black text-black max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Camera className="h-8 w-8 text-black" />
              Professional Photo Editor
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced photo editing tools for fashion photography and editorial images
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="upload" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 bg-gray-100 border border-gray-200">
              <TabsTrigger value="upload" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </TabsTrigger>
              <TabsTrigger value="enhance" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <Sparkles className="h-4 w-4 mr-2" />
                Enhance
              </TabsTrigger>
              <TabsTrigger value="filters" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <Palette className="h-4 w-4 mr-2" />
                Filters
              </TabsTrigger>
              <TabsTrigger value="crop" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <Crop className="h-4 w-4 mr-2" />
                Crop & Resize
              </TabsTrigger>
              <TabsTrigger value="text" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <Type className="h-4 w-4 mr-2" />
                Text & Graphics
              </TabsTrigger>
            </TabsList>

            {/* Upload Tab */}
            <TabsContent value="upload" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column - Upload Area */}
                <div className="space-y-4">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Upload className="h-5 w-5" />
                        Image Upload
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {!selectedImage ? (
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                          <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <h3 className="text-black font-semibold mb-2">Upload Your Image</h3>
                          <p className="text-gray-600 mb-4">Drag and drop or click to select</p>
                          <Button 
                            className="bg-black text-white"
                            onClick={() => {
                              const input = document.createElement('input');
                              input.type = 'file';
                              input.accept = 'image/*';
                              input.onchange = (e) => {
                                const target = e.target as HTMLInputElement;
                                const file = target?.files?.[0];
                                if (file) {
                                  const reader = new FileReader();
                                  reader.onload = (e) => {
                                    const result = (e.target as FileReader)?.result;
                                    setSelectedImage(result as any);
                                    setEditedImage(result as any);
                                  };
                                  reader.readAsDataURL(file);
                                }
                              };
                              input.click();
                            }}
                          >
                            <Upload className="h-4 w-4 mr-2" />
                            Choose File
                          </Button>
                          <p className="text-xs text-gray-500 mt-2">
                            Supports: JPG, PNG, GIF, WebP (Max 10MB)
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="bg-gray-100 rounded-lg p-4 max-h-96 overflow-hidden flex items-center justify-center">
                            <img 
                              src={editedImage || selectedImage} 
                              alt="Selected" 
                              className="max-w-full max-h-full object-contain rounded"
                            />
                          </div>
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-black text-black bg-white"
                              onClick={() => {
                                setSelectedImage(null);
                                setEditedImage(null);
                              }}
                            >
                              <RefreshCw className="h-3 w-3 mr-1" />
                              Replace
                            </Button>
                            <Button 
                              size="sm" 
                              className="bg-black text-white"
                              onClick={() => {
                                setIsProcessing(true);
                                setTimeout(() => {
                                  setIsProcessing(false);
                                  toast({
                                    title: "Image Analyzed",
                                    description: "Your image is ready for editing.",
                                  });
                                }, 1500);
                              }}
                            >
                              <Zap className="h-3 w-3 mr-1" />
                              Analyze Image
                            </Button>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  {selectedImage && (
                    <Card className="bg-gray-50 border-gray-300">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-black flex items-center gap-2 text-sm">
                          <Zap className="h-4 w-4" />
                          Quick Fixes
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          <Button size="sm" variant="outline" className="border-black text-black bg-white text-xs">
                            <Sun className="h-3 w-3 mr-1" />
                            Auto Enhance
                          </Button>
                          <Button size="sm" variant="outline" className="border-black text-black bg-white text-xs">
                            <Contrast className="h-3 w-3 mr-1" />
                            Fix Lighting
                          </Button>
                          <Button size="sm" variant="outline" className="border-black text-black bg-white text-xs">
                            <Maximize className="h-3 w-3 mr-1" />
                            Sharpen
                          </Button>
                          <Button size="sm" variant="outline" className="border-black text-black bg-white text-xs">
                            <Droplets className="h-3 w-3 mr-1" />
                            Remove Noise
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>

                {/* Right Column - Image Information */}
                <div className="space-y-4">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Info className="h-5 w-5" />
                        Image Details
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {selectedImage ? (
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Format:</span>
                                <span className="text-black">JPEG</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Size:</span>
                                <span className="text-black">2.4 MB</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Dimensions:</span>
                                <span className="text-black">1920x1080</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Quality:</span>
                                <span className="text-black">High</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Color Space:</span>
                                <span className="text-black">sRGB</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">DPI:</span>
                                <span className="text-black">300</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <ImageIcon className="h-8 w-8 text-gray-400 mx-auto mb-3" />
                          <p className="text-gray-600">No image selected</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* AI Analysis */}
                  {selectedImage && (
                    <Card className="bg-white border-gray-300">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-black flex items-center gap-2 text-sm">
                          <Brain className="h-4 w-4" />
                          AI Analysis
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Composition</span>
                            <span className="text-green-600 font-semibold">Excellent</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Lighting</span>
                            <span className="text-yellow-600 font-semibold">Good</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Focus</span>
                            <span className="text-green-600 font-semibold">Sharp</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Colors</span>
                            <span className="text-blue-600 font-semibold">Vibrant</span>
                          </div>
                        </div>
                        
                        <div className="pt-2 border-t border-gray-200">
                          <p className="text-xs text-gray-600">
                            <strong>Suggestions:</strong> Consider adjusting shadows for better depth. The image has strong composition with good color balance.
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Enhance Tab */}
            <TabsContent value="enhance" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Image Preview */}
                <div className="lg:col-span-2">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Eye className="h-5 w-5" />
                        Preview
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {selectedImage ? (
                        <div className="bg-gray-100 rounded-lg p-4 max-h-96 overflow-hidden flex items-center justify-center">
                          <img 
                            src={editedImage || selectedImage} 
                            alt="Preview" 
                            className="max-w-full max-h-full object-contain rounded"
                          />
                        </div>
                      ) : (
                        <div className="bg-gray-100 rounded-lg p-12 text-center">
                          <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-600">Upload an image to start enhancing</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Enhancement Controls */}
                <div className="space-y-4">
                  <Card className="bg-white border-gray-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-black flex items-center gap-2 text-sm">
                        <Sliders className="h-4 w-4" />
                        Basic Adjustments
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label className="text-black text-xs">Brightness</Label>
                        <input 
                          type="range" 
                          min="-100" 
                          max="100" 
                          defaultValue="0"
                          className="w-full mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black text-xs">Contrast</Label>
                        <input 
                          type="range" 
                          min="-100" 
                          max="100" 
                          defaultValue="0"
                          className="w-full mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black text-xs">Saturation</Label>
                        <input 
                          type="range" 
                          min="-100" 
                          max="100" 
                          defaultValue="0"
                          className="w-full mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black text-xs">Exposure</Label>
                        <input 
                          type="range" 
                          min="-100" 
                          max="100" 
                          defaultValue="0"
                          className="w-full mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black text-xs">Highlights</Label>
                        <input 
                          type="range" 
                          min="-100" 
                          max="100" 
                          defaultValue="0"
                          className="w-full mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black text-xs">Shadows</Label>
                        <input 
                          type="range" 
                          min="-100" 
                          max="100" 
                          defaultValue="0"
                          className="w-full mt-1"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-black flex items-center gap-2 text-sm">
                        <Palette className="h-4 w-4" />
                        Color Correction
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label className="text-black text-xs">Temperature</Label>
                        <input 
                          type="range" 
                          min="-100" 
                          max="100" 
                          defaultValue="0"
                          className="w-full mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black text-xs">Tint</Label>
                        <input 
                          type="range" 
                          min="-100" 
                          max="100" 
                          defaultValue="0"
                          className="w-full mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black text-xs">Vibrance</Label>
                        <input 
                          type="range" 
                          min="-100" 
                          max="100" 
                          defaultValue="0"
                          className="w-full mt-1"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Filters Tab */}
            <TabsContent value="filters" className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[
                  { name: 'Original', effect: 'none' },
                  { name: 'Vintage', effect: 'sepia' },
                  { name: 'Black & White', effect: 'grayscale' },
                  { name: 'Warm', effect: 'warm' },
                  { name: 'Cool', effect: 'cool' },
                  { name: 'High Contrast', effect: 'contrast' },
                  { name: 'Soft Focus', effect: 'blur' },
                  { name: 'Vibrant', effect: 'saturate' },
                  { name: 'Matte', effect: 'matte' },
                  { name: 'Film', effect: 'film' },
                  { name: 'Fashion', effect: 'fashion' },
                  { name: 'Editorial', effect: 'editorial' }
                ].map((filter, index) => (
                  <Card key={index} className="bg-white border-gray-300 cursor-pointer">
                    <CardContent className="p-3">
                      <div className="aspect-square bg-gray-200 rounded mb-2 flex items-center justify-center">
                        <Camera className="h-8 w-8 text-gray-400" />
                      </div>
                      <p className="text-black text-xs font-semibold text-center">{filter.name}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Crop & Resize Tab */}
            <TabsContent value="crop" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Crop className="h-5 w-5" />
                        Crop & Resize
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {selectedImage ? (
                        <div className="bg-gray-100 rounded-lg p-4 max-h-96 overflow-hidden flex items-center justify-center relative">
                          <img 
                            src={editedImage || selectedImage} 
                            alt="Crop Preview" 
                            className="max-w-full max-h-full object-contain rounded"
                          />
                          <div className="absolute inset-4 border-2 border-dashed border-black opacity-50 pointer-events-none"></div>
                        </div>
                      ) : (
                        <div className="bg-gray-100 rounded-lg p-12 text-center">
                          <Crop className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-600">Upload an image to start cropping</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-4">
                  <Card className="bg-white border-gray-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-black flex items-center gap-2 text-sm">
                        <Maximize className="h-4 w-4" />
                        Aspect Ratios
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {[
                        { label: 'Original', ratio: 'original' },
                        { label: 'Square (1:1)', ratio: '1:1' },
                        { label: 'Portrait (4:5)', ratio: '4:5' },
                        { label: 'Landscape (16:9)', ratio: '16:9' },
                        { label: 'Story (9:16)', ratio: '9:16' },
                        { label: 'Custom', ratio: 'custom' }
                      ].map((item, index) => (
                        <Button 
                          key={index}
                          size="sm" 
                          variant="outline" 
                          className="w-full justify-start border-black text-black bg-white text-xs"
                        >
                          {item.label}
                        </Button>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-black flex items-center gap-2 text-sm">
                        <Maximize2 className="h-4 w-4" />
                        Resize Options
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <Label className="text-black text-xs">Width</Label>
                          <Input 
                            placeholder="1920" 
                            className="bg-white border-black text-black text-xs mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-black text-xs">Height</Label>
                          <Input 
                            placeholder="1080" 
                            className="bg-white border-black text-black text-xs mt-1"
                          />
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="maintainRatio"
                          className="rounded border-gray-300"
                          defaultChecked={true}
                        />
                        <Label htmlFor="maintainRatio" className="text-black text-xs">
                          Maintain aspect ratio
                        </Label>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Text & Graphics Tab */}
            <TabsContent value="text" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <Card className="bg-white border-gray-300">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Type className="h-5 w-5" />
                        Canvas
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {selectedImage ? (
                        <div className="bg-gray-100 rounded-lg p-4 max-h-96 overflow-hidden flex items-center justify-center relative">
                          <img 
                            src={editedImage || selectedImage} 
                            alt="Text Preview" 
                            className="max-w-full max-h-full object-contain rounded"
                          />
                        </div>
                      ) : (
                        <div className="bg-gray-100 rounded-lg p-12 text-center">
                          <Type className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-600">Upload an image to add text</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-4">
                  <Card className="bg-white border-gray-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-black flex items-center gap-2 text-sm">
                        <Type className="h-4 w-4" />
                        Add Text
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Input 
                        placeholder="Enter text..." 
                        className="bg-white border-black text-black"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <Select>
                          <SelectTrigger className="bg-white border-black text-xs">
                            <SelectValue placeholder="Font" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="arial">Arial</SelectItem>
                            <SelectItem value="helvetica">Helvetica</SelectItem>
                            <SelectItem value="times">Times New Roman</SelectItem>
                            <SelectItem value="georgia">Georgia</SelectItem>
                          </SelectContent>
                        </Select>
                        <Input 
                          placeholder="Size" 
                          className="bg-white border-black text-black text-xs"
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-black text-black bg-white">
                          <Bold className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black bg-white">
                          <Italic className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black bg-white">
                          <Underline className="h-3 w-3" />
                        </Button>
                      </div>
                      <Button className="w-full bg-black text-white">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Text
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-black flex items-center gap-2 text-sm">
                        <Shapes className="h-4 w-4" />
                        Graphics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button size="sm" variant="outline" className="w-full justify-start border-black text-black bg-white text-xs">
                        <Square className="h-3 w-3 mr-2" />
                        Rectangle
                      </Button>
                      <Button size="sm" variant="outline" className="w-full justify-start border-black text-black bg-white text-xs">
                        <Circle className="h-3 w-3 mr-2" />
                        Circle
                      </Button>
                      <Button size="sm" variant="outline" className="w-full justify-start border-black text-black bg-white text-xs">
                        <Triangle className="h-3 w-3 mr-2" />
                        Triangle
                      </Button>
                      <Button size="sm" variant="outline" className="w-full justify-start border-black text-black bg-white text-xs">
                        <ArrowRight className="h-3 w-3 mr-2" />
                        Arrow
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Bottom Action Bar */}
          <div className="flex gap-4 pt-6 border-t border-gray-300">
            <Button
              variant="outline"
              onClick={() => {
                setSelectedImage(null);
                setEditedImage(null);
                toast({
                  title: "Reset Complete",
                  description: "Image has been reset to original state.",
                });
              }}
              className="border-black text-black bg-white"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                if (editedImage) {
                  const link = document.createElement('a');
                  link.download = 'edited-image.jpg';
                  link.href = editedImage;
                  link.click();
                  toast({
                    title: "Image Downloaded",
                    description: "Your edited image has been saved.",
                  });
                }
              }}
              className="border-black text-black bg-white"
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowPhotoEditorModal(false)}
              className="border-black text-black bg-white"
            >
              Cancel
            </Button>
            <Button
              className="bg-black text-white flex-1"
              onClick={() => {
                setShowPhotoEditorModal(false);
                toast({
                  title: "Image Saved",
                  description: "Your edited image has been saved to your library.",
                });
              }}
            >
              <Save className="h-4 w-4 mr-2" />
              Save to Library
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )}

    {/* Analytics Studio Details Modal */}
    {showAnalyticsStudioModal && (
      <Dialog open={showAnalyticsStudioModal} onOpenChange={setShowAnalyticsStudioModal}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-black border-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center text-black">
              <BarChart3 className="w-6 h-6 mr-3 text-black" />
              Analytics Studio Technology Details
              <Badge className="ml-3 bg-black text-white">{analyticsStudioStep} of 4</Badge>
            </DialogTitle>
          </DialogHeader>

          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    analyticsStudioStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {analyticsStudioStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && <div className={`w-12 h-1 ${analyticsStudioStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              Step {analyticsStudioStep}: {
                analyticsStudioStep === 1 ? 'System Overview' :
                analyticsStudioStep === 2 ? 'AI Capabilities' :
                analyticsStudioStep === 3 ? 'Technical Infrastructure' : 'Professional Features'
              }
            </div>
          </div>

          {/* Step 1: System Overview */}
          {analyticsStudioStep === 1 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Analytics Intelligence Platform
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Total Metrics</span>
                        <div className="flex items-center">
                          <TrendingUp className="w-4 h-4 mr-1 text-green-500" />
                          <span className="font-bold text-green-600">{analyticsStudioData.overview.totalMetrics.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">Analytics metrics tracked</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Daily Analyses</span>
                        <span className="font-bold text-blue-600">{analyticsStudioData.overview.dailyAnalyses.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Analysis reports generated today</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Analytics Accuracy</span>
                        <span className="font-bold text-purple-600">{analyticsStudioData.overview.analyticsAccuracy}</span>
                      </div>
                      <div className="text-xs text-gray-500">Data analysis accuracy rate</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Processing Speed</span>
                        <span className="font-bold text-green-600">{analyticsStudioData.overview.processingSpeed}</span>
                      </div>
                      <div className="text-xs text-gray-500">Average analysis processing time</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Active Users</span>
                        <span className="font-bold text-orange-600">{analyticsStudioData.overview.activeUsers.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Fashion editors using analytics</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Insight Time</span>
                        <span className="font-bold text-red-600">{analyticsStudioData.overview.averageInsightTime}</span>
                      </div>
                      <div className="text-xs text-gray-500">Time to actionable insights</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Visualizations Created</span>
                        <span className="font-bold text-indigo-600">{analyticsStudioData.overview.dataVisualizationsCreated.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Data visualizations generated</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Report Types</span>
                        <span className="font-bold text-teal-600">{analyticsStudioData.overview.reportTypesAvailable}</span>
                      </div>
                      <div className="text-xs text-gray-500">Available report templates</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Brain className="w-4 h-4 mr-2 text-purple-500" />
                    AI-Powered Fashion Analytics Intelligence
                  </h4>
                  <p className="text-gray-700 mb-4">
                    Our Analytics Studio leverages advanced machine learning and data science algorithms specifically trained on fashion industry data to deliver comprehensive insights and predictive analytics capabilities.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">156K+</div>
                      <div className="text-xs text-gray-600">Metrics Tracked</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">98.9%</div>
                      <div className="text-xs text-gray-600">Analytics Accuracy</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-red-600 mb-1">2.1min</div>
                      <div className="text-xs text-gray-600">Avg Insight Time</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setShowAnalyticsStudioModal(false)}>
                  Close
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setAnalyticsStudioStep(2)}
                >
                  Next: AI Capabilities
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: AI Capabilities */}
          {analyticsStudioStep === 2 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Brain className="w-5 h-5 mr-2" />
                  Advanced Analytics Capabilities
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  {/* Data Analytics */}
                  <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <TrendingUp className="w-4 h-4 mr-2 text-green-500" />
                      {analyticsStudioData.capabilities.dataAnalytics.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{analyticsStudioData.capabilities.dataAnalytics.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Analytics Accuracy</div>
                        <div className="font-bold text-green-600">{analyticsStudioData.capabilities.dataAnalytics.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Response Time</div>
                        <div className="font-bold text-green-600">{analyticsStudioData.capabilities.dataAnalytics.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {analyticsStudioData.capabilities.dataAnalytics.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Visualizations */}
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <BarChart3 className="w-4 h-4 mr-2 text-blue-500" />
                      {analyticsStudioData.capabilities.visualizations.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{analyticsStudioData.capabilities.visualizations.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Visualization Accuracy</div>
                        <div className="font-bold text-blue-600">{analyticsStudioData.capabilities.visualizations.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Render Time</div>
                        <div className="font-bold text-green-600">{analyticsStudioData.capabilities.visualizations.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {analyticsStudioData.capabilities.visualizations.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Predictive Analytics */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Brain className="w-4 h-4 mr-2 text-purple-500" />
                      {analyticsStudioData.capabilities.predictiveAnalytics.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{analyticsStudioData.capabilities.predictiveAnalytics.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Prediction Accuracy</div>
                        <div className="font-bold text-purple-600">{analyticsStudioData.capabilities.predictiveAnalytics.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Analysis Time</div>
                        <div className="font-bold text-green-600">{analyticsStudioData.capabilities.predictiveAnalytics.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {analyticsStudioData.capabilities.predictiveAnalytics.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAnalyticsStudioStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setAnalyticsStudioStep(3)}
                >
                  Next: Technical Infrastructure
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {analyticsStudioStep === 3 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Settings className="w-5 h-5 mr-2" />
                  Analytics Infrastructure & Performance
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Bot className="w-4 h-4 mr-2 text-blue-500" />
                      Advanced Analytics Technology Stack
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{analyticsStudioData.technicalInfrastructure.dataProcessing}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{analyticsStudioData.technicalInfrastructure.aiModels}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{analyticsStudioData.technicalInfrastructure.cloudInfrastructure}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{analyticsStudioData.technicalInfrastructure.apiIntegration}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Shield className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{analyticsStudioData.technicalInfrastructure.securityProtocol}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Zap className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{analyticsStudioData.technicalInfrastructure.realTimeProcessing}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
                      Performance Metrics
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-purple-600 mb-1">{analyticsStudioData.userMetrics.satisfactionRate}%</div>
                        <div className="text-xs text-gray-600">User Satisfaction</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-blue-600 mb-1">{analyticsStudioData.userMetrics.adoptionRate}%</div>
                        <div className="text-xs text-gray-600">Adoption Rate</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-green-600 mb-1">{analyticsStudioData.userMetrics.retentionRate}%</div>
                        <div className="text-xs text-gray-600">User Retention</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-orange-600 mb-1">{analyticsStudioData.userMetrics.insightAccuracy}%</div>
                        <div className="text-xs text-gray-600">Insight Accuracy</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-red-600 mb-1">{analyticsStudioData.userMetrics.timeToInsights}%</div>
                        <div className="text-xs text-gray-600">Time to Insights</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-indigo-600 mb-1">{analyticsStudioData.userMetrics.decisionImpact}%</div>
                        <div className="text-xs text-gray-600">Decision Impact</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAnalyticsStudioStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setAnalyticsStudioStep(4)}
                >
                  Next: Professional Features
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Professional Features */}
          {analyticsStudioStep === 4 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Crown className="w-5 h-5 mr-2" />
                  Professional Analytics Solutions
                </h3>
                
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-500" />
                    Enterprise Fashion Analytics Management
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <PenTool className="w-4 h-4 mr-2 text-blue-500" />
                          Editorial Analytics
                        </h5>
                        <p className="text-sm text-gray-700">{analyticsStudioData.professionalFeatures.editorialAnalytics}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <TrendingUp className="w-4 h-4 mr-2 text-purple-500" />
                          Business Intelligence
                        </h5>
                        <p className="text-sm text-gray-700">{analyticsStudioData.professionalFeatures.businessIntelligence}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <FileText className="w-4 h-4 mr-2 text-green-500" />
                          Custom Reporting
                        </h5>
                        <p className="text-sm text-gray-700">{analyticsStudioData.professionalFeatures.customReporting}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Users className="w-4 h-4 mr-2 text-orange-500" />
                          Team Collaboration
                        </h5>
                        <p className="text-sm text-gray-700">{analyticsStudioData.professionalFeatures.teamCollaboration}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Download className="w-4 h-4 mr-2 text-red-500" />
                          Data Export
                        </h5>
                        <p className="text-sm text-gray-700">{analyticsStudioData.professionalFeatures.dataExport}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Bell className="w-4 h-4 mr-2 text-indigo-500" />
                          Alert System
                        </h5>
                        <p className="text-sm text-gray-700">{analyticsStudioData.professionalFeatures.alertSystem}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Transform Your Fashion Analytics?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Access advanced analytics with 98.9% accuracy and professional-grade insights. 
                    Transform your fashion editorial strategy with intelligent data-driven decisions.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-purple-600 text-white">
                        156K+ Metrics
                      </Badge>
                      <Badge className="bg-blue-600 text-white">
                        98.9% Accuracy
                      </Badge>
                      <Badge className="bg-green-600 text-white">
                        2.1min Insights
                      </Badge>
                    </div>
                    <Button 
                      className="bg-white text-black hover:bg-gray-100"
                    >
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Launch Analytics Studio
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAnalyticsStudioStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowAnalyticsStudioModal(false)}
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

    {/* Photo Editor Details Modal */}
    {showPhotoEditorModal && (
      <Dialog open={showPhotoEditorModal} onOpenChange={setShowPhotoEditorModal}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-black border-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center text-black">
              <Camera className="w-6 h-6 mr-3 text-black" />
              Photo Editor Technology Details
              <Badge className="ml-3 bg-black text-white">{photoEditorStep} of 4</Badge>
            </DialogTitle>
          </DialogHeader>

          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    photoEditorStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {photoEditorStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && <div className={`w-12 h-1 ${photoEditorStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              Step {photoEditorStep}: {
                photoEditorStep === 1 ? 'System Overview' :
                photoEditorStep === 2 ? 'AI Capabilities' :
                photoEditorStep === 3 ? 'Technical Infrastructure' : 'Professional Features'
              }
            </div>
          </div>

          {/* Step 1: System Overview */}
          {photoEditorStep === 1 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Camera className="w-5 h-5 mr-2" />
                  Photo Editing Platform
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Total Edits</span>
                        <div className="flex items-center">
                          <ImageIcon className="w-4 h-4 mr-1 text-green-500" />
                          <span className="font-bold text-green-600">{photoEditorData.overview.totalEdits.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">Images edited with AI assistance</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Daily Processing</span>
                        <span className="font-bold text-blue-600">{photoEditorData.overview.dailyProcessing.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Images processed today</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Editing Accuracy</span>
                        <span className="font-bold text-purple-600">{photoEditorData.overview.editingAccuracy}</span>
                      </div>
                      <div className="text-xs text-gray-500">AI enhancement accuracy</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Processing Speed</span>
                        <span className="font-bold text-green-600">{photoEditorData.overview.processingSpeed}</span>
                      </div>
                      <div className="text-xs text-gray-500">Average processing time</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Active Users</span>
                        <span className="font-bold text-orange-600">{photoEditorData.overview.activeUsers.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Fashion editors editing photos</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Average Edit Time</span>
                        <span className="font-bold text-red-600">{photoEditorData.overview.averageEditTime}</span>
                      </div>
                      <div className="text-xs text-gray-500">Time per photo edit</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Filters Available</span>
                        <span className="font-bold text-indigo-600">{photoEditorData.overview.filtersAvailable}</span>
                      </div>
                      <div className="text-xs text-gray-500">Professional filters and effects</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Format Support</span>
                        <span className="font-bold text-teal-600">{photoEditorData.overview.formatSupport}</span>
                      </div>
                      <div className="text-xs text-gray-500">Supported file formats</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Brain className="w-4 h-4 mr-2 text-purple-500" />
                    AI-Powered Fashion Photo Intelligence
                  </h4>
                  <p className="text-gray-700 mb-4">
                    Our Photo Editor leverages advanced computer vision and machine learning algorithms specifically trained on fashion photography to deliver professional-grade editing capabilities and creative enhancement tools.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">89.2K+</div>
                      <div className="text-xs text-gray-600">Photos Edited</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">99.1%</div>
                      <div className="text-xs text-gray-600">Enhancement Accuracy</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-red-600 mb-1">3.2min</div>
                      <div className="text-xs text-gray-600">Avg Edit Time</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setShowPhotoEditorModal(false)}>
                  Close
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setPhotoEditorStep(2)}
                >
                  Next: AI Capabilities
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: AI Capabilities */}
          {photoEditorStep === 2 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Brain className="w-5 h-5 mr-2" />
                  Advanced Photo Editing Capabilities
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  {/* AI Enhancement */}
                  <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Sparkles className="w-4 h-4 mr-2 text-green-500" />
                      {photoEditorData.capabilities.aiEnhancement.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{photoEditorData.capabilities.aiEnhancement.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Enhancement Accuracy</div>
                        <div className="font-bold text-green-600">{photoEditorData.capabilities.aiEnhancement.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Response Time</div>
                        <div className="font-bold text-green-600">{photoEditorData.capabilities.aiEnhancement.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {photoEditorData.capabilities.aiEnhancement.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Professional Editing */}
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Crown className="w-4 h-4 mr-2 text-blue-500" />
                      {photoEditorData.capabilities.professionalEditing.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{photoEditorData.capabilities.professionalEditing.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Professional Accuracy</div>
                        <div className="font-bold text-blue-600">{photoEditorData.capabilities.professionalEditing.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Processing Time</div>
                        <div className="font-bold text-green-600">{photoEditorData.capabilities.professionalEditing.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {photoEditorData.capabilities.professionalEditing.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Creative Effects */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Wand2 className="w-4 h-4 mr-2 text-purple-500" />
                      {photoEditorData.capabilities.creativeEffects.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{photoEditorData.capabilities.creativeEffects.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Creative Accuracy</div>
                        <div className="font-bold text-purple-600">{photoEditorData.capabilities.creativeEffects.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Effect Time</div>
                        <div className="font-bold text-green-600">{photoEditorData.capabilities.creativeEffects.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {photoEditorData.capabilities.creativeEffects.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setPhotoEditorStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setPhotoEditorStep(3)}
                >
                  Next: Technical Infrastructure
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {photoEditorStep === 3 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Settings className="w-5 h-5 mr-2" />
                  Photo Infrastructure & Performance
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Bot className="w-4 h-4 mr-2 text-blue-500" />
                      Advanced Photo Technology Stack
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{photoEditorData.technicalInfrastructure.imageProcessing}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{photoEditorData.technicalInfrastructure.aiModels}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{photoEditorData.technicalInfrastructure.cloudStorage}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{photoEditorData.technicalInfrastructure.formatSupport}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{photoEditorData.technicalInfrastructure.apiIntegration}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Shield className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{photoEditorData.technicalInfrastructure.securityProtocol}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
                      Performance Metrics
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-purple-600 mb-1">{photoEditorData.userMetrics.satisfactionRate}%</div>
                        <div className="text-xs text-gray-600">User Satisfaction</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-blue-600 mb-1">{photoEditorData.userMetrics.adoptionRate}%</div>
                        <div className="text-xs text-gray-600">Adoption Rate</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-green-600 mb-1">{photoEditorData.userMetrics.retentionRate}%</div>
                        <div className="text-xs text-gray-600">User Retention</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-orange-600 mb-1">{photoEditorData.userMetrics.editingEfficiency}%</div>
                        <div className="text-xs text-gray-600">Editing Efficiency</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-red-600 mb-1">{photoEditorData.userMetrics.qualityImprovement}%</div>
                        <div className="text-xs text-gray-600">Quality Improvement</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-indigo-600 mb-1">{photoEditorData.userMetrics.timeReduction}%</div>
                        <div className="text-xs text-gray-600">Time Reduction</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setPhotoEditorStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setPhotoEditorStep(4)}
                >
                  Next: Professional Features
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Professional Features */}
          {photoEditorStep === 4 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Crown className="w-5 h-5 mr-2" />
                  Professional Photo Solutions
                </h3>
                
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-500" />
                    Enterprise Fashion Photo Management
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Workflow className="w-4 h-4 mr-2 text-blue-500" />
                          Editorial Workflows
                        </h5>
                        <p className="text-sm text-gray-700">{photoEditorData.professionalFeatures.editorialWorkflows}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <RefreshCw className="w-4 h-4 mr-2 text-purple-500" />
                          Batch Processing
                        </h5>
                        <p className="text-sm text-gray-700">{photoEditorData.professionalFeatures.batchProcessing}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Palette className="w-4 h-4 mr-2 text-green-500" />
                          Color Management
                        </h5>
                        <p className="text-sm text-gray-700">{photoEditorData.professionalFeatures.colorManagement}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Shield className="w-4 h-4 mr-2 text-orange-500" />
                          Quality Control
                        </h5>
                        <p className="text-sm text-gray-700">{photoEditorData.professionalFeatures.qualityControl}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Users className="w-4 h-4 mr-2 text-red-500" />
                          Team Collaboration
                        </h5>
                        <p className="text-sm text-gray-700">{photoEditorData.professionalFeatures.teamCollaboration}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Archive className="w-4 h-4 mr-2 text-indigo-500" />
                          Asset Management
                        </h5>
                        <p className="text-sm text-gray-700">{photoEditorData.professionalFeatures.assetManagement}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Transform Your Fashion Photography?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Access advanced photo editing with 99.1% accuracy and professional-grade enhancement tools. 
                    Transform your fashion photography workflow with AI-powered editing capabilities.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-purple-600 text-white">
                        89.2K+ Photos
                      </Badge>
                      <Badge className="bg-blue-600 text-white">
                        99.1% Accuracy
                      </Badge>
                      <Badge className="bg-green-600 text-white">
                        3.2min Avg Edit
                      </Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        className="bg-white text-black hover:bg-gray-100 flex-1"
                        onClick={() => {
                          toast({
                            title: "Photo Editor Launched",
                            description: "Opening professional photo editing suite...",
                          });
                        }}
                      >
                        <Camera className="w-4 h-4 mr-2" />
                        Launch Photo Editor
                      </Button>
                      <Button 
                        variant="outline"
                        className="border-white text-white bg-transparent hover:bg-white hover:text-black px-3"
                        onClick={handleLaunchPhotoEditorDetails}
                      >
                        Details
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setPhotoEditorStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowPhotoEditorModal(false)}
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

    {/* AI Writing Assistant Details Modal */}
    {showAIWritingAssistantModal && (
      <Dialog open={showAIWritingAssistantModal} onOpenChange={setShowAIWritingAssistantModal}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-black border-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center text-black">
              <Zap className="w-6 h-6 mr-3 text-black" />
              AI Writing Assistant Technology Details
              <Badge className="ml-3 bg-black text-white">{aiWritingAssistantStep} of 4</Badge>
            </DialogTitle>
          </DialogHeader>

          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    aiWritingAssistantStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {aiWritingAssistantStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && <div className={`w-12 h-1 ${aiWritingAssistantStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              Step {aiWritingAssistantStep}: {
                aiWritingAssistantStep === 1 ? 'System Overview' :
                aiWritingAssistantStep === 2 ? 'AI Capabilities' :
                aiWritingAssistantStep === 3 ? 'Technical Infrastructure' : 'Professional Features'
              }
            </div>
          </div>

          {/* Step 1: System Overview */}
          {aiWritingAssistantStep === 1 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Zap className="w-5 h-5 mr-2" />
                  AI Writing Platform
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Total Articles Generated</span>
                        <div className="flex items-center">
                          <FileText className="w-4 h-4 mr-1 text-green-500" />
                          <span className="font-bold text-green-600">{aiWritingAssistantData.overview.totalArticles.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">Articles created with AI assistance</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Daily Generations</span>
                        <span className="font-bold text-blue-600">{aiWritingAssistantData.overview.dailyGenerations.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Content pieces generated today</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Content Accuracy</span>
                        <span className="font-bold text-purple-600">{aiWritingAssistantData.overview.contentAccuracy}</span>
                      </div>
                      <div className="text-xs text-gray-500">AI content accuracy rate</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Processing Speed</span>
                        <span className="font-bold text-green-600">{aiWritingAssistantData.overview.processingSpeed}</span>
                      </div>
                      <div className="text-xs text-gray-500">Average content generation time</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Active Users</span>
                        <span className="font-bold text-orange-600">{aiWritingAssistantData.overview.activeUsers.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Fashion writers using AI</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Average Word Count</span>
                        <span className="font-bold text-red-600">{aiWritingAssistantData.overview.averageWordCount.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Words per generated article</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Languages Supported</span>
                        <span className="font-bold text-indigo-600">{aiWritingAssistantData.overview.languagesSupported}</span>
                      </div>
                      <div className="text-xs text-gray-500">Supported content languages</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Writing Styles</span>
                        <span className="font-bold text-teal-600">{aiWritingAssistantData.overview.writingStyles}</span>
                      </div>
                      <div className="text-xs text-gray-500">Available writing styles</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Brain className="w-4 h-4 mr-2 text-purple-500" />
                    AI-Powered Fashion Writing Intelligence
                  </h4>
                  <p className="text-gray-700 mb-4">
                    Our AI Writing Assistant leverages advanced natural language generation models specifically trained on fashion editorial content to deliver industry-leading writing assistance and content creation capabilities.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">67.4K+</div>
                      <div className="text-xs text-gray-600">Articles Generated</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">98.2%</div>
                      <div className="text-xs text-gray-600">Content Accuracy</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-red-600 mb-1">1,247</div>
                      <div className="text-xs text-gray-600">Avg Words Per Article</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setShowAIWritingAssistantModal(false)}>
                  Close
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setAiWritingAssistantStep(2)}
                >
                  Next: AI Capabilities
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: AI Capabilities */}
          {aiWritingAssistantStep === 2 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Brain className="w-5 h-5 mr-2" />
                  Advanced Writing Capabilities
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  {/* Content Generation */}
                  <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <FileText className="w-4 h-4 mr-2 text-green-500" />
                      {aiWritingAssistantData.capabilities.contentGeneration.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{aiWritingAssistantData.capabilities.contentGeneration.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Generation Accuracy</div>
                        <div className="font-bold text-green-600">{aiWritingAssistantData.capabilities.contentGeneration.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Response Time</div>
                        <div className="font-bold text-green-600">{aiWritingAssistantData.capabilities.contentGeneration.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {aiWritingAssistantData.capabilities.contentGeneration.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Editorial Assistance */}
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <PenTool className="w-4 h-4 mr-2 text-blue-500" />
                      {aiWritingAssistantData.capabilities.editorialAssistance.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{aiWritingAssistantData.capabilities.editorialAssistance.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Editorial Accuracy</div>
                        <div className="font-bold text-blue-600">{aiWritingAssistantData.capabilities.editorialAssistance.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Research Time</div>
                        <div className="font-bold text-green-600">{aiWritingAssistantData.capabilities.editorialAssistance.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {aiWritingAssistantData.capabilities.editorialAssistance.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Creative Writing */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Lightbulb className="w-4 h-4 mr-2 text-purple-500" />
                      {aiWritingAssistantData.capabilities.creativeWriting.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{aiWritingAssistantData.capabilities.creativeWriting.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Creative Accuracy</div>
                        <div className="font-bold text-purple-600">{aiWritingAssistantData.capabilities.creativeWriting.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Creation Time</div>
                        <div className="font-bold text-green-600">{aiWritingAssistantData.capabilities.creativeWriting.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {aiWritingAssistantData.capabilities.creativeWriting.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAiWritingAssistantStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setAiWritingAssistantStep(3)}
                >
                  Next: Technical Infrastructure
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {aiWritingAssistantStep === 3 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Settings className="w-5 h-5 mr-2" />
                  Writing Infrastructure & Performance
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Bot className="w-4 h-4 mr-2 text-blue-500" />
                      Advanced Writing Technology Stack
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{aiWritingAssistantData.technicalInfrastructure.aiModels}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{aiWritingAssistantData.technicalInfrastructure.dataProcessing}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{aiWritingAssistantData.technicalInfrastructure.contentTraining}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{aiWritingAssistantData.technicalInfrastructure.cloudInfrastructure}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{aiWritingAssistantData.technicalInfrastructure.apiIntegration}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Shield className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{aiWritingAssistantData.technicalInfrastructure.securityProtocol}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
                      Performance Metrics
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-purple-600 mb-1">{aiWritingAssistantData.userMetrics.satisfactionRate}%</div>
                        <div className="text-xs text-gray-600">User Satisfaction</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-blue-600 mb-1">{aiWritingAssistantData.userMetrics.adoptionRate}%</div>
                        <div className="text-xs text-gray-600">Adoption Rate</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-green-600 mb-1">{aiWritingAssistantData.userMetrics.retentionRate}%</div>
                        <div className="text-xs text-gray-600">User Retention</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-orange-600 mb-1">{aiWritingAssistantData.userMetrics.contentQuality}%</div>
                        <div className="text-xs text-gray-600">Content Quality</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-red-600 mb-1">{aiWritingAssistantData.userMetrics.timeEfficiency}%</div>
                        <div className="text-xs text-gray-600">Time Efficiency</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-indigo-600 mb-1">{aiWritingAssistantData.userMetrics.editorialApproval}%</div>
                        <div className="text-xs text-gray-600">Editorial Approval</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAiWritingAssistantStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setAiWritingAssistantStep(4)}
                >
                  Next: Professional Features
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Professional Features */}
          {aiWritingAssistantStep === 4 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Crown className="w-5 h-5 mr-2" />
                  Professional Writing Solutions
                </h3>
                
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-500" />
                    Enterprise Fashion Writing Management
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Workflow className="w-4 h-4 mr-2 text-blue-500" />
                          Editorial Workflows
                        </h5>
                        <p className="text-sm text-gray-700">{aiWritingAssistantData.professionalFeatures.editorialWorkflows}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Network className="w-4 h-4 mr-2 text-purple-500" />
                          Industry Integration
                        </h5>
                        <p className="text-sm text-gray-700">{aiWritingAssistantData.professionalFeatures.industryIntegration}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Users className="w-4 h-4 mr-2 text-green-500" />
                          Expert Network
                        </h5>
                        <p className="text-sm text-gray-700">{aiWritingAssistantData.professionalFeatures.expertNetwork}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Shield className="w-4 h-4 mr-2 text-orange-500" />
                          Quality Assurance
                        </h5>
                        <p className="text-sm text-gray-700">{aiWritingAssistantData.professionalFeatures.qualityAssurance}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Settings className="w-4 h-4 mr-2 text-red-500" />
                          Customization
                        </h5>
                        <p className="text-sm text-gray-700">{aiWritingAssistantData.professionalFeatures.customization}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <BarChart3 className="w-4 h-4 mr-2 text-indigo-500" />
                          Analytics
                        </h5>
                        <p className="text-sm text-gray-700">{aiWritingAssistantData.professionalFeatures.analytics}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Transform Your Fashion Writing?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Access advanced AI writing assistance with 98.2% accuracy and professional-grade content generation. 
                    Transform your fashion editorial workflow with intelligent writing support.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-purple-600 text-white">
                        67.4K+ Articles
                      </Badge>
                      <Badge className="bg-blue-600 text-white">
                        98.2% Accuracy
                      </Badge>
                      <Badge className="bg-green-600 text-white">
                        1,247 Avg Words
                      </Badge>
                    </div>
                    <Button 
                      className="bg-white text-black hover:bg-gray-100"
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      Launch AI Writer
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAiWritingAssistantStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowAIWritingAssistantModal(false)}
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

    {/* SEO Optimizer Details Modal */}
    {showSeoOptimizerModal && (
      <Dialog open={showSeoOptimizerModal} onOpenChange={setShowSeoOptimizerModal}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-black border-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center text-black">
              <BarChart3 className="w-6 h-6 mr-3 text-black" />
              SEO Optimizer Technology Details
              <Badge className="ml-3 bg-black text-white">{seoOptimizerStep} of 4</Badge>
            </DialogTitle>
          </DialogHeader>

          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    seoOptimizerStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {seoOptimizerStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && <div className={`w-12 h-1 ${seoOptimizerStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              Step {seoOptimizerStep}: {
                seoOptimizerStep === 1 ? 'System Overview' :
                seoOptimizerStep === 2 ? 'AI Capabilities' :
                seoOptimizerStep === 3 ? 'Technical Infrastructure' : 'Professional Features'
              }
            </div>
          </div>

          {/* Step 1: System Overview */}
          {seoOptimizerStep === 1 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  SEO Optimization Platform
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Total Optimizations</span>
                        <div className="flex items-center">
                          <Search className="w-4 h-4 mr-1 text-green-500" />
                          <span className="font-bold text-green-600">{seoOptimizerData.overview.totalOptimizations.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">SEO optimizations performed</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Daily Analyses</span>
                        <span className="font-bold text-blue-600">{seoOptimizerData.overview.dailyAnalyzes.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Content analyses today</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Optimization Accuracy</span>
                        <span className="font-bold text-purple-600">{seoOptimizerData.overview.optimizationAccuracy}</span>
                      </div>
                      <div className="text-xs text-gray-500">SEO recommendation accuracy</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Processing Speed</span>
                        <span className="font-bold text-green-600">{seoOptimizerData.overview.processingSpeed}</span>
                      </div>
                      <div className="text-xs text-gray-500">Average analysis time</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Active Users</span>
                        <span className="font-bold text-orange-600">{seoOptimizerData.overview.activeUsers.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Fashion editors optimizing</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Average Ranking</span>
                        <span className="font-bold text-red-600">{seoOptimizerData.overview.averageRanking}</span>
                      </div>
                      <div className="text-xs text-gray-500">SERP position achieved</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Keywords Tracked</span>
                        <span className="font-bold text-indigo-600">{seoOptimizerData.overview.keywordsTracked.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Fashion keywords monitored</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Content Categories</span>
                        <span className="font-bold text-teal-600">{seoOptimizerData.overview.contentCategories}</span>
                      </div>
                      <div className="text-xs text-gray-500">Fashion categories optimized</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Brain className="w-4 h-4 mr-2 text-purple-500" />
                    AI-Powered SEO Intelligence
                  </h4>
                  <p className="text-gray-700 mb-4">
                    Our SEO Optimizer leverages advanced natural language processing and machine learning algorithms trained specifically on fashion content to deliver industry-leading optimization recommendations.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">23.8K+</div>
                      <div className="text-xs text-gray-600">Optimizations Performed</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">97.8%</div>
                      <div className="text-xs text-gray-600">Optimization Accuracy</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-red-600 mb-1">#4.2</div>
                      <div className="text-xs text-gray-600">Average SERP Position</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setShowSeoOptimizerModal(false)}>
                  Close
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setSeoOptimizerStep(2)}
                >
                  Next: AI Capabilities
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: AI Capabilities */}
          {seoOptimizerStep === 2 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Brain className="w-5 h-5 mr-2" />
                  Advanced SEO Optimization Capabilities
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  {/* Content Analysis */}
                  <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <FileText className="w-4 h-4 mr-2 text-green-500" />
                      {seoOptimizerData.capabilities.contentAnalysis.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{seoOptimizerData.capabilities.contentAnalysis.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Analysis Accuracy</div>
                        <div className="font-bold text-green-600">{seoOptimizerData.capabilities.contentAnalysis.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Response Time</div>
                        <div className="font-bold text-green-600">{seoOptimizerData.capabilities.contentAnalysis.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {seoOptimizerData.capabilities.contentAnalysis.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Keyword Optimization */}
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Search className="w-4 h-4 mr-2 text-blue-500" />
                      {seoOptimizerData.capabilities.keywordOptimization.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{seoOptimizerData.capabilities.keywordOptimization.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Keyword Accuracy</div>
                        <div className="font-bold text-blue-600">{seoOptimizerData.capabilities.keywordOptimization.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Research Time</div>
                        <div className="font-bold text-green-600">{seoOptimizerData.capabilities.keywordOptimization.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {seoOptimizerData.capabilities.keywordOptimization.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical SEO */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Settings className="w-4 h-4 mr-2 text-purple-500" />
                      {seoOptimizerData.capabilities.technicalSeo.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{seoOptimizerData.capabilities.technicalSeo.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Technical Accuracy</div>
                        <div className="font-bold text-purple-600">{seoOptimizerData.capabilities.technicalSeo.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Analysis Time</div>
                        <div className="font-bold text-green-600">{seoOptimizerData.capabilities.technicalSeo.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {seoOptimizerData.capabilities.technicalSeo.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setSeoOptimizerStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setSeoOptimizerStep(3)}
                >
                  Next: Technical Infrastructure
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {seoOptimizerStep === 3 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Settings className="w-5 h-5 mr-2" />
                  SEO Infrastructure & Performance
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Bot className="w-4 h-4 mr-2 text-blue-500" />
                      Advanced SEO Technology Stack
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{seoOptimizerData.technicalInfrastructure.aiModels}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{seoOptimizerData.technicalInfrastructure.dataProcessing}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{seoOptimizerData.technicalInfrastructure.algorithmUpdates}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{seoOptimizerData.technicalInfrastructure.cloudInfrastructure}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{seoOptimizerData.technicalInfrastructure.apiIntegration}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Shield className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{seoOptimizerData.technicalInfrastructure.securityProtocol}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
                      Performance Metrics
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-purple-600 mb-1">{seoOptimizerData.userMetrics.satisfactionRate}%</div>
                        <div className="text-xs text-gray-600">User Satisfaction</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-blue-600 mb-1">{seoOptimizerData.userMetrics.adoptionRate}%</div>
                        <div className="text-xs text-gray-600">Adoption Rate</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-green-600 mb-1">{seoOptimizerData.userMetrics.retentionRate}%</div>
                        <div className="text-xs text-gray-600">User Retention</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-orange-600 mb-1">{seoOptimizerData.userMetrics.optimizationSuccess}%</div>
                        <div className="text-xs text-gray-600">Optimization Success</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-red-600 mb-1">{seoOptimizerData.userMetrics.rankingImprovement}%</div>
                        <div className="text-xs text-gray-600">Ranking Improvement</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-indigo-600 mb-1">{seoOptimizerData.userMetrics.trafficIncrease}%</div>
                        <div className="text-xs text-gray-600">Traffic Increase</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setSeoOptimizerStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setSeoOptimizerStep(4)}
                >
                  Next: Professional Features
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Professional Features */}
          {seoOptimizerStep === 4 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Crown className="w-5 h-5 mr-2" />
                  Professional SEO Solutions
                </h3>
                
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-500" />
                    Enterprise Fashion SEO Management
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <PenTool className="w-4 h-4 mr-2 text-blue-500" />
                          Editorial SEO Workflows
                        </h5>
                        <p className="text-sm text-gray-700">{seoOptimizerData.professionalFeatures.editorialSeoWorkflows}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Users className="w-4 h-4 mr-2 text-purple-500" />
                          Competitor Analysis
                        </h5>
                        <p className="text-sm text-gray-700">{seoOptimizerData.professionalFeatures.competitorAnalysis}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <TrendingUp className="w-4 h-4 mr-2 text-green-500" />
                          Ranking Tracking
                        </h5>
                        <p className="text-sm text-gray-700">{seoOptimizerData.professionalFeatures.rankingTracking}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Lightbulb className="w-4 h-4 mr-2 text-orange-500" />
                          Content Planning
                        </h5>
                        <p className="text-sm text-gray-700">{seoOptimizerData.professionalFeatures.contentPlanning}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <BarChart3 className="w-4 h-4 mr-2 text-red-500" />
                          Reporting Analytics
                        </h5>
                        <p className="text-sm text-gray-700">{seoOptimizerData.professionalFeatures.reportingAnalytics}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Settings className="w-4 h-4 mr-2 text-indigo-500" />
                          Customization
                        </h5>
                        <p className="text-sm text-gray-700">{seoOptimizerData.professionalFeatures.customization}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Dominate Fashion Search Rankings?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Access advanced SEO optimization with 97.8% accuracy and professional-grade analytics. 
                    Transform your fashion content strategy with intelligent SEO insights.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-purple-600 text-white">
                        23.8K+ Optimizations
                      </Badge>
                      <Badge className="bg-blue-600 text-white">
                        97.8% Accuracy
                      </Badge>
                      <Badge className="bg-green-600 text-white">
                        #4.2 Average Ranking
                      </Badge>
                    </div>
                    <Button 
                      className="bg-white text-black hover:bg-gray-100"
                    >
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Launch SEO Optimizer
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setSeoOptimizerStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowSeoOptimizerModal(false)}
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

    {/* Photo Library Details Modal */}
    {showPhotoLibraryModal && (
      <Dialog open={showPhotoLibraryModal} onOpenChange={setShowPhotoLibraryModal}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-black border-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center text-black">
              <Camera className="w-6 h-6 mr-3 text-black" />
              Photo Library Technology Details
              <Badge className="ml-3 bg-black text-white">{photoLibraryStep} of 4</Badge>
            </DialogTitle>
          </DialogHeader>

          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    photoLibraryStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {photoLibraryStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && <div className={`w-12 h-1 ${photoLibraryStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              Step {photoLibraryStep}: {
                photoLibraryStep === 1 ? 'Library Overview' :
                photoLibraryStep === 2 ? 'AI Capabilities' :
                photoLibraryStep === 3 ? 'Technical Infrastructure' : 'Professional Features'
              }
            </div>
          </div>

          {/* Step 1: Library Overview */}
          {photoLibraryStep === 1 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Camera className="w-5 h-5 mr-2" />
                  Fashion Photo Library Platform
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Total Images</span>
                        <div className="flex items-center">
                          <ImageIcon className="w-4 h-4 mr-1 text-blue-500" />
                          <span className="font-bold text-blue-600">{photoLibraryData.overview.totalImages.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">Fashion photos managed</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Daily Uploads</span>
                        <span className="font-bold text-green-600">{photoLibraryData.overview.dailyUploads.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">New photos added today</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Organization Accuracy</span>
                        <span className="font-bold text-purple-600">{photoLibraryData.overview.organizationAccuracy}</span>
                      </div>
                      <div className="text-xs text-gray-500">AI organization accuracy</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Processing Speed</span>
                        <span className="font-bold text-green-600">{photoLibraryData.overview.processingSpeed}</span>
                      </div>
                      <div className="text-xs text-gray-500">Average processing time</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Active Users</span>
                        <span className="font-bold text-orange-600">{photoLibraryData.overview.activeUsers.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Fashion editors active</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Storage Used</span>
                        <span className="font-bold text-red-600">{photoLibraryData.overview.storageUsed}</span>
                      </div>
                      <div className="text-xs text-gray-500">Cloud storage utilized</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">AI Tagged</span>
                        <span className="font-bold text-indigo-600">{photoLibraryData.overview.aiTagged.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Photos automatically tagged</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Categories</span>
                        <span className="font-bold text-teal-600">{photoLibraryData.overview.fashionCategories}</span>
                      </div>
                      <div className="text-xs text-gray-500">Fashion categories organized</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Brain className="w-4 h-4 mr-2 text-purple-500" />
                    AI-Powered Fashion Photo Management
                  </h4>
                  <p className="text-gray-700 mb-4">
                    Our Photo Library leverages advanced computer vision and machine learning to automatically organize, tag, and optimize fashion photos for editorial workflows with unprecedented accuracy.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-blue-600 mb-1">47.8K+</div>
                      <div className="text-xs text-gray-600">Photos Managed</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">98.7%</div>
                      <div className="text-xs text-gray-600">Organization Accuracy</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">&lt; 0.5s</div>
                      <div className="text-xs text-gray-600">Processing Speed</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setShowPhotoLibraryModal(false)}>
                  Close
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setPhotoLibraryStep(2)}
                >
                  Next: AI Capabilities
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: AI Capabilities */}
          {photoLibraryStep === 2 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Brain className="w-5 h-5 mr-2" />
                  Advanced Photo Management Capabilities
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  {/* Smart Organization */}
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Settings className="w-4 h-4 mr-2 text-blue-500" />
                      {photoLibraryData.capabilities.smartOrganization.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{photoLibraryData.capabilities.smartOrganization.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Accuracy Rate</div>
                        <div className="font-bold text-blue-600">{photoLibraryData.capabilities.smartOrganization.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Response Time</div>
                        <div className="font-bold text-green-600">{photoLibraryData.capabilities.smartOrganization.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {photoLibraryData.capabilities.smartOrganization.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Visual Search */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Search className="w-4 h-4 mr-2 text-purple-500" />
                      {photoLibraryData.capabilities.visualSearch.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{photoLibraryData.capabilities.visualSearch.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Search Accuracy</div>
                        <div className="font-bold text-purple-600">{photoLibraryData.capabilities.visualSearch.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Search Time</div>
                        <div className="font-bold text-green-600">{photoLibraryData.capabilities.visualSearch.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {photoLibraryData.capabilities.visualSearch.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Editorial Integration */}
                  <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <PenTool className="w-4 h-4 mr-2 text-green-500" />
                      {photoLibraryData.capabilities.editorialIntegration.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{photoLibraryData.capabilities.editorialIntegration.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Integration Accuracy</div>
                        <div className="font-bold text-green-600">{photoLibraryData.capabilities.editorialIntegration.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Processing Time</div>
                        <div className="font-bold text-green-600">{photoLibraryData.capabilities.editorialIntegration.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {photoLibraryData.capabilities.editorialIntegration.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setPhotoLibraryStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setPhotoLibraryStep(3)}
                >
                  Next: Technical Infrastructure
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {photoLibraryStep === 3 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Settings className="w-5 h-5 mr-2" />
                  Photo Library Infrastructure & Performance
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Bot className="w-4 h-4 mr-2 text-blue-500" />
                      Advanced Photo Management Technology
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{photoLibraryData.technicalInfrastructure.cloudStorage}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{photoLibraryData.technicalInfrastructure.imageProcessing}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{photoLibraryData.technicalInfrastructure.aiModels}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{photoLibraryData.technicalInfrastructure.searchAlgorithms}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{photoLibraryData.technicalInfrastructure.apiIntegration}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Shield className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{photoLibraryData.technicalInfrastructure.securityProtocol}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
                      Performance Metrics
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-purple-600 mb-1">{photoLibraryData.userMetrics.satisfactionRate}%</div>
                        <div className="text-xs text-gray-600">User Satisfaction</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-blue-600 mb-1">{photoLibraryData.userMetrics.adoptionRate}%</div>
                        <div className="text-xs text-gray-600">Adoption Rate</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-green-600 mb-1">{photoLibraryData.userMetrics.retentionRate}%</div>
                        <div className="text-xs text-gray-600">User Retention</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-orange-600 mb-1">{photoLibraryData.userMetrics.searchAccuracy}%</div>
                        <div className="text-xs text-gray-600">Search Accuracy</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-red-600 mb-1">{photoLibraryData.userMetrics.userProductivity}%</div>
                        <div className="text-xs text-gray-600">User Productivity</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-indigo-600 mb-1">{photoLibraryData.userMetrics.editorialEfficiency}%</div>
                        <div className="text-xs text-gray-600">Editorial Efficiency</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setPhotoLibraryStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setPhotoLibraryStep(4)}
                >
                  Next: Professional Features
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Professional Features */}
          {photoLibraryStep === 4 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Crown className="w-5 h-5 mr-2" />
                  Professional Photo Library Solutions
                </h3>
                
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-500" />
                    Enterprise Fashion Photo Management
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <PenTool className="w-4 h-4 mr-2 text-blue-500" />
                          Editorial Workflows
                        </h5>
                        <p className="text-sm text-gray-700">{photoLibraryData.professionalFeatures.editorialWorkflows}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Crown className="w-4 h-4 mr-2 text-purple-500" />
                          Brand Collaborations
                        </h5>
                        <p className="text-sm text-gray-700">{photoLibraryData.professionalFeatures.brandCollaborations}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Shield className="w-4 h-4 mr-2 text-green-500" />
                          Rights Management
                        </h5>
                        <p className="text-sm text-gray-700">{photoLibraryData.professionalFeatures.rightsManagement}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <BarChart3 className="w-4 h-4 mr-2 text-orange-500" />
                          Analytics Reporting
                        </h5>
                        <p className="text-sm text-gray-700">{photoLibraryData.professionalFeatures.analyticsReporting}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Users className="w-4 h-4 mr-2 text-red-500" />
                          Team Collaboration
                        </h5>
                        <p className="text-sm text-gray-700">{photoLibraryData.professionalFeatures.teamCollaboration}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Settings className="w-4 h-4 mr-2 text-indigo-500" />
                          Customization
                        </h5>
                        <p className="text-sm text-gray-700">{photoLibraryData.professionalFeatures.customization}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Revolutionize Your Photo Management?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Access advanced photo library capabilities with 98.7% organization accuracy and professional-grade features. 
                    Transform your fashion editorial workflow with intelligent photo management.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-purple-600 text-white">
                        47.8K+ Photos
                      </Badge>
                      <Badge className="bg-blue-600 text-white">
                        98.7% Accuracy
                      </Badge>
                      <Badge className="bg-green-600 text-white">
                        Enterprise Grade
                      </Badge>
                    </div>
                    <Button 
                      className="bg-white text-black hover:bg-gray-100"
                    >
                      <Camera className="w-4 h-4 mr-2" />
                      Launch Photo Library
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setPhotoLibraryStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowPhotoLibraryModal(false)}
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

    {/* AI Style Assistant Details Modal */}
    {showAIStyleAssistantModal && (
      <Dialog open={showAIStyleAssistantModal} onOpenChange={setShowAIStyleAssistantModal}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-black border-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center text-black">
              <Bot className="w-6 h-6 mr-3 text-black" />
              AI Style Assistant Technology Details
              <Badge className="ml-3 bg-black text-white">{aiStyleAssistantStep} of 4</Badge>
            </DialogTitle>
          </DialogHeader>

          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    aiStyleAssistantStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {aiStyleAssistantStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && <div className={`w-12 h-1 ${aiStyleAssistantStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              Step {aiStyleAssistantStep}: {
                aiStyleAssistantStep === 1 ? 'System Overview' :
                aiStyleAssistantStep === 2 ? 'AI Capabilities' :
                aiStyleAssistantStep === 3 ? 'Technical Infrastructure' : 'Professional Features'
              }
            </div>
          </div>

          {/* Step 1: System Overview */}
          {aiStyleAssistantStep === 1 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Zap className="w-5 h-5 mr-2" />
                  AI Style Assistant Platform
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Total Styles</span>
                        <div className="flex items-center">
                          <Sparkles className="w-4 h-4 mr-1 text-purple-500" />
                          <span className="font-bold text-purple-600">{aiStyleAssistantData.overview.totalStyles.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">Fashion styles analyzed</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Daily Recommendations</span>
                        <span className="font-bold text-blue-600">{aiStyleAssistantData.overview.dailyRecommendations.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">AI recommendations today</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">AI Accuracy</span>
                        <span className="font-bold text-green-600">{aiStyleAssistantData.overview.accuracyRate}</span>
                      </div>
                      <div className="text-xs text-gray-500">Styling accuracy rate</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Processing Speed</span>
                        <span className="font-bold text-green-600">{aiStyleAssistantData.overview.processingSpeed}</span>
                      </div>
                      <div className="text-xs text-gray-500">Average response time</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Active Users</span>
                        <span className="font-bold text-purple-600">{aiStyleAssistantData.overview.activeUsers.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Fashion editors using AI</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Trends Analyzed</span>
                        <span className="font-bold text-orange-600">{aiStyleAssistantData.overview.trendsAnalyzed.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Fashion trends tracked</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Categories</span>
                        <span className="font-bold text-red-600">{aiStyleAssistantData.overview.fashionCategories}</span>
                      </div>
                      <div className="text-xs text-gray-500">Fashion categories covered</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">AI Confidence</span>
                        <span className="font-bold text-green-600">{aiStyleAssistantData.overview.aiConfidence}</span>
                      </div>
                      <div className="text-xs text-gray-500">Overall AI confidence</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Brain className="w-4 h-4 mr-2 text-purple-500" />
                    Advanced AI Fashion Intelligence
                  </h4>
                  <p className="text-gray-700 mb-4">
                    Our AI Style Assistant leverages cutting-edge machine learning algorithms trained on millions of fashion images and style combinations to provide personalized styling recommendations with unparalleled accuracy.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">12.8K+</div>
                      <div className="text-xs text-gray-600">Styles Processed Daily</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-blue-600 mb-1">97.3%</div>
                      <div className="text-xs text-gray-600">Style Match Accuracy</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">&lt; 0.2s</div>
                      <div className="text-xs text-gray-600">Response Time</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setShowAIStyleAssistantModal(false)}>
                  Close
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setAiStyleAssistantStep(2)}
                >
                  Next: AI Capabilities
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: AI Capabilities */}
          {aiStyleAssistantStep === 2 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Brain className="w-5 h-5 mr-2" />
                  Advanced AI Styling Capabilities
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  {/* Style Analysis */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Eye className="w-4 h-4 mr-2 text-purple-500" />
                      {aiStyleAssistantData.capabilities.styleAnalysis.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{aiStyleAssistantData.capabilities.styleAnalysis.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Accuracy Rate</div>
                        <div className="font-bold text-purple-600">{aiStyleAssistantData.capabilities.styleAnalysis.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Response Time</div>
                        <div className="font-bold text-green-600">{aiStyleAssistantData.capabilities.styleAnalysis.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {aiStyleAssistantData.capabilities.styleAnalysis.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Trend Prediction */}
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <TrendingUp className="w-4 h-4 mr-2 text-blue-500" />
                      {aiStyleAssistantData.capabilities.trendPrediction.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{aiStyleAssistantData.capabilities.trendPrediction.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Prediction Accuracy</div>
                        <div className="font-bold text-blue-600">{aiStyleAssistantData.capabilities.trendPrediction.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Analysis Time</div>
                        <div className="font-bold text-green-600">{aiStyleAssistantData.capabilities.trendPrediction.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {aiStyleAssistantData.capabilities.trendPrediction.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Personalized Styling */}
                  <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Crown className="w-4 h-4 mr-2 text-green-500" />
                      {aiStyleAssistantData.capabilities.personalizedStyling.name}
                    </h4>
                    <p className="text-gray-700 mb-4">{aiStyleAssistantData.capabilities.personalizedStyling.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Match Accuracy</div>
                        <div className="font-bold text-green-600">{aiStyleAssistantData.capabilities.personalizedStyling.accuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Processing Time</div>
                        <div className="font-bold text-green-600">{aiStyleAssistantData.capabilities.personalizedStyling.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {aiStyleAssistantData.capabilities.personalizedStyling.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAiStyleAssistantStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setAiStyleAssistantStep(3)}
                >
                  Next: Technical Infrastructure
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {aiStyleAssistantStep === 3 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Settings className="w-5 h-5 mr-2" />
                  AI Infrastructure & Performance
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Bot className="w-4 h-4 mr-2 text-blue-500" />
                      Advanced AI Technology Stack
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{aiStyleAssistantData.technicalInfrastructure.aiModels}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{aiStyleAssistantData.technicalInfrastructure.dataProcessing}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{aiStyleAssistantData.technicalInfrastructure.mlAlgorithms}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{aiStyleAssistantData.technicalInfrastructure.cloudInfrastructure}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{aiStyleAssistantData.technicalInfrastructure.apiIntegration}</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Shield className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{aiStyleAssistantData.technicalInfrastructure.securityProtocol}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
                      Performance Metrics
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-purple-600 mb-1">{aiStyleAssistantData.userMetrics.satisfactionRate}%</div>
                        <div className="text-xs text-gray-600">User Satisfaction</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-blue-600 mb-1">{aiStyleAssistantData.userMetrics.adoptionRate}%</div>
                        <div className="text-xs text-gray-600">Adoption Rate</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-green-600 mb-1">{aiStyleAssistantData.userMetrics.retentionRate}%</div>
                        <div className="text-xs text-gray-600">User Retention</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-orange-600 mb-1">{aiStyleAssistantData.userMetrics.recommendationAccuracy}%</div>
                        <div className="text-xs text-gray-600">Recommendation Accuracy</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-red-600 mb-1">{aiStyleAssistantData.userMetrics.userEngagement}%</div>
                        <div className="text-xs text-gray-600">User Engagement</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-lg font-bold text-indigo-600 mb-1">{aiStyleAssistantData.userMetrics.professionalUsage}%</div>
                        <div className="text-xs text-gray-600">Professional Usage</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAiStyleAssistantStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setAiStyleAssistantStep(4)}
                >
                  Next: Professional Features
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Professional Features */}
          {aiStyleAssistantStep === 4 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Crown className="w-5 h-5 mr-2" />
                  Professional AI Styling Solutions
                </h3>
                
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-500" />
                    Enterprise Fashion AI Solutions
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <PenTool className="w-4 h-4 mr-2 text-blue-500" />
                          Editorial Support
                        </h5>
                        <p className="text-sm text-gray-700">{aiStyleAssistantData.professionalFeatures.editorialSupport}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Crown className="w-4 h-4 mr-2 text-purple-500" />
                          Brand Integration
                        </h5>
                        <p className="text-sm text-gray-700">{aiStyleAssistantData.professionalFeatures.brandIntegration}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Users className="w-4 h-4 mr-2 text-green-500" />
                          Influencer Tools
                        </h5>
                        <p className="text-sm text-gray-700">{aiStyleAssistantData.professionalFeatures.influencerTools}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <BarChart3 className="w-4 h-4 mr-2 text-orange-500" />
                          Analytics Reporting
                        </h5>
                        <p className="text-sm text-gray-700">{aiStyleAssistantData.professionalFeatures.analyticsReporting}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Globe className="w-4 h-4 mr-2 text-red-500" />
                          Expert Network
                        </h5>
                        <p className="text-sm text-gray-700">{aiStyleAssistantData.professionalFeatures.expertNetwork}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Settings className="w-4 h-4 mr-2 text-indigo-500" />
                          Customization
                        </h5>
                        <p className="text-sm text-gray-700">{aiStyleAssistantData.professionalFeatures.customization}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Transform Your Fashion Editorial Process?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Access advanced AI styling capabilities with 97.3% accuracy and professional-grade features. 
                    Enhance your fashion editorial workflow with intelligent AI assistance.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-purple-600 text-white">
                        12.8K+ Styles
                      </Badge>
                      <Badge className="bg-blue-600 text-white">
                        97.3% Accuracy
                      </Badge>
                      <Badge className="bg-green-600 text-white">
                        Professional Grade
                      </Badge>
                    </div>
                    <Button 
                      className="bg-white text-black hover:bg-gray-100"
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      Launch AI Assistant
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAiStyleAssistantStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowAIStyleAssistantModal(false)}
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

    {/* Analyze Text Details Modal */}
    {showAnalyzeTextDetails && (
      <Dialog open={showAnalyzeTextDetails} onOpenChange={setShowAnalyzeTextDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <div>Analyze Text Details Modal Content</div>
        </DialogContent>
      </Dialog>
    )}
    </div>
  );
}

export default FashionNewsEditorialWhite;
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Brain className="h-8 w-8 text-black" />
              AI Text Analysis Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Comprehensive AI-powered text analysis and optimization capabilities with advanced linguistic intelligence and professional writing enhancement features
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                analyzeTextDetailsStep === 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                analyzeTextDetailsStep === 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                analyzeTextDetailsStep === 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                3
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                analyzeTextDetailsStep === 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                4
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {analyzeTextDetailsStep === 1 && "Analysis Overview"}
                {analyzeTextDetailsStep === 2 && "AI Capabilities"}
                {analyzeTextDetailsStep === 3 && "Technical Infrastructure"}
                {analyzeTextDetailsStep === 4 && "AI Recommendations"}
              </div>
              <div className="text-gray-600 text-sm">Step {analyzeTextDetailsStep} of 4</div>
            </div>
          </div>

          {/* Step 1: Analysis Overview */}
          {analyzeTextDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI Text Analysis Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced AI-powered text analysis system providing comprehensive linguistic intelligence, 
                  grammar optimization, style enhancement, and professional writing assistance with real-time 
                  content optimization and sophisticated editorial guidance.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Brain className="h-12 w-12 text-black mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">47,239</h4>
                    <p className="text-gray-600 text-sm">Texts Analyzed Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">98.3%</h4>
                    <p className="text-gray-600 text-sm">Analysis Accuracy</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Zap className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">0.3s</h4>
                    <p className="text-gray-600 text-sm">Average Processing Time</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Target className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">15.7K</h4>
                    <p className="text-gray-600 text-sm">Editorial Improvements</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Lightbulb className="h-6 w-6 text-yellow-600" />
                      Smart Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Comprehensive text analysis with grammar checking, style optimization, 
                      and readability enhancement powered by advanced AI models.
                    </p>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Grammar Analysis:</span>
                        <Badge className="bg-green-100 text-green-700">97.8% Accuracy</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Style Enhancement:</span>
                        <Badge className="bg-blue-100 text-blue-700">Advanced</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Content Optimization:</span>
                        <Badge className="bg-purple-100 text-purple-700">Professional</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <BarChart3 className="h-6 w-6 text-blue-600" />
                      Performance Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Real-time analysis performance with comprehensive metrics tracking 
                      and continuous optimization for maximum writing effectiveness.
                    </p>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-black">Processing Speed</span>
                          <span className="text-gray-600">97%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{ width: '97%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-black">Suggestion Quality</span>
                          <span className="text-gray-600">94%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-black">User Satisfaction</span>
                          <span className="text-gray-600">96%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-500 h-2 rounded-full" style={{ width: '96%' }}></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Crown className="h-6 w-6 text-yellow-600" />
                      Professional Features
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Enterprise-grade text analysis capabilities designed for professional 
                      writers, editors, and content creators with advanced workflow integration.
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-black text-sm">Real-time Analysis</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-black text-sm">Multi-language Support</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-black text-sm">Style Guidelines</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-black text-sm">SEO Optimization</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-black text-sm">Custom Dictionaries</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setAnalyzeTextDetailsStep(2)}
                >
                  View AI Capabilities
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: AI Capabilities */}
          {analyzeTextDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced AI Capabilities</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated AI-powered text analysis capabilities featuring advanced natural language processing, 
                  intelligent grammar correction, style enhancement, and professional writing optimization with 
                  real-time linguistic intelligence and comprehensive editorial assistance.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Brain className="h-6 w-6 text-purple-600" />
                      Language Processing Engine
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced natural language processing with deep semantic understanding, 
                      contextual analysis, and intelligent text comprehension capabilities.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <h5 className="text-black font-semibold">Semantic Analysis</h5>
                          <p className="text-gray-600 text-sm">Deep understanding of text meaning and context with 97.8% accuracy</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <h5 className="text-black font-semibold">Grammar Intelligence</h5>
                          <p className="text-gray-600 text-sm">Advanced grammar checking with contextual error detection and correction</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <h5 className="text-black font-semibold">Style Analysis</h5>
                          <p className="text-gray-600 text-sm">Comprehensive style assessment with tone and voice optimization</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Sparkles className="h-6 w-6 text-yellow-600" />
                      Content Enhancement
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent content improvement with readability optimization, 
                      clarity enhancement, and professional writing assistance features.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <h5 className="text-black font-semibold">Readability Optimization</h5>
                          <p className="text-gray-600 text-sm">Automatic readability scoring and improvement suggestions</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <h5 className="text-black font-semibold">Clarity Enhancement</h5>
                          <p className="text-gray-600 text-sm">Intelligent clarity analysis with sentence structure optimization</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <h5 className="text-black font-semibold">Flow Improvement</h5>
                          <p className="text-gray-600 text-sm">Advanced flow analysis with transition and coherence optimization</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Target className="h-6 w-6 text-blue-600" />
                      Professional Writing Tools
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Enterprise-grade writing tools with professional style guides, 
                      industry-specific terminology, and advanced editorial assistance.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <h5 className="text-black font-semibold">Style Guides</h5>
                          <p className="text-gray-600 text-sm">Industry-specific style guides for fashion, journalism, and editorial writing</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <h5 className="text-black font-semibold">Terminology Analysis</h5>
                          <p className="text-gray-600 text-sm">Fashion industry terminology validation and consistency checking</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <h5 className="text-black font-semibold">Editorial Assistance</h5>
                          <p className="text-gray-600 text-sm">Professional editorial feedback with publication-ready optimization</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                      Performance Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Comprehensive performance analytics with detailed metrics tracking, 
                      improvement suggestions, and content optimization insights.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-black">8.7/10</div>
                        <div className="text-gray-600 text-xs">Writing Quality Score</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-black">92%</div>
                        <div className="text-gray-600 text-xs">Grammar Accuracy</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-black">7.2</div>
                        <div className="text-gray-600 text-xs">Reading Level</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-black">4.2min</div>
                        <div className="text-gray-600 text-xs">Average Read Time</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAnalyzeTextDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setAnalyzeTextDetailsStep(3)}
                >
                  View Technical Infrastructure
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {analyzeTextDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Technical Infrastructure</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Enterprise-grade technical infrastructure powering advanced AI text analysis with high-performance 
                  natural language processing engines, scalable cloud architecture, and real-time linguistic intelligence 
                  with comprehensive security and reliability features.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-lg">
                      <Brain className="h-6 w-6 text-purple-600" />
                      AI Processing Engine
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-gray-600 text-sm">
                      Advanced neural networks trained on 50M+ fashion articles and editorial content 
                      with specialized linguistic models for professional writing analysis.
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Model Architecture:</span>
                        <span className="text-black font-semibold">Transformer-Based</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Training Data:</span>
                        <span className="text-black font-semibold">50M+ Articles</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Processing Speed:</span>
                        <span className="text-black font-semibold">&lt; 0.3s</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Accuracy Rate:</span>
                        <span className="text-black font-semibold">98.3%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-lg">
                      <Network className="h-6 w-6 text-blue-600" />
                      Cloud Architecture
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-gray-600 text-sm">
                      Scalable cloud infrastructure with global distribution, auto-scaling capabilities, 
                      and 99.9% uptime guarantee for reliable text analysis services.
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Global Regions:</span>
                        <span className="text-black font-semibold">12 Locations</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Uptime SLA:</span>
                        <span className="text-black font-semibold">99.9%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Auto-scaling:</span>
                        <span className="text-black font-semibold">Enabled</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Load Balancing:</span>
                        <span className="text-black font-semibold">Advanced</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-lg">
                      <Shield className="h-6 w-6 text-green-600" />
                      Security & Privacy
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-gray-600 text-sm">
                      Enterprise-grade security with end-to-end encryption, privacy compliance, 
                      and secure data handling for professional content analysis.
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Encryption:</span>
                        <span className="text-black font-semibold">AES-256</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Privacy Compliance:</span>
                        <span className="text-black font-semibold">GDPR/CCPA</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Data Retention:</span>
                        <span className="text-black font-semibold">User Controlled</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Access Control:</span>
                        <span className="text-black font-semibold">Role-Based</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-lg">
                      <Zap className="h-6 w-6 text-yellow-600" />
                      Performance Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-gray-600 text-sm">
                      High-performance optimization with intelligent caching, real-time processing, 
                      and advanced algorithms for maximum analysis speed and accuracy.
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cache Hit Rate:</span>
                        <span className="text-black font-semibold">94.7%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Response Time:</span>
                        <span className="text-black font-semibold">&lt; 250ms</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Throughput:</span>
                        <span className="text-black font-semibold">10K+ req/min</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Optimization:</span>
                        <span className="text-black font-semibold">Real-time</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-lg">
                      <Settings className="h-6 w-6 text-gray-600" />
                      API Integration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-gray-600 text-sm">
                      Comprehensive API integration with RESTful services, webhook support, 
                      and extensive customization options for seamless workflow integration.
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">API Version:</span>
                        <span className="text-black font-semibold">v2.1</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Rate Limit:</span>
                        <span className="text-black font-semibold">1000/min</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Webhooks:</span>
                        <span className="text-black font-semibold">Supported</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">SDK Languages:</span>
                        <span className="text-black font-semibold">8+</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-lg">
                      <BarChart3 className="h-6 w-6 text-indigo-600" />
                      Analytics & Monitoring
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-gray-600 text-sm">
                      Advanced analytics and monitoring with real-time metrics, performance tracking, 
                      and comprehensive reporting for optimal system visibility.
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Metrics Tracking:</span>
                        <span className="text-black font-semibold">Real-time</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Alert System:</span>
                        <span className="text-black font-semibold">24/7</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Data Retention:</span>
                        <span className="text-black font-semibold">365 days</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Custom Reports:</span>
                        <span className="text-black font-semibold">Available</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h4 className="text-black font-bold text-lg mb-3 flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-600" />
                  System Architecture Overview
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h5 className="text-black font-semibold mb-2">Processing Pipeline</h5>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Text preprocessing and tokenization</li>
                      <li>• Semantic analysis and entity recognition</li>
                      <li>• Grammar and syntax validation</li>
                      <li>• Style and tone assessment</li>
                      <li>• Readability and clarity scoring</li>
                      <li>• Professional feedback generation</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-black font-semibold mb-2">Quality Assurance</h5>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Multi-model ensemble validation</li>
                      <li>• Human expert review integration</li>
                      <li>• Continuous learning and improvement</li>
                      <li>• A/B testing for algorithm optimization</li>
                      <li>• Quality metrics monitoring</li>
                      <li>• User feedback incorporation</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAnalyzeTextDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setAnalyzeTextDetailsStep(4)}
                >
                  View AI Recommendations
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: AI Recommendations */}
          {analyzeTextDetailsStep === 4 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Recommendations</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent recommendations and actionable insights powered by advanced AI analysis to optimize 
                  your writing effectiveness, enhance content quality, and maximize editorial impact with 
                  personalized suggestions and professional guidance.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Lightbulb className="h-6 w-6 text-yellow-600" />
                      Smart Optimization Suggestions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent optimization recommendations based on comprehensive text analysis, 
                      readability assessment, and professional writing standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Style</Badge>
                          <span className="text-black font-semibold text-sm">Active Voice Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Convert 3 passive voice instances to active voice for stronger impact and better readability.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">Clarity</Badge>
                          <span className="text-black font-semibold text-sm">Sentence Structure</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Simplify 2 complex sentences to improve readability score from 7.2 to 8.5.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-green-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-green-300 text-green-700 text-xs">Review</Button>
                        </div>
                      </div>

                      <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-purple-100 text-purple-700 text-xs">Flow</Badge>
                          <span className="text-black font-semibold text-sm">Transition Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Add 4 transition phrases to improve content flow and paragraph connections.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-purple-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-purple-300 text-purple-700 text-xs">Review</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                      Performance Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced performance optimization recommendations to enhance content effectiveness, 
                      SEO performance, and reader engagement metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Reading Time Optimization</h5>
                          <p className="text-gray-600 text-xs">Target: 6-8 minute read time</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">4.2 min</div>
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Expandable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">SEO Score Enhancement</h5>
                          <p className="text-gray-600 text-xs">Add 3 relevant keywords</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">72%</div>
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Improvable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Engagement Potential</h5>
                          <p className="text-gray-600 text-xs">Add 2 compelling hooks</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">8.3/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 text-white">
                      <Zap className="h-4 w-4 mr-2" />
                      Apply All Optimizations
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Target className="h-6 w-6 text-blue-600" />
                      Personalized Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Personalized writing insights and recommendations based on your unique writing style, 
                      industry preferences, and content objectives.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <h5 className="text-black font-semibold text-sm mb-2">Writing Style Profile</h5>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Professional Tone</span>
                            <span className="text-black font-semibold">87%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                          </div>
                        </div>
                        
                        <div className="space-y-2 mt-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Fashion Expertise</span>
                            <span className="text-black font-semibold">93%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-purple-500 h-2 rounded-full" style={{ width: '93%' }}></div>
                          </div>
                        </div>
                        
                        <div className="space-y-2 mt-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Engagement Level</span>
                            <span className="text-black font-semibold">81%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: '81%' }}></div>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h5 className="text-black font-semibold text-sm mb-2">Recommended Improvements</h5>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-black">Add more fashion industry data points</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-black">Include trending fashion terminology</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-black">Enhance with seasonal references</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Sparkles className="h-6 w-6 text-purple-600" />
                      Advanced Features
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Access advanced AI-powered features and tools to maximize your content potential 
                      and achieve professional editorial standards.
                    </p>
                    <div className="space-y-3">
                      <Button className="w-full justify-start bg-purple-50 border border-purple-200 text-purple-700 hover:bg-purple-100">
                        <Brain className="h-4 w-4 mr-2" />
                        AI Content Expansion
                      </Button>
                      <Button className="w-full justify-start bg-blue-50 border border-blue-200 text-blue-700 hover:bg-blue-100">
                        <Target className="h-4 w-4 mr-2" />
                        Style Guide Customization
                      </Button>
                      <Button className="w-full justify-start bg-green-50 border border-green-200 text-green-700 hover:bg-green-100">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        Performance Tracking
                      </Button>
                      <Button className="w-full justify-start bg-yellow-50 border border-yellow-200 text-yellow-700 hover:bg-yellow-100">
                        <Lightbulb className="h-4 w-4 mr-2" />
                        Creative Suggestions
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Writing with AI Analysis?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI text analysis capabilities with 98.3% accuracy and professional-grade features. 
                  Enhance your writing with intelligent AI assistance and comprehensive optimization tools.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-purple-600 text-white">
                      47K+ Texts
                    </Badge>
                    <Badge className="bg-blue-600 text-white">
                      98.3% Accuracy
                    </Badge>
                    <Badge className="bg-green-600 text-white">
                      Professional Grade
                    </Badge>
                  </div>
                  <Button 
                    className="bg-white text-black hover:bg-gray-100"
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Start Analysis
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAnalyzeTextDetailsStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowAnalyzeTextDetails(false)}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete
                </Button>
              </div>
            </div>
          )}

    {/* Improve Flow Details Modal */}
    {showImproveFlowDetails && (
      <Dialog open={showImproveFlowDetails} onOpenChange={setShowImproveFlowDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Lightbulb className="h-8 w-8 text-black" />
              AI Flow Enhancement Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced AI-powered content flow analysis and optimization system with intelligent transition enhancement, coherence improvement, and professional writing flow refinement capabilities
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                improveFlowDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                improveFlowDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {improveFlowDetailsStep === 1 && "Flow Analysis Overview"}
                {improveFlowDetailsStep === 2 && "Enhancement Capabilities"}
              </div>
              <div className="text-gray-600 text-sm">Step {improveFlowDetailsStep} of 2</div>
            </div>
          </div>

          {/* Step 1: Flow Analysis Overview */}
          {improveFlowDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI Flow Enhancement Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced AI-powered content flow analysis system providing comprehensive transition enhancement, 
                  coherence optimization, and professional writing flow refinement with intelligent pattern recognition 
                  and sophisticated editorial guidance for seamless content progression.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Lightbulb className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">32,847</h4>
                    <p className="text-gray-600 text-sm">Flow Analyses Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Network className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">96.7%</h4>
                    <p className="text-gray-600 text-sm">Flow Improvement Rate</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Zap className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">0.4s</h4>
                    <p className="text-gray-600 text-sm">Analysis Speed</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">24.3K</h4>
                    <p className="text-gray-600 text-sm">Flow Enhancements</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setImproveFlowDetailsStep(2)}
                >
                  View Enhancement Capabilities
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Enhancement Capabilities */}
          {improveFlowDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced Flow Enhancement Capabilities</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated AI-powered flow enhancement capabilities featuring intelligent transition analysis, 
                  coherence optimization, rhythm enhancement, and professional writing flow refinement with 
                  real-time pattern recognition and comprehensive readability improvement.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Content Flow with AI Enhancement?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI flow enhancement capabilities with 96.7% accuracy and professional-grade features.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">32K+ Flow Analyses</Badge>
                    <Badge className="bg-green-600 text-white">96.7% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Lightbulb className="w-4 h-4 mr-2" />
                    Start Flow Enhancement
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setImproveFlowDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowImproveFlowDetails(false)}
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

    {/* Enhance Clarity Details Modal */}
    {showEnhanceClarityDetails && (
      <Dialog open={showEnhanceClarityDetails} onOpenChange={setShowEnhanceClarityDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Target className="h-8 w-8 text-black" />
              AI Clarity Enhancement Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced AI-powered content clarity analysis and enhancement system with intelligent readability optimization, comprehension improvement, and professional clarity refinement capabilities
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                enhanceClarityDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                enhanceClarityDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                enhanceClarityDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                3
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                enhanceClarityDetailsStep === 4 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                4
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {enhanceClarityDetailsStep === 1 && "Clarity Analysis Overview"}
                {enhanceClarityDetailsStep === 2 && "Enhancement Capabilities"}
                {enhanceClarityDetailsStep === 3 && "Technical Infrastructure"}
                {enhanceClarityDetailsStep === 4 && "AI Recommendations"}
              </div>
              <div className="text-gray-600 text-sm">Step {enhanceClarityDetailsStep} of 4</div>
            </div>
          </div>

          {/* Step 1: Clarity Analysis Overview */}
          {enhanceClarityDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI Clarity Enhancement Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced AI-powered content clarity analysis system providing comprehensive readability enhancement, 
                  comprehension optimization, and professional clarity refinement with intelligent pattern recognition 
                  and sophisticated editorial guidance for maximum content understanding.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Target className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">41,523</h4>
                    <p className="text-gray-600 text-sm">Clarity Analyses Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Eye className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">94.8%</h4>
                    <p className="text-gray-600 text-sm">Clarity Improvement Rate</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Zap className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">0.2s</h4>
                    <p className="text-gray-600 text-sm">Analysis Speed</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">28.7K</h4>
                    <p className="text-gray-600 text-sm">Clarity Enhancements</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setEnhanceClarityDetailsStep(2)}
                >
                  View Enhancement Capabilities
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Enhancement Capabilities */}
          {enhanceClarityDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced Clarity Enhancement Capabilities</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated AI-powered clarity enhancement capabilities featuring intelligent readability analysis, 
                  comprehension optimization, sentence structure refinement, and professional clarity improvement with 
                  real-time understanding metrics and comprehensive communication enhancement.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Content Clarity with AI Enhancement?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI clarity enhancement capabilities with 94.8% improvement rate and professional-grade features.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">41K+ Clarity Analyses</Badge>
                    <Badge className="bg-green-600 text-white">94.8% Improvement</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Target className="w-4 h-4 mr-2" />
                    Start Clarity Enhancement
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setEnhanceClarityDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setEnhanceClarityDetailsStep(3)}
                >
                  View Technical Infrastructure
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {enhanceClarityDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Technical Infrastructure</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Enterprise-grade technical infrastructure powering advanced AI clarity enhancement with high-performance 
                  readability engines, scalable cloud architecture, and real-time comprehension analysis 
                  with comprehensive security and reliability features for professional editorial workflows.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h4 className="text-black font-bold text-lg mb-3 flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-600" />
                  Clarity Enhancement Architecture
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h5 className="text-black font-semibold mb-2">Processing Pipeline</h5>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Content readability analysis and scoring</li>
                      <li>• Sentence complexity evaluation and optimization</li>
                      <li>• Comprehension level assessment and enhancement</li>
                      <li>• Clarity optimization and refinement</li>
                      <li>• Understanding metrics and validation</li>
                      <li>• Professional clarity validation and testing</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-black font-semibold mb-2">Quality Assurance</h5>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Multi-model clarity validation system</li>
                      <li>• Editorial expert review integration</li>
                      <li>• Continuous learning and improvement</li>
                      <li>• A/B testing for clarity optimization</li>
                      <li>• Quality metrics monitoring and enhancement</li>
                      <li>• User feedback incorporation and analysis</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setEnhanceClarityDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setEnhanceClarityDetailsStep(4)}
                >
                  View AI Recommendations
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: AI Recommendations */}
          {enhanceClarityDetailsStep === 4 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Clarity Recommendations</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent clarity enhancement recommendations and actionable insights powered by advanced AI analysis to optimize 
                  your content clarity effectiveness, enhance readability comprehension, and maximize editorial impact with 
                  personalized clarity suggestions and professional guidance for seamless content understanding.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Target className="h-6 w-6 text-blue-600" />
                      Smart Clarity Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent clarity optimization recommendations based on comprehensive readability analysis, 
                      comprehension assessment, and professional editorial clarity standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Readability</Badge>
                          <span className="text-black font-semibold text-sm">Sentence Simplification</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Simplify 3 complex sentences to improve readability score from 7.2 to 8.9.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">Comprehension</Badge>
                          <span className="text-black font-semibold text-sm">Clarity Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Replace 5 ambiguous terms with clearer alternatives for better understanding.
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
                      Clarity Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced clarity performance optimization recommendations to enhance content effectiveness, 
                      reader comprehension, and overall editorial clarity quality metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Readability Score</h5>
                          <p className="text-gray-600 text-xs">Target: 85%+ clarity score</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">78.4%</div>
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Improvable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Comprehension Level</h5>
                          <p className="text-gray-600 text-xs">Optimize for clarity</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">8.7/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 text-white">
                      <Target className="h-4 w-4 mr-2" />
                      Apply All Clarity Optimizations
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Content Clarity with AI Enhancement?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI clarity enhancement capabilities with 94.8% improvement rate and professional-grade features.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">41K+ Clarity Analyses</Badge>
                    <Badge className="bg-green-600 text-white">94.8% Improvement</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Target className="w-4 h-4 mr-2" />
                    Start Clarity Enhancement
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setEnhanceClarityDetailsStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowEnhanceClarityDetails(false)}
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

    {/* Add Style Details Modal */}
    {showAddStyleDetails && (
      <Dialog open={showAddStyleDetails} onOpenChange={setShowAddStyleDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Sparkles className="h-8 w-8 text-black" />
              AI Style Enhancement Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced AI-powered content style analysis and enhancement system with intelligent tone optimization, voice refinement, and professional style transformation capabilities
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                addStyleDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                addStyleDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                addStyleDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                3
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {addStyleDetailsStep === 1 && "Style Analysis Overview"}
                {addStyleDetailsStep === 2 && "Enhancement Capabilities"}
                {addStyleDetailsStep === 3 && "AI Recommendations"}
              </div>
              <div className="text-gray-600 text-sm">Step {addStyleDetailsStep} of 3</div>
            </div>
          </div>

          {/* Step 1: Style Analysis Overview */}
          {addStyleDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI Style Enhancement Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced AI-powered content style analysis system providing comprehensive tone optimization, 
                  voice refinement, and professional style transformation with intelligent pattern recognition 
                  and sophisticated editorial guidance for enhanced content personality and engagement.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Sparkles className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">37,892</h4>
                    <p className="text-gray-600 text-sm">Style Analyses Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Palette className="h-12 w-12 text-pink-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">93.2%</h4>
                    <p className="text-gray-600 text-sm">Style Improvement Rate</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Zap className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">0.3s</h4>
                    <p className="text-gray-600 text-sm">Analysis Speed</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">31.4K</h4>
                    <p className="text-gray-600 text-sm">Style Enhancements</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setAddStyleDetailsStep(2)}
                >
                  View Enhancement Capabilities
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Enhancement Capabilities */}
          {addStyleDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced Style Enhancement Capabilities</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated AI-powered style enhancement capabilities featuring intelligent tone analysis, 
                  voice optimization, personality enhancement, and professional style refinement with 
                  real-time engagement metrics and comprehensive writing style transformation.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Content Style with AI Enhancement?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI style enhancement capabilities with 93.2% improvement rate and professional-grade features.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-purple-600 text-white">37K+ Style Analyses</Badge>
                    <Badge className="bg-pink-600 text-white">93.2% Improvement</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Start Style Enhancement
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAddStyleDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setAddStyleDetailsStep(3)}
                >
                  View AI Recommendations
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: AI Recommendations */}
          {addStyleDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Style Recommendations</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent style enhancement recommendations and actionable insights powered by advanced AI analysis to optimize 
                  your content style effectiveness, enhance personality expression, and maximize editorial impact with 
                  personalized style suggestions and professional guidance for seamless content transformation.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Sparkles className="h-6 w-6 text-purple-600" />
                      Smart Style Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent style optimization recommendations based on comprehensive tone analysis, 
                      voice assessment, and professional editorial style standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-purple-100 text-purple-700 text-xs">Tone</Badge>
                          <span className="text-black font-semibold text-sm">Voice Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Enhance 4 sentences with stronger voice to improve engagement score from 6.8 to 8.7.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-purple-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-purple-300 text-purple-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-pink-50 border border-pink-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-pink-100 text-pink-700 text-xs">Personality</Badge>
                          <span className="text-black font-semibold text-sm">Style Transformation</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Add 6 style elements to enhance content personality and reader connection.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-pink-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-pink-300 text-pink-700 text-xs">Review</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <TrendingUp className="h-6 w-6 text-indigo-600" />
                      Style Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced style performance optimization recommendations to enhance content effectiveness, 
                      reader engagement, and overall editorial style quality metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Engagement Score</h5>
                          <p className="text-gray-600 text-xs">Target: 85%+ style engagement</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">76.3%</div>
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Improvable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Style Consistency</h5>
                          <p className="text-gray-600 text-xs">Optimize for brand voice</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">9.1/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-indigo-600 text-white">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Apply All Style Optimizations
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Content Style with AI Enhancement?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI style enhancement capabilities with 93.2% improvement rate and professional-grade features.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-purple-600 text-white">37K+ Style Analyses</Badge>
                    <Badge className="bg-pink-600 text-white">93.2% Improvement</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Start Style Enhancement
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAddStyleDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowAddStyleDetails(false)}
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

    {/* Launch Photo Editor Details Modal */}
    {showLaunchPhotoEditorDetails && (
      <Dialog open={showLaunchPhotoEditorDetails} onOpenChange={setShowLaunchPhotoEditorDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Camera className="h-8 w-8 text-black" />
              Professional Photo Editor Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced AI-powered photo editing suite with professional-grade image enhancement, color optimization, and comprehensive visual transformation capabilities
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                launchPhotoEditorDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                launchPhotoEditorDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                launchPhotoEditorDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                3
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {launchPhotoEditorDetailsStep === 1 && "Photo Editor Overview"}
                {launchPhotoEditorDetailsStep === 2 && "Enhancement Capabilities"}
                {launchPhotoEditorDetailsStep === 3 && "AI Recommendations"}
              </div>
              <div className="text-gray-600 text-sm">Step {launchPhotoEditorDetailsStep} of 3</div>
            </div>
          </div>

          {/* Step 1: Photo Editor Overview */}
          {launchPhotoEditorDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Professional Photo Editor Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced AI-powered photo editing suite providing comprehensive image enhancement, 
                  color optimization, and professional visual transformation with intelligent pattern recognition 
                  and sophisticated editing guidance for maximum photo quality and editorial excellence.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Camera className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">89,247</h4>
                    <p className="text-gray-600 text-sm">Photos Edited Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Palette className="h-12 w-12 text-pink-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">99.1%</h4>
                    <p className="text-gray-600 text-sm">Enhancement Accuracy</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Zap className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">3.2min</h4>
                    <p className="text-gray-600 text-sm">Average Edit Time</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">47.8K</h4>
                    <p className="text-gray-600 text-sm">Professional Enhancements</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setLaunchPhotoEditorDetailsStep(2)}
                >
                  View Enhancement Capabilities
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Enhancement Capabilities */}
          {launchPhotoEditorDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced Photo Enhancement Capabilities</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated AI-powered photo enhancement capabilities featuring intelligent color optimization, 
                  professional-grade filters, advanced retouching, and comprehensive visual transformation with 
                  real-time quality metrics and enterprise-level editing tools for fashion photography excellence.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Fashion Photography with AI Enhancement?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI photo editing capabilities with 99.1% enhancement accuracy and professional-grade features.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">89K+ Photos Edited</Badge>
                    <Badge className="bg-pink-600 text-white">99.1% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Camera className="w-4 h-4 mr-2" />
                    Start Photo Enhancement
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setLaunchPhotoEditorDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setLaunchPhotoEditorDetailsStep(3)}
                >
                  View AI Recommendations
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: AI Recommendations */}
          {launchPhotoEditorDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Photo Enhancement Recommendations</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent photo enhancement recommendations and actionable insights powered by advanced AI analysis to optimize 
                  your fashion photography effectiveness, enhance visual quality, and maximize editorial impact with 
                  personalized editing suggestions and professional guidance for seamless photo transformation.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Camera className="h-6 w-6 text-blue-600" />
                      Smart Photo Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent photo optimization recommendations based on comprehensive color analysis, 
                      lighting assessment, and professional photography quality standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Color</Badge>
                          <span className="text-black font-semibold text-sm">Color Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Optimize 8 color channels to improve vibrancy score from 7.4 to 9.2.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-pink-50 border border-pink-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-pink-100 text-pink-700 text-xs">Quality</Badge>
                          <span className="text-black font-semibold text-sm">Professional Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Apply 12 professional filters to enhance photo quality and editorial appeal.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-pink-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-pink-300 text-pink-700 text-xs">Review</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                      Photo Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced photo performance optimization recommendations to enhance visual effectiveness, 
                      viewer engagement, and overall editorial photo quality metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Visual Impact Score</h5>
                          <p className="text-gray-600 text-xs">Target: 90%+ impact score</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">82.7%</div>
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Improvable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Color Accuracy</h5>
                          <p className="text-gray-600 text-xs">Optimize for fashion</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">9.4/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 text-white">
                      <Camera className="h-4 w-4 mr-2" />
                      Apply All Photo Optimizations
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Fashion Photography with AI Enhancement?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI photo editing capabilities with 99.1% enhancement accuracy and professional-grade features.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">89K+ Photos Edited</Badge>
                    <Badge className="bg-pink-600 text-white">99.1% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Camera className="w-4 h-4 mr-2" />
                    Start Photo Enhancement
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setLaunchPhotoEditorDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowLaunchPhotoEditorDetails(false)}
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

    {/* Analytics Studio Details Modal */}
    {showAnalyticsStudioDetails && (
      <Dialog open={showAnalyticsStudioDetails} onOpenChange={setShowAnalyticsStudioDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <BarChart3 className="h-8 w-8 text-black" />
              Analytics Studio Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced AI-powered analytics platform with comprehensive data visualization, performance tracking, and intelligent insights for editorial content optimization
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                analyticsStudioDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                analyticsStudioDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                analyticsStudioDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                3
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                analyticsStudioDetailsStep === 4 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                4
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {analyticsStudioDetailsStep === 1 && "Analytics Overview"}
                {analyticsStudioDetailsStep === 2 && "Data Capabilities"}
                {analyticsStudioDetailsStep === 3 && "Technical Infrastructure"}
                {analyticsStudioDetailsStep === 4 && "AI Insights"}
              </div>
              <div className="text-gray-600 text-sm">Step {analyticsStudioDetailsStep} of 4</div>
            </div>
          </div>

          {/* Step 1: Analytics Overview */}
          {analyticsStudioDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Analytics Studio Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced AI-powered analytics platform providing comprehensive data visualization, 
                  performance tracking, and intelligent insights with real-time monitoring 
                  and sophisticated editorial content optimization for maximum engagement and impact.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <BarChart3 className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">156,842</h4>
                    <p className="text-gray-600 text-sm">Analytics Points Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">97.3%</h4>
                    <p className="text-gray-600 text-sm">Data Accuracy Rate</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Zap className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">0.1s</h4>
                    <p className="text-gray-600 text-sm">Analysis Speed</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Eye className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">73.2K</h4>
                    <p className="text-gray-600 text-sm">Insights Generated</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setAnalyticsStudioDetailsStep(2)}
                >
                  View Data Capabilities
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Data Capabilities */}
          {analyticsStudioDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced Data Capabilities</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated AI-powered data capabilities featuring intelligent visualization, 
                  real-time performance tracking, comprehensive engagement analysis, and professional 
                  insights generation with advanced pattern recognition and editorial optimization tools.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Analytics with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI analytics capabilities with 97.3% data accuracy and professional-grade insights.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">156K+ Analytics Points</Badge>
                    <Badge className="bg-green-600 text-white">97.3% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Start Analytics Studio
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAnalyticsStudioDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setAnalyticsStudioDetailsStep(3)}
                >
                  View Technical Infrastructure
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {analyticsStudioDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Technical Infrastructure</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Enterprise-grade technical infrastructure powering advanced AI analytics with high-performance 
                  data processing engines, scalable cloud architecture, and real-time visualization 
                  with comprehensive security and reliability features for professional editorial analytics.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h4 className="text-black font-bold text-lg mb-3 flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-600" />
                  Analytics Architecture
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h5 className="text-black font-semibold mb-2">Data Processing</h5>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Real-time data ingestion and processing</li>
                      <li>• Advanced pattern recognition algorithms</li>
                      <li>• Engagement metrics and trend analysis</li>
                      <li>• Performance optimization and tracking</li>
                      <li>• Editorial impact measurement system</li>
                      <li>• Professional analytics validation and testing</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-black font-semibold mb-2">Quality Assurance</h5>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Multi-source data validation system</li>
                      <li>• Analytics expert review integration</li>
                      <li>• Continuous learning and improvement</li>
                      <li>• A/B testing for insights optimization</li>
                      <li>• Quality metrics monitoring and enhancement</li>
                      <li>• User feedback incorporation and analysis</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAnalyticsStudioDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setAnalyticsStudioDetailsStep(4)}
                >
                  View AI Insights
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: AI Insights */}
          {analyticsStudioDetailsStep === 4 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Analytics Insights</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent analytics insights and actionable recommendations powered by advanced AI analysis to optimize 
                  your editorial performance effectiveness, enhance content engagement, and maximize audience impact with 
                  personalized analytics suggestions and professional guidance for seamless content optimization.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <BarChart3 className="h-6 w-6 text-blue-600" />
                      Smart Analytics Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent analytics optimization recommendations based on comprehensive engagement analysis, 
                      performance assessment, and professional editorial analytics standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Engagement</Badge>
                          <span className="text-black font-semibold text-sm">Performance Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Optimize 15 metrics to improve engagement score from 8.2 to 9.7.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">Insights</Badge>
                          <span className="text-black font-semibold text-sm">Analytics Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Generate 22 new insights to enhance editorial analytics and audience understanding.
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
                      Analytics Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced analytics performance optimization recommendations to enhance data effectiveness, 
                      insights generation, and overall editorial analytics quality metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Data Accuracy Score</h5>
                          <p className="text-gray-600 text-xs">Target: 95%+ accuracy score</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">91.8%</div>
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Improvable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Insights Quality</h5>
                          <p className="text-gray-600 text-xs">Optimize for analytics</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">9.6/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 text-white">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Apply All Analytics Optimizations
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Analytics with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI analytics capabilities with 97.3% data accuracy and professional-grade insights.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">156K+ Analytics Points</Badge>
                    <Badge className="bg-green-600 text-white">97.3% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Start Analytics Studio
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAnalyticsStudioDetailsStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowAnalyticsStudioDetails(false)}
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

    {/* SEO Optimizer Details Modal */}
    {showSeoOptimizerDetails && (
      <Dialog open={showSeoOptimizerDetails} onOpenChange={setShowSeoOptimizerDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Search className="h-8 w-8 text-black" />
              SEO Optimizer Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced AI-powered SEO optimization platform with comprehensive search engine analysis, keyword optimization, and intelligent content enhancement for maximum editorial visibility
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                seoOptimizerDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                seoOptimizerDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                seoOptimizerDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                3
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {seoOptimizerDetailsStep === 1 && "SEO Optimizer Overview"}
                {seoOptimizerDetailsStep === 2 && "Optimization Capabilities"}
                {seoOptimizerDetailsStep === 3 && "AI Recommendations"}
              </div>
              <div className="text-gray-600 text-sm">Step {seoOptimizerDetailsStep} of 3</div>
            </div>
          </div>

          {/* Step 1: SEO Optimizer Overview */}
          {seoOptimizerDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">SEO Optimizer Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced AI-powered SEO optimization platform providing comprehensive search engine analysis, 
                  keyword optimization, and intelligent content enhancement with real-time search ranking monitoring 
                  and sophisticated editorial SEO optimization for maximum visibility and impact.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Search className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">94,672</h4>
                    <p className="text-gray-600 text-sm">SEO Optimizations Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">96.8%</h4>
                    <p className="text-gray-600 text-sm">Ranking Improvement Rate</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Zap className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">2.1s</h4>
                    <p className="text-gray-600 text-sm">Average Optimization Time</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Target className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">62.4K</h4>
                    <p className="text-gray-600 text-sm">Keywords Optimized</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setSeoOptimizerDetailsStep(2)}
                >
                  View Optimization Capabilities
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Optimization Capabilities */}
          {seoOptimizerDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced SEO Optimization Capabilities</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated AI-powered SEO optimization capabilities featuring intelligent keyword analysis, 
                  search engine ranking enhancement, comprehensive content optimization, and professional 
                  editorial SEO tools with real-time performance tracking and advanced search visibility optimization.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial SEO with AI Optimization?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI SEO capabilities with 96.8% ranking improvement rate and professional-grade optimization tools.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">94K+ SEO Optimizations</Badge>
                    <Badge className="bg-green-600 text-white">96.8% Improvement</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Search className="w-4 h-4 mr-2" />
                    Start SEO Optimization
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setSeoOptimizerDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setSeoOptimizerDetailsStep(3)}
                >
                  View AI Recommendations
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: AI Recommendations */}
          {seoOptimizerDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered SEO Optimization Recommendations</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent SEO optimization recommendations and actionable insights powered by advanced AI analysis to optimize 
                  your editorial search visibility effectiveness, enhance content rankings, and maximize search engine impact with 
                  personalized SEO suggestions and professional guidance for seamless search optimization.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Search className="h-6 w-6 text-blue-600" />
                      Smart SEO Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent SEO optimization recommendations based on comprehensive search analysis, 
                      keyword assessment, and professional search engine optimization standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Keywords</Badge>
                          <span className="text-black font-semibold text-sm">Keyword Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Optimize 18 keywords to improve search ranking score from 7.1 to 9.4.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">Content</Badge>
                          <span className="text-black font-semibold text-sm">Content Optimization</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Apply 14 SEO enhancements to boost content visibility and search performance.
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
                      SEO Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced SEO performance optimization recommendations to enhance search visibility, 
                      ranking improvements, and overall editorial search engine optimization metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Search Ranking Score</h5>
                          <p className="text-gray-600 text-xs">Target: 95%+ ranking score</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">88.4%</div>
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Improvable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Content Optimization</h5>
                          <p className="text-gray-600 text-xs">Optimize for search engines</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">9.3/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 text-white">
                      <Search className="h-4 w-4 mr-2" />
                      Apply All SEO Optimizations
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial SEO with AI Optimization?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI SEO capabilities with 96.8% ranking improvement rate and professional-grade optimization tools.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">94K+ SEO Optimizations</Badge>
                    <Badge className="bg-green-600 text-white">96.8% Improvement</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Search className="w-4 h-4 mr-2" />
                    Start SEO Optimization
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setSeoOptimizerDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowSeoOptimizerDetails(false)}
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

    {/* AI Style Assistant Details Modal */}
    {showAiStyleAssistantDetails && (
      <Dialog open={showAiStyleAssistantDetails} onOpenChange={setShowAiStyleAssistantDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Zap className="h-8 w-8 text-black" />
              AI Style Assistant Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced AI-powered style assistant platform with comprehensive fashion analysis, styling recommendations, and intelligent content creation for editorial excellence
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                aiStyleAssistantDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                aiStyleAssistantDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                aiStyleAssistantDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                3
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {aiStyleAssistantDetailsStep === 1 && "AI Style Assistant Overview"}
                {aiStyleAssistantDetailsStep === 2 && "Styling Capabilities"}
                {aiStyleAssistantDetailsStep === 3 && "AI Recommendations"}
              </div>
              <div className="text-gray-600 text-sm">Step {aiStyleAssistantDetailsStep} of 3</div>
            </div>
          </div>

          {/* Step 1: AI Style Assistant Overview */}
          {aiStyleAssistantDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI Style Assistant Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced AI-powered style assistant platform providing comprehensive fashion analysis, 
                  styling recommendations, and intelligent content creation with real-time trend monitoring 
                  and sophisticated editorial styling optimization for maximum fashion expertise and impact.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Zap className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">82,356</h4>
                    <p className="text-gray-600 text-sm">Style Recommendations Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="h-12 w-12 text-pink-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">94.7%</h4>
                    <p className="text-gray-600 text-sm">Styling Accuracy Rate</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Palette className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">1.8s</h4>
                    <p className="text-gray-600 text-sm">Average Response Time</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Sparkles className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">56.1K</h4>
                    <p className="text-gray-600 text-sm">Fashion Insights Generated</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setAiStyleAssistantDetailsStep(2)}
                >
                  View Styling Capabilities
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Styling Capabilities */}
          {aiStyleAssistantDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced AI Styling Capabilities</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated AI-powered styling capabilities featuring intelligent fashion analysis, 
                  trend prediction, comprehensive style recommendations, and professional 
                  editorial styling tools with real-time fashion insights and advanced style optimization.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Styling with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI styling capabilities with 94.7% accuracy rate and professional-grade fashion tools.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">82K+ Style Recommendations</Badge>
                    <Badge className="bg-pink-600 text-white">94.7% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Zap className="w-4 h-4 mr-2" />
                    Start AI Style Assistant
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAiStyleAssistantDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setAiStyleAssistantDetailsStep(3)}
                >
                  View AI Recommendations
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: AI Recommendations */}
          {aiStyleAssistantDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Style Assistant Recommendations</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent style assistant recommendations and actionable insights powered by advanced AI analysis to optimize 
                  your editorial styling effectiveness, enhance fashion content, and maximize style impact with 
                  personalized styling suggestions and professional guidance for seamless fashion optimization.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Zap className="h-6 w-6 text-blue-600" />
                      Smart Style Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent style optimization recommendations based on comprehensive fashion analysis, 
                      trend assessment, and professional editorial styling standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Trends</Badge>
                          <span className="text-black font-semibold text-sm">Fashion Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Optimize 12 style elements to improve fashion score from 8.6 to 9.8.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-pink-50 border border-pink-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-pink-100 text-pink-700 text-xs">Style</Badge>
                          <span className="text-black font-semibold text-sm">Editorial Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Apply 16 styling improvements to boost editorial impact and reader engagement.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-pink-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-pink-300 text-pink-700 text-xs">Review</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                      Style Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced style performance optimization recommendations to enhance fashion effectiveness, 
                      styling improvements, and overall editorial style quality metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Style Impact Score</h5>
                          <p className="text-gray-600 text-xs">Target: 90%+ impact score</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">85.2%</div>
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Improvable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Fashion Relevance</h5>
                          <p className="text-gray-600 text-xs">Optimize for trends</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">9.1/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 text-white">
                      <Zap className="h-4 w-4 mr-2" />
                      Apply All Style Optimizations
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Styling with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI styling capabilities with 94.7% accuracy rate and professional-grade fashion tools.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">82K+ Style Recommendations</Badge>
                    <Badge className="bg-pink-600 text-white">94.7% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Zap className="w-4 h-4 mr-2" />
                    Start AI Style Assistant
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAiStyleAssistantDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowAiStyleAssistantDetails(false)}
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

    {/* Photo Library Details Modal */}
    {showPhotoLibraryDetails && (
      <Dialog open={showPhotoLibraryDetails} onOpenChange={setShowPhotoLibraryDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Camera className="h-8 w-8 text-black" />
              Photo Library Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced AI-powered photo library platform with comprehensive image management, photo organization, and intelligent asset optimization for editorial excellence
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                photoLibraryDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                photoLibraryDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                photoLibraryDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                3
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {photoLibraryDetailsStep === 1 && "Photo Library Overview"}
                {photoLibraryDetailsStep === 2 && "Management Capabilities"}
                {photoLibraryDetailsStep === 3 && "AI Recommendations"}
              </div>
              <div className="text-gray-600 text-sm">Step {photoLibraryDetailsStep} of 3</div>
            </div>
          </div>

          {/* Step 1: Photo Library Overview */}
          {photoLibraryDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Photo Library Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced AI-powered photo library platform providing comprehensive image management, 
                  photo organization, and intelligent asset optimization with real-time photo processing 
                  and sophisticated editorial photo management for maximum visual excellence and impact.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Camera className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">127,439</h4>
                    <p className="text-gray-600 text-sm">Photos Managed Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Image className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">98.4%</h4>
                    <p className="text-gray-600 text-sm">Organization Accuracy</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Zap className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">1.3s</h4>
                    <p className="text-gray-600 text-sm">Average Processing Time</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Folder className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">89.7K</h4>
                    <p className="text-gray-600 text-sm">Albums Organized</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setPhotoLibraryDetailsStep(2)}
                >
                  View Management Capabilities
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Management Capabilities */}
          {photoLibraryDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced Photo Management Capabilities</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated AI-powered photo management capabilities featuring intelligent image organization, 
                  automatic tagging, comprehensive metadata management, and professional 
                  editorial photo library tools with real-time asset optimization and advanced search functionality.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Photo Management with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI photo library capabilities with 98.4% organization accuracy and professional-grade management tools.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">127K+ Photos Managed</Badge>
                    <Badge className="bg-green-600 text-white">98.4% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Camera className="w-4 h-4 mr-2" />
                    Start Photo Library
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setPhotoLibraryDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setPhotoLibraryDetailsStep(3)}
                >
                  View AI Recommendations
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: AI Recommendations */}
          {photoLibraryDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Photo Library Recommendations</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent photo library recommendations and actionable insights powered by advanced AI analysis to optimize 
                  your editorial photo management effectiveness, enhance visual organization, and maximize asset impact with 
                  personalized library suggestions and professional guidance for seamless photo optimization.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Camera className="h-6 w-6 text-blue-600" />
                      Smart Photo Organization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent photo organization recommendations based on comprehensive visual analysis, 
                      metadata assessment, and professional editorial photo library standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Organization</Badge>
                          <span className="text-black font-semibold text-sm">Smart Categorization</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Organize 347 photos into 23 categories to improve library efficiency by 89%.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">Quality</Badge>
                          <span className="text-black font-semibold text-sm">Visual Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Apply 19 quality improvements to boost photo library performance and visual appeal.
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
                      Library Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced photo library performance optimization recommendations to enhance visual management, 
                      organization improvements, and overall editorial photo library quality metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Organization Score</h5>
                          <p className="text-gray-600 text-xs">Target: 95%+ organization score</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">91.7%</div>
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Improvable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Visual Quality</h5>
                          <p className="text-gray-600 text-xs">Optimize for editorial</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">9.5/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 text-white">
                      <Camera className="h-4 w-4 mr-2" />
                      Apply All Library Optimizations
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Photo Management with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI photo library capabilities with 98.4% organization accuracy and professional-grade management tools.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">127K+ Photos Managed</Badge>
                    <Badge className="bg-green-600 text-white">98.4% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Camera className="w-4 h-4 mr-2" />
                    Start Photo Library
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setPhotoLibraryDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowPhotoLibraryDetails(false)}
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

    {/* Article Generator Details Modal */}
    {showArticleGeneratorDetails && (
      <Dialog open={showArticleGeneratorDetails} onOpenChange={setShowArticleGeneratorDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <PenTool className="h-8 w-8 text-black" />
              Article Generator Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced AI-powered article generation platform with comprehensive content creation, writing assistance, and intelligent editorial optimization for maximum journalistic excellence
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                articleGeneratorDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                articleGeneratorDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                articleGeneratorDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                3
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                articleGeneratorDetailsStep === 4 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                4
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {articleGeneratorDetailsStep === 1 && "Article Generator Overview"}
                {articleGeneratorDetailsStep === 2 && "Creation Capabilities"}
                {articleGeneratorDetailsStep === 3 && "Technical Infrastructure"}
                {articleGeneratorDetailsStep === 4 && "AI Recommendations"}
              </div>
              <div className="text-gray-600 text-sm">Step {articleGeneratorDetailsStep} of 4</div>
            </div>
          </div>

          {/* Step 1: Article Generator Overview */}
          {articleGeneratorDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Article Generator Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced AI-powered article generation platform providing comprehensive content creation, 
                  writing assistance, and intelligent editorial optimization with real-time content processing 
                  and sophisticated journalistic article generation for maximum editorial excellence and impact.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <PenTool className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">245,672</h4>
                    <p className="text-gray-600 text-sm">Articles Generated Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <FileText className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">97.9%</h4>
                    <p className="text-gray-600 text-sm">Content Quality Score</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Zap className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">23s</h4>
                    <p className="text-gray-600 text-sm">Average Generation Time</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Sparkles className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">168.3K</h4>
                    <p className="text-gray-600 text-sm">Editorial Enhancements</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setArticleGeneratorDetailsStep(2)}
                >
                  View Creation Capabilities
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Creation Capabilities */}
          {articleGeneratorDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced Article Creation Capabilities</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated AI-powered article creation capabilities featuring intelligent content generation, 
                  comprehensive editorial assistance, professional writing optimization, and advanced 
                  journalistic article creation tools with real-time content enhancement and sophisticated editorial intelligence.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Content Creation with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI article generation capabilities with 97.9% content quality score and professional-grade writing tools.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">245K+ Articles Generated</Badge>
                    <Badge className="bg-green-600 text-white">97.9% Quality</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <PenTool className="w-4 h-4 mr-2" />
                    Start Article Generator
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setArticleGeneratorDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setArticleGeneratorDetailsStep(3)}
                >
                  View Technical Infrastructure
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {articleGeneratorDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Technical Infrastructure</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Enterprise-grade technical infrastructure powering advanced AI article generation with high-performance 
                  content processing engines, scalable cloud architecture, and real-time writing assistance 
                  with comprehensive security and reliability features for professional editorial content creation.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h4 className="text-black font-bold text-lg mb-3 flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-600" />
                  Article Generation Architecture
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h5 className="text-black font-semibold mb-2">Content Processing</h5>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Real-time article generation and optimization</li>
                      <li>• Advanced natural language processing algorithms</li>
                      <li>• Editorial style and tone analysis</li>
                      <li>• Content quality assessment and scoring</li>
                      <li>• Automated fact-checking and verification</li>
                      <li>• Professional journalism standards compliance</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-black font-semibold mb-2">Quality Assurance</h5>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Multi-layer content validation system</li>
                      <li>• Editorial expert review integration</li>
                      <li>• Continuous learning and improvement</li>
                      <li>• A/B testing for content optimization</li>
                      <li>• Quality metrics monitoring and enhancement</li>
                      <li>• User feedback incorporation and analysis</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setArticleGeneratorDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setArticleGeneratorDetailsStep(4)}
                >
                  View AI Recommendations
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: AI Recommendations */}
          {articleGeneratorDetailsStep === 4 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Article Generation Recommendations</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent article generation recommendations and actionable insights powered by advanced AI analysis to optimize 
                  your editorial content creation effectiveness, enhance writing quality, and maximize reader impact with 
                  personalized generation suggestions and professional guidance for seamless content optimization.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <PenTool className="h-6 w-6 text-blue-600" />
                      Smart Content Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent content optimization recommendations based on comprehensive writing analysis, 
                      editorial assessment, and professional journalistic content creation standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Content</Badge>
                          <span className="text-black font-semibold text-sm">Writing Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Optimize 21 writing elements to improve content quality score from 8.7 to 9.9.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">Editorial</Badge>
                          <span className="text-black font-semibold text-sm">Article Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Apply 17 editorial improvements to boost article impact and reader engagement.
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
                      Content Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced content performance optimization recommendations to enhance article effectiveness, 
                      writing improvements, and overall editorial content quality metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Content Quality Score</h5>
                          <p className="text-gray-600 text-xs">Target: 95%+ quality score</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">93.1%</div>
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Improvable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Editorial Excellence</h5>
                          <p className="text-gray-600 text-xs">Optimize for journalism</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">9.7/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 text-white">
                      <PenTool className="h-4 w-4 mr-2" />
                      Apply All Content Optimizations
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Content Creation with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced AI article generation capabilities with 97.9% content quality score and professional-grade writing tools.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">245K+ Articles Generated</Badge>
                    <Badge className="bg-green-600 text-white">97.9% Quality</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <PenTool className="w-4 h-4 mr-2" />
                    Start Article Generator
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setArticleGeneratorDetailsStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowArticleGeneratorDetails(false)}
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

    {/* Use Template Details Modal */}
    {showUseTemplateDetails && (
      <Dialog open={showUseTemplateDetails} onOpenChange={setShowUseTemplateDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <FileText className="h-8 w-8 text-black" />
              Template Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced template system platform with comprehensive template management, article structure optimization, and intelligent editorial template selection for maximum writing excellence
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                useTemplateDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                useTemplateDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                useTemplateDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                3
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {useTemplateDetailsStep === 1 && "Template Overview"}
                {useTemplateDetailsStep === 2 && "Template Capabilities"}
                {useTemplateDetailsStep === 3 && "AI Recommendations"}
              </div>
              <div className="text-gray-600 text-sm">Step {useTemplateDetailsStep} of 3</div>
            </div>
          </div>

          {/* Step 1: Template Overview */}
          {useTemplateDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Template Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced template system platform providing comprehensive template management, 
                  article structure optimization, and intelligent editorial template selection with real-time 
                  content structuring and sophisticated journalistic template intelligence for maximum writing excellence and impact.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <FileText className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">487</h4>
                    <p className="text-gray-600 text-sm">Templates Available</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Target className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">96.8%</h4>
                    <p className="text-gray-600 text-sm">Structure Accuracy</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Zap className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">0.7s</h4>
                    <p className="text-gray-600 text-sm">Template Load Time</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Layout className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">73.2K</h4>
                    <p className="text-gray-600 text-sm">Articles Structured</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setUseTemplateDetailsStep(2)}
                >
                  View Template Capabilities
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Template Capabilities */}
          {useTemplateDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced Template Capabilities</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated template capabilities featuring intelligent structure optimization, 
                  comprehensive editorial formats, professional writing frameworks, and advanced 
                  journalistic template system with real-time article structuring and sophisticated editorial intelligence.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Structure with Template Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced template capabilities with 96.8% structure accuracy and professional-grade editorial templates.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">487 Templates Available</Badge>
                    <Badge className="bg-green-600 text-white">96.8% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <FileText className="w-4 h-4 mr-2" />
                    Browse Templates
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setUseTemplateDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setUseTemplateDetailsStep(3)}
                >
                  View AI Recommendations
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: AI Recommendations */}
          {useTemplateDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Template Recommendations</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent template recommendations and actionable insights powered by advanced AI analysis to optimize 
                  your editorial structure effectiveness, enhance writing organization, and maximize content impact with 
                  personalized template suggestions and professional guidance for seamless content optimization.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <FileText className="h-6 w-6 text-blue-600" />
                      Smart Template Selection
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent template selection recommendations based on comprehensive content analysis, 
                      editorial assessment, and professional journalistic template optimization standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Structure</Badge>
                          <span className="text-black font-semibold text-sm">Article Organization</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Apply 12 structure improvements to enhance article flow and readability by 94%.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">Templates</Badge>
                          <span className="text-black font-semibold text-sm">Format Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Apply 8 template optimizations to boost editorial quality and professional standards.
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
                      Template Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced template performance optimization recommendations to enhance editorial structure, 
                      organization improvements, and overall article template quality metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Structure Score</h5>
                          <p className="text-gray-600 text-xs">Target: 95%+ structure score</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">89.4%</div>
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Improvable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Editorial Quality</h5>
                          <p className="text-gray-600 text-xs">Optimize for journalism</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">9.3/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 text-white">
                      <FileText className="h-4 w-4 mr-2" />
                      Apply All Template Optimizations
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Structure with Template Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced template capabilities with 96.8% structure accuracy and professional-grade editorial templates.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">487 Templates Available</Badge>
                    <Badge className="bg-green-600 text-white">96.8% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <FileText className="w-4 h-4 mr-2" />
                    Browse Templates
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setUseTemplateDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowUseTemplateDetails(false)}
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

    {/* Save Draft Details Modal */}
    {showSaveDraftDetails && (
      <Dialog open={showSaveDraftDetails} onOpenChange={setShowSaveDraftDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Save className="h-8 w-8 text-black" />
              Save Draft Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced draft management platform with comprehensive version control, auto-save functionality, and intelligent content preservation for maximum editorial workflow efficiency
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                saveDraftDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                saveDraftDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                saveDraftDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                3
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {saveDraftDetailsStep === 1 && "Draft Management Overview"}
                {saveDraftDetailsStep === 2 && "Version Control System"}
                {saveDraftDetailsStep === 3 && "AI Recommendations"}
              </div>
              <div className="text-gray-600 text-sm">Step {saveDraftDetailsStep} of 3</div>
            </div>
          </div>

          {/* Step 1: Draft Management Overview */}
          {saveDraftDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Save Draft Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced draft management platform providing comprehensive version control, 
                  auto-save functionality, and intelligent content preservation with real-time 
                  backup systems and sophisticated editorial draft management for maximum workflow efficiency and impact.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Save className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">12,847</h4>
                    <p className="text-gray-600 text-sm">Drafts Saved Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <ShieldCheck className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">99.7%</h4>
                    <p className="text-gray-600 text-sm">Data Integrity Rate</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Clock className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">3.2s</h4>
                    <p className="text-gray-600 text-sm">Auto-Save Interval</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <FolderOpen className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">457K</h4>
                    <p className="text-gray-600 text-sm">Versions Managed</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setSaveDraftDetailsStep(2)}
                >
                  View Version Control System
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Version Control System */}
          {saveDraftDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced Version Control System</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated version control capabilities featuring intelligent content tracking, 
                  comprehensive change history, professional backup systems, and advanced 
                  editorial draft management with real-time synchronization and sophisticated content preservation intelligence.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Draft Management with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced draft management capabilities with 99.7% data integrity and professional-grade version control.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">12K+ Drafts Daily</Badge>
                    <Badge className="bg-green-600 text-white">99.7% Integrity</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Save className="w-4 h-4 mr-2" />
                    Manage Drafts
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setSaveDraftDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setSaveDraftDetailsStep(3)}
                >
                  View AI Recommendations
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: AI Recommendations */}
          {saveDraftDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Draft Management Recommendations</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent draft management recommendations and actionable insights powered by advanced AI analysis to optimize 
                  your editorial workflow effectiveness, enhance content preservation, and maximize productivity with 
                  personalized draft suggestions and professional guidance for seamless content management optimization.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Save className="h-6 w-6 text-blue-600" />
                      Smart Draft Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent draft optimization recommendations based on comprehensive content analysis, 
                      version assessment, and professional editorial draft management standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Workflow</Badge>
                          <span className="text-black font-semibold text-sm">Save Optimization</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Optimize 15 save processes to enhance draft security and recovery by 97%.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">Backup</Badge>
                          <span className="text-black font-semibold text-sm">Version Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Apply 11 version improvements to boost content preservation and editorial workflow.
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
                      Draft Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced draft performance optimization recommendations to enhance workflow efficiency, 
                      save improvements, and overall editorial content management quality metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Workflow Efficiency</h5>
                          <p className="text-gray-600 text-xs">Target: 95%+ efficiency score</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">92.6%</div>
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Improvable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Data Security</h5>
                          <p className="text-gray-600 text-xs">Optimize for protection</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">9.8/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 text-white">
                      <Save className="h-4 w-4 mr-2" />
                      Apply All Draft Optimizations
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Draft Management with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced draft management capabilities with 99.7% data integrity and professional-grade version control.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">12K+ Drafts Daily</Badge>
                    <Badge className="bg-green-600 text-white">99.7% Integrity</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Save className="w-4 h-4 mr-2" />
                    Manage Drafts
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setSaveDraftDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowSaveDraftDetails(false)}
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

    {/* Improve Grammar Details Modal */}
    {showImproveGrammarDetails && (
      <Dialog open={showImproveGrammarDetails} onOpenChange={setShowImproveGrammarDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Zap className="h-8 w-8 text-black" />
              Grammar Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced grammar optimization platform with comprehensive linguistic analysis, writing enhancement, and intelligent grammar correction for maximum editorial quality
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                improveGrammarDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                improveGrammarDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                improveGrammarDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                3
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {improveGrammarDetailsStep === 1 && "Grammar Overview"}
                {improveGrammarDetailsStep === 2 && "Enhancement System"}
                {improveGrammarDetailsStep === 3 && "AI Recommendations"}
              </div>
              <div className="text-gray-600 text-sm">Step {improveGrammarDetailsStep} of 3</div>
            </div>
          </div>

          {/* Step 1: Grammar Overview */}
          {improveGrammarDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Grammar Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced grammar optimization platform providing comprehensive linguistic analysis, 
                  writing enhancement, and intelligent grammar correction with real-time 
                  language processing and sophisticated editorial grammar improvement for maximum writing quality and impact.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Zap className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">34,891</h4>
                    <p className="text-gray-600 text-sm">Grammar Checks Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">98.6%</h4>
                    <p className="text-gray-600 text-sm">Accuracy Rate</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Clock className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">1.8s</h4>
                    <p className="text-gray-600 text-sm">Processing Time</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <BookOpen className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">721K</h4>
                    <p className="text-gray-600 text-sm">Errors Corrected</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setImproveGrammarDetailsStep(2)}
                >
                  View Enhancement System
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Enhancement System */}
          {improveGrammarDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced Grammar Enhancement System</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated grammar enhancement capabilities featuring intelligent linguistic analysis, 
                  comprehensive error detection, professional writing optimization, and advanced 
                  editorial grammar system with real-time language processing and sophisticated writing intelligence.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Grammar with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced grammar capabilities with 98.6% accuracy rate and professional-grade linguistic analysis.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">34K+ Checks Daily</Badge>
                    <Badge className="bg-green-600 text-white">98.6% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Zap className="w-4 h-4 mr-2" />
                    Improve Grammar
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setImproveGrammarDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setImproveGrammarDetailsStep(3)}
                >
                  View AI Recommendations
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: AI Recommendations */}
          {improveGrammarDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Grammar Recommendations</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent grammar recommendations and actionable insights powered by advanced AI analysis to optimize 
                  your editorial writing effectiveness, enhance linguistic quality, and maximize professional standards with 
                  personalized grammar suggestions and professional guidance for seamless writing optimization.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Zap className="h-6 w-6 text-blue-600" />
                      Smart Grammar Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent grammar optimization recommendations based on comprehensive linguistic analysis, 
                      writing assessment, and professional editorial grammar standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Grammar</Badge>
                          <span className="text-black font-semibold text-sm">Language Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Fix 23 grammar issues to improve writing clarity and professional quality by 95%.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">Style</Badge>
                          <span className="text-black font-semibold text-sm">Writing Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Apply 14 style improvements to boost editorial quality and professional readability.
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
                      Grammar Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced grammar performance optimization recommendations to enhance writing quality, 
                      language improvements, and overall editorial grammar quality metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Grammar Score</h5>
                          <p className="text-gray-600 text-xs">Target: 95%+ grammar score</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">88.3%</div>
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Improvable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Writing Quality</h5>
                          <p className="text-gray-600 text-xs">Optimize for professional</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">9.1/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 text-white">
                      <Zap className="h-4 w-4 mr-2" />
                      Apply All Grammar Optimizations
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Grammar with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced grammar capabilities with 98.6% accuracy rate and professional-grade linguistic analysis.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">34K+ Checks Daily</Badge>
                    <Badge className="bg-green-600 text-white">98.6% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Zap className="w-4 h-4 mr-2" />
                    Improve Grammar
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setImproveGrammarDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowImproveGrammarDetails(false)}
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

    {/* SEO Optimize Details Modal */}
    {showSeoOptimizeDetails && (
      <Dialog open={showSeoOptimizeDetails} onOpenChange={setShowSeoOptimizeDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Target className="h-8 w-8 text-black" />
              SEO Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced SEO optimization platform with comprehensive search engine analysis, keyword enhancement, and intelligent content optimization for maximum editorial visibility
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                seoOptimizeDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                seoOptimizeDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                seoOptimizeDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                3
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {seoOptimizeDetailsStep === 1 && "SEO Overview"}
                {seoOptimizeDetailsStep === 2 && "Optimization System"}
                {seoOptimizeDetailsStep === 3 && "AI Recommendations"}
              </div>
              <div className="text-gray-600 text-sm">Step {seoOptimizeDetailsStep} of 3</div>
            </div>
          </div>

          {/* Step 1: SEO Overview */}
          {seoOptimizeDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">SEO Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced SEO optimization platform providing comprehensive search engine analysis, 
                  keyword enhancement, and intelligent content optimization with real-time 
                  SEO processing and sophisticated editorial search optimization for maximum visibility and impact.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Target className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">89,234</h4>
                    <p className="text-gray-600 text-sm">SEO Analyses Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Search className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">94.3%</h4>
                    <p className="text-gray-600 text-sm">Optimization Success</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Clock className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">2.1s</h4>
                    <p className="text-gray-600 text-sm">Analysis Time</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">342K</h4>
                    <p className="text-gray-600 text-sm">Keywords Optimized</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setSeoOptimizeDetailsStep(2)}
                >
                  View Optimization System
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Optimization System */}
          {seoOptimizeDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced SEO Optimization System</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated SEO optimization capabilities featuring intelligent keyword analysis, 
                  comprehensive search engine optimization, professional content enhancement, and advanced 
                  editorial SEO system with real-time search processing and sophisticated optimization intelligence.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial SEO with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced SEO capabilities with 94.3% optimization success and professional-grade search analysis.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">89K+ Analyses Daily</Badge>
                    <Badge className="bg-green-600 text-white">94.3% Success</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Target className="w-4 h-4 mr-2" />
                    Optimize SEO
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setSeoOptimizeDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setSeoOptimizeDetailsStep(3)}
                >
                  View AI Recommendations
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: AI Recommendations */}
          {seoOptimizeDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered SEO Recommendations</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent SEO recommendations and actionable insights powered by advanced AI analysis to optimize 
                  your editorial search visibility, enhance keyword performance, and maximize content discoverability with 
                  personalized SEO suggestions and professional guidance for seamless optimization excellence.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Target className="h-6 w-6 text-blue-600" />
                      Smart SEO Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent SEO optimization recommendations based on comprehensive search analysis, 
                      keyword assessment, and professional editorial SEO standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Keywords</Badge>
                          <span className="text-black font-semibold text-sm">Search Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Optimize 31 SEO elements to improve search ranking and visibility by 92%.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">Content</Badge>
                          <span className="text-black font-semibold text-sm">Meta Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Apply 18 meta improvements to boost search engine optimization and content discovery.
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
                      SEO Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced SEO performance optimization recommendations to enhance search visibility, 
                      keyword improvements, and overall editorial search engine quality metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">SEO Score</h5>
                          <p className="text-gray-600 text-xs">Target: 95%+ SEO score</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">86.7%</div>
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Improvable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Search Visibility</h5>
                          <p className="text-gray-600 text-xs">Optimize for ranking</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">9.4/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 text-white">
                      <Target className="h-4 w-4 mr-2" />
                      Apply All SEO Optimizations
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial SEO with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced SEO capabilities with 94.3% optimization success and professional-grade search analysis.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">89K+ Analyses Daily</Badge>
                    <Badge className="bg-green-600 text-white">94.3% Success</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Target className="w-4 h-4 mr-2" />
                    Optimize SEO
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setSeoOptimizeDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowSeoOptimizeDetails(false)}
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

    {/* Tone Adjust Details Modal */}
    {showToneAdjustDetails && (
      <Dialog open={showToneAdjustDetails} onOpenChange={setShowToneAdjustDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Type className="h-8 w-8 text-black" />
              Tone Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced tone adjustment platform with comprehensive writing style analysis, voice optimization, and intelligent tone enhancement for maximum editorial personality
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                toneAdjustDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                toneAdjustDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                toneAdjustDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                3
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {toneAdjustDetailsStep === 1 && "Tone Overview"}
                {toneAdjustDetailsStep === 2 && "Adjustment System"}
                {toneAdjustDetailsStep === 3 && "AI Recommendations"}
              </div>
              <div className="text-gray-600 text-sm">Step {toneAdjustDetailsStep} of 3</div>
            </div>
          </div>

          {/* Step 1: Tone Overview */}
          {toneAdjustDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Tone Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced tone adjustment platform providing comprehensive writing style analysis, 
                  voice optimization, and intelligent tone enhancement with real-time 
                  language processing and sophisticated editorial tone improvement for maximum personality and impact.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Type className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">127,563</h4>
                    <p className="text-gray-600 text-sm">Tone Adjustments Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">96.1%</h4>
                    <p className="text-gray-600 text-sm">Style Accuracy</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Clock className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">1.4s</h4>
                    <p className="text-gray-600 text-sm">Processing Time</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Sparkles className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">584K</h4>
                    <p className="text-gray-600 text-sm">Tones Enhanced</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setToneAdjustDetailsStep(2)}
                >
                  View Adjustment System
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Adjustment System */}
          {toneAdjustDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced Tone Adjustment System</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated tone adjustment capabilities featuring intelligent writing style analysis, 
                  comprehensive voice optimization, professional personality enhancement, and advanced 
                  editorial tone system with real-time style processing and sophisticated writing intelligence.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Tone with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced tone capabilities with 96.1% style accuracy and professional-grade writing analysis.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">127K+ Adjustments Daily</Badge>
                    <Badge className="bg-green-600 text-white">96.1% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Type className="w-4 h-4 mr-2" />
                    Adjust Tone
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setToneAdjustDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setToneAdjustDetailsStep(3)}
                >
                  View AI Recommendations
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: AI Recommendations */}
          {toneAdjustDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Tone Recommendations</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent tone recommendations and actionable insights powered by advanced AI analysis to optimize 
                  your editorial writing voice, enhance personality quality, and maximize style effectiveness with 
                  personalized tone suggestions and professional guidance for seamless voice optimization.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Type className="h-6 w-6 text-blue-600" />
                      Smart Tone Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent tone optimization recommendations based on comprehensive style analysis, 
                      voice assessment, and professional editorial tone standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Voice</Badge>
                          <span className="text-black font-semibold text-sm">Style Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Adjust 19 tone elements to improve writing personality and professional voice by 94%.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">Mood</Badge>
                          <span className="text-black font-semibold text-sm">Personality Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Apply 12 personality improvements to boost editorial tone and writing engagement.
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
                      Tone Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced tone performance optimization recommendations to enhance writing style, 
                      voice improvements, and overall editorial tone quality metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Voice Score</h5>
                          <p className="text-gray-600 text-xs">Target: 95%+ tone score</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">91.7%</div>
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Improvable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Style Quality</h5>
                          <p className="text-gray-600 text-xs">Optimize for personality</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">8.9/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 text-white">
                      <Type className="h-4 w-4 mr-2" />
                      Apply All Tone Optimizations
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Tone with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced tone capabilities with 96.1% style accuracy and professional-grade writing analysis.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">127K+ Adjustments Daily</Badge>
                    <Badge className="bg-green-600 text-white">96.1% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Type className="w-4 h-4 mr-2" />
                    Adjust Tone
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setToneAdjustDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowToneAdjustDetails(false)}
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

    {/* Preview Details Modal */}
    {showPreviewDetails && (
      <Dialog open={showPreviewDetails} onOpenChange={setShowPreviewDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Eye className="h-8 w-8 text-black" />
              Preview Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced preview generation platform with comprehensive content visualization, rendering optimization, and intelligent preview enhancement for maximum editorial presentation
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                previewDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                previewDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                previewDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                3
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {previewDetailsStep === 1 && "Preview Overview"}
                {previewDetailsStep === 2 && "Rendering System"}
                {previewDetailsStep === 3 && "AI Recommendations"}
              </div>
              <div className="text-gray-600 text-sm">Step {previewDetailsStep} of 3</div>
            </div>
          </div>

          {/* Step 1: Preview Overview */}
          {previewDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Preview Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced preview generation platform providing comprehensive content visualization, 
                  rendering optimization, and intelligent preview enhancement with real-time 
                  content processing and sophisticated editorial preview improvement for maximum presentation and impact.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Eye className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">234,891</h4>
                    <p className="text-gray-600 text-sm">Previews Generated Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">97.8%</h4>
                    <p className="text-gray-600 text-sm">Rendering Accuracy</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Clock className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">0.8s</h4>
                    <p className="text-gray-600 text-sm">Generation Time</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Monitor className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">892K</h4>
                    <p className="text-gray-600 text-sm">Articles Previewed</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setPreviewDetailsStep(2)}
                >
                  View Rendering System
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Rendering System */}
          {previewDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced Preview Rendering System</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated preview rendering capabilities featuring intelligent content visualization, 
                  comprehensive layout optimization, professional presentation enhancement, and advanced 
                  editorial preview system with real-time rendering processing and sophisticated visualization intelligence.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Preview with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced preview capabilities with 97.8% rendering accuracy and professional-grade visualization analysis.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">234K+ Previews Daily</Badge>
                    <Badge className="bg-green-600 text-white">97.8% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Eye className="w-4 h-4 mr-2" />
                    Generate Preview
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setPreviewDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setPreviewDetailsStep(3)}
                >
                  View AI Recommendations
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: AI Recommendations */}
          {previewDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Preview Recommendations</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent preview recommendations and actionable insights powered by advanced AI analysis to optimize 
                  your editorial content visualization, enhance presentation quality, and maximize preview effectiveness with 
                  personalized rendering suggestions and professional guidance for seamless visualization excellence.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Eye className="h-6 w-6 text-blue-600" />
                      Smart Preview Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent preview optimization recommendations based on comprehensive visualization analysis, 
                      content assessment, and professional editorial preview standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Layout</Badge>
                          <span className="text-black font-semibold text-sm">Visual Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Optimize 27 preview elements to improve visual clarity and presentation quality by 96%.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">Format</Badge>
                          <span className="text-black font-semibold text-sm">Rendering Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Apply 15 formatting improvements to boost preview quality and visual engagement.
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
                      Preview Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced preview performance optimization recommendations to enhance visualization quality, 
                      rendering improvements, and overall editorial preview presentation metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Preview Score</h5>
                          <p className="text-gray-600 text-xs">Target: 95%+ preview score</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">93.2%</div>
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Improvable</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Visual Quality</h5>
                          <p className="text-gray-600 text-xs">Optimize for presentation</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">9.6/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 text-white">
                      <Eye className="h-4 w-4 mr-2" />
                      Apply All Preview Optimizations
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Preview with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced preview capabilities with 97.8% rendering accuracy and professional-grade visualization analysis.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">234K+ Previews Daily</Badge>
                    <Badge className="bg-green-600 text-white">97.8% Accuracy</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Eye className="w-4 h-4 mr-2" />
                    Generate Preview
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setPreviewDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowPreviewDetails(false)}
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

    {/* Save Details Modal */}
    {showSaveDetails && (
      <Dialog open={showSaveDetails} onOpenChange={setShowSaveDetails}>
        <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-black text-2xl">
              <Save className="h-8 w-8 text-black" />
              Save Intelligence - Details
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-lg">
              Advanced save management platform with comprehensive content preservation, version control, and intelligent backup enhancement for maximum editorial security
            </DialogDescription>
          </DialogHeader>

          {/* Step Navigation */}
          <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                saveDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                1
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                saveDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                2
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                saveDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
              }`}>
                3
              </div>
            </div>
            <div className="text-right">
              <div className="text-black font-semibold">
                {saveDetailsStep === 1 && "Save Overview"}
                {saveDetailsStep === 2 && "Management System"}
                {saveDetailsStep === 3 && "AI Recommendations"}
              </div>
              <div className="text-gray-600 text-sm">Step {saveDetailsStep} of 3</div>
            </div>
          </div>

          {/* Step 1: Save Overview */}
          {saveDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Save Intelligence</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Advanced save management platform providing comprehensive content preservation, 
                  version control, and intelligent backup enhancement with real-time 
                  save processing and sophisticated editorial storage improvement for maximum security and impact.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Save className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">456,723</h4>
                    <p className="text-gray-600 text-sm">Articles Saved Daily</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">99.9%</h4>
                    <p className="text-gray-600 text-sm">Save Success Rate</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Clock className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">0.3s</h4>
                    <p className="text-gray-600 text-sm">Save Time</p>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-6 text-center">
                    <Database className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h4 className="font-bold text-black text-lg mb-2">2.4TB</h4>
                    <p className="text-gray-600 text-sm">Content Stored</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end">
                <Button 
                  className="bg-black text-white"
                  onClick={() => setSaveDetailsStep(2)}
                >
                  View Management System
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Management System */}
          {saveDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">Advanced Save Management System</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Sophisticated save management capabilities featuring intelligent content preservation, 
                  comprehensive version control, professional backup enhancement, and advanced 
                  editorial save system with real-time storage processing and sophisticated backup intelligence.
                </p>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Save with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced save capabilities with 99.9% success rate and professional-grade storage analysis.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">456K+ Saves Daily</Badge>
                    <Badge className="bg-green-600 text-white">99.9% Success</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Save className="w-4 h-4 mr-2" />
                    Save Content
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setSaveDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white"
                  onClick={() => setSaveDetailsStep(3)}
                >
                  View AI Recommendations
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: AI Recommendations */}
          {saveDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Save Recommendations</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                  Intelligent save recommendations and actionable insights powered by advanced AI analysis to optimize 
                  your editorial content preservation, enhance backup quality, and maximize storage effectiveness with 
                  personalized save suggestions and professional guidance for seamless storage excellence.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Save className="h-6 w-6 text-blue-600" />
                      Smart Save Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Intelligent save optimization recommendations based on comprehensive storage analysis, 
                      content assessment, and professional editorial save standards.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-700 text-xs">Storage</Badge>
                          <span className="text-black font-semibold text-sm">Backup Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Optimize 22 save elements to improve storage security and backup quality by 98%.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Button size="sm" className="bg-blue-600 text-white text-xs">Apply All</Button>
                          <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Review</Button>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">Version</Badge>
                          <span className="text-black font-semibold text-sm">Control Enhancement</span>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Apply 16 version improvements to boost save management and content preservation.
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
                      Save Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">
                      Advanced save performance optimization recommendations to enhance storage quality, 
                      backup improvements, and overall editorial save security metrics.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Save Score</h5>
                          <p className="text-gray-600 text-xs">Target: 95%+ save score</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">97.5%</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h5 className="text-black font-semibold text-sm">Storage Quality</h5>
                          <p className="text-gray-600 text-xs">Optimize for security</p>
                        </div>
                        <div className="text-right">
                          <div className="text-black font-bold text-sm">9.8/10</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-green-600 text-white">
                      <Save className="h-4 w-4 mr-2" />
                      Apply All Save Optimizations
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-black text-white rounded-lg p-6">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Ready to Transform Your Editorial Save with AI Intelligence?
                </h4>
                <p className="text-gray-300 mb-4">
                  Access advanced save capabilities with 99.9% success rate and professional-grade storage analysis.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className="bg-blue-600 text-white">456K+ Saves Daily</Badge>
                    <Badge className="bg-green-600 text-white">99.9% Success</Badge>
                  </div>
                  <Button className="bg-white text-black hover:bg-gray-100">
                    <Save className="w-4 h-4 mr-2" />
                    Save Content
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setSaveDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setShowSaveDetails(false)}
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
    </div>
  );
}

export default FashionNewsEditorialWhite;
