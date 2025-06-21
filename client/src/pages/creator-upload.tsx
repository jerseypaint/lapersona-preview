import { useState, useRef } from 'react';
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
  Play
} from 'lucide-react';

interface ContentMetrics {
  estimatedViews: number;
  estimatedEarnings: number;
  adRevenue: number;
  creatorFundBonus: number;
  engagementBonus: number;
}

export default function CreatorUpload() {
  const [selectedTab, setSelectedTab] = useState('upload');
  const [contentType, setContentType] = useState('reel');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState('');
  const [productTags, setProductTags] = useState<string[]>([]);
  const [enableMonetization, setEnableMonetization] = useState(true);
  const [contentCategory, setContentCategory] = useState('fashion');
  const [targetAudience, setTargetAudience] = useState('general');
  const [scheduledPost, setScheduledPost] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const calculateEarnings = (): ContentMetrics => {
    const baseViews = contentType === 'reel' ? 150000 : contentType === 'video' ? 250000 : 80000;
    const hashtagMultiplier = hashtags.split('#').length > 5 ? 1.3 : 1.0;
    const productMultiplier = productTags.length > 0 ? 1.5 : 1.0;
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

  const handlePublish = () => {
    if (!uploadedFile) {
      toast({
        title: "Upload Required",
        description: "Please upload your content first",
        variant: "destructive",
      });
      return;
    }

    const metrics = calculateEarnings();
    toast({
      title: "Content Published!",
      description: `Your content is live and earning money. Estimated: $${metrics.estimatedEarnings.toFixed(2)}`,
    });
  };

  const metrics = calculateEarnings();

  const ContentUploadForm = () => (
    <div className="space-y-6">
      <Card className="border border-gray-200 dark:border-gray-800">
        <CardHeader>
          <CardTitle className="text-black dark:text-white">Upload Your Content</CardTitle>
          <p className="text-gray-600 dark:text-gray-400">Start earning immediately with our monetization system</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="text-black dark:text-white mb-3 block">Content Type</Label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { type: 'reel', icon: Play, label: 'Reel/TikTok', description: 'Vertical short video' },
                { type: 'video', icon: Video, label: 'Long Video', description: 'Horizontal video' },
                { type: 'image', icon: ImageIcon, label: 'Photo Post', description: 'Single or carousel' }
              ].map(({ type, icon: Icon, label, description }) => (
                <Card 
                  key={type}
                  className={`cursor-pointer transition-all ${
                    contentType === type ? 'border-black dark:border-white bg-gray-50 dark:bg-gray-900' : 'border-gray-200 dark:border-gray-800'
                  }`}
                  onClick={() => setContentType(type)}
                >
                  <CardContent className="p-4 text-center">
                    <Icon className="h-8 w-8 mx-auto mb-2 text-black dark:text-white" />
                    <p className="font-medium text-black dark:text-white text-sm">{label}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div 
            className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center cursor-pointer hover:border-black dark:hover:border-white transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            {uploadedFile ? (
              <div>
                <p className="text-black dark:text-white font-medium">{uploadedFile.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Click to change file</p>
              </div>
            ) : (
              <div>
                <p className="text-black dark:text-white font-medium mb-2">Upload your {contentType}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Drag and drop or click to select • Max 500MB
                </p>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept={contentType === 'image' ? 'image/*' : 'video/*'}
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-black dark:text-white">Content Category</Label>
              <Select value={contentCategory} onValueChange={setContentCategory}>
                <SelectTrigger className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800">
                  <SelectItem value="fashion">Fashion & Style</SelectItem>
                  <SelectItem value="beauty">Beauty & Makeup</SelectItem>
                  <SelectItem value="luxury">Luxury Fashion</SelectItem>
                  <SelectItem value="streetwear">Streetwear</SelectItem>
                  <SelectItem value="vintage">Vintage Fashion</SelectItem>
                  <SelectItem value="lifestyle">Lifestyle</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-black dark:text-white">Target Audience</Label>
              <Select value={targetAudience} onValueChange={setTargetAudience}>
                <SelectTrigger className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800">
                  <SelectItem value="general">General Audience</SelectItem>
                  <SelectItem value="teens">Teens (13-19)</SelectItem>
                  <SelectItem value="young-adults">Young Adults (20-29)</SelectItem>
                  <SelectItem value="adults">Adults (30-45)</SelectItem>
                  <SelectItem value="luxury">Luxury Shoppers</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label className="text-black dark:text-white">Caption</Label>
            <Textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write your caption here... Be engaging and authentic!"
              className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
              rows={4}
            />
          </div>

          <div>
            <Label className="text-black dark:text-white">Hashtags</Label>
            <Input
              value={hashtags}
              onChange={(e) => setHashtags(e.target.value)}
              placeholder="#fashion #style #ootd #beauty #trending"
              className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
            />
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              Use trending hashtags to increase visibility and earnings
            </p>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <Label className="text-blue-600 dark:text-blue-400 font-medium">Enable Monetization</Label>
              <Switch
                checked={enableMonetization}
                onCheckedChange={setEnableMonetization}
              />
            </div>
            {enableMonetization && (
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-gray-700 dark:text-gray-300">Ad revenue sharing enabled (65% creator cut)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-gray-700 dark:text-gray-300">Creator fund eligibility enabled</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-gray-700 dark:text-gray-300">Performance bonuses activated</span>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="border border-gray-200 dark:border-gray-800">
        <CardHeader>
          <CardTitle className="text-black dark:text-white">Earnings Prediction</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <Eye className="h-6 w-6 mx-auto mb-2 text-blue-600 dark:text-blue-400" />
              <p className="text-sm text-gray-600 dark:text-gray-400">Est. Views</p>
              <p className="font-bold text-black dark:text-white">{metrics.estimatedViews.toLocaleString()}</p>
            </div>
            <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <DollarSign className="h-6 w-6 mx-auto mb-2 text-green-600 dark:text-green-400" />
              <p className="text-sm text-gray-600 dark:text-gray-400">Ad Revenue</p>
              <p className="font-bold text-black dark:text-white">${metrics.adRevenue.toFixed(2)}</p>
            </div>
            <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <Coins className="h-6 w-6 mx-auto mb-2 text-purple-600 dark:text-purple-400" />
              <p className="text-sm text-gray-600 dark:text-gray-400">Fund Bonus</p>
              <p className="font-bold text-black dark:text-white">${metrics.creatorFundBonus.toFixed(2)}</p>
            </div>
            <div className="text-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <Heart className="h-6 w-6 mx-auto mb-2 text-yellow-600 dark:text-yellow-400" />
              <p className="text-sm text-gray-600 dark:text-gray-400">Engagement</p>
              <p className="font-bold text-black dark:text-white">${metrics.engagementBonus.toFixed(2)}</p>
            </div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg text-center">
            <p className="text-green-600 dark:text-green-400 font-medium">Total Estimated Earnings</p>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              ${metrics.estimatedEarnings.toFixed(2)}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Based on category, hashtags, and engagement patterns
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button 
          onClick={handlePublish}
          className="flex-1 bg-black text-white dark:bg-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200"
          disabled={!uploadedFile}
        >
          <Play className="h-4 w-4 mr-2" />
          Publish & Start Earning
        </Button>
        <Button 
          variant="outline" 
          className="border-gray-300 dark:border-gray-600 text-black dark:text-white"
          onClick={() => setScheduledPost(!scheduledPost)}
        >
          <Clock className="h-4 w-4 mr-2" />
          Schedule
        </Button>
      </div>
    </div>
  );

  const LiveEarningsTracker = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border border-gray-200 dark:border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Today's Earnings</p>
                <p className="text-2xl font-bold text-black dark:text-white">$847.32</p>
                <p className="text-xs text-green-500">+234% vs yesterday</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border border-gray-200 dark:border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Active Posts</p>
                <p className="text-2xl font-bold text-black dark:text-white">23</p>
                <p className="text-xs text-blue-500">8 trending now</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border border-gray-200 dark:border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Next Payout</p>
                <p className="text-2xl font-bold text-black dark:text-white">2h 15m</p>
                <p className="text-xs text-orange-500">$847.32 pending</p>
              </div>
              <Clock className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border border-gray-200 dark:border-gray-800">
        <CardHeader>
          <CardTitle className="text-black dark:text-white">Your Recent Posts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                type: 'reel',
                title: 'Summer Fashion Haul 2024',
                timeAgo: '2 hours ago',
                views: 127453,
                earnings: 287.65,
                status: 'trending'
              },
              {
                type: 'video',
                title: 'Get Ready With Me - Date Night',
                timeAgo: '6 hours ago',
                views: 89234,
                earnings: 198.47,
                status: 'earning'
              },
              {
                type: 'image',
                title: 'OOTD: Vintage Meets Modern',
                timeAgo: '1 day ago',
                views: 45678,
                earnings: 127.89,
                status: 'completed'
              }
            ].map((post, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white dark:bg-black rounded-lg">
                    {post.type === 'reel' ? <Play size={16} /> : post.type === 'video' ? <Video size={16} /> : <ImageIcon size={16} />}
                  </div>
                  <div>
                    <p className="font-medium text-black dark:text-white">{post.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{post.timeAgo} • {post.views.toLocaleString()} views</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-500">${post.earnings}</p>
                  <Badge variant={post.status === 'trending' ? 'default' : 'secondary'} className="text-xs">
                    {post.status === 'trending' && <Flame className="h-3 w-3 mr-1" />}
                    {post.status.toUpperCase()}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-black p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-2">Creator Studio</h1>
          <p className="text-gray-600 dark:text-gray-400">Upload content and start earning immediately with our advanced monetization system</p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-gray-100 dark:bg-gray-800">
            <TabsTrigger 
              value="upload" 
              className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black"
            >
              Upload Content
            </TabsTrigger>
            <TabsTrigger 
              value="earnings" 
              className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black"
            >
              Live Earnings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upload" className="mt-6">
            <ContentUploadForm />
          </TabsContent>

          <TabsContent value="earnings" className="mt-6">
            <LiveEarningsTracker />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}