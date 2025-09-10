import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { 
  Play, Clock, Eye, ThumbsUp, Calendar, Film, Video,
  Star, Crown, Sparkles, TrendingUp, Youtube, Globe
} from "lucide-react";

export default function FashionVideosDisplay() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Fetch all media content from API
  const { data: mediaData, isLoading } = useQuery({
    queryKey: ['/api/media/all'],
    queryFn: async () => {
      const response = await fetch('/api/media/all');
      if (!response.ok) throw new Error('Failed to fetch media');
      return response.json();
    }
  });

  // Get videos, shows, and images from API response
  const allVideos = mediaData?.videos || [];
  const fashionShows = mediaData?.shows || [];
  const fashionImages = mediaData?.images || [];

  // Filter videos by category
  const documentaries = allVideos.filter((v: any) => v.category === 'documentary');
  const runwayVideos = allVideos.filter((v: any) => v.category === 'runway');
  const tutorials = allVideos.filter((v: any) => v.category === 'tutorial');
  const behindScenes = allVideos.filter((v: any) => v.category === 'behind-scenes');

  const formatViews = (views: number) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(0)}K`;
    return views.toString();
  };

  const formatDuration = (duration: string) => {
    return duration || '00:00';
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="border-b border-white/10 bg-black">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-light tracking-wide mb-2">Fashion Videos & Documentaries</h1>
              <p className="text-gray-400">Exclusive fashion shows, documentaries, and behind-the-scenes content</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-white/10 text-white border-white/20">
                <Film className="w-3 h-3 mr-1" />
                {allVideos.length} Videos
              </Badge>
              <Badge className="bg-white/10 text-white border-white/20">
                <Crown className="w-3 h-3 mr-1" />
                {fashionShows.length} Shows
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="bg-white/5 border border-white/10 mb-8">
            <TabsTrigger value="all" className="data-[state=active]:bg-white data-[state=active]:text-black">
              All Content
            </TabsTrigger>
            <TabsTrigger value="documentaries" className="data-[state=active]:bg-white data-[state=active]:text-black">
              Documentaries
            </TabsTrigger>
            <TabsTrigger value="shows" className="data-[state=active]:bg-white data-[state=active]:text-black">
              Fashion Shows
            </TabsTrigger>
            <TabsTrigger value="runway" className="data-[state=active]:bg-white data-[state=active]:text-black">
              Runway
            </TabsTrigger>
            <TabsTrigger value="behind" className="data-[state=active]:bg-white data-[state=active]:text-black">
              Behind The Scenes
            </TabsTrigger>
            <TabsTrigger value="tutorials" className="data-[state=active]:bg-white data-[state=active]:text-black">
              Tutorials
            </TabsTrigger>
          </TabsList>

          {/* All Content Tab */}
          <TabsContent value="all" className="space-y-8">
            {/* Featured Documentaries */}
            <div>
              <h2 className="text-2xl font-light mb-4 flex items-center">
                <Film className="w-6 h-6 mr-2 text-white" />
                Featured Documentaries
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {documentaries.slice(0, 3).map((video: any) => (
                  <Card key={video.id} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all cursor-pointer">
                    <div className="relative aspect-video">
                      <img 
                        src={video.thumbnail || '/api/placeholder/640/360'} 
                        alt={video.title}
                        className="w-full h-full object-cover rounded-t-lg"
                      />
                      <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-sm">
                        {video.duration}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/50">
                        <Play className="w-16 h-16 text-white" />
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2 line-clamp-2">{video.title}</h3>
                      <p className="text-sm text-gray-400 mb-3 line-clamp-2">{video.description}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span className="flex items-center">
                          <Eye className="w-4 h-4 mr-1" />
                          {formatViews(video.views)}
                        </span>
                        <span className="flex items-center">
                          <ThumbsUp className="w-4 h-4 mr-1" />
                          {formatViews(video.likes || 0)}
                        </span>
                        <span>{video.channel}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Fashion Shows */}
            <div>
              <h2 className="text-2xl font-light mb-4 flex items-center">
                <Crown className="w-6 h-6 mr-2 text-white" />
                Latest Fashion Shows
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {fashionShows.map((show: any) => (
                  <Card key={show.id} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <Badge className="bg-white/10 text-white text-xs">
                          {show.season} {show.year}
                        </Badge>
                        <Globe className="w-4 h-4 text-gray-400" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <h3 className="font-bold mb-1">{show.name}</h3>
                      <p className="text-sm text-gray-400 mb-2">{show.designer}</p>
                      <p className="text-xs text-gray-500 mb-3">{show.location}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">{show.looks} looks</span>
                        <Button size="sm" className="bg-white text-black hover:bg-gray-200 h-7 text-xs">
                          <Play className="w-3 h-3 mr-1" />
                          Watch
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Runway Videos */}
            <div>
              <h2 className="text-2xl font-light mb-4 flex items-center">
                <Sparkles className="w-6 h-6 mr-2 text-white" />
                Runway Collections
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {runwayVideos.map((video: any) => (
                  <Card key={video.id} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all cursor-pointer">
                    <div className="relative aspect-video">
                      <img 
                        src={video.thumbnail || '/api/placeholder/320/180'} 
                        alt={video.title}
                        className="w-full h-full object-cover rounded-t-lg"
                      />
                      <div className="absolute bottom-1 right-1 bg-black/80 px-1.5 py-0.5 rounded text-xs">
                        {video.duration}
                      </div>
                    </div>
                    <CardContent className="p-3">
                      <h4 className="text-sm font-medium mb-1 line-clamp-1">{video.title}</h4>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{formatViews(video.views)} views</span>
                        <span>{video.channel}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Documentaries Tab */}
          <TabsContent value="documentaries">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {documentaries.map((video: any) => (
                <Card key={video.id} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all cursor-pointer">
                  <div className="relative aspect-video">
                    <img 
                      src={video.thumbnail || '/api/placeholder/640/360'} 
                      alt={video.title}
                      className="w-full h-full object-cover rounded-t-lg"
                    />
                    <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-sm">
                      {video.duration}
                    </div>
                    <Badge className="absolute top-2 left-2 bg-red-600 text-white">
                      Documentary
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2">{video.title}</h3>
                    <p className="text-sm text-gray-400 mb-3 line-clamp-3">{video.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {formatViews(video.views)}
                      </span>
                      <span className="flex items-center">
                        <Star className="w-4 h-4 mr-1 text-yellow-500" />
                        4.8
                      </span>
                      <span>{video.channel}</span>
                    </div>
                    <Button className="w-full mt-4 bg-white text-black hover:bg-gray-200">
                      <Play className="w-4 h-4 mr-2" />
                      Watch Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Fashion Shows Tab */}
          <TabsContent value="shows">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {fashionShows.map((show: any) => (
                <Card key={show.id} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all">
                  <div className="relative aspect-video bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-t-lg flex items-center justify-center">
                    <Crown className="w-16 h-16 text-white/20" />
                    <Badge className="absolute top-3 right-3 bg-white text-black">
                      {show.season} {show.year}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="text-xl font-bold mb-2">{show.name}</h3>
                    <p className="text-gray-400 mb-1">Designer: {show.designer}</p>
                    <p className="text-sm text-gray-500 mb-3">{show.location}</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-gray-400">{show.looks} looks</span>
                      <span className="text-sm text-gray-400">
                        <Calendar className="w-4 h-4 inline mr-1" />
                        {new Date(show.date).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1 bg-white text-black hover:bg-gray-200">
                        <Play className="w-4 h-4 mr-1" />
                        Watch Show
                      </Button>
                      <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Runway Tab */}
          <TabsContent value="runway">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {runwayVideos.map((video: any) => (
                <Card key={video.id} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all cursor-pointer">
                  <div className="relative aspect-video">
                    <img 
                      src={video.thumbnail || '/api/placeholder/640/360'} 
                      alt={video.title}
                      className="w-full h-full object-cover rounded-t-lg"
                    />
                    <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-sm">
                      {video.duration}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2">{video.title}</h3>
                    <p className="text-sm text-gray-400 mb-3">{video.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        {formatViews(video.views)} views
                      </span>
                      <Button size="sm" className="bg-white text-black hover:bg-gray-200">
                        Watch
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Behind The Scenes Tab */}
          <TabsContent value="behind">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {behindScenes.map((video: any) => (
                <Card key={video.id} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all cursor-pointer">
                  <div className="relative aspect-video">
                    <img 
                      src={video.thumbnail || '/api/placeholder/640/360'} 
                      alt={video.title}
                      className="w-full h-full object-cover rounded-t-lg"
                    />
                    <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-sm">
                      {video.duration}
                    </div>
                    <Badge className="absolute top-2 left-2 bg-purple-600 text-white">
                      Behind The Scenes
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2">{video.title}</h3>
                    <p className="text-sm text-gray-400 mb-3">{video.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{video.channel}</span>
                      <span>{formatViews(video.views)} views</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Tutorials Tab */}
          <TabsContent value="tutorials">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tutorials.map((video: any) => (
                <Card key={video.id} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all cursor-pointer">
                  <div className="relative aspect-video">
                    <img 
                      src={video.thumbnail || '/api/placeholder/640/360'} 
                      alt={video.title}
                      className="w-full h-full object-cover rounded-t-lg"
                    />
                    <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-sm">
                      {video.duration}
                    </div>
                    <Badge className="absolute top-2 left-2 bg-green-600 text-white">
                      Tutorial
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2">{video.title}</h3>
                    <p className="text-sm text-gray-400 mb-3">{video.description}</p>
                    <Button className="w-full bg-white text-black hover:bg-gray-200">
                      <Play className="w-4 h-4 mr-2" />
                      Learn Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
              <p className="text-gray-400">Loading fashion content...</p>
            </div>
          </div>
        )}

        {/* Stats Section */}
        {!isLoading && mediaData && (
          <div className="mt-12 p-6 bg-white/5 rounded-lg border border-white/10">
            <h3 className="text-xl font-light mb-4">Platform Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{allVideos.length}</div>
                <div className="text-sm text-gray-400">Total Videos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{fashionShows.length}</div>
                <div className="text-sm text-gray-400">Fashion Shows</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{documentaries.length}</div>
                <div className="text-sm text-gray-400">Documentaries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">8</div>
                <div className="text-sm text-gray-400">Channels</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}