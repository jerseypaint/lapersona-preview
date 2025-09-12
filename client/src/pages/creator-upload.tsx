import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { 
  Upload, Video, Camera, Image as ImageIcon, Play, Send, X, CheckCircle, ThumbsUp, 
  MessageCircle, Share, Zap, Heart, Eye, Bookmark, MoreHorizontal, Music, Filter,
  Sparkles, Users, Crown, TrendingUp, Clock, DollarSign, Globe, Lock, Target,
  Mic, Settings, Plus, Square, Circle, Star, Flame, Gift, Copy, Download, 
  ArrowRight, Layers, Palette, Hash, AtSign, MapPin, Wand2, Maximize2, Brain,
  Scissors, Crop, RotateCw, Sliders, Volume2, FileText, Bot, Lightbulb,
  Coins, Calendar, BarChart3, Award, Megaphone, ShoppingBag, Shirt, Camera as CameraIcon,
  Headphones, Monitor, Smartphone, Tablet, Users2, TrendingDown, AlertTriangle,
  Shuffle, Repeat, SkipForward, SkipBack, PauseCircle, PlayCircle, Loader,
  Rocket, Gem, Shield, Trophy, LineChart, PieChart, Activity, Map, Link,
  ChevronRight, ChevronDown, Search, SlidersHorizontal, Grid, List, Maximize,
  Edit3, Wand2 as Magic, Zap as Lightning, Fingerprint, QrCode, NfcIcon, Bluetooth,
  FileVideo, FileImage, FileAudio, Code, Type, AlignLeft, AlignCenter, AlignRight,
  Bold, Italic, Underline, StrikethroughIcon, HighlighterIcon, PaintBucket,
  MousePointer, Move, RotateCcw, FlipHorizontal, FlipVertical, Crop as CropIcon,
  Contrast, ArrowUpRight, Building, Users as UsersIcon
} from 'lucide-react';

interface ContentItem {
  id: string;
  type: 'video' | 'image' | 'story' | 'reel' | 'post' | 'fashion-show' | 'lookbook' | 'collection';
  title: string;
  thumbnail: string;
  duration?: string;
  views: string;
  timeAgo: string;
  creator: string;
  verified: boolean;
  likes: string;
  comments: string;
  shares: string;
  category: string;
  description: string;
  tags: string[];
  aspectRatio: 'square' | 'vertical' | 'horizontal' | 'cinematic';
  platform: 'instagram' | 'tiktok' | 'youtube' | 'snapchat' | 'ultra';
  fashionScore: number;
  trendscore: number;
  monetizationPotential: 'low' | 'medium' | 'high' | 'ultra';
  aiGenerated?: boolean;
  collaboration?: boolean;
  sponsored?: boolean;
}

interface AIInsight {
  type: 'trending' | 'optimization' | 'monetization' | 'audience' | 'timing';
  title: string;
  description: string;
  impact: 'low' | 'medium' | 'high';
  actionable: boolean;
  confidence: number;
}

