import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { 
  Plus, Calendar, Users, Mic, Video, Settings, Share2, Clock, Globe, Lock,
  MessageCircle, Volume2, VolumeX, Camera, CameraOff, MicOff, Hand,
  Monitor, Phone, PhoneOff, UserPlus, Crown, Radio, Eye, Heart,
  Send, MoreVertical, Maximize2, Minimize2, ThumbsUp, ThumbsDown,
  Play, Pause, SkipBack, SkipForward, Maximize, List, FileText, Download, UserCheck
} from "lucide-react";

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
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showRecordingModal, setShowRecordingModal] = useState(false);
  const [selectedPanel, setSelectedPanel] = useState<LivePanel | null>(null);
  const [registeredPanels, setRegisteredPanels] = useState<string[]>([]);
  const [registrationData, setRegistrationData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    jobTitle: '',
    interests: '',
    questions: '',
    notifications: true,
    recordingAccess: true
  });
  const [recordingPlayer, setRecordingPlayer] = useState({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 0.8,
    playbackSpeed: 1,
    quality: '1080p',
    isFullscreen: false,
    showTranscript: false,
    showChapters: false
  });
  const [isJoined, setIsJoined] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(true);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'browse' | 'my-panels'>('browse');
  const [chatMessages, setChatMessages] = useState([
    { id: 1, user: 'Sarah Chen', message: 'Welcome everyone! Excited to discuss sustainable fashion today.', timestamp: '2:00 PM', isHost: true },
    { id: 2, user: 'FashionLover23', message: 'Thanks for hosting this! Looking forward to learning.', timestamp: '2:01 PM', isHost: false },
    { id: 3, user: 'EcoDesigner', message: 'Great topic! Sustainability is the future of fashion.', timestamp: '2:02 PM', isHost: false },
    { id: 4, user: 'StyleInnovator', message: 'Can you share some examples of circular fashion?', timestamp: '2:03 PM', isHost: false }
  ]);
  const [panelParticipants] = useState([
    { id: 1, name: 'Sarah Chen', role: 'Host', avatar: '', isSpeaking: true, isMuted: false },
    { id: 2, name: 'Stella McCartney', role: 'Speaker', avatar: '', isSpeaking: false, isMuted: false },
    { id: 3, name: 'Gabriela Hearst', role: 'Speaker', avatar: '', isSpeaking: false, isMuted: false },
    { id: 4, name: 'FashionLover23', role: 'Participant', avatar: '', isSpeaking: false, isMuted: true },
    { id: 5, name: 'EcoDesigner', role: 'Participant', avatar: '', isSpeaking: false, isMuted: true },
    { id: 6, name: 'StyleInnovator', role: 'Participant', avatar: '', isSpeaking: false, isMuted: true }
  ]);
  const [newPanel, setNewPanel] = useState({
    title: '',
    description: '',
    scheduledDate: '',
    scheduledTime: '',
    duration: 60,
    category: '',
    isPublic: true,
    maxParticipants: 100,
    tags: '',
    speakers: '',
    agenda: '',
    requirements: '',
    recordingEnabled: true,
    moderationEnabled: true,
    chatEnabled: true,
    qaEnabled: true,
    handRaiseEnabled: true,
    waitingRoomEnabled: false,
    accessCode: '',
    timezone: 'EST'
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
    // Validation
    if (!newPanel.title || !newPanel.description || !newPanel.scheduledDate || !newPanel.scheduledTime || !newPanel.category) {
      alert('Please fill in all required fields');
      return;
    }
    
    // In a real app, this would submit to the backend
    console.log('Creating panel:', newPanel);
    setShowCreateModal(false);
    
    // Show success message
    alert('Panel created successfully! You will receive a confirmation email with panel details.');
    
    // Reset form
    setNewPanel({
      title: '',
      description: '',
      scheduledDate: '',
      scheduledTime: '',
      duration: 60,
      category: '',
      isPublic: true,
      maxParticipants: 100,
      tags: '',
      speakers: '',
      agenda: '',
      requirements: '',
      recordingEnabled: true,
      moderationEnabled: true,
      chatEnabled: true,
      qaEnabled: true,
      handRaiseEnabled: true,
      waitingRoomEnabled: false,
      accessCode: '',
      timezone: 'EST'
    });
  };

  const handleJoinLive = (panel: LivePanel) => {
    setSelectedPanel(panel);
    setShowJoinModal(true);
  };

  const handleActualJoin = () => {
    setIsJoined(true);
  };

  const handleLeavePanel = () => {
    setIsJoined(false);
    setShowJoinModal(false);
    setSelectedPanel(null);
    setIsMuted(false);
    setIsCameraOff(true);
    setIsHandRaised(false);
    setChatMessage('');
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      const newMessage = {
        id: chatMessages.length + 1,
        user: 'You',
        message: chatMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isHost: false
      };
      setChatMessages([...chatMessages, newMessage]);
      setChatMessage('');
    }
  };

  const handleRegisterForPanel = (panel: LivePanel) => {
    setSelectedPanel(panel);
    setShowRegisterModal(true);
  };

  const handleCompleteRegistration = () => {
    if (selectedPanel && registrationData.firstName && registrationData.lastName && registrationData.email) {
      setRegisteredPanels([...registeredPanels, selectedPanel.id]);
      setShowRegisterModal(false);
      // Reset form
      setRegistrationData({
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        jobTitle: '',
        interests: '',
        questions: '',
        notifications: true,
        recordingAccess: true
      });
      setSelectedPanel(null);
    }
  };

  const isRegisteredForPanel = (panelId: string) => {
    return registeredPanels.includes(panelId);
  };

  const handleWatchRecording = (panel: LivePanel) => {
    setSelectedPanel(panel);
    setShowRecordingModal(true);
    // Reset player state
    setRecordingPlayer({
      isPlaying: false,
      currentTime: 0,
      duration: 3600, // 60 minutes in seconds
      volume: 0.8,
      playbackSpeed: 1,
      quality: '1080p',
      isFullscreen: false,
      showTranscript: false,
      showChapters: false
    });
  };

  const togglePlayPause = () => {
    setRecordingPlayer(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  // Sample recording chapters
  const recordingChapters = [
    { id: 1, title: "Introduction & Welcome", startTime: 0, endTime: 300 },
    { id: 2, title: "Sustainable Fashion Overview", startTime: 300, endTime: 900 },
    { id: 3, title: "Industry Challenges", startTime: 900, endTime: 1500 },
    { id: 4, title: "Innovation Showcase", startTime: 1500, endTime: 2400 },
    { id: 5, title: "Q&A Session", startTime: 2400, endTime: 3300 },
    { id: 6, title: "Closing Remarks", startTime: 3300, endTime: 3600 }
  ];

  // Sample transcript data
  const transcriptSegments = [
    { id: 1, speaker: "Sarah Chen", time: 0, text: "Welcome everyone to today's panel on sustainable fashion innovation." },
    { id: 2, speaker: "Sarah Chen", time: 15, text: "We have an incredible lineup of speakers today who will share insights on the future of eco-friendly fashion." },
    { id: 3, speaker: "Dr. Martinez", time: 45, text: "Thank you Sarah. I'm excited to discuss how sustainable materials are revolutionizing the industry." },
    { id: 4, speaker: "Sarah Chen", time: 60, text: "Dr. Martinez, can you start by telling us about the most promising sustainable materials you're seeing?" },
    { id: 5, speaker: "Dr. Martinez", time: 75, text: "Absolutely. We're seeing incredible innovation in bio-based materials, from mushroom leather to recycled ocean plastic." }
  ];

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
                    <Button 
                      className="bg-red-500 text-white border-2 border-red-500" 
                      onClick={() => handleJoinLive(panel)}
                    >
                      <Radio className="h-4 w-4 mr-2" />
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
                    <Button 
                      className={`flex-1 ${isRegisteredForPanel(panel.id) ? 'bg-green-600 text-white' : 'bg-black text-white'} border-2 border-black`}
                      onClick={() => handleRegisterForPanel(panel)}
                      disabled={isRegisteredForPanel(panel.id)}
                    >
                      {isRegisteredForPanel(panel.id) ? (
                        <>
                          <UserCheck className="h-4 w-4 mr-2" />
                          Registered
                        </>
                      ) : (
                        <>
                          <UserPlus className="h-4 w-4 mr-2" />
                          Register
                        </>
                      )}
                    </Button>
                    <Button variant="outline" size="sm" className="border-2 border-black text-black">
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
                        <Button 
                          size="sm"
                          onClick={() => handleWatchRecording(panel)}
                          className="bg-black text-white border-2 border-black"
                        >
                          <Play className="h-4 w-4 mr-2" />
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

      {/* Join Live Panel Modal */}
      <Dialog open={showJoinModal} onOpenChange={setShowJoinModal}>
        <DialogContent className="max-w-7xl h-[90vh] bg-white border-2 border-black p-0">
          <DialogHeader className="p-6 border-b border-black">
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <Radio className="h-6 w-6 mr-3 text-red-500" />
              {selectedPanel?.title}
              <Badge className="ml-4 bg-red-100 text-red-800">LIVE</Badge>
            </DialogTitle>
          </DialogHeader>
          
          {selectedPanel && (
            <div className="flex h-full">
              {/* Main Video Area */}
              <div className="flex-1 flex flex-col">
                {/* Video Grid */}
                <div className="flex-1 bg-black p-4">
                  {!isJoined ? (
                    // Pre-join preview
                    <div className="h-full flex items-center justify-center text-white text-center">
                      <div>
                        <div className="text-6xl mb-4">👥</div>
                        <h3 className="text-2xl font-bold mb-2">{selectedPanel.title}</h3>
                        <p className="text-gray-300 mb-4">Hosted by {selectedPanel.host}</p>
                        <p className="text-lg mb-6">{selectedPanel.participants} participants currently joined</p>
                        <Button 
                          onClick={handleActualJoin}
                          className="bg-red-500 text-white px-8 py-3 text-lg"
                        >
                          <Video className="h-5 w-5 mr-2" />
                          Join Panel Now
                        </Button>
                      </div>
                    </div>
                  ) : (
                    // Active panel view
                    <div className="h-full grid grid-cols-3 gap-4">
                      {/* Main speaker (host) */}
                      <div className="col-span-2 bg-gray-900 rounded-lg relative">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center text-white">
                            <div className="w-24 h-24 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                              <Video className="h-12 w-12" />
                            </div>
                            <p className="text-xl font-bold">Sarah Chen (Host)</p>
                            <div className="flex items-center justify-center mt-2">
                              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                              <span className="text-green-400">Speaking</span>
                            </div>
                          </div>
                        </div>
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-yellow-500 text-black">Host</Badge>
                        </div>
                      </div>

                      {/* Participants grid */}
                      <div className="space-y-4">
                        {panelParticipants.slice(1, 4).map((participant) => (
                          <div key={participant.id} className="bg-gray-900 rounded-lg p-4 relative">
                            <div className="text-center text-white">
                              <div className="w-16 h-16 bg-gray-700 rounded-full mx-auto mb-2 flex items-center justify-center">
                                <Video className="h-8 w-8" />
                              </div>
                              <p className="text-sm font-medium">{participant.name}</p>
                              <Badge className={`text-xs mt-1 ${participant.role === 'Speaker' ? 'bg-blue-500' : 'bg-gray-500'}`}>
                                {participant.role}
                              </Badge>
                            </div>
                            {participant.isSpeaking && (
                              <div className="absolute top-2 right-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Controls Bar */}
                {isJoined && (
                  <div className="bg-gray-100 p-4 border-t border-black">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Button
                          variant={isMuted ? "destructive" : "outline"}
                          size="lg"
                          onClick={() => setIsMuted(!isMuted)}
                          className="border-2 border-black"
                        >
                          {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                        </Button>
                        <Button
                          variant={isCameraOff ? "destructive" : "outline"}
                          size="lg"
                          onClick={() => setIsCameraOff(!isCameraOff)}
                          className="border-2 border-black"
                        >
                          {isCameraOff ? <CameraOff className="h-5 w-5" /> : <Camera className="h-5 w-5" />}
                        </Button>
                        <Button
                          variant={isHandRaised ? "default" : "outline"}
                          size="lg"
                          onClick={() => setIsHandRaised(!isHandRaised)}
                          className="border-2 border-black"
                        >
                          <Hand className={`h-5 w-5 ${isHandRaised ? 'text-yellow-500' : ''}`} />
                        </Button>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 text-black">
                          <Eye className="h-4 w-4" />
                          <span className="font-medium">{selectedPanel.participants}</span>
                        </div>
                        <Button
                          variant="destructive"
                          size="lg"
                          onClick={handleLeavePanel}
                          className="bg-red-500 text-white"
                        >
                          <PhoneOff className="h-5 w-5 mr-2" />
                          Leave Panel
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Sidebar - Chat & Participants */}
              <div className="w-80 border-l-2 border-black flex flex-col bg-gray-50">
                {/* Panel Info */}
                <div className="p-4 border-b border-black">
                  <h4 className="font-bold text-black mb-2">Panel Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="text-black">{selectedPanel.duration} minutes</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Participants:</span>
                      <span className="text-black">{selectedPanel.participants}/{selectedPanel.maxParticipants}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Category:</span>
                      <Badge className="bg-gray-200 text-black">{selectedPanel.category}</Badge>
                    </div>
                  </div>
                </div>

                {/* Participants List */}
                <div className="p-4 border-b border-black">
                  <h4 className="font-bold text-black mb-3">Participants ({panelParticipants.length})</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {panelParticipants.map((participant) => (
                      <div key={participant.id} className="flex items-center space-x-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-gray-300 text-black">
                            {participant.name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-black">{participant.name}</p>
                          <Badge className={`text-xs ${
                            participant.role === 'Host' ? 'bg-yellow-100 text-yellow-800' :
                            participant.role === 'Speaker' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {participant.role}
                          </Badge>
                        </div>
                        {participant.isSpeaking && (
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Chat */}
                <div className="flex-1 flex flex-col">
                  <div className="p-4 border-b border-black">
                    <h4 className="font-bold text-black">Live Chat</h4>
                  </div>
                  
                  <div className="flex-1 p-4 overflow-y-auto space-y-3">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className={`text-sm font-medium ${msg.isHost ? 'text-red-600' : 'text-black'}`}>
                            {msg.user}
                          </span>
                          {msg.isHost && (
                            <Crown className="h-3 w-3 text-yellow-500" />
                          )}
                          <span className="text-xs text-gray-500">{msg.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-700">{msg.message}</p>
                      </div>
                    ))}
                  </div>

                  {/* Chat Input */}
                  {isJoined && (
                    <div className="p-4 border-t border-black">
                      <div className="flex space-x-2">
                        <Input
                          value={chatMessage}
                          onChange={(e) => setChatMessage(e.target.value)}
                          placeholder="Type a message..."
                          className="flex-1 border-black"
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        />
                        <Button 
                          onClick={handleSendMessage}
                          size="sm"
                          className="bg-black text-white"
                        >
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Panel Registration Modal */}
      <Dialog open={showRegisterModal} onOpenChange={setShowRegisterModal}>
        <DialogContent className="max-w-4xl bg-white border-2 border-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <UserPlus className="h-6 w-6 mr-3" />
              Register for Panel
            </DialogTitle>
          </DialogHeader>
          
          {selectedPanel && (
            <div className="space-y-6">
              {/* Panel Summary */}
              <Card className="border-2 border-black bg-gray-50">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-black rounded-lg flex items-center justify-center">
                      <Video className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-black mb-2">{selectedPanel.title}</h3>
                      <p className="text-gray-600 mb-2">{selectedPanel.description}</p>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="font-medium text-black">Host:</span>
                          <p className="text-gray-600">{selectedPanel.host}</p>
                        </div>
                        <div>
                          <span className="font-medium text-black">Date:</span>
                          <p className="text-gray-600">{formatDate(selectedPanel.scheduledDate)}</p>
                        </div>
                        <div>
                          <span className="font-medium text-black">Duration:</span>
                          <p className="text-gray-600">{selectedPanel.duration} minutes</p>
                        </div>
                      </div>
                      <div className="mt-3">
                        <span className="font-medium text-black">Featured Speakers:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedPanel.speakers.map((speaker) => (
                            <Badge key={speaker} className="bg-gray-200 text-black">
                              {speaker}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Registration Form */}
              <div className="grid grid-cols-2 gap-6">
                {/* Personal Information */}
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="text-black">Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-black font-medium">First Name *</Label>
                        <Input
                          value={registrationData.firstName}
                          onChange={(e) => setRegistrationData({...registrationData, firstName: e.target.value})}
                          placeholder="Enter first name"
                          className="border-2 border-gray-300"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-medium">Last Name *</Label>
                        <Input
                          value={registrationData.lastName}
                          onChange={(e) => setRegistrationData({...registrationData, lastName: e.target.value})}
                          placeholder="Enter last name"
                          className="border-2 border-gray-300"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label className="text-black font-medium">Email Address *</Label>
                      <Input
                        type="email"
                        value={registrationData.email}
                        onChange={(e) => setRegistrationData({...registrationData, email: e.target.value})}
                        placeholder="Enter email address"
                        className="border-2 border-gray-300"
                      />
                    </div>

                    <div>
                      <Label className="text-black font-medium">Company/Organization</Label>
                      <Input
                        value={registrationData.company}
                        onChange={(e) => setRegistrationData({...registrationData, company: e.target.value})}
                        placeholder="Enter company name"
                        className="border-2 border-gray-300"
                      />
                    </div>

                    <div>
                      <Label className="text-black font-medium">Job Title</Label>
                      <Input
                        value={registrationData.jobTitle}
                        onChange={(e) => setRegistrationData({...registrationData, jobTitle: e.target.value})}
                        placeholder="Enter job title"
                        className="border-2 border-gray-300"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Engagement & Preferences */}
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="text-black">Engagement & Preferences</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-black font-medium">Areas of Interest</Label>
                      <Textarea
                        value={registrationData.interests}
                        onChange={(e) => setRegistrationData({...registrationData, interests: e.target.value})}
                        placeholder="What aspects of this panel are you most interested in?"
                        rows={3}
                        className="border-2 border-gray-300"
                      />
                    </div>

                    <div>
                      <Label className="text-black font-medium">Questions for Speakers</Label>
                      <Textarea
                        value={registrationData.questions}
                        onChange={(e) => setRegistrationData({...registrationData, questions: e.target.value})}
                        placeholder="Any specific questions you'd like to ask during the Q&A?"
                        rows={3}
                        className="border-2 border-gray-300"
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="notifications"
                          checked={registrationData.notifications}
                          onChange={(e) => setRegistrationData({...registrationData, notifications: e.target.checked})}
                          className="w-4 h-4"
                        />
                        <label htmlFor="notifications" className="text-black">
                          Send me email reminders and updates about this panel
                        </label>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="recordingAccess"
                          checked={registrationData.recordingAccess}
                          onChange={(e) => setRegistrationData({...registrationData, recordingAccess: e.target.checked})}
                          className="w-4 h-4"
                        />
                        <label htmlFor="recordingAccess" className="text-black">
                          I would like access to the panel recording
                        </label>
                      </div>
                    </div>

                    {/* Registration Benefits */}
                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-medium text-black mb-2">Registration Benefits:</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Live access to panel discussion and Q&A</li>
                        <li>• Networking opportunities with other attendees</li>
                        <li>• Access to exclusive resources and materials</li>
                        <li>• Recording access for 30 days after the event</li>
                        <li>• Certificate of attendance</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Registration Summary */}
              <Card className="border-2 border-black bg-gray-50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-black">Registration Summary</h4>
                      <div className="grid grid-cols-2 gap-4 mt-2 text-sm">
                        <div>
                          <span className="text-gray-600">Current registrations:</span>
                          <span className="font-medium text-black ml-2">{selectedPanel.participants}/{selectedPanel.maxParticipants}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Spaces remaining:</span>
                          <span className="font-medium text-black ml-2">{selectedPanel.maxParticipants - selectedPanel.participants}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">FREE</div>
                      <div className="text-sm text-gray-600">Registration</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex space-x-4">
                <Button 
                  variant="outline" 
                  onClick={() => setShowRegisterModal(false)}
                  className="flex-1 border-2 border-black text-black"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleCompleteRegistration}
                  className="flex-1 bg-black text-white"
                  disabled={!registrationData.firstName || !registrationData.lastName || !registrationData.email}
                >
                  <UserCheck className="h-5 w-5 mr-2" />
                  Complete Registration
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Watch Recording Modal */}
      <Dialog open={showRecordingModal} onOpenChange={setShowRecordingModal}>
        <DialogContent className="max-w-7xl h-[90vh] bg-white border-2 border-black p-0">
          <DialogHeader className="p-6 border-b border-black">
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <Play className="h-6 w-6 mr-3" />
              Panel Recording
              <Badge className="ml-4 bg-gray-100 text-black">ARCHIVED</Badge>
            </DialogTitle>
          </DialogHeader>
          
          {selectedPanel && (
            <div className="flex h-full">
              {/* Main Video Player */}
              <div className="flex-1 flex flex-col">
                {/* Video Area */}
                <div className="flex-1 bg-black relative">
                  {/* Video Player Container */}
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-full h-full bg-gray-900 relative">
                      {/* Video Placeholder */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center text-white">
                          <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-6 flex items-center justify-center">
                            {recordingPlayer.isPlaying ? (
                              <Pause className="h-16 w-16" />
                            ) : (
                              <Play className="h-16 w-16" />
                            )}
                          </div>
                          <h3 className="text-2xl font-bold mb-2">{selectedPanel.title}</h3>
                          <p className="text-gray-300 mb-4">Recorded on {formatDate(selectedPanel.scheduledDate)}</p>
                          <p className="text-lg">{selectedPanel.participants} participants • {selectedPanel.duration} minutes</p>
                        </div>
                      </div>

                      {/* Video Controls Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                        {/* Progress Bar */}
                        <div className="mb-4">
                          <div className="flex items-center space-x-4 text-white text-sm mb-2">
                            <span>{formatTime(recordingPlayer.currentTime)}</span>
                            <div className="flex-1 bg-gray-600 h-2 rounded-full relative">
                              <div 
                                className="bg-white h-2 rounded-full" 
                                style={{ width: `${(recordingPlayer.currentTime / recordingPlayer.duration) * 100}%` }}
                              ></div>
                            </div>
                            <span>{formatTime(recordingPlayer.duration)}</span>
                          </div>
                        </div>

                        {/* Control Buttons */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <Button
                              variant="ghost"
                              size="lg"
                              onClick={togglePlayPause}
                              className="text-white bg-white/20"
                            >
                              {recordingPlayer.isPlaying ? (
                                <Pause className="h-6 w-6" />
                              ) : (
                                <Play className="h-6 w-6" />
                              )}
                            </Button>
                            
                            <Button variant="ghost" size="sm" className="text-white">
                              <SkipBack className="h-5 w-5" />
                            </Button>
                            
                            <Button variant="ghost" size="sm" className="text-white">
                              <SkipForward className="h-5 w-5" />
                            </Button>

                            <div className="flex items-center space-x-2">
                              <Volume2 className="h-5 w-5 text-white" />
                              <div className="w-20 bg-gray-600 h-1 rounded-full">
                                <div 
                                  className="bg-white h-1 rounded-full" 
                                  style={{ width: `${recordingPlayer.volume * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <select 
                              value={recordingPlayer.playbackSpeed}
                              onChange={(e) => setRecordingPlayer(prev => ({ ...prev, playbackSpeed: parseFloat(e.target.value) }))}
                              className="bg-white/20 text-white border border-white/30 rounded px-2 py-1 text-sm"
                            >
                              <option value={0.5}>0.5x</option>
                              <option value={0.75}>0.75x</option>
                              <option value={1}>1x</option>
                              <option value={1.25}>1.25x</option>
                              <option value={1.5}>1.5x</option>
                              <option value={2}>2x</option>
                            </select>

                            <select 
                              value={recordingPlayer.quality}
                              onChange={(e) => setRecordingPlayer(prev => ({ ...prev, quality: e.target.value }))}
                              className="bg-white/20 text-white border border-white/30 rounded px-2 py-1 text-sm"
                            >
                              <option value="720p">720p</option>
                              <option value="1080p">1080p</option>
                              <option value="1440p">1440p</option>
                            </select>

                            <Button variant="ghost" size="sm" className="text-white">
                              <Maximize className="h-5 w-5" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recording Info Bar */}
                <div className="bg-gray-100 p-4 border-t border-black">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-black">{selectedPanel.title}</h4>
                      <p className="text-gray-600">Hosted by {selectedPanel.host} • {formatDate(selectedPanel.scheduledDate)}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Button
                        variant={recordingPlayer.showChapters ? "default" : "outline"}
                        size="sm"
                        onClick={() => setRecordingPlayer(prev => ({ ...prev, showChapters: !prev.showChapters }))}
                        className="border-2 border-black"
                      >
                        <List className="h-4 w-4 mr-2" />
                        Chapters
                      </Button>
                      <Button
                        variant={recordingPlayer.showTranscript ? "default" : "outline"}
                        size="sm"
                        onClick={() => setRecordingPlayer(prev => ({ ...prev, showTranscript: !prev.showTranscript }))}
                        className="border-2 border-black"
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        Transcript
                      </Button>
                      <Button variant="outline" size="sm" className="border-2 border-black text-black">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Sidebar - Chapters & Transcript */}
              <div className="w-80 border-l-2 border-black flex flex-col bg-gray-50">
                {/* Recording Details */}
                <div className="p-4 border-b border-black">
                  <h4 className="font-bold text-black mb-2">Recording Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="text-black">{formatTime(recordingPlayer.duration)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Attendees:</span>
                      <span className="text-black">{selectedPanel.participants} people</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Quality:</span>
                      <Badge className="bg-gray-200 text-black">{recordingPlayer.quality}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Category:</span>
                      <Badge className="bg-gray-200 text-black">{selectedPanel.category}</Badge>
                    </div>
                  </div>
                </div>

                {/* Chapters Tab */}
                {recordingPlayer.showChapters && (
                  <div className="flex-1 flex flex-col">
                    <div className="p-4 border-b border-black">
                      <h4 className="font-bold text-black">Chapters</h4>
                    </div>
                    <div className="flex-1 p-4 overflow-y-auto space-y-2">
                      {recordingChapters.map((chapter) => (
                        <div 
                          key={chapter.id} 
                          className="p-3 bg-white border border-gray-200 rounded-lg cursor-pointer"
                          onClick={() => setRecordingPlayer(prev => ({ ...prev, currentTime: chapter.startTime }))}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h5 className="font-medium text-black">{chapter.title}</h5>
                              <p className="text-sm text-gray-600">
                                {formatTime(chapter.startTime)} - {formatTime(chapter.endTime)}
                              </p>
                            </div>
                            <Button variant="ghost" size="sm">
                              <Play className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Transcript Tab */}
                {recordingPlayer.showTranscript && (
                  <div className="flex-1 flex flex-col">
                    <div className="p-4 border-b border-black">
                      <h4 className="font-bold text-black">Transcript</h4>
                    </div>
                    <div className="flex-1 p-4 overflow-y-auto space-y-3">
                      {transcriptSegments.map((segment) => (
                        <div 
                          key={segment.id} 
                          className="p-3 bg-white border border-gray-200 rounded-lg cursor-pointer"
                          onClick={() => setRecordingPlayer(prev => ({ ...prev, currentTime: segment.time }))}
                        >
                          <div className="flex items-start space-x-3">
                            <div className="text-xs text-gray-500 w-12 flex-shrink-0">
                              {formatTime(segment.time)}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-black">{segment.speaker}</p>
                              <p className="text-sm text-gray-700">{segment.text}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Default Content */}
                {!recordingPlayer.showChapters && !recordingPlayer.showTranscript && (
                  <div className="flex-1 flex flex-col">
                    <div className="p-4 border-b border-black">
                      <h4 className="font-bold text-black">Panel Summary</h4>
                    </div>
                    <div className="flex-1 p-4">
                      <p className="text-gray-700 mb-4">{selectedPanel.description}</p>
                      
                      <div className="mb-4">
                        <h5 className="font-medium text-black mb-2">Featured Speakers</h5>
                        <div className="space-y-2">
                          {selectedPanel.speakers.map((speaker) => (
                            <div key={speaker} className="flex items-center space-x-3">
                              <Avatar className="w-8 h-8">
                                <AvatarFallback className="bg-gray-300 text-black">
                                  {speaker[0]}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-black">{speaker}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h5 className="font-medium text-black mb-2">Recording Features</h5>
                        <ul className="text-sm text-gray-700 space-y-1">
                          <li>• Interactive chapter navigation</li>
                          <li>• Full transcript with timestamps</li>
                          <li>• Variable playback speeds</li>
                          <li>• Multiple quality options</li>
                          <li>• Download for offline viewing</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Panel Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-6xl max-h-[90vh] bg-white border-2 border-black p-0 overflow-y-auto">
          <DialogHeader className="p-6 border-b border-black">
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <Plus className="h-6 w-6 mr-3" />
              Create New Live Panel
            </DialogTitle>
          </DialogHeader>
          
          <div className="p-6 space-y-8">
            {/* Basic Information Section */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Video className="h-5 w-5 mr-2" />
                  Basic Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-black font-medium">Panel Title *</Label>
                  <Input
                    value={newPanel.title}
                    onChange={(e) => setNewPanel({ ...newPanel, title: e.target.value })}
                    placeholder="Enter an engaging panel title..."
                    className="border-2 border-gray-300 text-black"
                  />
                </div>

                <div>
                  <Label className="text-black font-medium">Description *</Label>
                  <Textarea
                    value={newPanel.description}
                    onChange={(e) => setNewPanel({ ...newPanel, description: e.target.value })}
                    placeholder="Provide a detailed description of your panel, topics to be covered, and what attendees can expect..."
                    rows={4}
                    className="border-2 border-gray-300 text-black"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label className="text-black font-medium">Category *</Label>
                    <select
                      value={newPanel.category}
                      onChange={(e) => setNewPanel({ ...newPanel, category: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg bg-white text-black"
                    >
                      <option value="">Select category</option>
                      <option value="Sustainability">Sustainability</option>
                      <option value="Technology">Technology</option>
                      <option value="Design">Design</option>
                      <option value="Business">Business</option>
                      <option value="Trends">Trends</option>
                      <option value="Fashion Week">Fashion Week</option>
                      <option value="Industry">Industry</option>
                      <option value="Innovation">Innovation</option>
                    </select>
                  </div>
                  <div>
                    <Label className="text-black font-medium">Duration (minutes)</Label>
                    <Input
                      type="number"
                      value={newPanel.duration}
                      onChange={(e) => setNewPanel({ ...newPanel, duration: parseInt(e.target.value) })}
                      min="15"
                      max="240"
                      className="border-2 border-gray-300 text-black"
                    />
                  </div>
                  <div>
                    <Label className="text-black font-medium">Max Participants</Label>
                    <Input
                      type="number"
                      value={newPanel.maxParticipants}
                      onChange={(e) => setNewPanel({ ...newPanel, maxParticipants: parseInt(e.target.value) })}
                      min="10"
                      max="2000"
                      className="border-2 border-gray-300 text-black"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-black font-medium">Tags (comma-separated)</Label>
                  <Input
                    value={newPanel.tags}
                    onChange={(e) => setNewPanel({ ...newPanel, tags: e.target.value })}
                    placeholder="sustainability, innovation, trends, fashion week..."
                    className="border-2 border-gray-300 text-black"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Scheduling Section */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Scheduling & Timing
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label className="text-black font-medium">Scheduled Date *</Label>
                    <Input
                      type="date"
                      value={newPanel.scheduledDate}
                      onChange={(e) => setNewPanel({ ...newPanel, scheduledDate: e.target.value })}
                      className="border-2 border-gray-300 text-black"
                    />
                  </div>
                  <div>
                    <Label className="text-black font-medium">Scheduled Time *</Label>
                    <Input
                      type="time"
                      value={newPanel.scheduledTime}
                      onChange={(e) => setNewPanel({ ...newPanel, scheduledTime: e.target.value })}
                      className="border-2 border-gray-300 text-black"
                    />
                  </div>
                  <div>
                    <Label className="text-black font-medium">Timezone</Label>
                    <select
                      value={newPanel.timezone}
                      onChange={(e) => setNewPanel({ ...newPanel, timezone: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg bg-white text-black"
                    >
                      <option value="EST">Eastern Time (EST)</option>
                      <option value="PST">Pacific Time (PST)</option>
                      <option value="CST">Central Time (CST)</option>
                      <option value="MST">Mountain Time (MST)</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Speakers & Content Section */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Speakers & Content
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-black font-medium">Featured Speakers</Label>
                  <Input
                    value={newPanel.speakers}
                    onChange={(e) => setNewPanel({ ...newPanel, speakers: e.target.value })}
                    placeholder="Speaker names, titles, and credentials (comma-separated)..."
                    className="border-2 border-gray-300 text-black"
                  />
                </div>

                <div>
                  <Label className="text-black font-medium">Panel Agenda</Label>
                  <Textarea
                    value={newPanel.agenda}
                    onChange={(e) => setNewPanel({ ...newPanel, agenda: e.target.value })}
                    placeholder="Outline the key topics, discussion points, and timeline for your panel..."
                    rows={4}
                    className="border-2 border-gray-300 text-black"
                  />
                </div>

                <div>
                  <Label className="text-black font-medium">Technical Requirements</Label>
                  <Textarea
                    value={newPanel.requirements}
                    onChange={(e) => setNewPanel({ ...newPanel, requirements: e.target.value })}
                    placeholder="List any special equipment, software, or technical setup needed..."
                    rows={3}
                    className="border-2 border-gray-300 text-black"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Panel Settings Section */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Panel Settings & Permissions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Visibility Settings */}
                <div>
                  <h4 className="font-medium text-black mb-3">Visibility & Access</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="isPublic"
                        checked={newPanel.isPublic}
                        onChange={(e) => setNewPanel({ ...newPanel, isPublic: e.target.checked })}
                        className="w-4 h-4 rounded border-2 border-gray-300"
                      />
                      <Label htmlFor="isPublic" className="text-black">Public Panel</Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="waitingRoom"
                        checked={newPanel.waitingRoomEnabled}
                        onChange={(e) => setNewPanel({ ...newPanel, waitingRoomEnabled: e.target.checked })}
                        className="w-4 h-4 rounded border-2 border-gray-300"
                      />
                      <Label htmlFor="waitingRoom" className="text-black">Enable Waiting Room</Label>
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <Label className="text-black font-medium">Access Code (Optional)</Label>
                    <Input
                      value={newPanel.accessCode}
                      onChange={(e) => setNewPanel({ ...newPanel, accessCode: e.target.value })}
                      placeholder="Enter access code for private panels..."
                      className="border-2 border-gray-300 text-black"
                    />
                  </div>
                </div>

                {/* Interactive Features */}
                <div>
                  <h4 className="font-medium text-black mb-3">Interactive Features</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="chatEnabled"
                        checked={newPanel.chatEnabled}
                        onChange={(e) => setNewPanel({ ...newPanel, chatEnabled: e.target.checked })}
                        className="w-4 h-4 rounded border-2 border-gray-300"
                      />
                      <Label htmlFor="chatEnabled" className="text-black">Live Chat</Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="qaEnabled"
                        checked={newPanel.qaEnabled}
                        onChange={(e) => setNewPanel({ ...newPanel, qaEnabled: e.target.checked })}
                        className="w-4 h-4 rounded border-2 border-gray-300"
                      />
                      <Label htmlFor="qaEnabled" className="text-black">Q&A Session</Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="handRaise"
                        checked={newPanel.handRaiseEnabled}
                        onChange={(e) => setNewPanel({ ...newPanel, handRaiseEnabled: e.target.checked })}
                        className="w-4 h-4 rounded border-2 border-gray-300"
                      />
                      <Label htmlFor="handRaise" className="text-black">Hand Raising</Label>
                    </div>
                  </div>
                </div>

                {/* Recording & Moderation */}
                <div>
                  <h4 className="font-medium text-black mb-3">Recording & Moderation</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="recording"
                        checked={newPanel.recordingEnabled}
                        onChange={(e) => setNewPanel({ ...newPanel, recordingEnabled: e.target.checked })}
                        className="w-4 h-4 rounded border-2 border-gray-300"
                      />
                      <Label htmlFor="recording" className="text-black">Enable Recording</Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="moderation"
                        checked={newPanel.moderationEnabled}
                        onChange={(e) => setNewPanel({ ...newPanel, moderationEnabled: e.target.checked })}
                        className="w-4 h-4 rounded border-2 border-gray-300"
                      />
                      <Label htmlFor="moderation" className="text-black">Enable Moderation</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-6 border-t border-black">
              <div className="text-sm text-gray-600">
                * Required fields must be completed
              </div>
              <div className="flex gap-4">
                <Button 
                  variant="outline" 
                  onClick={() => setShowCreateModal(false)}
                  className="px-8 border-2 border-black text-black"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleCreatePanel} 
                  className="px-8 bg-black text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Panel
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}