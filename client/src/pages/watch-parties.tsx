import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Play, Users, Calendar, Clock, MessageCircle, Heart, Share2, Settings, Plus, Video, Mic, MicOff } from "lucide-react";

interface WatchParty {
  id: string;
  title: string;
  host: string;
  description: string;
  eventType: 'fashion-week' | 'runway-show' | 'documentary' | 'interview' | 'awards-show';
  scheduledDate: string;
  duration: number;
  status: 'upcoming' | 'live' | 'ended';
  participants: number;
  maxParticipants: number;
  isPublic: boolean;
  tags: string[];
  videoUrl?: string;
  chatEnabled: boolean;
  reactions: number;
  coverImage?: string;
}

const mockWatchParties: WatchParty[] = [
  {
    id: '1',
    title: 'Paris Fashion Week Spring 2025 Live Stream',
    host: 'FashionWeek Official',
    description: 'Join us for exclusive live coverage of Paris Fashion Week featuring Chanel, Dior, Louis Vuitton and more.',
    eventType: 'fashion-week',
    scheduledDate: '2024-12-20T14:00:00Z',
    duration: 180,
    status: 'upcoming',
    participants: 2847,
    maxParticipants: 5000,
    isPublic: true,
    tags: ['Paris Fashion Week', 'Live Stream', 'Luxury'],
    chatEnabled: true,
    reactions: 15420,
    coverImage: '/api/placeholder/400/300'
  },
  {
    id: '2',
    title: 'Virgil Abloh Documentary Viewing',
    host: 'StyleCommunity',
    description: 'Collective viewing of the latest documentary about Virgil Abloh\'s impact on fashion and culture.',
    eventType: 'documentary',
    scheduledDate: '2024-12-18T20:00:00Z',
    duration: 95,
    status: 'live',
    participants: 456,
    maxParticipants: 500,
    isPublic: true,
    tags: ['Documentary', 'Virgil Abloh', 'Streetwear'],
    chatEnabled: true,
    reactions: 3240,
    coverImage: '/api/placeholder/400/300'
  },
  {
    id: '3',
    title: 'Met Gala 2024 Red Carpet Analysis',
    host: 'Fashion Critics United',
    description: 'Watch and discuss the most iconic looks from this year\'s Met Gala with fashion experts.',
    eventType: 'awards-show',
    scheduledDate: '2024-12-15T19:00:00Z',
    duration: 120,
    status: 'ended',
    participants: 1203,
    maxParticipants: 1500,
    isPublic: true,
    tags: ['Met Gala', 'Red Carpet', 'Analysis'],
    chatEnabled: true,
    reactions: 8950,
    coverImage: '/api/placeholder/400/300'
  },
  {
    id: '4',
    title: 'Exclusive Gucci Runway Show',
    host: 'Luxury Fashion Lovers',
    description: 'Private viewing party for Gucci\'s latest collection with live commentary and discussion.',
    eventType: 'runway-show',
    scheduledDate: '2024-12-22T16:30:00Z',
    duration: 60,
    status: 'upcoming',
    participants: 89,
    maxParticipants: 100,
    isPublic: false,
    tags: ['Gucci', 'Runway Show', 'Exclusive'],
    chatEnabled: true,
    reactions: 670,
    coverImage: '/api/placeholder/400/300'
  }
];

