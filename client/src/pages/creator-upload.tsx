import { useState, useRef, useEffect } from 'react';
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
  Play,
  Send,
  X,
  CheckCircle,
  ThumbsUp,
  MessageCircle,
  Share,
  Zap
} from 'lucide-react';

interface VideoPost {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  timeAgo: string;
  channel: string;
  verified: boolean;
  isShort: boolean;
  likes: string;
  comments: string;
  shares: string;
  category: string;
}

export default function CreatorUpload() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [contentCategory, setContentCategory] = useState('fashion');
  const [enableMonetization, setEnableMonetization] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const videoPosts: VideoPost[] = [
    {
      id: '1',
      title: 'Learn the Trick to High-Impact UGC - Popular Pays Makes It Simple!',
      thumbnail: 'https://images.unsplash.com/photo-1611095973763-414019e72400?w=400&h=250&fit=crop',
      duration: '2:15',
      views: '1.2M',
      timeAgo: '2 hours ago',
      channel: 'Popular Pays',
      verified: true,
      isShort: false,
      likes: '89K',
      comments: '2.1K',
      shares: '856',
      category: 'fashion'
    },
    {
      id: '2',
      title: 'CLUB PARADISE',
      thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=250&fit=crop',
      duration: '3:45',
      views: '856K',
      timeAgo: '5 hours ago',
      channel: 'Drake',
      verified: true,
      isShort: false,
      likes: '156K',
      comments: '12.5K',
      shares: '4.2K',
      category: 'music'
    },
    {
      id: '3',
      title: 'Massuma Opening for Rampa - Live Afro House Set in Lagos (2023)',
      thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=250&fit=crop',
      duration: '1:08:42',
      views: '134K',
      timeAgo: '2 months ago',
      channel: 'MASSUMA',
      verified: false,
      isShort: false,
      likes: '8.9K',
      comments: '456',
      shares: '234',
      category: 'music'
    },
    {
      id: '4',
      title: 'Bad Bunny: Tiny Desk Concert',
      thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=250&fit=crop',
      duration: '18:47',
      views: '2.8M',
      timeAgo: '1 week ago',
      channel: 'NPR Music',
      verified: true,
      isShort: false,
      likes: '234K',
      comments: '18.7K',
      shares: '9.1K',
      category: 'music'
    },
    {
      id: '5',
      title: 'DONALD GLOVER ON ADVICE THAT CHANGED HIS CAREER',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop',
      duration: '0:58',
      views: '89K',
      timeAgo: '3 days ago',
      channel: 'WSJ',
      verified: true,
      isShort: true,
      likes: '12K',
      comments: '567',
      shares: '289',
      category: 'news'
    },
    {
      id: '6',
      title: 'FlaqueBoyMax Didn\'t Realise That Fred Again Had Wrote Some Of The Biggest Songs Of All Time',
      thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop',
      duration: '2:34',
      views: '145K',
      timeAgo: '1 day ago',
      channel: 'FlaqueBoyMax',
      verified: false,
      isShort: false,
      likes: '23K',
      comments: '1.2K',
      shares: '456',
      category: 'music'
    }
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setShowUploadModal(true);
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
    setShowUploadModal(true);
    toast({
      title: "Recording Complete",
      description: "Your content is ready for upload",
    });
  };

  const handlePublish = () => {
    if (!uploadedFile) {
      toast({
        title: "Content Required",
        description: "Upload or record content first",
        variant: "destructive",
      });
      return;
    }

    setShowUploadModal(false);
    toast({
      title: "Published Successfully!",
      description: "Your content is now live and earning",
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

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const VideoThumbnail = ({ video }: { video: VideoPost }) => (
    <div className="group cursor-pointer transform hover:scale-105 transition-all duration-300">
      <div className="relative rounded-xl overflow-hidden bg-black">
        <div 
          className="aspect-video bg-cover bg-center relative"
          style={{ backgroundImage: `url(${video.thumbnail})` }}
        >
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-white/90 rounded-full p-3">
              <Play className="h-6 w-6 text-black ml-1" />
            </div>
          </div>

          <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium">
            {video.duration}
          </div>

          {video.isShort && (
            <div className="absolute top-2 left-2 bg-white text-black px-2 py-1 rounded text-xs font-bold">
              SHORT
            </div>
          )}

          <div className="absolute top-2 right-2">
            <Badge 
              variant="secondary" 
              className={`
                ${video.category === 'music' ? 'bg-purple-600 text-white' : ''}
                ${video.category === 'fashion' ? 'bg-pink-600 text-white' : ''}
                ${video.category === 'news' ? 'bg-red-600 text-white' : ''}
              `}
            >
              {video.category.toUpperCase()}
            </Badge>
          </div>
        </div>

        <div className="p-4 bg-gray-900">
          <h3 className="text-white font-medium text-sm mb-2 leading-tight overflow-hidden">
            {video.title}
          </h3>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="text-gray-400 text-xs">{video.channel}</span>
            {video.verified && (
              <div className="bg-blue-500 rounded-full p-0.5">
                <CheckCircle className="h-2 w-2 text-white" />
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>{video.views} views</span>
            <span>•</span>
            <span>{video.timeAgo}</span>
          </div>

          <div className="flex items-center gap-4 mt-3 text-xs">
            <div className="flex items-center gap-1 text-gray-400">
              <ThumbsUp className="h-3 w-3" />
              <span>{video.likes}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-400">
              <MessageCircle className="h-3 w-3" />
              <span>{video.comments}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-400">
              <Share className="h-3 w-3" />
              <span>{video.shares}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const UploadModal = () => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Upload Content</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowUploadModal(false)}
            className="text-white hover:bg-gray-800"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="space-y-6">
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
                <p className="text-sm text-gray-400">Ready for upload</p>
              </div>
            ) : (
              <div className="space-y-4">
                <Upload className="h-12 w-12 text-purple-400 mx-auto" />
                <div>
                  <p className="font-medium text-white mb-2">Upload your video</p>
                  <p className="text-sm text-gray-400 mb-4">MP4, MOV, AVI up to 2GB</p>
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
                placeholder="Tell viewers about your video..."
                className="bg-gray-800 border-gray-600 text-white mt-1"
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="hashtags" className="text-white">Tags</Label>
              <Input
                id="hashtags"
                placeholder="#fashion #style #trendy"
                value={hashtags}
                onChange={(e) => setHashtags(e.target.value)}
                className="bg-gray-800 border-gray-600 text-white mt-1"
              />
            </div>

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
                  <SelectItem value="sports">Sports</SelectItem>
                  <SelectItem value="news">News</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="monetization" className="text-white">Enable Monetization</Label>
              <Switch
                id="monetization"
                checked={enableMonetization}
                onCheckedChange={setEnableMonetization}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              onClick={() => setShowUploadModal(false)}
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
  );

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="border-b border-gray-800 bg-black/95 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Creator Studio
              </h1>
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-gray-800"
                >
                  <Video className="h-4 w-4 mr-2" />
                  Videos
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-gray-800"
                >
                  Shorts
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-gray-800"
                >
                  Live
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                onClick={isRecording ? stopRecording : startRecording}
                className={`${
                  isRecording 
                    ? 'bg-red-600 hover:bg-red-700 animate-pulse' 
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                }`}
              >
                {isRecording ? (
                  <>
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
                onClick={() => setShowUploadModal(true)}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-white mb-2">Trending Content</h2>
          <p className="text-gray-400">Get inspired by what's working right now</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {videoPosts.map((video) => (
            <VideoThumbnail key={video.id} video={video} />
          ))}
        </div>

        <div className="mt-12">
          <div className="flex items-center gap-2 mb-6">
            <Zap className="h-5 w-5 text-yellow-400" />
            <h2 className="text-xl font-semibold text-white">Shorts</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
            {videoPosts.filter(v => v.isShort).map((video) => (
              <div key={video.id} className="group cursor-pointer">
                <div className="relative rounded-lg overflow-hidden bg-black aspect-[9/16]">
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${video.thumbnail})` }}
                  >
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-white/90 rounded-full p-2">
                        <Play className="h-4 w-4 text-black ml-0.5" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white px-1.5 py-0.5 rounded text-xs">
                      {video.duration}
                    </div>
                  </div>
                </div>
                <p className="text-white text-xs mt-2 leading-tight overflow-hidden">
                  {video.title}
                </p>
                <p className="text-gray-400 text-xs mt-1">{video.views} views</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showUploadModal && <UploadModal />}
    </div>
  );
}