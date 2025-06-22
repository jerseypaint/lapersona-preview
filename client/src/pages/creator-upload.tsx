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
  RefreshCw,
  Edit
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
  const [autoHashtags, setAutoHashtags] = useState<string[]>([]);
  const [trendingMusic, setTrendingMusic] = useState<any[]>([]);
  const [liveViewers, setLiveViewers] = useState(127);
  const [brandDeals, setBrandDeals] = useState<any[]>([]);
  const [scheduledPosts, setScheduledPosts] = useState<any[]>([]);
  const [contentLibrary, setContentLibrary] = useState<any[]>([]);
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
    if (caption.length > 0) {
      const generatedTags = [
        '#AI_Generated_Fashion', '#TrendingNow', '#StyleInfluencer', 
        '#FashionForward', '#OOTD', '#CreatorStudio'
      ];
      setAutoHashtags(generatedTags);
    }
  }, [caption]);

  useEffect(() => {
    setTrendingMusic([
      { id: 1, name: 'Viral Fashion Beat 2024', artist: 'TrendSound', duration: '0:30' },
      { id: 2, name: 'Luxury Vibes', artist: 'StyleBeats', duration: '0:45' },
      { id: 3, name: 'Runway Energy', artist: 'FashionMusic', duration: '0:60' }
    ]);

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
    const adRevenue = (estimatedViews / 1000) * 3.2 * 0.65;
    const creatorFundBonus = Math.min(estimatedViews * 0.008, 2500);
    const engagementBonus = (estimatedViews * 0.087) * 0.05;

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 text-white">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Creator Studio
          </h1>
          <p className="text-gray-300 text-lg">Create content that earns. Upload, edit, and monetize in real-time.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-black/50 border-purple-500/30">
            <CardContent className="p-4 text-center">
              <DollarSign className="h-8 w-8 text-green-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-400">${metrics.estimatedEarnings.toFixed(0)}</div>
              <div className="text-sm text-gray-400">Est. Earnings</div>
            </CardContent>
          </Card>
          
          <Card className="bg-black/50 border-blue-500/30">
            <CardContent className="p-4 text-center">
              <Eye className="h-8 w-8 text-blue-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-400">{metrics.estimatedViews.toLocaleString()}</div>
              <div className="text-sm text-gray-400">Est. Views</div>
            </CardContent>
          </Card>
          
          <Card className="bg-black/50 border-pink-500/30">
            <CardContent className="p-4 text-center">
              <Heart className="h-8 w-8 text-pink-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-pink-400">8.7%</div>
              <div className="text-sm text-gray-400">Engagement</div>
            </CardContent>
          </Card>
          
          <Card className="bg-black/50 border-orange-500/30">
            <CardContent className="p-4 text-center">
              <TrendingUp className="h-8 w-8 text-orange-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-orange-400">+127%</div>
              <div className="text-sm text-gray-400">Growth</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Upload & Controls */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upload Section */}
            <Card className="bg-black/50 border-purple-500/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-purple-400" />
                  Content Upload
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* File Upload */}
                <div className="border-2 border-dashed border-purple-500/30 rounded-lg p-8 text-center hover:border-purple-400 transition-colors">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/*,image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  {uploadedFile ? (
                    <div className="space-y-2">
                      <Video className="h-12 w-12 text-green-400 mx-auto" />
                      <p className="font-medium text-green-400">{uploadedFile.name}</p>
                      <p className="text-sm text-gray-400">Ready for editing</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <ImageIcon className="h-12 w-12 text-purple-400 mx-auto" />
                      <div>
                        <p className="font-medium mb-2">Upload your content</p>
                        <p className="text-sm text-gray-400 mb-4">Drag and drop or click to browse</p>
                        <Button 
                          onClick={() => fileInputRef.current?.click()}
                          className="bg-purple-600 hover:bg-purple-700"
                        >
                          Browse Files
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Record Button */}
                <div className="text-center">
                  <Button
                    size="lg"
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`w-20 h-20 rounded-full ${
                      isRecording 
                        ? 'bg-red-600 hover:bg-red-700 animate-pulse' 
                        : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                    }`}
                  >
                    {isRecording ? (
                      <Square className="h-8 w-8 text-white fill-current" />
                    ) : (
                      <Video className="h-8 w-8" />
                    )}
                  </Button>
                  {isRecording && (
                    <div className="mt-2 text-red-400 font-medium">
                      Recording: {formatTime(recordingDuration)}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Content Details */}
            <Card className="bg-black/50 border-purple-500/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Edit className="h-5 w-5 text-purple-400" />
                  Content Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Caption */}
                <div>
                  <Label htmlFor="caption">Caption</Label>
                  <Textarea
                    id="caption"
                    placeholder="Write an engaging caption..."
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    className="bg-gray-800 border-gray-600 text-white"
                  />
                </div>

                {/* Hashtags */}
                <div>
                  <Label htmlFor="hashtags">Hashtags</Label>
                  <Input
                    id="hashtags"
                    placeholder="#fashion #style #trendy"
                    value={hashtags}
                    onChange={(e) => setHashtags(e.target.value)}
                    className="bg-gray-800 border-gray-600 text-white"
                  />
                  {autoHashtags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {autoHashtags.map((tag, i) => (
                        <Badge 
                          key={i}
                          variant="secondary" 
                          className="cursor-pointer hover:bg-purple-600"
                          onClick={() => setHashtags(prev => prev + ' ' + tag)}
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                {/* Category */}
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select value={contentCategory} onValueChange={setContentCategory}>
                    <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fashion">Fashion</SelectItem>
                      <SelectItem value="beauty">Beauty</SelectItem>
                      <SelectItem value="lifestyle">Lifestyle</SelectItem>
                      <SelectItem value="streetwear">Streetwear</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Monetization Toggle */}
                <div className="flex items-center justify-between">
                  <Label htmlFor="monetization">Enable Monetization</Label>
                  <Switch
                    id="monetization"
                    checked={enableMonetization}
                    onCheckedChange={setEnableMonetization}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Analytics & Tools */}
          <div className="space-y-6">
            {/* Live Earnings */}
            <Card className="bg-black/50 border-green-500/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  Live Earnings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400 mb-2">
                    ${liveEarnings.toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-400">Per minute</div>
                </div>
              </CardContent>
            </Card>

            {/* Brand Deals */}
            <Card className="bg-black/50 border-yellow-500/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="h-5 w-5 text-yellow-400" />
                  Brand Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {brandDeals.map((deal, i) => (
                  <div key={i} className="bg-gray-800 rounded-lg p-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">{deal.brand}</span>
                      <span className="text-green-400 font-bold">{deal.offer}</span>
                    </div>
                    <div className="text-xs text-gray-400">
                      {deal.requirements}
                    </div>
                    <div className="text-xs text-orange-400 mt-1">
                      Deadline: {deal.deadline}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Publish Button */}
            <Button
              onClick={handlePublish}
              size="lg"
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 h-12"
            >
              <Send className="h-5 w-5 mr-2" />
              Publish & Earn
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}