export default function WatchParties() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedParty, setSelectedParty] = useState<WatchParty | null>(null);
  const [newParty, setNewParty] = useState({
    title: '',
    description: '',
    eventType: '',
    scheduledDate: '',
    duration: 60,
    maxParticipants: 100,
    isPublic: true,
    chatEnabled: true,
    tags: ''
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getEventTypeColor = (type: string) => {
    const colors = {
      'fashion-week': 'bg-purple-500',
      'runway-show': 'bg-pink-500',
      'documentary': 'bg-blue-500',
      'interview': 'bg-green-500',
      'awards-show': 'bg-yellow-500'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-500';
  };

  const getStatusColor = (status: string) => {
    const colors = {
      upcoming: 'bg-blue-500',
      live: 'bg-red-500 animate-pulse',
      ended: 'bg-gray-500'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-500';
  };

  const handleCreateParty = () => {
    console.log('Creating watch party:', newParty);
    setShowCreateModal(false);
    setNewParty({
      title: '',
      description: '',
      eventType: '',
      scheduledDate: '',
      duration: 60,
      maxParticipants: 100,
      isPublic: true,
      chatEnabled: true,
      tags: ''
    });
  };

  const joinParty = (party: WatchParty) => {
    setSelectedParty(party);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Header */}
      <div className="bg-black dark:bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-4">Fashion Watch Parties</h1>
              <p className="text-xl text-gray-300 max-w-3xl">
                Host and join synchronized viewing experiences for fashion events, shows, and documentaries with fashion enthusiasts worldwide.
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateModal(true)}
              className="bg-white text-black hover:bg-gray-100"
            >
              <Plus className="h-4 w-4 mr-2" />
              Host Party
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Live Watch Parties */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            Live Now
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mockWatchParties.filter(party => party.status === 'live').map((party) => (
              <Card key={party.id} className="border-red-200 dark:border-red-800 overflow-hidden">
                <div className="relative">
                  <div className="aspect-video bg-gray-200 dark:bg-gray-800 relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Badge className="absolute top-4 left-4 bg-red-500 text-white animate-pulse">
                      LIVE
                    </Badge>
                    <Badge className={`absolute top-4 right-4 ${getEventTypeColor(party.eventType)} text-white`}>
                      {party.eventType.replace('-', ' ').toUpperCase()}
                    </Badge>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-xl font-bold mb-1">{party.title}</h3>
                      <p className="text-sm opacity-90">Hosted by {party.host}</p>
                    </div>
                    <div className="absolute bottom-4 right-4 text-white flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span className="text-sm">{party.participants}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart className="h-4 w-4" />
                        <span className="text-sm">{party.reactions}</span>
                      </div>
                    </div>
                    <Button
                      onClick={() => joinParty(party)}
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm"
                    >
                      <Play className="h-5 w-5 mr-2" />
                      Join Party
                    </Button>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{party.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {party.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Share2 className="h-4 w-4" />
                      </Button>
                      <Button className="bg-red-500 hover:bg-red-600">
                        Join Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Upcoming Watch Parties */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Upcoming Parties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockWatchParties.filter(party => party.status === 'upcoming').map((party) => (
              <Card key={party.id} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Badge className={`${getStatusColor(party.status)} text-white`}>
                        {party.status.toUpperCase()}
                      </Badge>
                      <Badge className={`${getEventTypeColor(party.eventType)} text-white`}>
                        {party.eventType.replace('-', ' ').toUpperCase()}
                      </Badge>
                    </div>
                    {!party.isPublic && (
                      <Badge variant="outline" className="text-orange-500 border-orange-500">
                        PRIVATE
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg mb-2">{party.title}</CardTitle>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Hosted by {party.host}
                  </p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm line-clamp-3">
                    {party.description}
                  </p>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(party.scheduledDate)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Clock className="h-4 w-4" />
                      <span>{party.duration} minutes</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Users className="h-4 w-4" />
                      <span>{party.participants}/{party.maxParticipants} joined</span>
                    </div>
                    {party.chatEnabled && (
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <MessageCircle className="h-4 w-4" />
                        <span>Live chat enabled</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {party.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {party.tags.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{party.tags.length - 2} more
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Button className="flex-1" onClick={() => joinParty(party)}>
                      Join Party
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Past Watch Parties */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Recent Parties</h2>
          <div className="space-y-4">
            {mockWatchParties.filter(party => party.status === 'ended').map((party) => (
              <Card key={party.id}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="w-32 h-20 bg-gray-200 dark:bg-gray-800 rounded-lg flex-shrink-0 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Video className="h-6 w-6 text-gray-500" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge className="bg-gray-500 text-white">ENDED</Badge>
                            <Badge className={`${getEventTypeColor(party.eventType)} text-white`}>
                              {party.eventType.replace('-', ' ').toUpperCase()}
                            </Badge>
                          </div>
                          <h3 className="font-semibold text-lg">{party.title}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Hosted by {party.host} • {formatDate(party.scheduledDate)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            Watch Replay
                          </Button>
                          <Button variant="outline" size="sm">
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-2 mb-2">
                        {party.description}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>{party.participants} participants</span>
                        <span>•</span>
                        <span>{party.reactions} reactions</span>
                        <span>•</span>
                        <span>{party.duration} minutes</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Categories Section */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Browse by Event Type</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { name: 'Fashion Week', type: 'fashion-week', count: 23, icon: '🏛️' },
              { name: 'Runway Shows', type: 'runway-show', count: 45, icon: '✨' },
              { name: 'Documentaries', type: 'documentary', count: 18, icon: '🎬' },
              { name: 'Interviews', type: 'interview', count: 32, icon: '🎤' },
              { name: 'Awards Shows', type: 'awards-show', count: 12, icon: '🏆' }
            ].map((category) => (
              <Card key={category.type} className="text-center p-6 hover:shadow-lg transition-all cursor-pointer">
                <div className="text-3xl mb-2">{category.icon}</div>
                <h3 className="font-semibold mb-1">{category.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{category.count} parties</p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Create Watch Party Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Host a Fashion Watch Party</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title">Party Title</Label>
                <Input
                  id="title"
                  value={newParty.title}
                  onChange={(e) => setNewParty({ ...newParty, title: e.target.value })}
                  placeholder="Enter party title..."
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newParty.description}
                  onChange={(e) => setNewParty({ ...newParty, description: e.target.value })}
                  placeholder="Describe your watch party..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="eventType">Event Type</Label>
                  <select
                    id="eventType"
                    value={newParty.eventType}
                    onChange={(e) => setNewParty({ ...newParty, eventType: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-black dark:focus:border-white outline-none transition-colors"
                  >
                    <option value="">Select event type</option>
                    <option value="fashion-week">Fashion Week</option>
                    <option value="runway-show">Runway Show</option>
                    <option value="documentary">Documentary</option>
                    <option value="interview">Interview</option>
                    <option value="awards-show">Awards Show</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={newParty.duration}
                    onChange={(e) => setNewParty({ ...newParty, duration: parseInt(e.target.value) })}
                    min="30"
                    max="300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="scheduledDate">Scheduled Date & Time</Label>
                  <Input
                    id="scheduledDate"
                    type="datetime-local"
                    value={newParty.scheduledDate}
                    onChange={(e) => setNewParty({ ...newParty, scheduledDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="maxParticipants">Max Participants</Label>
                  <Input
                    id="maxParticipants"
                    type="number"
                    value={newParty.maxParticipants}
                    onChange={(e) => setNewParty({ ...newParty, maxParticipants: parseInt(e.target.value) })}
                    min="10"
                    max="5000"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input
                  id="tags"
                  value={newParty.tags}
                  onChange={(e) => setNewParty({ ...newParty, tags: e.target.value })}
                  placeholder="fashion week, runway, luxury..."
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isPublic"
                    checked={newParty.isPublic}
                    onChange={(e) => setNewParty({ ...newParty, isPublic: e.target.checked })}
                    className="rounded"
                  />
                  <Label htmlFor="isPublic">Make this party public</Label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="chatEnabled"
                    checked={newParty.chatEnabled}
                    onChange={(e) => setNewParty({ ...newParty, chatEnabled: e.target.checked })}
                    className="rounded"
                  />
                  <Label htmlFor="chatEnabled">Enable live chat</Label>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button onClick={handleCreateParty} className="flex-1">
                  Create Watch Party
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Watch Party Viewer Modal */}
      {selectedParty && (
        <div className="fixed inset-0 bg-black z-50 flex">
          <div className="flex-1 flex flex-col">
            {/* Video Player */}
            <div className="flex-1 bg-black relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-white text-center">
                  <Video className="h-16 w-16 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">{selectedParty.title}</h3>
                  <p className="text-gray-300">Video player would be embedded here</p>
                </div>
              </div>
              <Button
                onClick={() => setSelectedParty(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/70"
              >
                ✕
              </Button>
            </div>
            
            {/* Controls */}
            <div className="bg-gray-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm">
                  <Play className="h-4 w-4" />
                </Button>
                <span className="text-sm">
                  {selectedParty.participants} watching
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <Mic className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Video className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
          
          {/* Chat Sidebar */}
          {selectedParty.chatEnabled && (
            <div className="w-80 bg-white dark:bg-gray-800 flex flex-col">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <h4 className="font-semibold">Live Chat</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedParty.participants} participants
                </p>
              </div>
              <div className="flex-1 p-4 overflow-y-auto">
                <div className="space-y-3">
                  <div className="text-sm">
                    <span className="font-medium text-blue-600">Host:</span>
                    <span className="ml-2">Welcome everyone to our watch party! 🎉</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium text-green-600">User123:</span>
                    <span className="ml-2">So excited for this! Love this collection 💕</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium text-purple-600">FashionFan:</span>
                    <span className="ml-2">The lighting on this runway is incredible</span>
                  </div>
                </div>
              </div>
              <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex gap-2">
                  <Input placeholder="Type a message..." className="flex-1" />
                  <Button size="sm">Send</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}