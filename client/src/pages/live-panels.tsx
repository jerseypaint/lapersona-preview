import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Plus, Calendar, Users, Mic, Video, Settings, Share2, Clock, Globe, Lock } from "lucide-react";

interface LivePanel {
  id: string;
  title: string;
  host: string;
  description: string;
  scheduledDate: string;
  duration: number;
  category: string;
  status: 'upcoming' | 'live' | 'ended';
  participants: number;
  maxParticipants: number;
  isPublic: boolean;
  tags: string[];
  speakers: string[];
  coverImage?: string;
}

const mockPanels: LivePanel[] = [
  {
    id: '1',
    title: 'The Future of Sustainable Fashion',
    host: 'Sarah Chen',
    description: 'Join industry leaders discussing innovative approaches to sustainable fashion and circular economy practices.',
    scheduledDate: '2024-12-20T15:00:00Z',
    duration: 90,
    category: 'Sustainability',
    status: 'upcoming',
    participants: 234,
    maxParticipants: 500,
    isPublic: true,
    tags: ['Sustainability', 'Innovation', 'Environment'],
    speakers: ['Stella McCartney', 'Gabriela Hearst', 'Eileen Fisher'],
    coverImage: '/api/placeholder/400/300'
  },
  {
    id: '2',
    title: 'Digital Fashion Week: Behind the Scenes',
    host: 'Marcus Rodriguez',
    description: 'Exclusive look at how major fashion weeks are embracing digital transformation and virtual experiences.',
    scheduledDate: '2024-12-18T20:00:00Z',
    duration: 60,
    category: 'Technology',
    status: 'live',
    participants: 1200,
    maxParticipants: 1000,
    isPublic: true,
    tags: ['Digital Fashion', 'Technology', 'Fashion Week'],
    speakers: ['Caroline Rush', 'Marco Bizzarri', 'Imran Amed'],
    coverImage: '/api/placeholder/400/300'
  },
  {
    id: '3',
    title: 'Emerging Designers Spotlight',
    host: 'Elena Volkov',
    description: 'Discover the next generation of fashion talent and their groundbreaking design philosophies.',
    scheduledDate: '2024-12-15T18:00:00Z',
    duration: 75,
    category: 'Design',
    status: 'ended',
    participants: 567,
    maxParticipants: 750,
    isPublic: true,
    tags: ['Emerging Designers', 'Innovation', 'Creativity'],
    speakers: ['Christopher John Rogers', 'Peter Do', 'Telfar Clemens'],
    coverImage: '/api/placeholder/400/300'
  }
];

