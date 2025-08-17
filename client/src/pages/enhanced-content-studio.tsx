import { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import {
  Upload, Image, Video, Camera, Edit3, Filter, Sparkles,
  Save, Share2, Eye, Heart, MessageCircle, Users, Clock,
  CheckCircle, X, Play, Pause, RotateCw, Crop,
  Sun, Moon, Contrast, Palette, Layers, Grid, Type
} from 'lucide-react';

export default function EnhancedContentStudio() {
  const { toast } = useToast();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [contentType, setContentType] = useState<'photo' | 'video' | 'reel'>('photo');
  const [caption, setCaption] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [activeFilter, setActiveFilter] = useState('none');

  const handleFileSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      
      // Auto-detect content type
      if (file.type.startsWith('video/')) {
        setContentType(file.size > 50 * 1024 * 1024 ? 'video' : 'reel'); // 50MB threshold
      } else {
        setContentType('photo');
      }
    }
  }, []);

  const handleUpload = useCallback(async () => {
    if (!selectedFile || !caption.trim()) {
      toast({
        title: "Upload Error",
        description: "Please select a file and add a caption",
        variant: "destructive"
      });
      return;
    }

    setIsUploading(true);
    
    try {
      // Simulate upload process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Content Posted Successfully",
        description: `Your ${contentType} has been shared with your followers`,
      });

      // Reset form
      setSelectedFile(null);
      setPreviewUrl(null);
      setCaption('');
      setActiveFilter('none');
      
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: "Please try again",
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
    }
  }, [selectedFile, caption, contentType, toast]);

  const filters = [
    { id: 'none', name: 'Original', preview: 'brightness-100' },
    { id: 'vintage', name: 'Vintage', preview: 'sepia brightness-110 contrast-125' },
    { id: 'bright', name: 'Bright', preview: 'brightness-125 contrast-110' },
    { id: 'dramatic', name: 'Dramatic', preview: 'contrast-150 brightness-90' },
    { id: 'soft', name: 'Soft', preview: 'brightness-105 contrast-95 blur-[0.3px]' },
    { id: 'vibrant', name: 'Vibrant', preview: 'saturate-150 contrast-110' }
  ];

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-black text-black">Enhanced Content Studio</h1>
          <p className="text-gray-600 mt-2">Create and share stunning content with your followers</p>
        </div>

        <Tabs value={contentType} onValueChange={(value) => setContentType(value as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-gray-100">
            <TabsTrigger value="photo" className="data-[state=active]:bg-white data-[state=active]:text-black">
              <Image className="h-4 w-4 mr-2" />
              Photo
            </TabsTrigger>
            <TabsTrigger value="video" className="data-[state=active]:bg-white data-[state=active]:text-black">
              <Video className="h-4 w-4 mr-2" />
              Video
            </TabsTrigger>
            <TabsTrigger value="reel" className="data-[state=active]:bg-white data-[state=active]:text-black">
              <Play className="h-4 w-4 mr-2" />
              Reel
            </TabsTrigger>
          </TabsList>

          <TabsContent value={contentType} className="space-y-6">
            
            {/* Upload Area */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Upload {contentType === 'photo' ? 'Photo' : contentType === 'video' ? 'Video' : 'Reel'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {!previewUrl ? (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-black transition-colors">
                    <div className="space-y-4">
                      <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                        <Upload className="h-8 w-8 text-gray-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">Upload your {contentType}</h3>
                        <p className="text-gray-600">
                          {contentType === 'photo' && 'Drag and drop or click to select photos (JPG, PNG)'}
                          {contentType === 'video' && 'Drag and drop or click to select videos (MP4, MOV)'}
                          {contentType === 'reel' && 'Drag and drop or click to select short videos (MP4, MOV, max 60s)'}
                        </p>
                      </div>
                      <Label htmlFor="file-upload" className="cursor-pointer">
                        <Button className="bg-black text-white hover:bg-gray-800">
                          <Camera className="h-4 w-4 mr-2" />
                          Choose File
                        </Button>
                        <Input
                          id="file-upload"
                          type="file"
                          accept={contentType === 'photo' ? 'image/*' : 'video/*'}
                          onChange={handleFileSelect}
                          className="hidden"
                        />
                      </Label>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Preview */}
                    <div className="relative rounded-lg overflow-hidden border-2 border-black">
                      {contentType === 'photo' ? (
                        <img 
                          src={previewUrl} 
                          alt="Preview" 
                          className={`w-full h-96 object-cover ${filters.find(f => f.id === activeFilter)?.preview || ''}`}
                        />
                      ) : (
                        <video 
                          src={previewUrl} 
                          className={`w-full h-96 object-cover ${filters.find(f => f.id === activeFilter)?.preview || ''}`}
                          controls
                        />
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm"
                        onClick={() => {
                          setSelectedFile(null);
                          setPreviewUrl(null);
                          setActiveFilter('none');
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Filters (for photos) */}
                    {contentType === 'photo' && (
                      <Card className="border border-gray-200">
                        <CardHeader>
                          <CardTitle className="text-lg flex items-center gap-2">
                            <Filter className="h-4 w-4" />
                            Filters
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                            {filters.map((filter) => (
                              <button
                                key={filter.id}
                                onClick={() => setActiveFilter(filter.id)}
                                className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                                  activeFilter === filter.id 
                                    ? 'border-black shadow-lg scale-105' 
                                    : 'border-gray-200 hover:border-gray-400'
                                }`}
                              >
                                <img 
                                  src={previewUrl} 
                                  alt={filter.name}
                                  className={`w-full h-full object-cover ${filter.preview}`}
                                />
                                <div className="absolute bottom-1 left-1 right-1 bg-black/70 text-white text-xs text-center py-1 rounded">
                                  {filter.name}
                                </div>
                                {activeFilter === filter.id && (
                                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                                    <CheckCircle className="h-6 w-6 text-white" />
                                  </div>
                                )}
                              </button>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Caption */}
                    <div className="space-y-2">
                      <Label htmlFor="caption" className="text-sm font-medium">Caption</Label>
                      <Textarea
                        id="caption"
                        placeholder={`Write a caption for your ${contentType}...`}
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                        className="min-h-[100px] border-2 border-gray-200 focus:border-black"
                      />
                      <div className="flex justify-between text-sm text-gray-500">
                        <span>{caption.length}/2000 characters</span>
                        <span>Use #hashtags to reach more people</span>
                      </div>
                    </div>

                    {/* Upload Button */}
                    <div className="flex gap-3">
                      <Button 
                        onClick={handleUpload}
                        disabled={isUploading || !caption.trim()}
                        className="flex-1 bg-black text-white hover:bg-gray-800 disabled:bg-gray-300"
                      >
                        {isUploading ? (
                          <>
                            <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                            Posting...
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4 mr-2" />
                            Post {contentType === 'photo' ? 'Photo' : contentType === 'video' ? 'Video' : 'Reel'}
                          </>
                        )}
                      </Button>
                      <Button variant="outline" className="border-black text-black hover:bg-gray-50">
                        <Eye className="h-4 w-4 mr-2" />
                        Preview
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Posts */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle>Recent Posts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      type: 'photo',
                      caption: 'New fashion collection preview! ✨',
                      likes: 234,
                      comments: 18,
                      timeAgo: '2 hours ago'
                    },
                    {
                      type: 'reel',
                      caption: 'Quick styling tips for winter layering',
                      likes: 567,
                      comments: 42,
                      timeAgo: '1 day ago'
                    },
                    {
                      type: 'video',
                      caption: 'Behind the scenes at today\'s photoshoot',
                      likes: 891,
                      comments: 76,
                      timeAgo: '3 days ago'
                    }
                  ].map((post, index) => (
                    <Card key={index} className="border border-gray-200 hover:border-black transition-colors">
                      <CardContent className="p-4">
                        <div className="aspect-square bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                          {post.type === 'photo' ? (
                            <Image className="h-8 w-8 text-gray-400" />
                          ) : post.type === 'reel' ? (
                            <Play className="h-8 w-8 text-gray-400" />
                          ) : (
                            <Video className="h-8 w-8 text-gray-400" />
                          )}
                        </div>
                        <p className="text-sm text-gray-800 mb-2 line-clamp-2">{post.caption}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1">
                              <Heart className="h-3 w-3" />
                              {post.likes}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageCircle className="h-3 w-3" />
                              {post.comments}
                            </span>
                          </div>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {post.timeAgo}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}