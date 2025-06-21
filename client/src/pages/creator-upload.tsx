import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
  Zap,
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
  Lightning,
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
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const calculateEarnings = (): ContentMetrics => {
    const baseViews = contentType === 'reel' ? 150000 : contentType === 'video' ? 250000 : 80000;
    const hashtagMultiplier = hashtags.split('#').length > 5 ? 1.3 : 1.0;
    const productMultiplier = hashtags.includes('#product') ? 1.5 : 1.0;
    const categoryMultiplier = contentCategory === 'fashion' ? 1.8 : contentCategory === 'beauty' ? 1.6 : 1.2;
    
    const estimatedViews = Math.round(baseViews * hashtagMultiplier * productMultiplier * categoryMultiplier);
    const adRevenue = (estimatedViews / 1000) * 3.2 * 0.65; // $3.20 RPM, 65% creator share
    const creatorFundBonus = estimatedViews > 100000 ? (estimatedViews / 1000) * 2.5 : 0;
    const engagementBonus = estimatedViews * 0.08 * 0.35; // 8% engagement rate, $0.35 per engagement
    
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
      toast({
        title: "File Uploaded",
        description: `${file.name} uploaded successfully`,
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
          <div className="w-full h-full bg-gradient-to-br from-purple-900 via-black to-pink-900 flex items-center justify-center">
            <div className="text-white text-center">
              <Camera className="h-20 w-20 mx-auto mb-6 text-white/80" />
              <p className="text-xl font-medium mb-2">Create Amazing Content</p>
              <p className="text-white/60">Tap record or upload to start earning</p>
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

        {/* Live Earnings Overlay */}
        {showEarningsPreview && (
          <div className="absolute top-32 right-4 bg-black/80 backdrop-blur-sm rounded-xl p-3 text-white">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs">LIVE EARNINGS</span>
            </div>
            <div className="text-lg font-bold text-green-400">
              ${liveEarnings.toFixed(2)}
            </div>
            <div className="text-xs text-white/60">Per minute</div>
          </div>
        )}
      </div>

      {/* Right Side Tools (TikTok Style) */}
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex flex-col gap-4">
        {[
          { icon: Sparkles, label: 'Effects', active: false },
          { icon: Filter, label: 'Filters', active: selectedFilters.length > 0 },
          { icon: Music, label: 'Sounds', active: selectedMusic !== '' },
          { icon: Wand2, label: 'Beauty', active: false },
          { icon: Layers, label: 'AR', active: false },
          { icon: Lightning, label: 'AI', active: true }
        ].map(({ icon: Icon, label, active }) => (
          <Button
            key={label}
            variant="ghost"
            size="sm"
            className={`w-12 h-12 rounded-full backdrop-blur-sm ${
              active ? 'bg-white text-black' : 'bg-white/20 text-white hover:bg-white/30'
            }`}
            onClick={() => {
              if (label === 'AI') setShowEarningsPreview(!showEarningsPreview);
            }}
          >
            <Icon className="h-5 w-5" />
          </Button>
        ))}
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex items-center justify-center gap-8">
          {/* Upload Gallery */}
          <Button
            variant="ghost"
            size="lg"
            className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30"
            onClick={() => fileInputRef.current?.click()}
          >
            <ImageIcon className="h-6 w-6" />
          </Button>

          {/* Record Button */}
          <div className="relative">
            <Button
              size="lg"
              className={`w-20 h-20 rounded-full transition-all duration-300 ${
                isRecording 
                  ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                  : 'bg-white hover:bg-gray-200'
              }`}
              onClick={isRecording ? stopRecording : startRecording}
            >
              {isRecording ? (
                <Square className="h-8 w-8 text-white fill-current" />
              ) : (
                <Circle className="h-12 w-12 text-black border-4 border-black rounded-full" />
              )}
            </Button>
            {/* Outer Ring Animation */}
            {isRecording && (
              <div className="absolute inset-0 w-20 h-20 border-4 border-red-500 rounded-full animate-ping"></div>
            )}
          </div>

          {/* Flip Camera */}
          <Button
            variant="ghost"
            size="lg"
            className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30"
          >
            <RefreshCw className="h-6 w-6" />
          </Button>
        </div>

        {/* Content Type Selector */}
        <div className="flex items-center justify-center mt-4 gap-2">
          {['Photo', 'Reel', 'Video', 'Live'].map((type) => (
            <Button
              key={type}
              variant="ghost"
              size="sm"
              className={`text-white px-3 py-1 rounded-full text-sm ${
                contentType === type.toLowerCase() 
                  ? 'bg-white text-black' 
                  : 'hover:bg-white/20'
              }`}
              onClick={() => setContentType(type.toLowerCase())}
            >
              {type}
            </Button>
          ))}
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
            <h1 className="text-xl font-bold">Creator Studio</h1>
            <Badge className="bg-green-500 text-black">LIVE</Badge>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs text-gray-400">Today's Earnings</p>
              <p className="text-lg font-bold text-green-400">${liveEarnings.toFixed(2)}</p>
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
                <span className="ml-3 hidden lg:block">{label}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Center - Main Feed */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-md mx-auto">
            {/* Story-like Cards */}
            <div className="space-y-1">
              {[
                {
                  id: 1,
                  creator: '@fashionista_maya',
                  content: 'Summer vibes outfit check! Which style wins?',
                  views: '2.3M',
                  earnings: '$847.32',
                  time: '2h',
                  isVideo: true,
                  thumbnail: '/api/placeholder/300/500'
                },
                {
                  id: 2,
                  creator: '@stylemaster_alex',
                  content: 'Thrifted this vintage jacket for $15! Styling it 3 ways',
                  views: '1.8M',
                  earnings: '$623.45',
                  time: '4h',
                  isVideo: true,
                  thumbnail: '/api/placeholder/300/500'
                },
                {
                  id: 3,
                  creator: '@luxe_life_sara',
                  content: 'Designer haul from Paris Fashion Week behind the scenes',
                  views: '4.1M',
                  earnings: '$1,247.89',
                  time: '6h',
                  isVideo: false,
                  thumbnail: '/api/placeholder/300/300'
                }
              ].map((post) => (
                <div key={post.id} className="bg-gray-900 rounded-lg overflow-hidden">
                  {/* Post Header */}
                  <div className="p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                      <div>
                        <p className="font-medium text-sm">{post.creator}</p>
                        <p className="text-xs text-gray-400">{post.time} ago</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Post Content */}
                  <div className="relative">
                    <div className="aspect-[9/16] bg-gradient-to-br from-purple-900 via-pink-900 to-blue-900 flex items-center justify-center">
                      {post.isVideo ? (
                        <div className="text-center">
                          <Play className="h-16 w-16 mb-4 text-white/80" />
                          <p className="text-white/60">Tap to play</p>
                        </div>
                      ) : (
                        <div className="text-center">
                          <ImageIcon className="h-16 w-16 mb-4 text-white/80" />
                          <p className="text-white/60">Fashion post</p>
                        </div>
                      )}
                    </div>
                    
                    {/* Overlay Stats */}
                    <div className="absolute top-3 right-3 space-y-2">
                      <div className="bg-black/60 backdrop-blur-sm rounded-full px-2 py-1">
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          <span className="text-xs font-medium">{post.views}</span>
                        </div>
                      </div>
                      <div className="bg-green-500/80 backdrop-blur-sm rounded-full px-2 py-1">
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-3 w-3" />
                          <span className="text-xs font-bold text-black">{post.earnings}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Post Actions */}
                  <div className="p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" className="p-0">
                          <Heart className="h-5 w-5 text-red-500 fill-current" />
                        </Button>
                        <Button variant="ghost" size="sm" className="p-0">
                          <MessageCircle className="h-5 w-5" />
                        </Button>
                        <Button variant="ghost" size="sm" className="p-0">
                          <Share className="h-5 w-5" />
                        </Button>
                      </div>
                      <Button variant="ghost" size="sm" className="p-0">
                        <Bookmark className="h-5 w-5" />
                      </Button>
                    </div>
                    <p className="text-sm">{post.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar - Live Stats */}
        <div className="w-80 bg-gray-900 border-l border-gray-800 p-4 space-y-4">
          <div className="bg-black rounded-lg p-4">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Lightning className="h-5 w-5 text-yellow-500" />
              Live Performance
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Current RPM:</span>
                <span className="text-green-400 font-bold">$6.25</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Views/Hour:</span>
                <span className="text-blue-400 font-bold">47.3K</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Engagement:</span>
                <span className="text-purple-400 font-bold">8.7%</span>
              </div>
            </div>
          </div>

          <div className="bg-black rounded-lg p-4">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Flame className="h-5 w-5 text-red-500" />
              Trending Now
            </h3>
            <div className="space-y-2">
              {['#FashionWeek', '#OOTD', '#StyleChallenge', '#VintageFind'].map((tag) => (
                <div key={tag} className="flex items-center justify-between text-sm">
                  <span className="text-blue-400">{tag}</span>
                  <span className="text-gray-400">2.3M posts</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-900 to-emerald-900 rounded-lg p-4">
            <h3 className="font-bold mb-2">Creator Fund Eligible</h3>
            <p className="text-sm text-green-200 mb-3">Your next post could earn up to $2,500</p>
            <Button size="sm" className="w-full bg-green-500 text-black hover:bg-green-400">
              Apply Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  // Content Editor View - Similar to TikTok/Instagram editing but enhanced
  const ContentEditorView = () => (
    <div className="fixed inset-0 bg-black z-50">
      <div className="flex h-full">
        {/* Main Edit Area */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-80 h-[600px] bg-gray-900 rounded-lg overflow-hidden relative">
            <div className="w-full h-full bg-gradient-to-br from-purple-900 via-pink-900 to-blue-900 flex items-center justify-center">
              <div className="text-center text-white">
                <Video className="h-16 w-16 mx-auto mb-4" />
                <p className="text-lg">Your Content</p>
                <p className="text-sm text-white/60">Ready for editing</p>
              </div>
            </div>
            
            {/* Live Earnings Preview */}
            <div className="absolute top-4 right-4 bg-green-500 rounded-full px-3 py-1">
              <div className="flex items-center gap-1">
                <DollarSign className="h-3 w-3 text-black" />
                <span className="text-xs font-bold text-black">${metrics.estimatedEarnings.toFixed(0)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Edit Tools */}
        <div className="w-80 bg-gray-900 p-4 space-y-4 overflow-y-auto">
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setActiveView('feed')}
              className="text-white"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back
            </Button>
            <Button 
              size="sm" 
              className="bg-white text-black"
              onClick={handlePublish}
            >
              Publish
            </Button>
          </div>

          {/* Caption */}
          <div>
            <Label className="text-white text-sm">Caption</Label>
            <Textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write something amazing..."
              className="mt-2 bg-black border-gray-700 text-white"
              rows={3}
            />
          </div>

          {/* Hashtags */}
          <div>
            <Label className="text-white text-sm">Hashtags</Label>
            <Input
              value={hashtags}
              onChange={(e) => setHashtags(e.target.value)}
              placeholder="#fashion #style #ootd"
              className="mt-2 bg-black border-gray-700 text-white"
            />
          </div>

          {/* Content Category */}
          <div>
            <Label className="text-white text-sm">Category</Label>
            <Select value={contentCategory} onValueChange={setContentCategory}>
              <SelectTrigger className="mt-2 bg-black border-gray-700 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-black border-gray-700">
                <SelectItem value="fashion">Fashion & Style</SelectItem>
                <SelectItem value="beauty">Beauty & Makeup</SelectItem>
                <SelectItem value="luxury">Luxury Fashion</SelectItem>
                <SelectItem value="streetwear">Streetwear</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Earnings Breakdown */}
          <div className="bg-black rounded-lg p-4">
            <h3 className="text-white font-bold mb-3">Earnings Prediction</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Views Payment:</span>
                <span className="text-green-400">${metrics.adRevenue.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Creator Fund:</span>
                <span className="text-purple-400">${metrics.creatorFundBonus.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Engagement:</span>
                <span className="text-yellow-400">${metrics.engagementBonus.toFixed(2)}</span>
              </div>
              <hr className="border-gray-700" />
              <div className="flex justify-between font-bold">
                <span className="text-white">Total:</span>
                <span className="text-green-400">${metrics.estimatedEarnings.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Monetization Toggle */}
          <div className="bg-blue-900/30 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Label className="text-blue-400">Enable Monetization</Label>
              <Switch checked={enableMonetization} onCheckedChange={setEnableMonetization} />
            </div>
            <p className="text-xs text-gray-400">Earn from ads, creator funds, and performance bonuses</p>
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