export default function LivePanels() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'browse' | 'my-panels'>('browse');
  const [newPanel, setNewPanel] = useState({
    title: '',
    description: '',
    scheduledDate: '',
    duration: 60,
    category: '',
    isPublic: true,
    maxParticipants: 100,
    tags: ''
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    const colors = {
      upcoming: 'bg-blue-500',
      live: 'bg-red-500 animate-pulse',
      ended: 'bg-gray-500'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-500';
  };

  const handleCreatePanel = () => {
    // In a real app, this would submit to the backend
    console.log('Creating panel:', newPanel);
    setShowCreateModal(false);
    // Reset form
    setNewPanel({
      title: '',
      description: '',
      scheduledDate: '',
      duration: 60,
      category: '',
      isPublic: true,
      maxParticipants: 100,
      tags: ''
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Header */}
      <div className="bg-black dark:bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-4">Live Fashion Panels</h1>
              <p className="text-xl text-gray-300 max-w-3xl">
                Host and join live discussions about fashion trends, industry insights, and creative inspiration with experts and enthusiasts worldwide.
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateModal(true)}
              className="bg-white text-black hover:bg-gray-100"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Panel
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1 max-w-md">
            <Button
              variant={activeTab === 'browse' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('browse')}
              className="flex-1 rounded-md"
            >
              Browse Panels
            </Button>
            <Button
              variant={activeTab === 'my-panels' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('my-panels')}
              className="flex-1 rounded-md"
            >
              My Panels
            </Button>
          </div>
        </div>

        {/* Live Now Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            Live Now
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mockPanels.filter(panel => panel.status === 'live').map((panel) => (
              <Card key={panel.id} className="border-red-200 dark:border-red-800">
                <div className="relative">
                  <div className="aspect-video bg-gray-200 dark:bg-gray-800 rounded-t-lg relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Badge className="absolute top-4 left-4 bg-red-500 text-white animate-pulse">
                      LIVE
                    </Badge>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-xl font-bold mb-1">{panel.title}</h3>
                      <p className="text-sm opacity-90">Hosted by {panel.host}</p>
                    </div>
                    <div className="absolute bottom-4 right-4 text-white flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span className="text-sm">{panel.participants}</span>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline">{panel.category}</Badge>
                    <span className="text-sm text-gray-500">•</span>
                    <span className="text-sm text-gray-500">{panel.duration} min</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{panel.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {panel.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <Button className="bg-red-500 hover:bg-red-600">
                      Join Live
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Upcoming Panels */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Upcoming Panels</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockPanels.filter(panel => panel.status === 'upcoming').map((panel) => (
              <Card key={panel.id} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={`${getStatusColor(panel.status)} text-white`}>
                          {panel.status.toUpperCase()}
                        </Badge>
                        <Badge variant="outline">{panel.category}</Badge>
                      </div>
                      <CardTitle className="text-lg mb-2">{panel.title}</CardTitle>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Hosted by {panel.host}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      {panel.isPublic ? (
                        <Globe className="h-4 w-4 text-green-500" />
                      ) : (
                        <Lock className="h-4 w-4 text-orange-500" />
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm line-clamp-3">
                    {panel.description}
                  </p>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(panel.scheduledDate)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Clock className="h-4 w-4" />
                      <span>{panel.duration} minutes</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Users className="h-4 w-4" />
                      <span>{panel.participants}/{panel.maxParticipants} registered</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-1">Featured Speakers:</p>
                    <div className="flex flex-wrap gap-1">
                      {panel.speakers.slice(0, 2).map((speaker) => (
                        <Badge key={speaker} variant="outline" className="text-xs">
                          {speaker}
                        </Badge>
                      ))}
                      {panel.speakers.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{panel.speakers.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button className="flex-1">
                      Register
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

        {/* Past Panels */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Past Panels</h2>
          <div className="space-y-4">
            {mockPanels.filter(panel => panel.status === 'ended').map((panel) => (
              <Card key={panel.id}>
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
                            <Badge variant="outline">{panel.category}</Badge>
                          </div>
                          <h3 className="font-semibold text-lg">{panel.title}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Hosted by {panel.host} • {formatDate(panel.scheduledDate)}
                          </p>
                        </div>
                        <Button variant="outline" size="sm">
                          Watch Recording
                        </Button>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-2 mb-2">
                        {panel.description}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>{panel.participants} attended</span>
                        <span>•</span>
                        <span>{panel.duration} minutes</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Create Panel Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Create New Live Panel</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title">Panel Title</Label>
                <Input
                  id="title"
                  value={newPanel.title}
                  onChange={(e) => setNewPanel({ ...newPanel, title: e.target.value })}
                  placeholder="Enter panel title..."
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newPanel.description}
                  onChange={(e) => setNewPanel({ ...newPanel, description: e.target.value })}
                  placeholder="Describe your panel..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <select
                    id="category"
                    value={newPanel.category}
                    onChange={(e) => setNewPanel({ ...newPanel, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-black dark:focus:border-white outline-none transition-colors"
                  >
                    <option value="">Select category</option>
                    <option value="Sustainability">Sustainability</option>
                    <option value="Technology">Technology</option>
                    <option value="Design">Design</option>
                    <option value="Business">Business</option>
                    <option value="Trends">Trends</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={newPanel.duration}
                    onChange={(e) => setNewPanel({ ...newPanel, duration: parseInt(e.target.value) })}
                    min="15"
                    max="180"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="scheduledDate">Scheduled Date & Time</Label>
                  <Input
                    id="scheduledDate"
                    type="datetime-local"
                    value={newPanel.scheduledDate}
                    onChange={(e) => setNewPanel({ ...newPanel, scheduledDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="maxParticipants">Max Participants</Label>
                  <Input
                    id="maxParticipants"
                    type="number"
                    value={newPanel.maxParticipants}
                    onChange={(e) => setNewPanel({ ...newPanel, maxParticipants: parseInt(e.target.value) })}
                    min="10"
                    max="1000"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input
                  id="tags"
                  value={newPanel.tags}
                  onChange={(e) => setNewPanel({ ...newPanel, tags: e.target.value })}
                  placeholder="sustainability, innovation, trends..."
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isPublic"
                  checked={newPanel.isPublic}
                  onChange={(e) => setNewPanel({ ...newPanel, isPublic: e.target.checked })}
                  className="rounded"
                />
                <Label htmlFor="isPublic">Make this panel public</Label>
              </div>

              <div className="flex gap-4 pt-4">
                <Button onClick={handleCreatePanel} className="flex-1">
                  Create Panel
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
    </div>
  );
}