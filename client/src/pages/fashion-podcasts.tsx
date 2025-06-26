import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Play, Search, Pause, Download, Share2, Heart, MessageCircle, Clock, Headphones, Star } from "lucide-react";

interface PodcastEpisode {
  id: string;
  title: string;
  podcastName: string;
  host: string;
  guest?: string;
  duration: string;
  description: string;
  releaseDate: string;
  category: string;
  tags: string[];
  listens: number;
  rating: number;
  isExclusive: boolean;
  audioUrl: string;
  transcript?: string;
  coverImage: string;
}

interface Podcast {
  id: string;
  name: string;
  host: string;
  description: string;
  episodeCount: number;
  subscribers: number;
  rating: number;
  category: string;
  coverImage: string;
  isVerified: boolean;
}

const mockPodcasts: Podcast[] = [
  {
    id: '1',
    name: 'The Fashion Business',
    host: 'Imran Amed',
    description: 'Deep dives into the business side of fashion with industry leaders and entrepreneurs.',
    episodeCount: 156,
    subscribers: 890000,
    rating: 4.8,
    category: 'Business',
    coverImage: '/api/placeholder/300/300',
    isVerified: true
  },
  {
    id: '2',
    name: 'Designer Stories',
    host: 'Sarah Mower',
    description: 'Intimate conversations with the world\'s most influential fashion designers.',
    episodeCount: 89,
    subscribers: 650000,
    rating: 4.9,
    category: 'Interviews',
    coverImage: '/api/placeholder/300/300',
    isVerified: true
  },
  {
    id: '3',
    name: 'Sustainable Style',
    host: 'Livia Firth',
    description: 'Exploring sustainable fashion practices and eco-conscious design.',
    episodeCount: 67,
    subscribers: 420000,
    rating: 4.7,
    category: 'Sustainability',
    coverImage: '/api/placeholder/300/300',
    isVerified: true
  }
];

const mockEpisodes: PodcastEpisode[] = [
  {
    id: '1',
    title: 'The Future of Luxury Fashion',
    podcastName: 'The Fashion Business',
    host: 'Imran Amed',
    guest: 'Bernard Arnault',
    duration: '52:30',
    description: 'LVMH Chairman Bernard Arnault discusses the evolution of luxury fashion and what lies ahead for the industry.',
    releaseDate: '2024-12-15',
    category: 'Business',
    tags: ['Luxury', 'LVMH', 'Business Strategy', 'Future Trends'],
    listens: 2400000,
    rating: 4.9,
    isExclusive: true,
    audioUrl: '/audio/episode1.mp3',
    coverImage: '/api/placeholder/300/300'
  },
  {
    id: '2',
    title: 'Breaking Barriers in Fashion',
    podcastName: 'Designer Stories',
    host: 'Sarah Mower',
    guest: 'Virgil Abloh',
    duration: '38:45',
    description: 'A candid conversation about creativity, collaboration, and changing the fashion landscape.',
    releaseDate: '2024-12-10',
    category: 'Interviews',
    tags: ['Streetwear', 'Creativity', 'Innovation', 'Culture'],
    listens: 1800000,
    rating: 4.8,
    isExclusive: false,
    audioUrl: '/audio/episode2.mp3',
    coverImage: '/api/placeholder/300/300'
  },
  {
    id: '3',
    title: 'Circular Fashion Economy',
    podcastName: 'Sustainable Style',
    host: 'Livia Firth',
    guest: 'Stella McCartney',
    duration: '44:20',
    description: 'Exploring innovative approaches to sustainable fashion and circular economy principles.',
    releaseDate: '2024-12-08',
    category: 'Sustainability',
    tags: ['Sustainability', 'Innovation', 'Environment', 'Future'],
    listens: 950000,
    rating: 4.7,
    isExclusive: false,
    audioUrl: '/audio/episode3.mp3',
    coverImage: '/api/placeholder/300/300'
  },
  {
    id: '4',
    title: 'Digital Fashion Revolution',
    podcastName: 'The Fashion Business',
    host: 'Imran Amed',
    guest: 'Ronny Couto',
    duration: '35:15',
    description: 'How digital fashion and NFTs are transforming the industry landscape.',
    releaseDate: '2024-12-05',
    category: 'Technology',
    tags: ['Digital Fashion', 'NFTs', 'Technology', 'Innovation'],
    listens: 720000,
    rating: 4.6,
    isExclusive: true,
    audioUrl: '/audio/episode4.mp3',
    coverImage: '/api/placeholder/300/300'
  }
];