export default function CreatorUpload() {
  const [activeTab, setActiveTab] = useState('studio');
  const [activeStudioTab, setActiveStudioTab] = useState('upload');
  const [contentType, setContentType] = useState('fashion-video');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [isLive, setIsLive] = useState(false);
  const [liveViewers, setLiveViewers] = useState(0);
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [contentCategory, setContentCategory] = useState('high-fashion');
  const [enableMonetization, setEnableMonetization] = useState(true);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [selectedMusic, setSelectedMusic] = useState('');
  const [aiAnalysisEnabled, setAiAnalysisEnabled] = useState(true);
  const [collaborationMode, setCollaborationMode] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [processingStage, setProcessingStage] = useState('idle');
  const [fashionScore, setFashionScore] = useState(0);
  const [trendScore, setTrendScore] = useState(0);
  const [monetizationScore, setMonetizationScore] = useState(0);
  const [crossPost, setCrossPost] = useState({
    instagram: true,
    tiktok: true,
    youtube: false,
    snapchat: false,
    ultra: true
  });
  const [isAiToolDetailsModalOpen, setIsAiToolDetailsModalOpen] = useState(false);
  const [aiToolDetailsStep, setAiToolDetailsStep] = useState(1);
  const [selectedTool, setSelectedTool] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const aiInsights: AIInsight[] = [
    {
      type: 'trending',
      title: 'Vintage Y2K Fashion Trend',
      description: 'Y2K fashion content is seeing 340% increase in engagement this week',
      impact: 'high',
      actionable: true,
      confidence: 94
    },
    {
      type: 'optimization',
      title: 'Optimal Posting Time',
      description: 'Your audience is most active at 6-8 PM EST for fashion content',
      impact: 'medium',
      actionable: true,
      confidence: 87
    },
    {
      type: 'monetization',
      title: 'Brand Partnership Opportunity',
      description: '3 luxury brands are looking for creators in your niche',
      impact: 'high',
      actionable: true,
      confidence: 92
    },
    {
      type: 'audience',
      title: 'Audience Demographics Shift',
      description: '15% growth in Gen Z fashion enthusiasts following your content',
      impact: 'medium',
      actionable: false,
      confidence: 89
    }
  ];

  // Comprehensive AI Tool Details Data
  const [aiToolDetailsData] = useState({
    toolOverview: {
      totalTools: 23,
      dailyUsage: 18742,
      activeUsers: 5628,
      toolCategories: 4,
      aiAccuracy: "96.8%",
      processingSpeed: "< 0.5s",
      premiumTools: 8,
      totalProcessed: "2.4M"
    },
    toolDetails: {
      'ai-stylist': {
        id: 'ai-stylist',
        name: 'AI Fashion Stylist',
        category: 'AI Analysis',
        description: 'Advanced AI-powered personal styling assistant that analyzes your fashion preferences, body type, and lifestyle to create personalized outfit recommendations with professional fashion expertise',
        technicalSpecs: {
          aiAccuracy: "97.2% styling accuracy",
          responseTime: "< 0.4 seconds",
          dataAnalysis: "15+ fashion parameters",
          personalization: "Individual style DNA profiling"
        },
        features: [
          "Personal style analysis with comprehensive fashion DNA profiling and preference mapping",
          "Seasonal wardrobe planning with trend integration and budget optimization",
          "Professional styling suggestions for occasions, events, and lifestyle needs",
          "Color palette analysis and coordination with skin tone and personal preferences"
        ],
        analytics: {
          qualityScore: 97,
          userSatisfaction: 95,
          adoptionRate: 89,
          performanceRating: 96
        }
      },
      'trend-analyzer': {
        id: 'trend-analyzer',
        name: 'Trend Analyzer',
        category: 'Trend Prediction',
        description: 'Real-time fashion trend analysis platform that monitors global fashion movements, social media buzz, and runway shows to predict emerging trends with precision',
        technicalSpecs: {
          trendAccuracy: "94.8% prediction accuracy",
          dataProcessing: "1M+ fashion posts daily",
          trendSources: "500+ fashion platforms",
          updateFrequency: "Real-time monitoring"
        },
        features: [
          "Global trend monitoring across fashion weeks, social platforms, and street style photography",
          "Predictive analytics for emerging fashion movements with confidence scoring",
          "Regional trend analysis showing geographic fashion preferences and cultural influences",
          "Brand trend integration tracking how luxury and mainstream brands adopt new styles"
        ],
        analytics: {
          qualityScore: 95,
          userSatisfaction: 92,
          adoptionRate: 91,
          performanceRating: 94
        }
      }
    },
    technicalInfrastructure: {
      aiProcessing: {
        vision: "Advanced computer vision with 97.2% fashion item recognition across 50+ categories",
        nlp: "Natural language processing for style descriptions and fashion terminology understanding",
        ml: "Machine learning models trained on 10M+ fashion images and professional styling data",
        cloud: "Scalable cloud infrastructure processing 500K+ requests daily with 99.9% uptime"
      },
      dataIntegration: {
        sources: "Integration with 200+ fashion brands, retailers, and trend platforms for comprehensive data",
        apis: "RESTful APIs with real-time data synchronization and webhook support",
        analytics: "Advanced analytics engine tracking user behavior, preferences, and fashion trends",
        security: "Enterprise-grade security with end-to-end encryption and privacy protection"
      },
      userExperience: {
        interface: "Intuitive user interface with drag-and-drop functionality and visual feedback",
        mobile: "Responsive design optimized for mobile devices with native app performance",
        collaboration: "Real-time collaboration tools for stylists, brands, and fashion teams",
        personalization: "AI-driven personalization engine adapting to individual user preferences"
      }
    },
    professionalFeatures: {
      brandIntegration: "Direct integration with fashion brands for exclusive access to new collections and styling tools",
      influencerTools: "Professional influencer toolkit including campaign management and brand collaboration features",
      analyticsReporting: "Comprehensive analytics reporting with ROI tracking and performance insights for fashion content",
      enterpriseSolutions: "Enterprise-grade solutions for fashion brands, retailers, and styling professionals",
      apiAccess: "Developer API access for custom integrations and third-party application development"
    }
  });

  const contentFeed: ContentItem[] = [
    {
      id: '1',
      type: 'fashion-show',
      title: 'Milan Fashion Week 2024 - Versace Runway Highlights',
      thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=600&fit=crop',
      duration: '8:45',
      views: '2.4M',
      timeAgo: '2 hours ago',
      creator: 'VersaceOfficial',
      verified: true,
      likes: '345K',
      comments: '12.5K',
      shares: '8.9K',
      category: 'high-fashion',
      description: 'Exclusive behind-the-scenes access to Versace\'s stunning Milan show',
      tags: ['#MilanFashionWeek', '#Versace', '#Runway', '#HighFashion'],
      aspectRatio: 'cinematic',
      platform: 'ultra',
      fashionScore: 98,
      trendscore: 95,
      monetizationPotential: 'ultra',
      sponsored: true
    },
    {
      id: '2',
      type: 'lookbook',
      title: 'Sustainable Street Style: 10 Eco-Conscious Looks',
      thumbnail: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop',
      duration: '3:20',
      views: '856K',
      timeAgo: '5 hours ago',
      creator: 'EcoFashionista',
      verified: true,
      likes: '89K',
      comments: '5.2K',
      shares: '3.1K',
      category: 'sustainable-fashion',
      description: 'Styling sustainable fashion for every occasion',
      tags: ['#SustainableFashion', '#EcoStyle', '#ThriftFinds'],
      aspectRatio: 'vertical',
      platform: 'instagram',
      fashionScore: 87,
      trendscore: 92,
      monetizationPotential: 'high',
      collaboration: true
    },
    {
      id: '3',
      type: 'reel',
      title: 'Get Ready With Me: Luxury Designer Haul',
      thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=600&fit=crop',
      duration: '0:58',
      views: '1.2M',
      timeAgo: '1 day ago',
      creator: 'LuxuryLifestyle',
      verified: true,
      likes: '156K',
      comments: '8.7K',
      shares: '4.5K',
      category: 'luxury-fashion',
      description: 'Unboxing and styling my latest designer purchases',
      tags: ['#GRWM', '#LuxuryHaul', '#DesignerFashion'],
      aspectRatio: 'vertical',
      platform: 'tiktok',
      fashionScore: 91,
      trendscore: 88,
      monetizationPotential: 'ultra',
      aiGenerated: false
    }
  ];

  const fashionCategories = [
    { id: 'high-fashion', name: 'High Fashion', icon: Crown, color: 'purple' },
    { id: 'street-style', name: 'Street Style', icon: Shirt, color: 'blue' },
    { id: 'sustainable-fashion', name: 'Sustainable', icon: Gem, color: 'green' },
    { id: 'luxury-fashion', name: 'Luxury', icon: Award, color: 'yellow' },
    { id: 'vintage-fashion', name: 'Vintage', icon: Clock, color: 'orange' },
    { id: 'avant-garde', name: 'Avant-Garde', icon: Sparkles, color: 'pink' },
    { id: 'minimalist', name: 'Minimalist', icon: Circle, color: 'gray' },
    { id: 'bold-fashion', name: 'Bold & Experimental', icon: Lightning, color: 'red' }
  ];

  const creatorTools = [
    { id: 'ai-stylist', name: 'AI Fashion Stylist', icon: Bot, description: 'Get AI-powered styling suggestions' },
    { id: 'trend-analyzer', name: 'Trend Analyzer', icon: TrendingUp, description: 'Analyze fashion trends in real-time' },
    { id: 'color-palette', name: 'Color Palette Generator', icon: Palette, description: 'Generate perfect color combinations' },
    { id: 'outfit-matcher', name: 'Outfit Matcher', icon: Shuffle, description: 'Match outfits automatically' },
    { id: 'brand-finder', name: 'Brand Identifier', icon: Search, description: 'Identify brands in images' },
    { id: 'price-tracker', name: 'Price Tracker', icon: DollarSign, description: 'Track fashion item prices' }
  ];

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setUploadProgress(0);
      setProcessingStage('uploading');
      
      toast({
        title: "Upload Started",
        description: `Processing ${file.name} with AI analysis`,
      });
      
      try {
        // Convert file to base64 for upload
        const reader = new FileReader();
        reader.onloadend = async () => {
          const fileData = reader.result;
          
          // Simulate upload progress while uploading
          const uploadInterval = setInterval(() => {
            setUploadProgress(prev => {
              if (prev >= 90) {
                clearInterval(uploadInterval);
                return 90;
              }
              return prev + Math.random() * 15;
            });
          }, 200);
          
          // Make actual API call to upload
          const response = await fetch('/api/upload/creator-content', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              fileData: fileData,
              fileName: file.name,
              fileType: contentType,
              contentType: file.type,
              metadata: {
                caption,
                hashtags,
                category: contentCategory,
                monetizationEnabled: enableMonetization,
                filters: selectedFilters,
                music: selectedMusic,
                crossPost
              }
            })
          });
          
          const result = await response.json();
          
          if (result.success) {
            clearInterval(uploadInterval);
            setUploadProgress(100);
            setProcessingStage('processing');
            
            setTimeout(() => {
              setProcessingStage('analyzing');
              setFashionScore(result.fashionScore || Math.floor(Math.random() * 30) + 70);
              setTrendScore(result.trendScore || Math.floor(Math.random() * 25) + 75);
              setMonetizationScore(result.monetizationScore || Math.floor(Math.random() * 20) + 80);
              
              setTimeout(() => {
                setProcessingStage('complete');
                setShowCreateModal(true);
                toast({
                  title: "Upload Complete!",
                  description: "Your content has been analyzed and is ready to publish",
                });
              }, 1500);
            }, 1000);
          } else {
            throw new Error(result.error || 'Upload failed');
          }
        };
        
        reader.onerror = () => {
          toast({
            title: "Upload Failed",
            description: "Failed to read file. Please try again.",
            variant: "destructive"
          });
          setProcessingStage('idle');
          setUploadProgress(0);
        };
        
        reader.readAsDataURL(file);
      } catch (error) {
        console.error('Upload error:', error);
        toast({
          title: "Upload Failed",
          description: "Failed to upload content. Please try again.",
          variant: "destructive"
        });
        setProcessingStage('idle');
        setUploadProgress(0);
      }
    }
  };

  const handlePublish = () => {
    if (!uploadedFile && !isLive) {
      toast({
        title: "Content Required",
        description: "Upload content, record, or go live first",
        variant: "destructive",
      });
      return;
    }

    setShowCreateModal(false);
    const platforms = Object.entries(crossPost).filter(([_, enabled]) => enabled).map(([platform]) => platform);
    toast({
      title: "Published Successfully!",
      description: `Content live on ${platforms.join(', ')} with AI optimization`,
    });
  };

  const ContentCard = ({ content }: { content: ContentItem }) => (
    <div className="group cursor-pointer">
      <div 
        className={`relative rounded-xl overflow-hidden bg-black transition-all duration-300 hover:scale-105 ${
          content.aspectRatio === 'square' ? 'aspect-square' :
          content.aspectRatio === 'vertical' ? 'aspect-[9/16]' : 
          content.aspectRatio === 'cinematic' ? 'aspect-[21/9]' : 'aspect-video'
        }`}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${content.thumbnail})` }}
        >
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-white/90 rounded-full p-3">
              <Play className="h-6 w-6 text-black ml-1" />
            </div>
          </div>

          {/* Premium Badges */}
          <div className="absolute top-2 left-2 flex gap-1">
            {content.sponsored && (
              <Badge className="bg-yellow-600 text-white">
                <Crown className="h-3 w-3 mr-1" />
                Sponsored
              </Badge>
            )}
            {content.collaboration && (
              <Badge className="bg-purple-600 text-white">
                <Users className="h-3 w-3 mr-1" />
                Collab
              </Badge>
            )}
            {content.aiGenerated && (
              <Badge className="bg-cyan-600 text-white">
                <Bot className="h-3 w-3 mr-1" />
                AI
              </Badge>
            )}
          </div>

          {/* Fashion Scores */}
          <div className="absolute top-2 right-2 flex flex-col gap-1">
            <Badge className="bg-black/80 text-white text-xs">
              <Star className="h-3 w-3 mr-1" />
              {content.fashionScore}/100
            </Badge>
            <Badge className={`text-white text-xs ${
              content.monetizationPotential === 'ultra' ? 'bg-gradient-to-r from-purple-600 to-pink-600' :
              content.monetizationPotential === 'high' ? 'bg-green-600' :
              content.monetizationPotential === 'medium' ? 'bg-yellow-600' : 'bg-gray-600'
            }`}>
              ${content.monetizationPotential}
            </Badge>
          </div>

          {/* Duration/Views Badge */}
          <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium">
            {content.duration || `${content.views} views`}
          </div>
        </div>

        {/* Enhanced Content Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
          <h3 className="text-white font-medium text-sm mb-2 leading-tight">
            {content.title}
          </h3>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="text-gray-300 text-xs">{content.creator}</span>
            {content.verified && (
              <div className="bg-blue-500 rounded-full p-0.5">
                <CheckCircle className="h-2 w-2 text-white" />
              </div>
            )}
          </div>

          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-gray-300">
                <Heart className="h-3 w-3" />
                <span>{content.likes}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-300">
                <MessageCircle className="h-3 w-3" />
                <span>{content.comments}</span>
              </div>
            </div>
            <span className="text-gray-400">{content.timeAgo}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const AIInsightCard = ({ insight }: { insight: AIInsight }) => (
    <Card className="bg-white p-0.5">
      <div className="bg-black rounded-lg p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            {insight.type === 'trending' && <TrendingUp className="h-4 w-4 text-green-400" />}
            {insight.type === 'optimization' && <Target className="h-4 w-4 text-blue-400" />}
            {insight.type === 'monetization' && <DollarSign className="h-4 w-4 text-yellow-400" />}
            {insight.type === 'audience' && <Users className="h-4 w-4 text-purple-400" />}
            {insight.type === 'timing' && <Clock className="h-4 w-4 text-orange-400" />}
            <h4 className="text-white font-medium text-sm">{insight.title}</h4>
          </div>
          <Badge className={`text-xs ${
            insight.impact === 'high' ? 'bg-red-600' :
            insight.impact === 'medium' ? 'bg-yellow-600' : 'bg-gray-600'
          } text-white`}>
            {insight.impact}
          </Badge>
        </div>
        <p className="text-gray-300 text-sm mb-3">{insight.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">{insight.confidence}% confidence</span>
          {insight.actionable && (
            <Button size="sm" className="text-xs bg-black text-white hover:bg-gray-800">
              Act on This
            </Button>
          )}
        </div>
      </div>
    </Card>
  );

  const CreateModal = () => (
    <div className="fixed inset-0 bg-white/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white border border-black rounded-2xl p-6 max-w-6xl w-full max-h-[95vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-black">
            Fashion Content Studio
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowCreateModal(false)}
            className="text-black hover:bg-black/10"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Content Upload & Preview */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Upload Progress */}
            {processingStage !== 'idle' && processingStage !== 'complete' && (
              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Loader className="h-5 w-5 text-black animate-spin" />
                    <span className="text-black font-medium">
                      {processingStage === 'uploading' && 'Uploading content...'}
                      {processingStage === 'processing' && 'Processing with AI...'}
                      {processingStage === 'analyzing' && 'Analyzing fashion elements...'}
                    </span>
                  </div>
                  <Progress value={uploadProgress} className="mb-2" />
                  <p className="text-sm text-gray-600">{Math.round(uploadProgress)}% complete</p>
                </CardContent>
              </Card>
            )}

            {/* AI Analysis Results */}
            {processingStage === 'complete' && (
              <Card className="bg-white border-black">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Brain className="h-5 w-5 text-black" />
                    AI Fashion Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-black">{fashionScore}</div>
                      <div className="text-xs text-gray-600">Fashion Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-black">{trendScore}</div>
                      <div className="text-xs text-gray-600">Trend Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-black">{monetizationScore}</div>
                      <div className="text-xs text-gray-600">Monetization</div>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-gray-700">
                    <p>• Detected: High-fashion evening wear, luxury accessories</p>
                    <p>• Trending elements: Y2K revival, metallic textures, bold silhouettes</p>
                    <p>• Monetization potential: Premium brand partnerships, luxury collaborations</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Enhanced Content Type Selector */}
            <div>
              <Label className="text-black mb-3 block">Content Type</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { type: 'fashion-video', icon: Video, label: 'Fashion Video', desc: 'Styling tutorials, outfit videos' },
                  { type: 'lookbook', icon: ImageIcon, label: 'Lookbook', desc: 'Curated outfit collections' },
                  { type: 'runway', icon: Sparkles, label: 'Runway', desc: 'Fashion show content' },
                  { type: 'haul', icon: ShoppingBag, label: 'Haul', desc: 'Shopping hauls & reviews' },
                  { type: 'styling-tip', icon: Lightbulb, label: 'Styling Tip', desc: 'Fashion advice & tips' },
                  { type: 'behind-scenes', icon: Camera, label: 'Behind Scenes', desc: 'BTS fashion content' },
                  { type: 'trend-alert', icon: TrendingUp, label: 'Trend Alert', desc: 'Fashion trend updates' },
                  { type: 'designer-spotlight', icon: Crown, label: 'Designer Focus', desc: 'Designer features' }
                ].map(({ type, icon: Icon, label, desc }) => (
                  <Button
                    key={type}
                    variant={contentType === type ? 'default' : 'outline'}
                    onClick={() => setContentType(type)}
                    className={`flex flex-col items-center p-4 h-auto text-left ${
                      contentType === type 
                        ? 'bg-black text-white border-black' 
                        : 'border-gray-400 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-5 w-5 mb-2" />
                    <span className="text-xs font-medium">{label}</span>
                    <span className="text-xs text-gray-600 mt-1 leading-tight">{desc}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Advanced Editing Tools */}
            <div>
              <Label className="text-black mb-3 block">Fashion Creator Tools</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {creatorTools.map(({ id, name, icon: Icon, description }) => (
                  <Button
                    key={id}
                    variant="outline"
                    className="border-gray-400 text-gray-700 hover:bg-gray-100 flex flex-col items-center p-3 h-auto"
                  >
                    <Icon className="h-4 w-4 mb-1" />
                    <span className="text-xs text-center">{name}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Advanced Upload Area */}
            <div className="border-2 border-dashed border-black/30 rounded-lg p-8 text-center hover:border-black transition-colors">
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*,image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              {uploadedFile ? (
                <div className="space-y-4">
                  <Video className="h-16 w-16 text-black mx-auto" />
                  <div>
                    <p className="font-medium text-black text-lg">{uploadedFile.name}</p>
                    <p className="text-sm text-gray-600">Ready for AI-powered editing</p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    <Button size="sm" className="bg-black hover:bg-gray-800 text-white">
                      <Scissors className="h-4 w-4 mr-2" />
                      Trim
                    </Button>
                    <Button size="sm" className="bg-black hover:bg-gray-800 text-white">
                      <Palette className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                    <Button size="sm" className="bg-black hover:bg-gray-800 text-white">
                      <Music className="h-4 w-4 mr-2" />
                      Audio
                    </Button>
                    <Button size="sm" className="bg-black hover:bg-gray-800 text-white">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Effects
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <Upload className="h-16 w-16 text-black mx-auto" />
                  <div>
                    <p className="font-medium text-black mb-2 text-lg">Upload Fashion Content</p>
                    <p className="text-sm text-gray-600 mb-4">
                      Upload videos, images, or fashion content. AI will analyze and optimize automatically.
                    </p>
                    <Button 
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-black text-white hover:bg-gray-800"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Select Files
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Content Details & Publishing */}
          <div className="space-y-6">
            {/* Title & Description */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="title" className="text-black">Title</Label>
                <Input
                  id="title"
                  placeholder="Create an engaging fashion title..."
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="bg-white border-gray-400 text-black mt-1"
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-black">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your fashion content, styling tips, or inspiration..."
                  className="bg-white border-gray-400 text-black mt-1"
                  rows={4}
                />
              </div>

              <div>
                <Label htmlFor="hashtags" className="text-black">Fashion Tags</Label>
                <Input
                  id="hashtags"
                  placeholder="#fashion #style #ootd #designer #luxury"
                  value={hashtags}
                  onChange={(e) => setHashtags(e.target.value)}
                  className="bg-white border-gray-400 text-black mt-1"
                />
              </div>
            </div>

            {/* Fashion Category */}
            <div>
              <Label htmlFor="category" className="text-black mb-2 block">Fashion Category</Label>
              <div className="grid grid-cols-2 gap-2">
                {fashionCategories.slice(0, 6).map(({ id, name, icon: Icon, color }) => (
                  <Button
                    key={id}
                    variant={contentCategory === id ? 'default' : 'outline'}
                    onClick={() => setContentCategory(id)}
                    className={`flex items-center gap-2 text-xs ${
                      contentCategory === id 
                        ? 'bg-black text-white' 
                        : 'border-gray-400 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    <span>{name}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* AI Enhancement Toggle */}
            <div className="bg-gray-100 border border-gray-300 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <Label htmlFor="ai-analysis" className="text-black font-medium">AI Enhancement</Label>
                <Switch
                  id="ai-analysis"
                  checked={aiAnalysisEnabled}
                  onCheckedChange={setAiAnalysisEnabled}
                />
              </div>
              <p className="text-sm text-gray-600">
                Enable AI-powered fashion analysis, trend detection, and monetization optimization
              </p>
            </div>

            {/* Cross-Platform Publishing */}
            <div>
              <Label className="text-black mb-3 block">Publish To</Label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(crossPost).map(([platform, enabled]) => (
                  <Button
                    key={platform}
                    variant={enabled ? 'default' : 'outline'}
                    onClick={() => setCrossPost(prev => ({ ...prev, [platform]: !enabled }))}
                    className={`flex items-center gap-2 ${
                      enabled 
                        ? 'bg-black text-white' 
                        : 'border-gray-400 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="capitalize">{platform}</span>
                    {platform === 'ultra' && <Crown className="h-3 w-3" />}
                  </Button>
                ))}
              </div>
            </div>

            {/* Advanced Options */}
            <div className="space-y-3">
              <Label className="text-black">Advanced Features</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" className="border-gray-400 text-gray-700 hover:bg-gray-100 text-sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule
                </Button>
                <Button variant="outline" className="border-gray-400 text-gray-700 hover:bg-gray-100 text-sm">
                  <Users2 className="h-4 w-4 mr-2" />
                  Collaborate
                </Button>
                <Button variant="outline" className="border-gray-400 text-gray-700 hover:bg-gray-100 text-sm">
                  <Target className="h-4 w-4 mr-2" />
                  Target Audience
                </Button>
                <Button variant="outline" className="border-gray-400 text-gray-700 hover:bg-gray-100 text-sm">
                  <Rocket className="h-4 w-4 mr-2" />
                  Boost
                </Button>
              </div>
            </div>

            {/* Publishing Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => setShowCreateModal(false)}
                variant="outline"
                className="flex-1 border-gray-400 text-black hover:bg-gray-100"
              >
                Save Draft
              </Button>
              <Button
                onClick={handlePublish}
                className="flex-1 bg-black text-white hover:bg-gray-800"
              >
                <Send className="h-4 w-4 mr-2" />
                Publish
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Ultra Header with Profile Integration */}
      <div className="border-b border-black bg-white sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              {/* Profile Integration */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-black p-0.5">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                    <span className="text-black font-bold text-lg">U</span>
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-black">
                    Ultra Creator Studio
                  </h1>
                  <p className="text-gray-600 text-sm">@fashioncreator • 45.2K followers</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {[
                  { tab: 'studio', icon: Video, label: 'Studio' },
                  { tab: 'analytics', icon: BarChart3, label: 'Analytics' },
                  { tab: 'insights', icon: Brain, label: 'AI Insights' },
                  { tab: 'monetization', icon: DollarSign, label: 'Revenue' },
                  { tab: 'collaboration', icon: Users2, label: 'Collaborate' }
                ].map(({ tab, icon: Icon, label }) => (
                  <Button
                    key={tab}
                    variant={activeTab === tab ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setActiveTab(tab)}
                    className={`transition-all duration-200 ${
                      activeTab === tab 
                        ? 'bg-black text-white shadow-lg' 
                        : 'text-black hover:bg-gray-100 hover:text-gray-600'
                    }`}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                onClick={() => setShowCreateModal(true)}
                className="bg-black text-white hover:bg-gray-800 shadow-lg"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Fashion Content
              </Button>
              
              <Button
                variant="outline"
                className="border-black text-black hover:bg-gray-100"
              >
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        
        {activeTab === 'studio' && (
          <div>
            {/* Studio Sub-tabs */}
            <Tabs defaultValue="upload" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4 bg-gray-100">
                <TabsTrigger value="upload" className="data-[state=active]:bg-white text-black data-[state=active]:text-black border data-[state=active]:border-black">Upload</TabsTrigger>
                <TabsTrigger value="trending" className="data-[state=active]:bg-white text-black data-[state=active]:text-black border data-[state=active]:border-black">Trending</TabsTrigger>
                <TabsTrigger value="templates" className="data-[state=active]:bg-white text-black data-[state=active]:text-black border data-[state=active]:border-black">Templates</TabsTrigger>
                <TabsTrigger value="tools" className="data-[state=active]:bg-white text-black data-[state=active]:text-black border data-[state=active]:border-black">AI Tools</TabsTrigger>
              </TabsList>

              <TabsContent value="upload" className="space-y-6">
                {/* Collage-Style Stats Dashboard */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                  {[
                    { icon: Eye, label: 'Views', value: '2.4M', change: '+12%' },
                    { icon: Heart, label: 'Likes', value: '186K', change: '+8%' },
                    { icon: Users, label: 'Followers', value: '45.2K', change: '+15%' },
                    { icon: DollarSign, label: 'Revenue', value: '$8,247', change: '+34%' },
                    { icon: TrendingUp, label: 'Engagement', value: '12.7%', change: '+5%' },
                    { icon: Crown, label: 'Creator Rank', value: '#47', change: '+23' }
                  ].map(({ icon: Icon, label, value, change }) => (
                    <Card key={label} className="bg-white border border-black p-4 h-full transform hover:scale-105 transition-all duration-200">
                      <div className="flex items-center justify-between mb-2">
                        <Icon className="h-5 w-5 text-black" />
                        <span className="text-green-600 text-xs font-bold">{change}</span>
                      </div>
                      <div className="text-xl font-bold text-black">{value}</div>
                      <div className="text-xs text-gray-600 font-medium">{label}</div>
                    </Card>
                  ))}
                </div>

                {/* Collage-Style Upload Interface */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  {/* Main Upload Area - Spans 8 columns */}
                  <div className="lg:col-span-8">
                    <Card className="bg-white border-gray-200 h-full">
                      <CardContent className="p-8">
                        <div className="text-center mb-6">
                          <h2 className="text-3xl font-bold text-black mb-2">Fashion Content Studio</h2>
                          <p className="text-gray-600">Seamlessly upload and enhance your fashion content with AI</p>
                        </div>

                        <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-purple-400 transition-all duration-300 bg-gray-50">
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="video/*,image/*"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                          <div className="mb-6">
                            <Upload className="h-20 w-20 text-black mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-black mb-3">Upload Fashion Content</h3>
                            <p className="text-gray-600 text-lg mb-6">
                              Drop your fashion photos, videos, or content here
                            </p>
                          </div>
                          
                          <div className="space-y-4">
                            <Button 
                              onClick={() => fileInputRef.current?.click()}
                              className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-lg"
                            >
                              <Upload className="h-5 w-5 mr-3" />
                              Choose Fashion Files
                            </Button>
                            
                            <div className="grid grid-cols-3 gap-3 mt-6">
                              <Button variant="outline" className="border-black text-black hover:bg-gray-100">
                                <Video className="h-4 w-4 mr-2" />
                                Video
                              </Button>
                              <Button variant="outline" className="border-black text-black hover:bg-gray-100">
                                <ImageIcon className="h-4 w-4 mr-2" />
                                Photos
                              </Button>
                              <Button variant="outline" className="border-black text-black hover:bg-gray-100">
                                <Sparkles className="h-4 w-4 mr-2" />
                                AI Create
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Side Panel - Spans 4 columns */}
                  <div className="lg:col-span-4 space-y-4">
                    {/* AI Features Card */}
                    <Card className="bg-white border border-black">
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="p-2 bg-black rounded-lg">
                            <Brain className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-black">AI Fashion Analysis</h3>
                            <p className="text-gray-600 text-sm">Instant fashion insights</p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-black text-sm">Fashion Score</span>
                            <span className="text-black font-bold">94/100</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-black text-sm">Trend Rating</span>
                            <span className="text-black font-bold">89/100</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-black text-sm">Monetization</span>
                            <span className="text-black font-bold">ULTRA</span>
                          </div>
                        </div>
                      </div>
                    </Card>

                    {/* Recent Fashion Content */}
                    <Card className="bg-white border border-black">
                      <CardContent className="p-6">
                        <h3 className="text-black font-bold mb-4 flex items-center gap-2">
                          <Clock className="h-4 w-4 text-black" />
                          Recent Fashion Content
                        </h3>
                        <div className="space-y-3">
                          {contentFeed.slice(0, 3).map((content) => (
                            <div key={content.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition-colors">
                              <div 
                                className="w-12 h-12 rounded-lg bg-cover bg-center border border-black"
                                style={{ backgroundImage: `url(${content.thumbnail})` }}
                              ></div>
                              <div className="flex-1">
                                <div className="text-black text-sm font-medium truncate">{content.title}</div>
                                <div className="text-gray-600 text-xs">{content.views} views • {content.timeAgo}</div>
                              </div>
                              <Badge className="bg-white border border-black text-black">
                                {content.fashionScore}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Quick Actions */}
                    <Card className="bg-white border border-black">
                      <div className="p-6">
                        <h3 className="text-black font-bold mb-4 flex items-center gap-2">
                          <Lightning className="h-4 w-4 text-black" />
                          Quick Actions
                        </h3>
                        <div className="grid grid-cols-2 gap-2">
                          <Button size="sm" className="bg-white text-black border border-black hover:bg-gray-100">
                            <Camera className="h-4 w-4 mr-2" />
                            Live
                          </Button>
                          <Button size="sm" className="bg-white text-black border border-black hover:bg-gray-100">
                            <Mic className="h-4 w-4 mr-2" />
                            Record
                          </Button>
                          <Button size="sm" className="bg-white text-black border border-black hover:bg-gray-100">
                            <Sparkles className="h-4 w-4 mr-2" />
                            AI Edit
                          </Button>
                          <Button size="sm" className="bg-white text-black border border-black hover:bg-gray-100">
                            <Crown className="h-4 w-4 mr-2" />
                            Premium
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="trending" className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-black">
                      Trending Fashion Content
                    </h2>
                    <p className="text-black mt-2">Discover what's hot in fashion right now</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Trends
                    </Button>
                  </div>
                </div>

                {/* Trending Categories Banner */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {[
                    { name: 'Y2K Revival', trend: '+340%', color: 'from-pink-500 to-purple-500' },
                    { name: 'Sustainable Fashion', trend: '+245%', color: 'from-green-500 to-emerald-500' },
                    { name: 'Luxury Streetwear', trend: '+189%', color: 'from-yellow-500 to-orange-500' },
                    { name: 'Minimalist Chic', trend: '+156%', color: 'from-blue-500 to-cyan-500' }
                  ].map((category) => (
                    <Card key={category.name} className={`bg-gradient-to-r ${category.color} p-0.5`}>
                      <div className="bg-black rounded-lg p-4 text-center">
                        <h3 className="text-white font-bold text-sm">{category.name}</h3>
                        <p className="text-green-400 text-xs font-bold mt-1">{category.trend}</p>
                      </div>
                    </Card>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {contentFeed.map((content) => (
                    <ContentCard key={content.id} content={content} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="templates" className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-black mb-2">
                    Fashion Content Templates
                  </h2>
                  <p className="text-black">Pre-designed templates optimized for viral fashion content</p>
                </div>

                {/* Template Categories */}
                <div className="flex flex-wrap justify-center gap-3 mb-8">
                  {[
                    { name: 'Luxury', count: '12' },
                    { name: 'Street Style', count: '18' },
                    { name: 'Sustainable', count: '8' },
                    { name: 'Runway', count: '15' },
                    { name: 'OOTD', count: '25' }
                  ].map((category) => (
                    <Badge key={category.name} className="bg-black text-white px-4 py-2 text-sm font-bold">
                      {category.name} ({category.count})
                    </Badge>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {[
                    { name: 'Luxury Lookbook', type: 'Video Template', preview: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=300&fit=crop', gradient: 'from-yellow-500 to-orange-500', uses: '2.4K' },
                    { name: 'Street Style Story', type: 'Story Template', preview: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=300&fit=crop', gradient: 'from-blue-500 to-purple-500', uses: '1.8K' },
                    { name: 'Designer Spotlight', type: 'Post Template', preview: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop', gradient: 'from-pink-500 to-rose-500', uses: '3.1K' },
                    { name: 'Fashion Haul Layout', type: 'Reel Template', preview: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop', gradient: 'from-green-500 to-emerald-500', uses: '1.2K' },
                    { name: 'Runway Recap', type: 'Video Template', preview: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=300&fit=crop', gradient: 'from-purple-500 to-violet-500', uses: '890' },
                    { name: 'OOTD Grid', type: 'Post Template', preview: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=300&fit=crop', gradient: 'from-cyan-500 to-blue-500', uses: '4.2K' },
                    { name: 'Sustainable Fashion', type: 'Story Template', preview: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=300&fit=crop', gradient: 'from-emerald-500 to-green-500', uses: '657' },
                    { name: 'Fashion Week Live', type: 'Live Template', preview: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=300&fit=crop', gradient: 'from-red-500 to-pink-500', uses: '1.5K' }
                  ].map((template, index) => (
                    <Card key={index} className={`bg-gradient-to-br ${template.gradient} p-0.5 group cursor-pointer hover:scale-105 transition-all duration-200`}>
                      <div className="bg-black rounded-lg overflow-hidden h-full">
                        <div 
                          className="aspect-video bg-cover bg-center"
                          style={{ backgroundImage: `url(${template.preview})` }}
                        >
                          <div className="w-full h-full bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button className="bg-white text-black hover:bg-gray-200">
                              <Play className="h-4 w-4 mr-2" />
                              Use Template
                            </Button>
                          </div>
                        </div>
                        <div className="p-4">
                          <h3 className="text-white font-bold text-sm mb-1">{template.name}</h3>
                          <div className="flex items-center justify-between">
                            <p className="text-gray-300 text-xs">{template.type}</p>
                            <Badge className="bg-white/10 text-white text-xs">
                              {template.uses} uses
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="tools" className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-black mb-2">
                    AI Fashion Tools
                  </h2>
                  <p className="text-black">Advanced AI-powered tools for fashion content creation</p>
                </div>

                {/* Tool Categories */}
                <div className="flex flex-wrap justify-center gap-3 mb-8">
                  {[
                    { name: 'AI Analysis', count: '6' },
                    { name: 'Content Creation', count: '8' },
                    { name: 'Trend Prediction', count: '4' },
                    { name: 'Monetization', count: '5' }
                  ].map((category) => (
                    <Badge key={category.name} className="bg-black text-white px-4 py-2 text-sm font-bold">
                      {category.name} ({category.count})
                    </Badge>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {[
                    { id: 'ai-stylist', name: 'AI Fashion Stylist', icon: Bot, description: 'Get AI-powered styling suggestions', gradient: 'from-purple-500 to-pink-500', status: 'Pro' },
                    { id: 'trend-analyzer', name: 'Trend Analyzer', icon: TrendingUp, description: 'Analyze fashion trends in real-time', gradient: 'from-green-500 to-emerald-500', status: 'Hot' },
                    { id: 'color-palette', name: 'Color Palette Generator', icon: Palette, description: 'Generate perfect color combinations', gradient: 'from-blue-500 to-cyan-500', status: 'New' },
                    { id: 'outfit-matcher', name: 'Outfit Matcher', icon: Shuffle, description: 'Match outfits automatically', gradient: 'from-orange-500 to-yellow-500', status: 'AI' },
                    { id: 'brand-finder', name: 'Brand Identifier', icon: Search, description: 'Identify brands in images', gradient: 'from-pink-500 to-rose-500', status: 'Pro' },
                    { id: 'price-tracker', name: 'Price Tracker', icon: DollarSign, description: 'Track fashion item prices', gradient: 'from-emerald-500 to-green-500', status: 'Live' },
                    { id: 'fashion-editor', name: 'Fashion Photo Editor', icon: Edit3, description: 'AI-powered fashion photo editing', gradient: 'from-violet-500 to-purple-500', status: 'Beta' },
                    { id: 'style-generator', name: 'Style Generator', icon: Magic, description: 'Generate new fashion styles with AI', gradient: 'from-red-500 to-pink-500', status: 'Ultra' }
                  ].map(({ id, name, icon: Icon, description, gradient, status }) => (
                    <Card key={id} className={`bg-gradient-to-br ${gradient} p-0.5 hover:scale-105 transition-all duration-200 cursor-pointer group`}>
                      <div className="bg-black rounded-lg p-6 h-full flex flex-col">
                        <div className="flex items-center justify-between mb-4">
                          <Icon className="h-8 w-8 text-white" />
                          <Badge className={`${
                            status === 'Pro' ? 'bg-yellow-600' :
                            status === 'Hot' ? 'bg-red-600' :
                            status === 'New' ? 'bg-green-600' :
                            status === 'AI' ? 'bg-cyan-600' :
                            status === 'Live' ? 'bg-purple-600' :
                            status === 'Beta' ? 'bg-orange-600' :
                            status === 'Ultra' ? 'bg-gradient-to-r from-purple-600 to-pink-600' :
                            'bg-gray-600'
                          } text-white text-xs`}>
                            {status}
                          </Badge>
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">{name}</h3>
                        <p className="text-gray-300 text-sm mb-4 flex-1">{description}</p>
                        <div className="space-y-2">
                          <Button className="w-full bg-white text-black hover:bg-gray-200 group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-100 transition-all">
                            Launch Tool
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedTool(id);
                              setIsAiToolDetailsModalOpen(true);
                              setAiToolDetailsStep(1);
                            }}
                            className="w-full text-white border-white/20 hover:bg-white/10 text-xs"
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-cyan-300 to-blue-300 bg-clip-text text-transparent">AI Fashion Insights</h2>
                <p className="text-cyan-300">Personalized insights powered by fashion AI</p>
              </div>
              <Button className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:from-cyan-700 hover:to-blue-700">
                <Brain className="h-4 w-4 mr-2" />
                Generate New Insights
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {aiInsights.map((insight, index) => (
                <AIInsightCard key={index} insight={insight} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-purple-300 to-pink-300 bg-clip-text text-transparent">Fashion Analytics Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Eye, label: 'Total Reach', value: '5.2M', change: '+24%', gradient: 'from-blue-500 to-cyan-500' },
                { icon: Heart, label: 'Engagement Rate', value: '12.4%', change: '+8%', gradient: 'from-pink-500 to-rose-500' },
                { icon: DollarSign, label: 'Revenue', value: '$12,847', change: '+45%', gradient: 'from-green-500 to-emerald-500' },
                { icon: Crown, label: 'Fashion Score', value: '94/100', change: '+12', gradient: 'from-purple-500 to-violet-500' }
              ].map(({ icon: Icon, label, value, change, gradient }) => (
                <Card key={label} className={`bg-gradient-to-br ${gradient} p-0.5 transform hover:scale-105 transition-all duration-200`}>
                  <div className="bg-black rounded-lg p-6 h-full text-center">
                    <Icon className="h-8 w-8 text-white mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">{value}</div>
                    <div className="text-gray-300 mb-1">{label}</div>
                    <div className="text-green-400 text-sm font-bold">{change}</div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'monetization' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-green-300 to-emerald-300 bg-clip-text text-transparent">Revenue & Monetization</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Revenue Streams</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: 'Brand Partnerships', amount: '$5,240', percentage: 45, color: 'bg-purple-500' },
                      { name: 'Affiliate Sales', amount: '$3,120', percentage: 27, color: 'bg-blue-500' },
                      { name: 'Content Sales', amount: '$2,890', percentage: 25, color: 'bg-pink-500' },
                      { name: 'Sponsored Posts', amount: '$397', percentage: 3, color: 'bg-cyan-500' }
                    ].map((stream) => (
                      <div key={stream.name} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-white font-medium">{stream.name}</span>
                          <span className="text-green-400 font-bold">{stream.amount}</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className={`${stream.color} h-2 rounded-full transition-all duration-300`}
                            style={{ width: `${stream.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-500 to-emerald-500 p-0.5">
                <div className="bg-black rounded-lg p-6 text-center">
                  <DollarSign className="h-12 w-12 text-green-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">$11,647</h3>
                  <p className="text-green-400 mb-4">Total Monthly Revenue</p>
                  <Button className="w-full bg-white text-black hover:bg-gray-200">
                    View Detailed Report
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'collaboration' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-white via-orange-300 to-yellow-300 bg-clip-text text-transparent">Fashion Collaborations</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { brand: 'Luxury Fashion House', type: 'Campaign', status: 'Active', value: '$15K', gradient: 'from-green-500 to-emerald-500' },
                { brand: 'Sustainable Brand', type: 'Partnership', status: 'Pending', value: '$8K', gradient: 'from-yellow-500 to-orange-500' },
                { brand: 'Street Wear Label', type: 'Content', status: 'Completed', value: '$5K', gradient: 'from-purple-500 to-pink-500' }
              ].map((collab, index) => (
                <Card key={index} className={`bg-gradient-to-br ${collab.gradient} p-0.5 hover:scale-105 transition-all duration-200`}>
                  <div className="bg-black rounded-lg p-6 h-full">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-white font-bold">{collab.brand}</h3>
                      <Badge className={`${
                        collab.status === 'Active' ? 'bg-green-600' :
                        collab.status === 'Pending' ? 'bg-yellow-600' : 'bg-purple-600'
                      } text-white font-bold`}>
                        {collab.status}
                      </Badge>
                    </div>
                    <p className="text-gray-300 text-sm mb-2 font-medium">{collab.type}</p>
                    <p className="text-2xl font-bold text-white">{collab.value}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showCreateModal && <CreateModal />}

      {/* Comprehensive AI Tool Details Modal */}
      <Dialog open={isAiToolDetailsModalOpen} onOpenChange={setIsAiToolDetailsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center text-black">
              <Bot className="w-6 h-6 mr-3 text-black" />
              AI Fashion Tool Technology Details
              <Badge className="ml-3 bg-black text-white">{aiToolDetailsStep} of 4</Badge>
            </DialogTitle>
          </DialogHeader>

          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    aiToolDetailsStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {aiToolDetailsStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && <div className={`w-12 h-1 ${aiToolDetailsStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              Step {aiToolDetailsStep}: {
                aiToolDetailsStep === 1 ? 'Tool Overview' :
                aiToolDetailsStep === 2 ? 'AI Capabilities' :
                aiToolDetailsStep === 3 ? 'Infrastructure' : 'Professional Features'
              }
            </div>
          </div>

          {/* Step 1: Tool Overview */}
          {aiToolDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Bot className="w-5 h-5 mr-2" />
                  AI Fashion Tools Platform
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Total Tools</span>
                        <div className="flex items-center">
                          <Bot className="w-4 h-4 mr-1 text-green-500" />
                          <span className="font-bold text-green-600">{aiToolDetailsData.toolOverview.totalTools}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">AI-powered fashion tools</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Daily Usage</span>
                        <span className="font-bold text-blue-600">{aiToolDetailsData.toolOverview.dailyUsage.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Tool interactions today</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">AI Accuracy</span>
                        <span className="font-bold text-green-600">{aiToolDetailsData.toolOverview.aiAccuracy}</span>
                      </div>
                      <div className="text-xs text-gray-500">Overall AI performance</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Active Users</span>
                        <span className="font-bold text-purple-600">{aiToolDetailsData.toolOverview.activeUsers.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Fashion creators using AI</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Processing Speed</span>
                        <span className="font-bold text-green-600">{aiToolDetailsData.toolOverview.processingSpeed}</span>
                      </div>
                      <div className="text-xs text-gray-500">Average response time</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Total Processed</span>
                        <span className="font-bold text-orange-600">{aiToolDetailsData.toolOverview.totalProcessed}</span>
                      </div>
                      <div className="text-xs text-gray-500">Fashion items analyzed</div>
                    </div>
                  </div>
                </div>

                {selectedTool && (aiToolDetailsData.toolDetails as any)[selectedTool] && (
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
                      {(aiToolDetailsData.toolDetails as any)[selectedTool].name}
                    </h4>
                    <p className="text-gray-700 mb-3">{(aiToolDetailsData.toolDetails as any)[selectedTool].description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border">
                        <div className="text-xs text-gray-500 mb-1">Category</div>
                        <div className="font-bold text-blue-600">{(aiToolDetailsData.toolDetails as any)[selectedTool].category}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border">
                        <div className="text-xs text-gray-500 mb-1">Response Time</div>
                        <div className="font-bold text-green-600">{(aiToolDetailsData.toolDetails as any)[selectedTool].technicalSpecs.responseTime}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {(aiToolDetailsData.toolDetails as any)[selectedTool].features.map((feature: string, index: number) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setIsAiToolDetailsModalOpen(false)}>
                  Close
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setAiToolDetailsStep(2)}
                >
                  Next: AI Capabilities
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: AI Capabilities */}
          {aiToolDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Brain className="w-5 h-5 mr-2" />
                  Advanced AI Capabilities
                </h3>
                
                {selectedTool && (aiToolDetailsData.toolDetails as any)[selectedTool] && (
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200 mb-6">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Sparkles className="w-4 h-4 mr-2 text-green-500" />
                      {(aiToolDetailsData.toolDetails as any)[selectedTool].name} Capabilities
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">AI Accuracy</div>
                        <div className="font-bold text-green-600">{(aiToolDetailsData.toolDetails as any)[selectedTool].technicalSpecs.aiAccuracy || (aiToolDetailsData.toolDetails as any)[selectedTool].technicalSpecs.trendAccuracy}</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 border text-center">
                        <div className="text-xs text-gray-500 mb-1">Data Analysis</div>
                        <div className="font-bold text-blue-600">{(aiToolDetailsData.toolDetails as any)[selectedTool].technicalSpecs.dataAnalysis || (aiToolDetailsData.toolDetails as any)[selectedTool].technicalSpecs.dataProcessing}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {(aiToolDetailsData.toolDetails as any)[selectedTool].features.map((feature: string, index: number) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-4 border">
                    <h5 className="font-semibold text-black mb-3 flex items-center">
                      <Bot className="w-4 h-4 mr-2 text-blue-500" />
                      Performance Analytics
                    </h5>
                    {selectedTool && (aiToolDetailsData.toolDetails as any)[selectedTool] && (
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Quality Score</span>
                          <span className="font-bold text-green-600">{(aiToolDetailsData.toolDetails as any)[selectedTool].analytics.qualityScore}%</span>
                        </div>
                        <Progress value={(aiToolDetailsData.toolDetails as any)[selectedTool].analytics.qualityScore} className="h-2" />
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">User Satisfaction</span>
                          <span className="font-bold text-blue-600">{(aiToolDetailsData.toolDetails as any)[selectedTool].analytics.userSatisfaction}%</span>
                        </div>
                        <Progress value={(aiToolDetailsData.toolDetails as any)[selectedTool].analytics.userSatisfaction} className="h-2" />
                      </div>
                    )}
                  </div>

                  <div className="bg-white rounded-lg p-4 border">
                    <h5 className="font-semibold text-black mb-3 flex items-center">
                      <TrendingUp className="w-4 h-4 mr-2 text-purple-500" />
                      Adoption Metrics
                    </h5>
                    {selectedTool && (aiToolDetailsData.toolDetails as any)[selectedTool] && (
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Adoption Rate</span>
                          <span className="font-bold text-purple-600">{(aiToolDetailsData.toolDetails as any)[selectedTool].analytics.adoptionRate}%</span>
                        </div>
                        <Progress value={(aiToolDetailsData.toolDetails as any)[selectedTool].analytics.adoptionRate} className="h-2" />
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Performance</span>
                          <span className="font-bold text-green-600">{(aiToolDetailsData.toolDetails as any)[selectedTool].analytics.performanceRating}%</span>
                        </div>
                        <Progress value={(aiToolDetailsData.toolDetails as any)[selectedTool].analytics.performanceRating} className="h-2" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAiToolDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setAiToolDetailsStep(3)}
                >
                  Next: Infrastructure
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {aiToolDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Globe className="w-5 h-5 mr-2" />
                  AI Infrastructure & Performance
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Bot className="w-4 h-4 mr-2 text-blue-500" />
                      AI Processing Technology
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{aiToolDetailsData.technicalInfrastructure.aiProcessing.vision}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{aiToolDetailsData.technicalInfrastructure.aiProcessing.nlp}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{aiToolDetailsData.technicalInfrastructure.aiProcessing.ml}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{aiToolDetailsData.technicalInfrastructure.aiProcessing.cloud}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Share className="w-4 h-4 mr-2 text-purple-500" />
                      Data Integration
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{aiToolDetailsData.technicalInfrastructure.dataIntegration.sources}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{aiToolDetailsData.technicalInfrastructure.dataIntegration.apis}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{aiToolDetailsData.technicalInfrastructure.dataIntegration.analytics}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{aiToolDetailsData.technicalInfrastructure.dataIntegration.security}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Users className="w-4 h-4 mr-2 text-green-500" />
                      User Experience
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{aiToolDetailsData.technicalInfrastructure.userExperience.interface}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{aiToolDetailsData.technicalInfrastructure.userExperience.mobile}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{aiToolDetailsData.technicalInfrastructure.userExperience.collaboration}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{aiToolDetailsData.technicalInfrastructure.userExperience.personalization}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAiToolDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setAiToolDetailsStep(4)}
                >
                  Next: Professional Features
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Professional Features */}
          {aiToolDetailsStep === 4 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Crown className="w-5 h-5 mr-2" />
                  Professional AI Tools & Enterprise Features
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
                          <Building className="w-4 h-4 mr-2 text-blue-500" />
                          Brand Integration
                        </h5>
                        <p className="text-sm text-gray-700">{aiToolDetailsData.professionalFeatures.brandIntegration}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Crown className="w-4 h-4 mr-2 text-red-500" />
                          Influencer Tools
                        </h5>
                        <p className="text-sm text-gray-700">{aiToolDetailsData.professionalFeatures.influencerTools}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
                          Analytics Reporting
                        </h5>
                        <p className="text-sm text-gray-700">{aiToolDetailsData.professionalFeatures.analyticsReporting}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Shield className="w-4 h-4 mr-2 text-green-500" />
                          Enterprise Solutions
                        </h5>
                        <p className="text-sm text-gray-700">{aiToolDetailsData.professionalFeatures.enterpriseSolutions}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Code className="w-4 h-4 mr-2 text-pink-500" />
                          API Access
                        </h5>
                        <p className="text-sm text-gray-700">{aiToolDetailsData.professionalFeatures.apiAccess}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Settings className="w-4 h-4 mr-2 text-yellow-500" />
                          24/7 Support
                        </h5>
                        <p className="text-sm text-gray-700">Dedicated technical support for AI fashion tools with priority assistance</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Transform Your Fashion Creation?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Access 23+ AI fashion tools with 96.8% accuracy and professional-grade capabilities. 
                    Create stunning fashion content with intelligent AI assistance.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-green-600 text-white">
                        23+ AI Tools
                      </Badge>
                      <Badge className="bg-blue-600 text-white">
                        96.8% Accuracy
                      </Badge>
                      <Badge className="bg-purple-600 text-white">
                        Professional Grade
                      </Badge>
                    </div>
                    <Button 
                      className="bg-white text-black hover:bg-gray-100"
                    >
                      <Bot className="w-4 h-4 mr-2" />
                      Launch AI Studio
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setAiToolDetailsStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setIsAiToolDetailsModalOpen(false)}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}