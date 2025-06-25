import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { 
  Upload, Video, Camera, Image as ImageIcon, Play, Send, X, CheckCircle, ThumbsUp, 
  MessageCircle, Share, Zap, Heart, Eye, Bookmark, MoreHorizontal, Music, Filter,
  Sparkles, Users, Crown, TrendingUp, Clock, DollarSign, Globe, Lock, Target,
  Mic, Settings, Plus, Square, Circle, Star, Flame, Gift, Copy, Download, 
  ArrowRight, Layers, Palette, Hash, AtSign, MapPin, Wand2, Maximize2
} from 'lucide-react';

interface ContentItem {
  id: string;
  type: 'video' | 'image' | 'story' | 'reel' | 'post';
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
  aspectRatio: 'square' | 'vertical' | 'horizontal';
  platform: 'instagram' | 'tiktok' | 'youtube' | 'snapchat';
}

export default function CreatorUpload() {
  const [activeTab, setActiveTab] = useState('feed');
  const [contentType, setContentType] = useState('video');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [isLive, setIsLive] = useState(false);
  const [liveViewers, setLiveViewers] = useState(0);
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [contentCategory, setContentCategory] = useState('fashion');
  const [enableMonetization, setEnableMonetization] = useState(true);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [selectedMusic, setSelectedMusic] = useState('');
  const [crossPost, setCrossPost] = useState({
    instagram: true,
    tiktok: true,
    youtube: false,
    snapchat: false
  });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const contentFeed: ContentItem[] = [
    {
      id: '1',
      type: 'video',
      title: 'Learn the Trick to High-Impact UGC - Popular Pays Makes It Simple!',
      thumbnail: 'https://images.unsplash.com/photo-1611095973763-414019e72400?w=400&h=250&fit=crop',
      duration: '2:15',
      views: '1.2M',
      timeAgo: '2 hours ago',
      creator: 'Popular Pays',
      verified: true,
      likes: '89K',
      comments: '2.1K',
      shares: '856',
      category: 'fashion',
      description: 'Just social let\'s be real today\'s audiences can spot staged brand photos...',
      tags: ['#UGC', '#Marketing', '#ContentCreator'],
      aspectRatio: 'horizontal',
      platform: 'youtube'
    },
    {
      id: '2',
      type: 'reel',
      title: 'CLUB PARADISE',
      thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=250&fit=crop',
      duration: '0:30',
      views: '856K',
      timeAgo: '5 hours ago',
      creator: 'Drake',
      verified: true,
      likes: '156K',
      comments: '12.5K',
      shares: '4.2K',
      category: 'music',
      description: 'New track dropping soon',
      tags: ['#Music', '#Drake', '#ClubParadise'],
      aspectRatio: 'vertical',
      platform: 'instagram'
    },
    {
      id: '3',
      type: 'post',
      title: 'Summer Fashion Trends 2024',
      thumbnail: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
      views: '45K',
      timeAgo: '1 day ago',
      creator: 'Fashion Weekly',
      verified: true,
      likes: '3.2K',
      comments: '287',
      shares: '156',
      category: 'fashion',
      description: 'The hottest trends for summer',
      tags: ['#Fashion', '#Summer2024', '#Trends'],
      aspectRatio: 'square',
      platform: 'instagram'
    },
    {
      id: '4',
      type: 'story',
      title: 'Behind the Scenes',
      thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=600&fit=crop',
      duration: '0:15',
      views: '23K',
      timeAgo: '4 hours ago',
      creator: 'StyleInfluencer',
      verified: false,
      likes: '1.8K',
      comments: '94',
      shares: '67',
      category: 'lifestyle',
      description: 'Getting ready for the shoot',
      tags: ['#BTS', '#Fashion', '#Lifestyle'],
      aspectRatio: 'vertical',
      platform: 'snapchat'
    },
    {
      id: '5',
      type: 'reel',
      title: 'DONALD GLOVER ON ADVICE THAT CHANGED HIS CAREER',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
      duration: '0:58',
      views: '89K',
      timeAgo: '3 days ago',
      creator: 'WSJ',
      verified: true,
      likes: '12K',
      comments: '567',
      shares: '289',
      category: 'news',
      description: 'Donald Glover shares career advice',
      tags: ['#DonaldGlover', '#Career', '#Advice'],
      aspectRatio: 'vertical',
      platform: 'tiktok'
    },
    {
      id: '6',
      type: 'video',
      title: 'FlaqueBoyMax Music Production Secrets',
      thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop',
      duration: '12:34',
      views: '145K',
      timeAgo: '1 day ago',
      creator: 'FlaqueBoyMax',
      verified: false,
      likes: '23K',
      comments: '1.2K',
      shares: '456',
      category: 'music',
      description: 'How I produce my biggest hits',
      tags: ['#MusicProduction', '#Producer', '#Tutorial'],
      aspectRatio: 'horizontal',
      platform: 'youtube'
    }
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setShowCreateModal(true);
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
      description: "Creating your content...",
    });
  };

  const stopRecording = () => {
    setIsRecording(false);
    setUploadedFile(new File([], `recorded_${Date.now()}.mp4`));
    setShowCreateModal(true);
    toast({
      title: "Recording Complete",
      description: "Your content is ready for editing",
    });
  };

  const goLive = () => {
    setIsLive(true);
    setLiveViewers(1);
    toast({
      title: "Going Live!",
      description: "You're now broadcasting live",
    });
  };

  const endLive = () => {
    setIsLive(false);
    setLiveViewers(0);
    toast({
      title: "Live Stream Ended",
      description: "Your live stream has been saved",
    });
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
      description: `Content live on ${platforms.join(', ')}`,
    });
  };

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
    let interval: NodeJS.Timeout;
    if (isLive) {
      interval = setInterval(() => {
        setLiveViewers(prev => prev + Math.floor(Math.random() * 5));
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isLive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getPlatformIcon = (platform: string) => {
    const icons = {
      instagram: '📷',
      tiktok: '🎵',
      youtube: '📺',
      snapchat: '👻'
    };
    return icons[platform as keyof typeof icons] || '📱';
  };

  const ContentCard = ({ content }: { content: ContentItem }) => (
    <div className="group cursor-pointer">
      <div 
        className={`relative rounded-xl overflow-hidden bg-black transition-all duration-300 hover:scale-105 ${
          content.aspectRatio === 'square' ? 'aspect-square' :
          content.aspectRatio === 'vertical' ? 'aspect-[9/16]' : 'aspect-video'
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

          {/* Platform Badge */}
          <div className="absolute top-2 left-2 bg-black/80 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
            <span>{getPlatformIcon(content.platform)}</span>
            <span className="uppercase">{content.type}</span>
          </div>

          {/* Duration/Views Badge */}
          <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium">
            {content.duration || `${content.views} views`}
          </div>

          {/* Category Badge */}
          <div className="absolute top-2 right-2">
            <Badge 
              variant="secondary"
              className={`
                ${content.category === 'music' ? 'bg-purple-600 text-white' : ''}
                ${content.category === 'fashion' ? 'bg-pink-600 text-white' : ''}
                ${content.category === 'lifestyle' ? 'bg-green-600 text-white' : ''}
                ${content.category === 'news' ? 'bg-red-600 text-white' : ''}
              `}
            >
              {content.category.toUpperCase()}
            </Badge>
          </div>

          {/* Live Badge */}
          {content.type === 'story' && (
            <div className="absolute bottom-2 left-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              LIVE
            </div>
          )}
        </div>

        {/* Content Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <h3 className="text-white font-medium text-sm mb-2 leading-tight overflow-hidden">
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

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1 text-gray-300">
                <Heart className="h-3 w-3" />
                <span>{content.likes}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-300">
                <MessageCircle className="h-3 w-3" />
                <span>{content.comments}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-300">
                <Share className="h-3 w-3" />
                <span>{content.shares}</span>
              </div>
            </div>
            <span className="text-gray-400 text-xs">{content.timeAgo}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const CreateModal = () => (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl p-6 max-w-4xl w-full max-h-[95vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Create Content</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowCreateModal(false)}
            className="text-white hover:bg-gray-800"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Content Upload/Recording */}
          <div className="space-y-6">
            {/* Content Type Selector */}
            <div className="grid grid-cols-4 gap-2">
              {[
                { type: 'video', icon: Video, label: 'Video' },
                { type: 'reel', icon: Zap, label: 'Reel' },
                { type: 'post', icon: ImageIcon, label: 'Post' },
                { type: 'story', icon: Circle, label: 'Story' }
              ].map(({ type, icon: Icon, label }) => (
                <Button
                  key={type}
                  variant={contentType === type ? 'default' : 'outline'}
                  onClick={() => setContentType(type)}
                  className={`flex flex-col items-center p-4 h-auto ${
                    contentType === type 
                      ? 'bg-purple-600 text-white' 
                      : 'border-gray-600 text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <Icon className="h-5 w-5 mb-2" />
                  <span className="text-xs">{label}</span>
                </Button>
              ))}
            </div>

            {/* Upload Area */}
            <div className="border-2 border-dashed border-purple-500/30 rounded-lg p-8 text-center hover:border-purple-400 transition-colors">
              <input
                ref={fileInputRef}
                type="file"
                accept={contentType === 'post' ? 'image/*' : 'video/*,image/*'}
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
                  <Upload className="h-12 w-12 text-purple-400 mx-auto" />
                  <div>
                    <p className="font-medium text-white mb-2">Upload your {contentType}</p>
                    <p className="text-sm text-gray-400 mb-4">
                      {contentType === 'post' ? 'JPG, PNG up to 10MB' : 'MP4, MOV, AVI up to 2GB'}
                    </p>
                    <Button 
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      Select File
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Recording Controls */}
            <div className="grid grid-cols-2 gap-4">
              <Button
                onClick={isRecording ? stopRecording : startRecording}
                className={`h-12 ${
                  isRecording 
                    ? 'bg-red-600 hover:bg-red-700 animate-pulse' 
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                }`}
              >
                {isRecording ? (
                  <>
                    <Square className="h-4 w-4 mr-2 fill-current" />
                    Stop ({formatTime(recordingDuration)})
                  </>
                ) : (
                  <>
                    <Video className="h-4 w-4 mr-2" />
                    Record
                  </>
                )}
              </Button>

              <Button
                onClick={isLive ? endLive : goLive}
                className={`h-12 ${
                  isLive 
                    ? 'bg-red-600 hover:bg-red-700' 
                    : 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600'
                }`}
              >
                {isLive ? (
                  <>
                    <Square className="h-4 w-4 mr-2 fill-current" />
                    End Live ({liveViewers})
                  </>
                ) : (
                  <>
                    <Circle className="h-4 w-4 mr-2" />
                    Go Live
                  </>
                )}
              </Button>
            </div>

            {/* Editing Tools */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: Filter, label: 'Filters', count: '25+' },
                { icon: Music, label: 'Music', count: '∞' },
                { icon: Sparkles, label: 'Effects', count: '50+' },
                { icon: Palette, label: 'Colors', count: 'AI' },
                { icon: Wand2, label: 'Beauty', count: 'Pro' },
                { icon: Layers, label: 'Stickers', count: '100+' }
              ].map(({ icon: Icon, label, count }) => (
                <Button
                  key={label}
                  variant="outline"
                  className="border-gray-600 text-gray-300 hover:bg-gray-800 flex flex-col items-center p-3 h-auto"
                >
                  <Icon className="h-4 w-4 mb-1" />
                  <span className="text-xs">{label}</span>
                  <Badge variant="secondary" className="text-xs mt-1">{count}</Badge>
                </Button>
              ))}
            </div>
          </div>

          {/* Right Panel - Content Details */}
          <div className="space-y-6">
            {/* Title & Description */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="title" className="text-white">Title</Label>
                <Input
                  id="title"
                  placeholder="Add a catchy title..."
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white mt-1"
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-white">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Tell your audience about your content..."
                  className="bg-gray-800 border-gray-600 text-white mt-1"
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="hashtags" className="text-white">Tags & Hashtags</Label>
                <Input
                  id="hashtags"
                  placeholder="#fashion #style #trendy #viral"
                  value={hashtags}
                  onChange={(e) => setHashtags(e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white mt-1"
                />
              </div>
            </div>

            {/* Category & Monetization */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category" className="text-white">Category</Label>
                <Select value={contentCategory} onValueChange={setContentCategory}>
                  <SelectTrigger className="bg-gray-800 border-gray-600 text-white mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fashion">Fashion</SelectItem>
                    <SelectItem value="music">Music</SelectItem>
                    <SelectItem value="gaming">Gaming</SelectItem>
                    <SelectItem value="comedy">Comedy</SelectItem>
                    <SelectItem value="lifestyle">Lifestyle</SelectItem>
                    <SelectItem value="beauty">Beauty</SelectItem>
                    <SelectItem value="fitness">Fitness</SelectItem>
                    <SelectItem value="food">Food</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col justify-end">
                <div className="flex items-center justify-between bg-gray-800 rounded-lg p-3">
                  <Label htmlFor="monetization" className="text-white text-sm">Monetize</Label>
                  <Switch
                    id="monetization"
                    checked={enableMonetization}
                    onCheckedChange={setEnableMonetization}
                  />
                </div>
              </div>
            </div>

            {/* Cross-Platform Publishing */}
            <div>
              <Label className="text-white mb-3 block">Publish To</Label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(crossPost).map(([platform, enabled]) => (
                  <Button
                    key={platform}
                    variant={enabled ? 'default' : 'outline'}
                    onClick={() => setCrossPost(prev => ({ ...prev, [platform]: !enabled }))}
                    className={`flex items-center gap-2 ${
                      enabled 
                        ? 'bg-purple-600 text-white' 
                        : 'border-gray-600 text-gray-300 hover:bg-gray-800'
                    }`}
                  >
                    <span>{getPlatformIcon(platform)}</span>
                    <span className="capitalize">{platform}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Advanced Options */}
            <div className="space-y-3">
              <Label className="text-white">Advanced Options</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800 text-sm">
                  <Clock className="h-4 w-4 mr-2" />
                  Schedule
                </Button>
                <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800 text-sm">
                  <Users className="h-4 w-4 mr-2" />
                  Collab
                </Button>
                <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800 text-sm">
                  <Target className="h-4 w-4 mr-2" />
                  Audience
                </Button>
                <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800 text-sm">
                  <Crown className="h-4 w-4 mr-2" />
                  Boost
                </Button>
              </div>
            </div>

            {/* Publishing Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => setShowCreateModal(false)}
                variant="outline"
                className="flex-1 border-gray-600 text-white hover:bg-gray-800"
              >
                Save Draft
              </Button>
              <Button
                onClick={handlePublish}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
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
    <div className="min-h-screen bg-black text-white">
      {/* Enhanced Header */}
      <div className="border-b border-gray-800 bg-black/95 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Creator Studio Pro
              </h1>
              <div className="flex items-center gap-4">
                {[
                  { tab: 'feed', icon: Globe, label: 'Feed' },
                  { tab: 'shorts', icon: Zap, label: 'Shorts' },
                  { tab: 'stories', icon: Circle, label: 'Stories' },
                  { tab: 'live', icon: Video, label: 'Live' },
                  { tab: 'analytics', icon: TrendingUp, label: 'Analytics' }
                ].map(({ tab, icon: Icon, label }) => (
                  <Button
                    key={tab}
                    variant={activeTab === tab ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setActiveTab(tab)}
                    className={`${
                      activeTab === tab 
                        ? 'bg-purple-600 text-white' 
                        : 'text-gray-300 hover:bg-gray-800'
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
                className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:from-purple-700 hover:via-pink-700 hover:to-blue-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create
              </Button>
              
              <Button
                variant="outline"
                className="bg-gray-800 border-gray-600 text-gray-200 hover:bg-gray-700"
              >
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        {/* Quick Stats Dashboard */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
          {[
            { icon: Eye, label: 'Total Views', value: '2.4M', change: '+12%', color: 'blue' },
            { icon: Heart, label: 'Total Likes', value: '186K', change: '+8%', color: 'pink' },
            { icon: Users, label: 'Followers', value: '45.2K', change: '+15%', color: 'green' },
            { icon: DollarSign, label: 'Earnings', value: '$3,247', change: '+22%', color: 'yellow' },
            { icon: TrendingUp, label: 'Engagement', value: '8.7%', change: '+3%', color: 'purple' },
            { icon: Crown, label: 'Creator Rank', value: '#127', change: '+45', color: 'orange' }
          ].map(({ icon: Icon, label, value, change, color }) => (
            <Card key={label} className="bg-gray-900 border-gray-800">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`h-5 w-5 text-${color}-400`} />
                  <span className="text-green-400 text-xs font-medium">{change}</span>
                </div>
                <div className="text-xl font-bold text-white">{value}</div>
                <div className="text-xs text-gray-400">{label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Content Feed */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-white mb-2">
                {activeTab === 'feed' && 'Trending Content'}
                {activeTab === 'shorts' && 'Viral Shorts'}
                {activeTab === 'stories' && 'Stories & Highlights'}
                {activeTab === 'live' && 'Live Streams'}
                {activeTab === 'analytics' && 'Performance Analytics'}
              </h2>
              <p className="text-gray-400">
                {activeTab === 'feed' && 'Get inspired by what\'s working across all platforms'}
                {activeTab === 'shorts' && 'Discover the hottest short-form videos'}
                {activeTab === 'stories' && 'Trending stories and highlights'}
                {activeTab === 'live' && 'Live broadcasts happening now'}
                {activeTab === 'analytics' && 'Your performance insights and metrics'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="bg-gray-800 border-gray-600 text-gray-200 hover:bg-gray-700">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm" className="bg-gray-800 border-gray-600 text-gray-200 hover:bg-gray-700">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Tab-specific Content */}
          {activeTab === 'feed' && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {contentFeed.map((content) => (
                <ContentCard key={content.id} content={content} />
              ))}
            </div>
          )}

          {activeTab === 'shorts' && (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
              {contentFeed.filter(content => content.type === 'reel' || content.aspectRatio === 'vertical').map((content) => (
                <ContentCard key={content.id} content={content} />
              ))}
            </div>
          )}

          {activeTab === 'stories' && (
            <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-3">
              {contentFeed.filter(content => content.type === 'story').map((content) => (
                <ContentCard key={content.id} content={content} />
              ))}
            </div>
          )}

          {activeTab === 'live' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-red-600 to-pink-600 rounded-xl p-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                  <span className="text-white font-bold">YOU'RE LIVE</span>
                </div>
                <h3 className="text-white text-xl font-bold mb-2">Fashion Week Behind the Scenes</h3>
                <div className="flex items-center justify-center gap-4 text-white">
                  <span>👥 {liveViewers} viewers</span>
                  <span>❤️ 245 likes</span>
                  <span>💬 12 comments</span>
                </div>
                <Button 
                  onClick={isLive ? endLive : goLive}
                  className="mt-4 bg-white text-red-600 hover:bg-gray-100"
                >
                  {isLive ? 'End Stream' : 'Go Live'}
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {contentFeed.filter(content => content.type === 'video').slice(0, 6).map((content) => (
                  <ContentCard key={content.id} content={content} />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-none">
                  <CardContent className="p-6 text-center">
                    <Eye className="h-8 w-8 text-white mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">2.4M</div>
                    <div className="text-blue-100">Total Views</div>
                    <div className="text-green-300 text-sm mt-1">+12% this week</div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-r from-pink-600 to-red-600 border-none">
                  <CardContent className="p-6 text-center">
                    <Heart className="h-8 w-8 text-white mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">186K</div>
                    <div className="text-pink-100">Total Likes</div>
                    <div className="text-green-300 text-sm mt-1">+8% this week</div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-r from-green-600 to-emerald-600 border-none">
                  <CardContent className="p-6 text-center">
                    <Users className="h-8 w-8 text-white mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">45.2K</div>
                    <div className="text-green-100">Followers</div>
                    <div className="text-green-300 text-sm mt-1">+15% this week</div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-r from-yellow-600 to-orange-600 border-none">
                  <CardContent className="p-6 text-center">
                    <DollarSign className="h-8 w-8 text-white mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">$3,247</div>
                    <div className="text-yellow-100">Earnings</div>
                    <div className="text-green-300 text-sm mt-1">+22% this week</div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gray-900 border-gray-800">
                  <CardContent className="p-6">
                    <h3 className="text-white font-semibold mb-4">Performance by Platform</h3>
                    <div className="space-y-3">
                      {[
                        { platform: 'Instagram', views: '1.2M', color: 'bg-pink-500' },
                        { platform: 'TikTok', views: '856K', color: 'bg-purple-500' },
                        { platform: 'YouTube', views: '487K', color: 'bg-red-500' },
                        { platform: 'Snapchat', views: '234K', color: 'bg-yellow-500' }
                      ].map(({ platform, views, color }) => (
                        <div key={platform} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${color}`}></div>
                            <span className="text-white">{platform}</span>
                          </div>
                          <span className="text-gray-400">{views}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gray-900 border-gray-800">
                  <CardContent className="p-6">
                    <h3 className="text-white font-semibold mb-4">Top Performing Content</h3>
                    <div className="space-y-3">
                      {contentFeed.slice(0, 4).map((content) => (
                        <div key={content.id} className="flex items-center gap-3">
                          <div 
                            className="w-12 h-12 rounded-lg bg-cover bg-center"
                            style={{ backgroundImage: `url(${content.thumbnail})` }}
                          ></div>
                          <div className="flex-1">
                            <div className="text-white text-sm font-medium truncate">{content.title}</div>
                            <div className="text-gray-400 text-xs">{content.views} views</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>

        {/* Creator Tools Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 border-purple-500/30">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="h-6 w-6 text-purple-400" />
                <h3 className="text-lg font-semibold text-white">AI Assistant</h3>
              </div>
              <p className="text-gray-300 text-sm mb-4">Generate captions, hashtags, and optimize your content with AI</p>
              <Button className="w-full bg-purple-600 hover:bg-purple-700">
                Try AI Tools
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-900/50 to-emerald-900/50 border-green-500/30">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Crown className="h-6 w-6 text-green-400" />
                <h3 className="text-lg font-semibold text-white">Brand Deals</h3>
              </div>
              <p className="text-gray-300 text-sm mb-4">Connect with brands and monetize your content</p>
              <Button className="w-full bg-green-600 hover:bg-green-700">
                View Opportunities
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-900/50 to-cyan-900/50 border-blue-500/30">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="h-6 w-6 text-blue-400" />
                <h3 className="text-lg font-semibold text-white">Growth Hub</h3>
              </div>
              <p className="text-gray-300 text-sm mb-4">Analyze performance and grow your audience</p>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                View Analytics
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Create Modal */}
      {showCreateModal && <CreateModal />}
    </div>
  );
}