import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  Upload, 
  Video, 
  Camera, 
  Image as ImageIcon,
  DollarSign,
  Eye,
  Heart,
  TrendingUp,
  Target,
  Gift,
  CheckCircle,
  Clock,
  Coins,
  Star,
  Flame,
  Play,
  Plus,
  Send,
  Sparkles,
  Wand2,
  Layers,
  Filter,
  Mic,
  Music,
  Palette,
  Hash,
  AtSign,
  MapPin,
  Users,
  Globe,
  Lock,
  Zap,
  Rocket,
  Crown,
  Diamond,
  Infinity,
  ArrowRight,
  Circle,
  Square,
  Triangle,
  X,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Share,
  Download,
  Copy,
  Bookmark,
  MessageCircle,
  UserPlus,
  Settings,
  Maximize2,
  Minimize2,
  RefreshCw
} from 'lucide-react';

interface ContentMetrics {
  estimatedViews: number;
  estimatedEarnings: number;
  adRevenue: number;
  creatorFundBonus: number;
  engagementBonus: number;
}

export default function CreatorUpload() {
  const [activeView, setActiveView] = useState('feed');
  const [contentType, setContentType] = useState('reel');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [selectedMusic, setSelectedMusic] = useState('');
  const [enableMonetization, setEnableMonetization] = useState(true);
  const [contentCategory, setContentCategory] = useState('fashion');
  const [showEarningsPreview, setShowEarningsPreview] = useState(false);
  const [liveEarnings, setLiveEarnings] = useState(247.82);
  const [showEditor, setShowEditor] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [collaborationMode, setCollaborationMode] = useState(false);
  const [aiAssistant, setAiAssistant] = useState(true);
  const [autoHashtags, setAutoHashtags] = useState([]);
  const [trendingMusic, setTrendingMusic] = useState([]);
  const [liveViewers, setLiveViewers] = useState(127);
  const [brandDeals, setBrandDeals] = useState([]);
  const [scheduledPosts, setScheduledPosts] = useState([]);
  const [contentLibrary, setContentLibrary] = useState([]);
  const [performanceGoals, setPerformanceGoals] = useState({
    views: 100000,
    earnings: 500,
    engagement: 5.0
  });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveEarnings(prev => prev + Math.random() * 2.5);
      setLiveViewers(prev => prev + Math.floor(Math.random() * 10) - 5);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Simulate AI-generated hashtags based on content
    if (caption.length > 0) {
      const generatedTags = [
        '#AI_Generated_Fashion', '#TrendingNow', '#StyleInfluencer', 
        '#FashionForward', '#OOTD', '#CreatorStudio'
      ];
      setAutoHashtags(generatedTags);
    }
  }, [caption]);

  useEffect(() => {
    // Load trending music suggestions
    setTrendingMusic([
      { id: 1, name: 'Viral Fashion Beat 2024', artist: 'TrendSound', duration: '0:30' },
      { id: 2, name: 'Luxury Vibes', artist: 'StyleBeats', duration: '0:45' },
      { id: 3, name: 'Runway Energy', artist: 'FashionMusic', duration: '0:60' }
    ]);

    // Load brand collaboration opportunities
    setBrandDeals([
      { 
        brand: 'Gucci', 
        offer: '$15,000', 
        requirements: '2M+ followers, luxury fashion content',
        deadline: '7 days'
      },
      { 
        brand: 'Nike', 
        offer: '$8,500', 
        requirements: 'Streetwear focus, 1M+ views',
        deadline: '3 days'
      }
    ]);
  }, []);

  const calculateEarnings = (): ContentMetrics => {
    const baseViews = contentType === 'reel' ? 150000 : contentType === 'video' ? 250000 : 80000;
    const hashtagMultiplier = hashtags.split('#').length > 5 ? 1.3 : 1.0;
    const productMultiplier = hashtags.includes('#product') ? 1.5 : 1.0;
    const categoryMultiplier = contentCategory === 'fashion' ? 1.8 : contentCategory === 'beauty' ? 1.6 : 1.2;
    
    const estimatedViews = Math.round(baseViews * hashtagMultiplier * productMultiplier * categoryMultiplier);
    const adRevenue = (estimatedViews / 1000) * 3.2 * 0.65; // $3.20 RPM, 65% creator share
    const creatorFundBonus = Math.min(estimatedViews * 0.008, 2500); // Max $2,500 per post
    const engagementBonus = (estimatedViews * 0.087) * 0.05; // 8.7% engagement rate

    return {
      estimatedViews,
      estimatedEarnings: adRevenue + creatorFundBonus + engagementBonus,
      adRevenue,
      creatorFundBonus,
      engagementBonus
    };
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setShowEditor(true);
      toast({
        title: "Content Uploaded",
        description: `${file.name} ready for editing`,
      });
    }
  };

  const startRecording = () => {
    setIsRecording(true);
    setRecordingDuration(0);
    toast({
      title: "Recording Started",
      description: "Creating your fashion content...",
    });
  };

  const stopRecording = () => {
    setIsRecording(false);
    setUploadedFile(new File([], `recorded_${Date.now()}.mp4`));
    toast({
      title: "Recording Complete",
      description: "Your content is ready for editing",
    });
  };

  const handlePublish = () => {
    if (!uploadedFile) {
      toast({
        title: "Content Required",
        description: "Record or upload content first",
        variant: "destructive",
      });
      return;
    }

    const metrics = calculateEarnings();
    setActiveView('published');
    toast({
      title: "Live & Earning!",
      description: `${metrics.estimatedViews.toLocaleString()} views • $${metrics.estimatedEarnings.toFixed(2)} earned`,
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const metrics = calculateEarnings();

  // Revolutionary Camera Interface - Similar to TikTok/Instagram but Better
  const CameraView = () => (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Header Controls */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4 bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setActiveView('feed')}
            className="text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
              <Music className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Camera Area */}
      <div className="flex-1 relative bg-gray-900 flex items-center justify-center">
        {uploadedFile ? (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <div className="text-white text-center">
              <Video className="h-16 w-16 mx-auto mb-4 text-white/60" />
              <p className="text-lg font-medium">{uploadedFile.name}</p>
              <p className="text-sm text-white/60">Ready for editing</p>
            </div>
          </div>
        ) : (
          <div className="w-full h-full relative overflow-hidden">
            {/* Dynamic Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-pink-900">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.3),transparent)]"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(236,72,153,0.3),transparent)]"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.2),transparent)]"></div>
            </div>

            {/* Floating Elements */}
            <div className="absolute inset-0">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${2 + Math.random() * 3}s`
                  }}
                ></div>
              ))}
            </div>

            {/* Central Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-8">
              <div className="relative mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-white/20 to-white/5 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20">
                  <Camera className="h-12 w-12 text-white/90" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              </div>
              
              <h2 className="text-creator-display text-2xl mb-4 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                Create Amazing Content
              </h2>
              
              <p className="text-creator-body text-white/70 mb-6 max-w-xs leading-relaxed">
                Start recording or upload your fashion content to begin earning immediately
              </p>

              {/* Feature Highlights */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                  <Zap className="h-4 w-4 mb-2 text-yellow-400" />
                  <div className="text-creator-caption text-white">AI-Powered</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                  <DollarSign className="h-4 w-4 mb-2 text-green-400" />
                  <div className="text-creator-caption text-white">Instant Earnings</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recording Timer */}
        {isRecording && (
          <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-20">
            <div className="bg-red-500 px-4 py-2 rounded-full flex items-center gap-2">
              <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              <span className="text-white font-medium">{formatTime(recordingDuration)}</span>
            </div>
          </div>
        )}

        {/* Advanced Live Stats Overlay */}
        {showEarningsPreview && (
          <div className="absolute top-32 right-4 space-y-2">
            {/* Live Earnings */}
            <div className="bg-black/80 backdrop-blur-sm rounded-xl p-3 text-white">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs">LIVE EARNINGS</span>
              </div>
              <div className="text-lg font-bold text-green-400">
                ${liveEarnings.toFixed(2)}
              </div>
              <div className="text-xs text-white/60">Per minute</div>
            </div>

            {/* Live Viewers */}
            <div className="bg-purple-500/80 backdrop-blur-sm rounded-xl p-3 text-white">
              <div className="flex items-center gap-2 mb-1">
                <Eye className="h-3 w-3" />
                <span className="text-xs">LIVE VIEWERS</span>
              </div>
              <div className="text-lg font-bold">{liveViewers.toLocaleString()}</div>
            </div>

            {/* AI Assistant */}
            <div className="bg-blue-500/80 backdrop-blur-sm rounded-xl p-3 text-white">
              <div className="flex items-center gap-2 mb-1">
                <Zap className="h-3 w-3" />
                <span className="text-xs">AI COACH</span>
              </div>
              <div className="text-xs">Optimize angle for +25% views</div>
            </div>
          </div>
        )}
      </div>

      {/* Enhanced Right Side Tools */}
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex flex-col gap-3">
        {[
          { icon: Sparkles, label: 'Effects', active: false, badge: '12' },
          { icon: Filter, label: 'Filters', active: selectedFilters.length > 0, badge: 'NEW' },
          { icon: Music, label: 'Sounds', active: selectedMusic !== '', badge: '∞' },
          { icon: Wand2, label: 'Beauty', active: false, badge: 'AI' },
          { icon: Layers, label: 'AR Try-On', active: false, badge: '3D' },
          { icon: Zap, label: 'AI Coach', active: true, badge: 'LIVE' },
          { icon: Crown, label: 'Brand Deal', active: brandDeals.length > 0, badge: '$15K' },
          { icon: Users, label: 'Collab', active: collaborationMode, badge: '2' }
        ].map(({ icon: Icon, label, active, badge }) => (
          <div key={label} className="relative">
            <Button
              variant="ghost"
              size="sm"
              className={`w-12 h-12 rounded-full backdrop-blur-sm transition-all ${
                active ? 'bg-white text-black shadow-lg' : 'bg-white/20 text-white hover:bg-white/30'
              }`}
              onClick={() => {
                if (label === 'AI Coach') setShowEarningsPreview(!showEarningsPreview);
                if (label === 'Collab') setCollaborationMode(!collaborationMode);
              }}
            >
              <Icon className="h-5 w-5" />
            </Button>
            {badge && (
              <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full min-w-[16px] h-4 flex items-center justify-center">
                {badge}
              </div>
            )}
          </div>
        ))}

        {/* Quick Action Buttons */}
        <div className="mt-4 space-y-2">
          <Button
            size="sm"
            className="w-12 h-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full"
            onClick={() => setShowAnalytics(!showAnalytics)}
          >
            📊
          </Button>
          <Button
            size="sm"
            className="w-12 h-8 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full"
          >
            🎯
          </Button>
        </div>
      </div>

      {/* Enhanced Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        {/* Main Control Bar */}
        <div className="bg-black/60 backdrop-blur-2xl rounded-full border border-white/20 p-4 mx-4">
          <div className="flex items-center justify-between">
            {/* Left Controls */}
            <div className="flex items-center gap-4">
              {/* Upload Gallery */}
              <Button
                variant="ghost"
                size="lg"
                className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm text-white hover:scale-110 transition-all duration-300 border border-blue-500/30"
                onClick={() => fileInputRef.current?.click()}
              >
                <ImageIcon className="h-6 w-6" />
              </Button>

              {/* AI Assistant */}
              <Button
                variant="ghost"
                size="lg"
                className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm text-white hover:scale-110 transition-all duration-300 border border-purple-500/30"
              >
                <Zap className="h-6 w-6" />
              </Button>
            </div>

            {/* Center Record Button */}
            <div className="relative">
              {/* Outer Ring */}
              <div className={`w-24 h-24 rounded-full border-4 transition-all duration-300 ${
                isRecording 
                  ? 'border-red-500 animate-pulse' 
                  : 'border-white/30'
              }`}>
                {/* Main Button */}
                <Button
                  size="lg"
                  className={`w-full h-full rounded-full transition-all duration-500 ${
                    isRecording 
                      ? 'bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700' 
                      : 'bg-gradient-to-br from-white to-gray-100 hover:from-gray-100 hover:to-gray-200'
                  } hover:scale-105`}
                  onClick={isRecording ? stopRecording : startRecording}
                >
                  {isRecording ? (
                    <Square className="h-8 w-8 text-white fill-current" />
                  ) : (
                    <div className="w-6 h-6 bg-red-500 rounded-full"></div>
                  )}
                </Button>
              </div>

              {/* Pulsing Animation */}
              {isRecording && (
                <>
                  <div className="absolute inset-0 w-24 h-24 border-2 border-red-500 rounded-full animate-ping opacity-75"></div>
                  <div className="absolute inset-0 w-24 h-24 border-2 border-red-400 rounded-full animate-ping opacity-50" style={{animationDelay: '0.5s'}}></div>
                </>
              )}

              {/* Earnings Indicator */}
              {isRecording && (
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-green-500 text-black px-3 py-1 rounded-full text-xs font-bold animate-bounce">
                  +${(liveEarnings / 60).toFixed(2)}/min
                </div>
              )}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-4">
              {/* Effects */}
              <Button
                variant="ghost"
                size="lg"
                className="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-sm text-white hover:scale-110 transition-all duration-300 border border-yellow-500/30"
              >
                <Sparkles className="h-6 w-6" />
              </Button>

              {/* Flip Camera */}
              <Button
                variant="ghost"
                size="lg"
                className="w-14 h-14 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-sm text-white hover:scale-110 transition-all duration-300 border border-green-500/30"
              >
                <RefreshCw className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>

        {/* Content Type Selector */}
        <div className="flex items-center justify-center mt-4 gap-2">
          {[
            { type: 'Photo', icon: ImageIcon, color: 'from-blue-500 to-cyan-500' },
            { type: 'Reel', icon: Play, color: 'from-purple-500 to-pink-500' },
            { type: 'Video', icon: Video, color: 'from-red-500 to-orange-500' },
            { type: 'Live', icon: Zap, color: 'from-green-500 to-emerald-500' }
          ].map(({ type, icon: Icon, color }) => (
            <Button
              key={type}
              variant="ghost"
              size="sm"
              className={`px-4 py-2 rounded-full text-sm transition-all duration-300 border ${
                contentType === type.toLowerCase() 
                  ? `bg-gradient-to-r ${color} text-white border-white/30 shadow-lg` 
                  : 'bg-white/10 text-white/70 border-white/20 hover:bg-white/20'
              }`}
              onClick={() => setContentType(type.toLowerCase())}
            >
              <Icon className="h-4 w-4 mr-2" />
              <span className="text-creator-body">{type}</span>
            </Button>
          ))}
        </div>

        {/* Quick Stats Bar */}
        <div className="flex items-center justify-center mt-4 gap-6 text-white/60">
          <div className="flex items-center gap-1 text-xs">
            <Eye className="h-3 w-3" />
            <span className="text-metrics">{liveViewers}</span>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <DollarSign className="h-3 w-3 text-green-400" />
            <span className="text-earnings text-green-400">${liveEarnings.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <Clock className="h-3 w-3" />
            <span className="text-creator-mono">{formatTime(recordingDuration)}</span>
          </div>
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        onChange={handleFileUpload}
        className="hidden"
      />
    </div>
  );

  // Revolutionary Social Feed Interface - Better than Instagram/TikTok
  const SocialFeedView = () => (
    <div className="min-h-screen bg-black text-white">
      {/* Top Navigation Bar */}
      <div className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-gray-800">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <h1 className="text-creator-title">Creator Studio</h1>
            <Badge className="bg-green-500 text-black">LIVE</Badge>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-creator-caption text-gray-400">Today's Earnings</p>
              <p className="text-earnings text-lg text-green-400">${liveEarnings.toFixed(2)}</p>
            </div>
            <Button
              size="sm"
              className="bg-white text-black hover:bg-gray-200 font-medium"
              onClick={() => setActiveView('camera')}
            >
              <Plus className="h-4 w-4 mr-1" />
              Create
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex h-screen">
        {/* Left Sidebar - Navigation */}
        <div className="w-16 lg:w-64 bg-black border-r border-gray-800 p-4">
          <div className="space-y-2">
            {[
              { icon: Camera, label: 'Create', view: 'camera', color: 'text-white' },
              { icon: TrendingUp, label: 'Trending', view: 'trending', color: 'text-red-500' },
              { icon: DollarSign, label: 'Earnings', view: 'earnings', color: 'text-green-500' },
              { icon: Users, label: 'Community', view: 'community', color: 'text-blue-500' },
              { icon: Crown, label: 'Premium', view: 'premium', color: 'text-yellow-500' }
            ].map(({ icon: Icon, label, view, color }) => (
              <Button
                key={view}
                variant="ghost"
                size="sm"
                className={`w-full justify-start text-left hover:bg-gray-800 ${
                  activeView === view ? 'bg-gray-800 text-white' : 'text-gray-400'
                }`}
                onClick={() => setActiveView(view)}
              >
                <Icon className={`h-5 w-5 ${color}`} />
                <span className="ml-3 hidden lg:block text-creator-body">{label}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Center - Main Feed */}
        <div className="flex-1 overflow-y-auto bg-white dark:bg-black">
          <div className="max-w-7xl mx-auto p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-black dark:text-white mb-2">Creator Studio</h2>
              <p className="text-gray-600 dark:text-gray-400">Your recent posts and performance</p>
            </div>
            
            {/* YouTube-style Horizontal Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {[
                {
                  id: 1,
                  creator: '@fashionista_maya',
                  verified: true,
                  followers: '2.8M',
                  content: 'Summer vibes outfit check! Which style wins?',
                  views: '2.3M',
                  likes: '847K',
                  comments: '12.3K',
                  shares: '45.2K',
                  earnings: '$847.32',
                  growthRate: '+234%',
                  time: '2h',
                  isVideo: true,
                  trending: true,
                  tags: ['#SummerStyle', '#OOTD', '#TrendAlert'],
                  thumbnail: '/api/placeholder/300/500'
                },
                {
                  id: 2,
                  creator: '@stylemaster_alex',
                  verified: true,
                  followers: '1.4M',
                  content: 'Thrifted this vintage jacket for $15! Styling it 3 ways',
                  views: '1.8M',
                  likes: '623K',
                  comments: '8.9K',
                  shares: '32.1K',
                  earnings: '$623.45',
                  growthRate: '+189%',
                  time: '4h',
                  isVideo: true,
                  trending: false,
                  tags: ['#ThriftFind', '#Vintage', '#StyleHack'],
                  thumbnail: '/api/placeholder/300/500'
                },
                {
                  id: 3,
                  creator: '@luxe_life_sara',
                  verified: true,
                  followers: '5.2M',
                  content: 'Designer haul from Paris Fashion Week behind the scenes',
                  views: '4.1M',
                  likes: '1.2M',
                  comments: '24.7K',
                  shares: '87.3K',
                  earnings: '$1,247.89',
                  growthRate: '+456%',
                  time: '6h',
                  isVideo: false,
                  trending: true,
                  tags: ['#PFW', '#Designer', '#Luxury'],
                  thumbnail: '/api/placeholder/300/300'
                },
                {
                  id: 4,
                  creator: '@streetstyle_kim',
                  verified: true,
                  followers: '3.1M',
                  content: 'NYC street style inspiration for fall season',
                  views: '2.8M',
                  likes: '765K',
                  comments: '15.2K',
                  shares: '52.8K',
                  earnings: '$925.67',
                  growthRate: '+312%',
                  time: '8h',
                  isVideo: true,
                  trending: false,
                  tags: ['#StreetStyle', '#NYC', '#FallFashion'],
                  thumbnail: '/api/placeholder/300/500'
                },
                {
                  id: 5,
                  creator: '@minimalist_jane',
                  verified: false,
                  followers: '890K',
                  content: 'Capsule wardrobe essentials under $100',
                  views: '1.2M',
                  likes: '423K',
                  comments: '6.7K',
                  shares: '28.1K',
                  earnings: '$456.23',
                  growthRate: '+156%',
                  time: '12h',
                  isVideo: true,
                  trending: true,
                  tags: ['#Minimalist', '#Budget', '#Capsule'],
                  thumbnail: '/api/placeholder/300/500'
                },
                {
                  id: 6,
                  creator: '@vintage_hunter',
                  verified: true,
                  followers: '1.6M',
                  content: 'Found this 90s Versace piece at a flea market',
                  views: '3.5M',
                  likes: '1.1M',
                  comments: '18.9K',
                  shares: '67.4K',
                  earnings: '$1,123.45',
                  growthRate: '+389%',
                  time: '1d',
                  isVideo: false,
                  trending: true,
                  tags: ['#Vintage', '#Versace', '#FleaMarket'],
                  thumbnail: '/api/placeholder/300/300'
                }
              ].map((post) => (
                <div key={post.id} className="group cursor-pointer">
                  {/* YouTube-style Video Thumbnail */}
                  <div className="relative bg-gradient-to-br from-gray-900 to-gray-700 rounded-lg overflow-hidden aspect-video mb-3">
                    <img 
                      src={`https://picsum.photos/320/180?random=${post.id}`}
                      alt={`${post.creator} post`}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Duration Badge */}
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium">
                      {post.isVideo ? `${Math.floor(Math.random() * 5 + 2)}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}` : 'POST'}
                    </div>
                    
                    {/* Status Badge */}
                    <div className="absolute top-2 left-2">
                      {post.trending ? (
                        <Badge className="bg-orange-500 text-white px-2 py-1 text-xs rounded">
                          TRENDING
                        </Badge>
                      ) : Math.random() > 0.6 ? (
                        <Badge className="bg-red-500 text-white px-2 py-1 text-xs rounded flex items-center gap-1">
                          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                          LIVE
                        </Badge>
                      ) : null}
                    </div>
                    
                    {/* Earnings Indicator */}
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-green-500 text-white px-2 py-1 text-xs rounded font-bold">
                        {post.earnings}
                      </Badge>
                    </div>
                    
                    {/* Live Earning Pulse */}
                    <div className="absolute bottom-2 left-2">
                      <div className="flex items-center gap-1 bg-green-500/80 backdrop-blur-sm rounded-full px-2 py-1">
                        <div className="w-2 h-2 bg-green-300 rounded-full animate-ping"></div>
                        <span className="text-xs text-white font-medium">+${Math.floor(Math.random() * 50)}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Video Info */}
                  <div className="flex gap-3">
                    {/* Creator Avatar */}
                    <div className="w-9 h-9 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">
                        {post.creator.charAt(1).toUpperCase()}
                      </span>
                      {post.verified && (
                        <div className="absolute -bottom-0.5 -right-0.5 bg-blue-500 rounded-full p-0.5">
                          <CheckCircle className="h-2 w-2 text-white" />
                        </div>
                      )}
                    </div>
                    
                    {/* Content Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-black dark:text-white line-clamp-2 mb-1">
                        {post.content}
                      </h3>
                      
                      <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                        <p>{post.creator}</p>
                        <div className="flex items-center gap-2">
                          <span>{post.views} views</span>
                          <span>•</span>
                          <span>{post.time} ago</span>
                        </div>
                        
                        {/* Earnings and Performance Display */}
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-3 h-3 text-green-500" />
                            <span className="text-green-600 font-medium">{post.earnings}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="w-3 h-3 text-blue-500" />
                            <span className="text-blue-600">{post.views}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Heart className="w-3 h-3 text-red-500" />
                            <span className="text-red-600">{post.likes}</span>
                          </div>
                        </div>
                        
                        {/* Growth Rate */}
                        <div className="flex items-center gap-1 mt-1">
                          <TrendingUp className="w-3 h-3 text-green-500" />
                          <span className="text-green-600 font-bold text-xs">{post.growthRate}</span>
                          <span className="text-gray-500 text-xs">growth</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" className="p-1 text-red-500 hover:scale-110 transition-transform">
                            <Heart className="h-5 w-5 fill-current" />
                          </Button>
                          <span className="text-creator-mono text-xs text-gray-300">{post.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" className="p-1 text-blue-400 hover:scale-110 transition-transform">
                            <MessageCircle className="h-5 w-5" />
                          </Button>
                          <span className="text-creator-mono text-xs text-gray-300">{post.comments}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" className="p-1 text-green-400 hover:scale-110 transition-transform">
                            <Share className="h-5 w-5" />
                          </Button>
                          <span className="text-creator-mono text-xs text-gray-300">{post.shares}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="p-1 text-yellow-400 hover:scale-110 transition-transform">
                        <Bookmark className="h-5 w-5" />
                      </Button>
                    </div>

                    {/* Content & Tags */}
                    <div className="space-y-2">
                      <p className="text-creator-body text-white leading-relaxed">{post.content}</p>
                      <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag, i) => (
                          <span 
                            key={i} 
                            className="text-blue-400 text-xs bg-blue-500/10 px-2 py-1 rounded-full border border-blue-500/20 hover:bg-blue-500/20 transition-colors cursor-pointer"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Performance Metrics Bar */}
                    <div className="mt-4 pt-3 border-t border-gray-700/50">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="text-creator-mono text-sm text-white">{post.views}</div>
                          <div className="text-creator-caption text-gray-400">Reach</div>
                        </div>
                        <div>
                          <div className="text-earnings text-sm text-green-400">{post.earnings}</div>
                          <div className="text-creator-caption text-gray-400">Revenue</div>
                        </div>
                        <div>
                          <div className="text-creator-mono text-sm text-purple-400">{((parseInt(post.likes.replace('K', '')) / parseInt(post.views.replace('M', '')) * 1000) * 100).toFixed(1)}%</div>
                          <div className="text-creator-caption text-gray-400">Engagement</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Right Sidebar - Advanced Analytics */}
        <div className="w-80 bg-gray-900 border-l border-gray-800 p-4 space-y-4 overflow-y-auto">
          {/* Real-Time Performance Dashboard */}
          <div className="bg-black rounded-lg p-4">
            <h3 className="text-creator-subtitle mb-3 flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-500" />
              Live Performance
              <Badge className="bg-green-500 text-black text-creator-caption">REAL-TIME</Badge>
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-gray-800 rounded p-3">
                <div className="text-creator-caption text-gray-400">RPM</div>
                <div className="text-earnings text-lg text-green-400">$6.25</div>
                <div className="text-creator-caption text-green-400">↑ 12%</div>
              </div>
              <div className="bg-gray-800 rounded p-3">
                <div className="text-creator-caption text-gray-400">Views/Hr</div>
                <div className="text-metrics text-lg text-blue-400">47.3K</div>
                <div className="text-creator-caption text-blue-400">↑ 8%</div>
              </div>
              <div className="bg-gray-800 rounded p-3">
                <div className="text-creator-caption text-gray-400">Engagement</div>
                <div className="text-metrics text-lg text-purple-400">8.7%</div>
                <div className="text-creator-caption text-purple-400">↑ 5%</div>
              </div>
              <div className="bg-gray-800 rounded p-3">
                <div className="text-creator-caption text-gray-400">Revenue</div>
                <div className="text-earnings text-lg text-yellow-400">${liveEarnings.toFixed(0)}</div>
                <div className="text-creator-caption text-yellow-400">↑ 23%</div>
              </div>
            </div>
          </div>

          {/* AI Content Optimizer */}
          <div className="bg-gradient-to-r from-purple-900 to-blue-900 rounded-lg p-4">
            <h3 className="text-creator-subtitle mb-3 flex items-center gap-2">
              <Zap className="h-5 w-5" />
              AI Content Optimizer
            </h3>
            <div className="space-y-2 text-sm">
              <div className="bg-black/30 rounded p-2">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-green-400 font-medium">Trending Topic Detected</span>
                </div>
                <p className="text-xs text-gray-300">"Sustainable Fashion" could boost views by 34%</p>
              </div>
              <div className="bg-black/30 rounded p-2">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-blue-400 font-medium">Optimal Posting Time</span>
                </div>
                <p className="text-xs text-gray-300">Post in 2h 15m for maximum reach</p>
              </div>
              <div className="bg-black/30 rounded p-2">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-yellow-400 font-medium">Hashtag Recommendation</span>
                </div>
                <p className="text-xs text-gray-300">Add #SustainableStyle for +890K reach</p>
              </div>
            </div>
          </div>

          {/* Brand Collaboration Opportunities */}
          <div className="bg-gradient-to-r from-yellow-900 to-orange-900 rounded-lg p-4">
            <h3 className="text-creator-subtitle mb-3 flex items-center gap-2">
              <Crown className="h-5 w-5 text-yellow-400" />
              Brand Deals Available
            </h3>
            <div className="space-y-3">
              {brandDeals.map((deal, index) => (
                <div key={index} className="bg-black/30 rounded p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-lg">{deal.brand}</span>
                    <span className="text-green-400 font-bold">{deal.offer}</span>
                  </div>
                  <p className="text-xs text-gray-300 mb-2">{deal.requirements}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-red-400">⏰ {deal.deadline}</span>
                    <Button size="sm" className="bg-yellow-500 text-black hover:bg-yellow-400 text-xs">
                      Apply
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Advanced Trending Analytics */}
          <div className="bg-black rounded-lg p-4">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Flame className="h-5 w-5 text-red-500" />
              Trending Intelligence
            </h3>
            <div className="space-y-3">
              {[
                { tag: '#SustainableFashion', posts: '5.2M', growth: '+1,847%', color: 'text-green-400' },
                { tag: '#VintageChic', posts: '3.8M', growth: '+892%', color: 'text-blue-400' },
                { tag: '#StreetStyle', posts: '2.1M', growth: '+456%', color: 'text-purple-400' },
                { tag: '#LuxuryLife', posts: '4.9M', growth: '+234%', color: 'text-yellow-400' }
              ].map((trend, index) => (
                <div key={index} className="flex items-center justify-between text-sm bg-gray-800 rounded p-2">
                  <div>
                    <span className="text-blue-400 font-medium">{trend.tag}</span>
                    <div className="text-xs text-gray-400">{trend.posts} posts</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-xs font-bold ${trend.color}`}>{trend.growth}</div>
                    <div className="text-xs text-gray-400">24h</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Goals Tracker */}
          <div className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-lg p-4">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Target className="h-5 w-5 text-indigo-400" />
              Monthly Goals
            </h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Views Target</span>
                  <span className="text-blue-400">67.2K / 100K</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{width: '67.2%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Earnings Target</span>
                  <span className="text-green-400">$347 / $500</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{width: '69.4%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Engagement Rate</span>
                  <span className="text-purple-400">4.2% / 5.0%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-purple-400 h-2 rounded-full" style={{width: '84%'}}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Creator Fund Status */}
          <div className="bg-gradient-to-r from-green-900 to-emerald-900 rounded-lg p-4">
            <h3 className="font-bold mb-2 flex items-center gap-2">
              <Gift className="h-5 w-5 text-green-400" />
              Creator Fund Elite
            </h3>
            <div className="bg-black/30 rounded p-3 mb-3">
              <div className="text-2xl font-bold text-green-400 mb-1">$12,847</div>
              <div className="text-sm text-green-200">Monthly earnings</div>
              <div className="text-xs text-gray-400">Top 5% of creators</div>
            </div>
            <Button size="sm" className="w-full bg-green-500 text-black hover:bg-green-400 font-bold">
              Claim $2,500 Bonus
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  // Advanced Content Editor - Professional Grade Editing Suite
  const ContentEditorView = () => (
    <div className="fixed inset-0 bg-black z-50">
      <div className="flex h-full">
        {/* Main Edit Area with Timeline */}
        <div className="flex-1 flex flex-col">
          {/* Editor Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-800">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setActiveView('feed')}
                className="text-white"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Back
              </Button>
              <Badge className="bg-red-500 text-white">EDITING</Badge>
              <span className="text-white text-sm">fashion_reel_2024.mp4</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="text-white">
                <Download className="h-4 w-4 mr-1" />
                Export
              </Button>
              <Button 
                size="sm" 
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                onClick={handlePublish}
              >
                <Send className="h-4 w-4 mr-1" />
                Publish & Earn
              </Button>
            </div>
          </div>

          {/* Main Preview Area */}
          <div className="flex-1 flex items-center justify-center bg-gray-900 relative">
            <div className="w-80 h-[600px] bg-black rounded-lg overflow-hidden relative shadow-2xl">
              <div className="w-full h-full bg-gradient-to-br from-purple-900 via-pink-900 to-blue-900 flex items-center justify-center">
                <div className="text-center text-white">
                  <Video className="h-20 w-20 mx-auto mb-4" />
                  <p className="text-xl font-bold">Premium Content</p>
                  <p className="text-sm text-white/60">4K • 60fps • HDR</p>
                </div>
              </div>
              
              {/* Live Earnings Preview */}
              <div className="absolute top-4 right-4 bg-green-500 rounded-full px-3 py-1 animate-pulse">
                <div className="flex items-center gap-1">
                  <DollarSign className="h-3 w-3 text-black" />
                  <span className="text-xs font-bold text-black">${metrics.estimatedEarnings.toFixed(0)}</span>
                </div>
              </div>

              {/* Content Overlay UI */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-black/70 backdrop-blur-sm rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                    <span className="text-white text-sm font-medium">@your_username</span>
                  </div>
                  <p className="text-white text-xs">{caption || "Your amazing caption here..."}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {autoHashtags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="text-blue-400 text-xs">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Advanced Editing Tools Overlay */}
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 space-y-3">
              {[
                { icon: Sparkles, label: 'AI Enhance', color: 'from-purple-500 to-blue-500' },
                { icon: Filter, label: 'Pro Filters', color: 'from-blue-500 to-cyan-500' },
                { icon: Music, label: 'Audio Mix', color: 'from-green-500 to-emerald-500' },
                { icon: Wand2, label: 'Beauty AI', color: 'from-pink-500 to-rose-500' },
                { icon: Layers, label: '3D Effects', color: 'from-orange-500 to-red-500' }
              ].map(({ icon: Icon, label, color }) => (
                <Button
                  key={label}
                  variant="ghost"
                  size="sm"
                  className={`w-12 h-12 rounded-full bg-gradient-to-r ${color} text-white shadow-lg hover:scale-110 transition-transform`}
                >
                  <Icon className="h-5 w-5" />
                </Button>
              ))}
            </div>
          </div>

          {/* Timeline Editor */}
          <div className="h-32 bg-gray-800 border-t border-gray-700 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white text-sm font-medium">Timeline</span>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="ghost" className="text-white">
                  <Play className="h-4 w-4" />
                </Button>
                <span className="text-white text-xs">00:15 / 00:30</span>
              </div>
            </div>
            <div className="h-16 bg-gray-900 rounded-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 opacity-50"></div>
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-white"></div>
              <div className="flex items-center h-full px-2 text-white text-xs space-x-4">
                <span>Intro</span>
                <span>Main</span>
                <span>Outro</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Right Panel - Professional Tools */}
        <div className="w-96 bg-gray-900 border-l border-gray-800 p-4 space-y-4 overflow-y-auto">
          {/* AI Content Assistant */}
          <div className="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-lg p-4">
            <h3 className="text-white font-bold mb-3 flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-400" />
              AI Content Assistant
            </h3>
            <div className="space-y-3">
              <div className="bg-black/30 rounded p-3">
                <div className="text-green-400 text-sm font-medium mb-1">✨ Smart Suggestion</div>
                <p className="text-xs text-gray-300">Add trending music "Viral Fashion Beat" for +45% engagement</p>
                <Button size="sm" className="mt-2 bg-green-500 text-black text-xs">Apply</Button>
              </div>
              <div className="bg-black/30 rounded p-3">
                <div className="text-blue-400 text-sm font-medium mb-1">🎯 Optimization</div>
                <p className="text-xs text-gray-300">Crop to 9:16 ratio recommended for mobile views</p>
                <Button size="sm" className="mt-2 bg-blue-500 text-white text-xs">Auto-Crop</Button>
              </div>
            </div>
          </div>

          {/* Caption & Hashtags with AI */}
          <div className="bg-black rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <Label className="text-white text-sm">Caption</Label>
              <Button size="sm" variant="ghost" className="text-purple-400 text-xs">
                <Sparkles className="h-3 w-3 mr-1" />
                AI Generate
              </Button>
            </div>
            <Textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write something amazing that will go viral..."
              className="bg-gray-800 border-gray-600 text-white"
              rows={4}
            />
            <div className="mt-2 text-xs text-gray-400">
              {caption.length}/2200 characters • Viral potential: 
              <span className="text-green-400 font-bold ml-1">High</span>
            </div>
          </div>

          <div className="bg-black rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <Label className="text-white text-sm">Hashtags</Label>
              <Badge className="bg-purple-500 text-white text-xs">AI-Optimized</Badge>
            </div>
            <Input
              value={hashtags}
              onChange={(e) => setHashtags(e.target.value)}
              placeholder="#fashion #style #ootd"
              className="bg-gray-800 border-gray-600 text-white"
            />
            {autoHashtags.length > 0 && (
              <div className="mt-2">
                <div className="text-xs text-gray-400 mb-1">AI Suggestions:</div>
                <div className="flex flex-wrap gap-1">
                  {autoHashtags.map((tag, i) => (
                    <Button
                      key={i}
                      size="sm"
                      variant="ghost"
                      className="text-xs text-blue-400 hover:bg-blue-900/30 p-1 h-auto"
                      onClick={() => setHashtags(prev => prev + ' ' + tag)}
                    >
                      {tag}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Advanced Monetization Settings */}
          <div className="bg-gradient-to-r from-green-900 to-emerald-900 rounded-lg p-4">
            <h3 className="text-white font-bold mb-3 flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-400" />
              Revenue Optimization
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="text-green-200 text-sm">Premium Monetization</Label>
                <Switch checked={enableMonetization} onCheckedChange={setEnableMonetization} />
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-black/30 rounded p-2">
                  <div className="text-green-400 font-bold">${metrics.adRevenue.toFixed(2)}</div>
                  <div className="text-xs text-gray-300">Ad Revenue</div>
                </div>
                <div className="bg-black/30 rounded p-2">
                  <div className="text-purple-400 font-bold">${metrics.creatorFundBonus.toFixed(2)}</div>
                  <div className="text-xs text-gray-300">Creator Fund</div>
                </div>
                <div className="bg-black/30 rounded p-2">
                  <div className="text-yellow-400 font-bold">${metrics.engagementBonus.toFixed(2)}</div>
                  <div className="text-xs text-gray-300">Engagement</div>
                </div>
                <div className="bg-black/30 rounded p-2">
                  <div className="text-blue-400 font-bold">$47.50</div>
                  <div className="text-xs text-gray-300">Brand Bonus</div>
                </div>
              </div>

              <div className="bg-black/30 rounded p-3">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">
                    ${(metrics.estimatedEarnings + 47.50).toFixed(2)}
                  </div>
                  <div className="text-xs text-gray-300">Total Estimated Earnings</div>
                  <div className="text-xs text-green-400 mt-1">+23% vs last post</div>
                </div>
              </div>
            </div>
          </div>

          {/* Collaboration Tools */}
          <div className="bg-gradient-to-r from-blue-900 to-cyan-900 rounded-lg p-4">
            <h3 className="text-white font-bold mb-3 flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-400" />
              Collaboration
            </h3>
            <div className="space-y-2">
              <Button 
                size="sm" 
                className="w-full bg-blue-500 text-white justify-start"
                onClick={() => setCollaborationMode(!collaborationMode)}
              >
                <UserPlus className="h-4 w-4 mr-2" />
                Invite Collaborators
              </Button>
              <Button size="sm" variant="ghost" className="w-full text-blue-400 justify-start">
                <Share className="h-4 w-4 mr-2" />
                Share for Review
              </Button>
              <div className="text-xs text-gray-400 mt-2">
                2 collaborators online • Last edit 5 min ago
              </div>
            </div>
          </div>

          {/* Publishing Schedule */}
          <div className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-white font-bold mb-3 flex items-center gap-2">
              <Clock className="h-5 w-5 text-orange-400" />
              Smart Scheduling
            </h3>
            <div className="space-y-2">
              <Button size="sm" className="w-full bg-orange-500 text-white">
                Schedule for Peak Time
              </Button>
              <div className="text-xs text-gray-400">
                Optimal time: Today 7:30 PM EST
                <br />
                Expected reach: +34% higher
              </div>
            </div>
          </div>

          {/* Content Library */}
          <div className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-white font-bold mb-3 flex items-center gap-2">
              <Bookmark className="h-5 w-5 text-purple-400" />
              Content Library
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="aspect-square bg-gradient-to-br from-purple-600 to-pink-600 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Main render logic based on activeView
  if (activeView === 'camera') {
    return <CameraView />;
  }

  if (showEditor || activeView === 'editor') {
    return <ContentEditorView />;
  }

  return <SocialFeedView />;
}
}