export default function FashionPodcasts() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'episodes' | 'podcasts'>('episodes');

  const filteredEpisodes = mockEpisodes.filter(episode => {
    const matchesSearch = episode.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         episode.host.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         episode.guest?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         episode.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || episode.category.toLowerCase() === selectedCategory.toLowerCase();
    
    return matchesSearch && matchesCategory;
  });

  const filteredPodcasts = mockPodcasts.filter(podcast => {
    const matchesSearch = podcast.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         podcast.host.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         podcast.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || podcast.category.toLowerCase() === selectedCategory.toLowerCase();
    
    return matchesSearch && matchesCategory;
  });

  const formatListens = (listens: number) => {
    if (listens >= 1000000) return `${(listens / 1000000).toFixed(1)}M`;
    if (listens >= 1000) return `${(listens / 1000).toFixed(0)}K`;
    return listens.toString();
  };

  const togglePlay = (episodeId: string) => {
    setCurrentlyPlaying(currentlyPlaying === episodeId ? null : episodeId);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Header */}
      <div className="bg-black dark:bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Fashion Podcasts</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Listen to in-depth conversations with fashion industry leaders, designers, and innovators shaping the future of style.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Navigation */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search podcasts, episodes, hosts, or topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              <Button
                variant={activeTab === 'episodes' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveTab('episodes')}
                className="rounded-md"
              >
                Episodes
              </Button>
              <Button
                variant={activeTab === 'podcasts' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveTab('podcasts')}
                className="rounded-md"
              >
                Podcasts
              </Button>
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-black dark:focus:border-white outline-none transition-colors"
            >
              <option value="all">All Categories</option>
              <option value="business">Business</option>
              <option value="interviews">Interviews</option>
              <option value="sustainability">Sustainability</option>
              <option value="technology">Technology</option>
            </select>
          </div>
        </div>

        {/* Featured Episode */}
        {activeTab === 'episodes' && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Featured Episode</h2>
            <Card className="overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/3">
                  <div className="aspect-square bg-gray-200 dark:bg-gray-800 relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Button
                      size="lg"
                      onClick={() => togglePlay(filteredEpisodes[0]?.id)}
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm"
                    >
                      {currentlyPlaying === filteredEpisodes[0]?.id ? (
                        <Pause className="h-6 w-6" />
                      ) : (
                        <Play className="h-6 w-6 ml-1" />
                      )}
                    </Button>
                    {filteredEpisodes[0]?.isExclusive && (
                      <Badge className="absolute top-4 right-4 bg-yellow-500 text-black">
                        EXCLUSIVE
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="md:w-2/3 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline">{filteredEpisodes[0]?.category}</Badge>
                    <span className="text-sm text-gray-500">•</span>
                    <span className="text-sm text-gray-500">{filteredEpisodes[0]?.duration}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{filteredEpisodes[0]?.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    {filteredEpisodes[0]?.podcastName} with {filteredEpisodes[0]?.host}
                    {filteredEpisodes[0]?.guest && ` • Guest: ${filteredEpisodes[0].guest}`}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">{filteredEpisodes[0]?.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Headphones className="h-4 w-4" />
                        {formatListens(filteredEpisodes[0]?.listens || 0)} plays
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        {filteredEpisodes[0]?.rating}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Episodes Tab */}
        {activeTab === 'episodes' && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Latest Episodes</h2>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {filteredEpisodes.length} episodes
              </span>
            </div>

            <div className="space-y-4">
              {filteredEpisodes.slice(1).map((episode) => (
                <Card key={episode.id} className="hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <div className="w-20 h-20 bg-gray-200 dark:bg-gray-800 rounded-lg flex-shrink-0 relative">
                        <Button
                          size="sm"
                          onClick={() => togglePlay(episode.id)}
                          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full w-8 h-8 p-0"
                        >
                          {currentlyPlaying === episode.id ? (
                            <Pause className="h-3 w-3" />
                          ) : (
                            <Play className="h-3 w-3 ml-0.5" />
                          )}
                        </Button>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline" className="text-xs">{episode.category}</Badge>
                              {episode.isExclusive && (
                                <Badge className="bg-yellow-500 text-black text-xs">EXCLUSIVE</Badge>
                              )}
                            </div>
                            <h3 className="font-semibold text-lg mb-1 line-clamp-2">{episode.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                              {episode.podcastName} • {episode.host}
                              {episode.guest && ` with ${episode.guest}`}
                            </p>
                            <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2 mb-2">
                              {episode.description}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 ml-4">
                            <Button variant="ghost" size="sm">
                              <Heart className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Share2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {episode.duration}
                            </span>
                            <span className="flex items-center gap-1">
                              <Headphones className="h-3 w-3" />
                              {formatListens(episode.listens)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              {episode.rating}
                            </span>
                          </div>
                          <span>{new Date(episode.releaseDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {episode.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Podcasts Tab */}
        {activeTab === 'podcasts' && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Featured Podcasts</h2>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {filteredPodcasts.length} podcasts
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPodcasts.map((podcast) => (
                <Card key={podcast.id} className="hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="w-24 h-24 bg-gray-200 dark:bg-gray-800 rounded-lg mx-auto mb-4 relative">
                      {podcast.isVerified && (
                        <Badge className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs">
                          ✓
                        </Badge>
                      )}
                    </div>
                    <Badge variant="outline" className="mb-2">{podcast.category}</Badge>
                    <h3 className="font-bold text-lg mb-2">{podcast.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Hosted by {podcast.host}</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
                      {podcast.description}
                    </p>
                    <div className="flex items-center justify-center gap-4 text-sm text-gray-500 mb-4">
                      <span>{podcast.episodeCount} episodes</span>
                      <span>•</span>
                      <span>{formatListens(podcast.subscribers)} subscribers</span>
                    </div>
                    <div className="flex items-center justify-center gap-1 mb-4">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{podcast.rating}</span>
                    </div>
                    <Button className="w-full">
                      Subscribe
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Categories Section */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Browse by Topic</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Business & Strategy', count: 156, icon: '💼' },
              { name: 'Designer Interviews', count: 89, icon: '🎤' },
              { name: 'Sustainability', count: 67, icon: '🌱' },
              { name: 'Technology & Innovation', count: 45, icon: '💡' }
            ].map((category) => (
              <Card key={category.name} className="text-center p-6 hover:shadow-lg transition-all cursor-pointer">
                <div className="text-3xl mb-2">{category.icon}</div>
                <h3 className="font-semibold mb-1">{category.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{category.count} episodes</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}