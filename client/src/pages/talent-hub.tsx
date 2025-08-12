import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { 
  Search, Filter, Star, Users, TrendingUp, Award, Trophy, Calendar,
  MapPin, Clock, Eye, Heart, MessageCircle, Share2, Bookmark,
  Play, Camera, Video, Palette, Wand2, Crown, Target, Globe,
  User, Settings, Bell, Plus, Grid, List, ChevronRight,
  ArrowUp, ArrowDown, Zap, Gift, Building, Briefcase,
  GraduationCap, Handshake, Radio, CheckCircle, ExternalLink
} from 'lucide-react';

interface TalentProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  location: string;
  specialty: string;
  verified: boolean;
  followers: number;
  rating: number;
  level: 'Emerging' | 'Rising' | 'Established' | 'Elite' | 'Legend';
  completedProjects: number;
  hourlyRate: number;
  availability: 'Available' | 'Busy' | 'Booked';
}

interface TalentShowcase {
  id: string;
  creator: TalentProfile;
  title: string;
  description: string;
  category: string;
  images: string[];
  tags: string[];
  likes: number;
  views: number;
  timeAgo: string;
  featured: boolean;
  type: 'design' | 'tutorial' | 'collaboration' | 'challenge' | 'live';
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  sponsor: string;
  category: string;
  prize: string;
  deadline: string;
  participants: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  status: 'active' | 'upcoming' | 'completed';
}

interface Mentor {
  id: string;
  profile: TalentProfile;
  specialties: string[];
  experience: string;
  sessionTypes: string[];
  pricing: {
    perHour: number;
    packages: Array<{ sessions: number; price: number; discount: number }>;
  };
  testimonials: number;
  successStories: number;
}

// Mock data with professional fashion industry focus
const mockTalentProfiles: TalentProfile[] = [
  {
    id: '1',
    name: 'Isabella Chen',
    username: '@isabelladesigns',
    avatar: '/api/placeholder/150/150',
    location: 'New York, NY',
    specialty: 'Luxury Fashion Designer',
    verified: true,
    followers: 12500,
    rating: 4.9,
    level: 'Elite',
    completedProjects: 89,
    hourlyRate: 150,
    availability: 'Available'
  },
  {
    id: '2',
    name: 'Marcus Rodriguez',
    username: '@marcusstyles',
    avatar: '/api/placeholder/150/150',
    location: 'Los Angeles, CA',
    specialty: 'Fashion Photographer',
    verified: true,
    followers: 8900,
    rating: 4.8,
    level: 'Established',
    completedProjects: 156,
    hourlyRate: 120,
    availability: 'Busy'
  },
  {
    id: '3',
    name: 'Sophie Laurent',
    username: '@sophielaurent',
    avatar: '/api/placeholder/150/150',
    location: 'Paris, France',
    specialty: 'Pattern Designer',
    verified: true,
    followers: 15200,
    rating: 4.9,
    level: 'Elite',
    completedProjects: 203,
    hourlyRate: 180,
    availability: 'Available'
  },
  {
    id: '4',
    name: 'David Kim',
    username: '@davidkimfashion',
    avatar: '/api/placeholder/150/150',
    location: 'Seoul, South Korea',
    specialty: 'Streetwear Designer',
    verified: false,
    followers: 6800,
    rating: 4.7,
    level: 'Rising',
    completedProjects: 45,
    hourlyRate: 85,
    availability: 'Available'
  },
  {
    id: '5',
    name: 'Emma Thompson',
    username: '@emmastyles',
    avatar: '/api/placeholder/150/150',
    location: 'London, UK',
    specialty: 'Fashion Stylist',
    verified: true,
    followers: 11300,
    rating: 4.8,
    level: 'Established',
    completedProjects: 167,
    hourlyRate: 135,
    availability: 'Available'
  },
  {
    id: '6',
    name: 'Aria Nakamura',
    username: '@arianakamura',
    avatar: '/api/placeholder/150/150',
    location: 'Tokyo, Japan',
    specialty: 'Sustainable Fashion',
    verified: true,
    followers: 9600,
    rating: 4.9,
    level: 'Elite',
    completedProjects: 78,
    hourlyRate: 165,
    availability: 'Busy'
  }
];

const mockShowcases: TalentShowcase[] = [
  {
    id: '1',
    creator: mockTalentProfiles[0],
    title: 'Sustainable Couture Collection 2025',
    description: 'Exploring eco-friendly materials in high-end fashion design with innovative techniques.',
    category: 'Sustainable Fashion',
    images: ['/api/placeholder/400/600', '/api/placeholder/400/600'],
    tags: ['sustainable', 'couture', 'innovation', 'eco-friendly'],
    likes: 1247,
    views: 8900,
    timeAgo: '2 hours ago',
    featured: true,
    type: 'design'
  },
  {
    id: '2',
    creator: mockTalentProfiles[1],
    title: 'Fashion Photography Masterclass',
    description: 'Advanced lighting techniques for editorial fashion photography.',
    category: 'Photography',
    images: ['/api/placeholder/400/600'],
    tags: ['photography', 'lighting', 'editorial', 'masterclass'],
    likes: 892,
    views: 5400,
    timeAgo: '4 hours ago',
    featured: false,
    type: 'tutorial'
  },
  {
    id: '3',
    creator: mockTalentProfiles[2],
    title: 'Geometric Pattern Workshop',
    description: 'Creating contemporary patterns inspired by architectural forms.',
    category: 'Pattern Design',
    images: ['/api/placeholder/400/600', '/api/placeholder/400/600', '/api/placeholder/400/600'],
    tags: ['patterns', 'geometry', 'architecture', 'contemporary'],
    likes: 567,
    views: 3200,
    timeAgo: '6 hours ago',
    featured: false,
    type: 'tutorial'
  },
  {
    id: '4',
    creator: mockTalentProfiles[3],
    title: 'Seeking Collaborators: Urban Streetwear Line',
    description: 'Looking for graphic designers and textile artists for new collection.',
    category: 'Collaboration',
    images: ['/api/placeholder/400/600'],
    tags: ['collaboration', 'streetwear', 'urban', 'graphics'],
    likes: 234,
    views: 1800,
    timeAgo: '8 hours ago',
    featured: false,
    type: 'collaboration'
  }
];

const mockChallenges: Challenge[] = [
  {
    id: '1',
    title: 'Future of Fashion Design Challenge',
    description: 'Design a garment that represents fashion in 2030',
    sponsor: 'Vogue Innovation Lab',
    category: 'Design Innovation',
    prize: '$50,000',
    deadline: 'March 15, 2025',
    participants: 2847,
    difficulty: 'Advanced',
    status: 'active'
  },
  {
    id: '2',
    title: 'Sustainable Materials Innovation',
    description: 'Create fashion pieces using only sustainable materials',
    sponsor: 'Fashion Revolution',
    category: 'Sustainability',
    prize: '$25,000',
    deadline: 'February 28, 2025',
    participants: 1523,
    difficulty: 'Intermediate',
    status: 'active'
  },
  {
    id: '3',
    title: 'Digital Fashion Week Showcase',
    description: 'Design virtual fashion for the metaverse',
    sponsor: 'Digital Fashion Collective',
    category: 'Digital Fashion',
    prize: '$35,000',
    deadline: 'April 10, 2025',
    participants: 967,
    difficulty: 'Expert',
    status: 'upcoming'
  }
];

const mockMentors: Mentor[] = [
  {
    id: '1',
    profile: mockTalentProfiles[0],
    specialties: ['Luxury Design', 'Brand Strategy', 'Couture Techniques'],
    experience: '15+ years',
    sessionTypes: ['1-on-1', 'Portfolio Review', 'Career Guidance'],
    pricing: {
      perHour: 200,
      packages: [
        { sessions: 5, price: 900, discount: 10 },
        { sessions: 10, price: 1600, discount: 20 }
      ]
    },
    testimonials: 47,
    successStories: 23
  },
  {
    id: '2',
    profile: mockTalentProfiles[2],
    specialties: ['Pattern Making', 'Technical Design', 'CAD Software'],
    experience: '12+ years',
    sessionTypes: ['Workshop', 'Technical Review', 'Software Training'],
    pricing: {
      perHour: 180,
      packages: [
        { sessions: 5, price: 800, discount: 12 },
        { sessions: 10, price: 1440, discount: 20 }
      ]
    },
    testimonials: 34,
    successStories: 18
  }
];

export default function TalentHub() {
  const [activeTab, setActiveTab] = useState('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('trending');
  const { toast } = useToast();

  const handleFollowCreator = (creatorId: string) => {
    toast({
      title: "Following Creator",
      description: "You're now following this creator and will receive updates on their latest work.",
    });
  };

  const handleJoinChallenge = (challengeId: string) => {
    toast({
      title: "Challenge Joined",
      description: "You've successfully joined the challenge. Good luck!",
    });
  };

  const handleBookMentor = (mentorId: string) => {
    toast({
      title: "Mentor Session Booked",
      description: "Your mentorship session has been scheduled. Check your calendar for details.",
    });
  };

  const filteredShowcases = mockShowcases.filter(showcase => {
    const matchesSearch = showcase.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         showcase.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         showcase.creator.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || showcase.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Premium Header Section */}
      <div className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center space-y-6">
            <div className="space-y-4">
              <Badge className="bg-black text-white px-6 py-2 text-sm font-medium">
                Fashion Talent Network
              </Badge>
              <h1 className="text-5xl font-bold text-black leading-tight">
                Connect. Create. Collaborate.
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Join the world's premier fashion talent community. Discover top designers, 
                participate in global challenges, and accelerate your career with expert mentorship.
              </p>
            </div>

            {/* Key Statistics */}
            <div className="flex items-center justify-center gap-12 pt-8">
              {[
                { label: 'Talented Creators', value: '50K+', icon: Users },
                { label: 'Active Challenges', value: '150+', icon: Trophy },
                { label: 'Mentorship Hours', value: '10K+', icon: GraduationCap },
                { label: 'Success Stories', value: '500+', icon: Star }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className="h-8 w-8 text-black" />
                  </div>
                  <div className="text-2xl font-bold text-black">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <div className="flex items-center justify-between">
            <TabsList className="grid w-auto grid-cols-4 bg-gray-50 p-1">
              <TabsTrigger 
                value="discover" 
                className="px-6 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                Discover Talent
              </TabsTrigger>
              <TabsTrigger 
                value="challenges" 
                className="px-6 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                Challenges
              </TabsTrigger>
              <TabsTrigger 
                value="mentorship" 
                className="px-6 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                Mentorship
              </TabsTrigger>
              <TabsTrigger 
                value="network" 
                className="px-6 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                Network
              </TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="border-black text-black hover:bg-black hover:text-white">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              <Button size="sm" className="bg-black text-white hover:bg-gray-800">
                <Plus className="h-4 w-4 mr-2" />
                Create
              </Button>
            </div>
          </div>

          {/* Discover Talent Tab */}
          <TabsContent value="discover" className="space-y-8">
            {/* Enhanced Search & Filter Section */}
            <Card className="border-gray-200">
              <CardContent className="p-6">
                <div className="space-y-6">
                  {/* Primary Search */}
                  <div className="flex items-center gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <Input
                        placeholder="Search creators, skills, or specialties..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 h-12 text-lg border-gray-300 focus:border-black"
                      />
                    </div>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-48 h-12 border-gray-300">
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="Sustainable Fashion">Sustainable Fashion</SelectItem>
                        <SelectItem value="Photography">Photography</SelectItem>
                        <SelectItem value="Pattern Design">Pattern Design</SelectItem>
                        <SelectItem value="Collaboration">Collaboration</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="flex items-center gap-2">
                      <Button
                        variant={viewMode === 'grid' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('grid')}
                        className={viewMode === 'grid' ? 'bg-black text-white' : 'border-gray-300'}
                      >
                        <Grid className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={viewMode === 'list' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('list')}
                        className={viewMode === 'list' ? 'bg-black text-white' : 'border-gray-300'}
                      >
                        <List className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Filter Tags */}
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-black">Popular:</span>
                    <div className="flex flex-wrap gap-2">
                      {['Featured', 'Available Now', 'Top Rated', 'New Talent', 'Luxury Design', 'Sustainable'].map((tag) => (
                        <Badge 
                          key={tag} 
                          variant="outline" 
                          className="cursor-pointer border-gray-300 text-gray-700 hover:border-black hover:text-black transition-colors"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Sort Options */}
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Showing {filteredShowcases.length} results
                    </div>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-40 border-gray-300">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="trending">Trending</SelectItem>
                        <SelectItem value="recent">Most Recent</SelectItem>
                        <SelectItem value="popular">Most Popular</SelectItem>
                        <SelectItem value="rating">Highest Rated</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Talent Showcase Grid */}
            <div className={`grid gap-8 ${
              viewMode === 'grid' 
                ? 'md:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1 max-w-4xl mx-auto'
            }`}>
              {filteredShowcases.map((showcase) => (
                <Card 
                  key={showcase.id} 
                  className={`group overflow-hidden border-gray-200 hover:border-black transition-all duration-300 hover:shadow-xl ${
                    showcase.featured ? 'ring-2 ring-black' : ''
                  }`}
                >
                  {/* Image Section */}
                  <div className="relative overflow-hidden">
                    <img 
                      src={showcase.images[0]} 
                      alt={showcase.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300" />
                    
                    {/* Overlay Elements */}
                    <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                      {showcase.featured && (
                        <Badge className="bg-black text-white">
                          <Star className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                      <Badge className="bg-white text-black border-0">
                        {showcase.category}
                      </Badge>
                    </div>

                    <div className="absolute bottom-4 right-4">
                      <div className="flex items-center gap-2 text-white text-sm">
                        <Eye className="h-4 w-4" />
                        <span>{showcase.views.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <CardContent className="p-5 space-y-3">
                    {/* Creator Info */}
                    <div className="flex items-start gap-3">
                      <img 
                        src={showcase.creator.avatar} 
                        alt={showcase.creator.name}
                        className="w-10 h-10 rounded-full object-cover border-2 border-gray-100 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-semibold text-black text-sm truncate">
                            {showcase.creator.name}
                          </h4>
                          {showcase.creator.verified && (
                            <CheckCircle className="h-3 w-3 text-blue-600 flex-shrink-0" />
                          )}
                        </div>
                        <Badge 
                          variant="outline" 
                          className={`text-xs w-fit ${
                            showcase.creator.availability === 'Available' 
                              ? 'border-green-500 text-green-700' 
                              : 'border-orange-500 text-orange-700'
                          }`}
                        >
                          {showcase.creator.availability}
                        </Badge>
                        <div className="text-xs text-gray-600 truncate">
                          {showcase.creator.specialty} • {showcase.creator.location}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500 flex-wrap">
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            {showcase.creator.rating}
                          </span>
                          <span>${showcase.creator.hourlyRate}/hr</span>
                          <span>{showcase.creator.completedProjects} projects</span>
                        </div>
                      </div>
                    </div>

                    {/* Showcase Content */}
                    <div className="space-y-2">
                      <h3 className="text-base font-semibold text-black line-clamp-2 leading-tight">
                        {showcase.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                        {showcase.description}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {showcase.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs border-gray-300 text-gray-600 px-2 py-0.5">
                          #{tag}
                        </Badge>
                      ))}
                      {showcase.tags.length > 2 && (
                        <Badge variant="outline" className="text-xs border-gray-300 text-gray-600 px-2 py-0.5">
                          +{showcase.tags.length - 2}
                        </Badge>
                      )}
                    </div>

                    {/* Engagement & Actions */}
                    <div className="space-y-3 pt-2 border-t border-gray-100">
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-3">
                          <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
                            <Heart className="h-3 w-3" />
                            <span className="text-xs">{showcase.likes.toLocaleString()}</span>
                          </button>
                          <button className="flex items-center gap-1 hover:text-blue-500 transition-colors">
                            <MessageCircle className="h-3 w-3" />
                          </button>
                          <button className="flex items-center gap-1 hover:text-green-500 transition-colors">
                            <Share2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="flex-1 text-xs border-gray-300 text-gray-700 hover:border-black hover:text-black h-8"
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        <Button 
                          size="sm" 
                          className="flex-1 text-xs bg-black text-white hover:bg-gray-800 h-8"
                          onClick={() => handleFollowCreator(showcase.creator.id)}
                        >
                          Follow
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Challenges Tab */}
          <TabsContent value="challenges" className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold text-black">Fashion Design Challenges</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Compete with global talent, showcase your creativity, and win prestigious awards
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mockChallenges.map((challenge) => (
                <Card 
                  key={challenge.id} 
                  className="border-gray-200 hover:border-black transition-colors hover:shadow-xl"
                >
                  <CardHeader className="space-y-4">
                    <div className="flex items-start justify-between">
                      <Badge className={`${
                        challenge.status === 'active' ? 'bg-green-100 text-green-800' :
                        challenge.status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {challenge.status.charAt(0).toUpperCase() + challenge.status.slice(1)}
                      </Badge>
                      <Trophy className="h-6 w-6 text-yellow-600" />
                    </div>
                    
                    <div className="space-y-2">
                      <CardTitle className="text-black text-xl">{challenge.title}</CardTitle>
                      <CardDescription className="text-gray-600">{challenge.description}</CardDescription>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Sponsor</span>
                        <p className="font-semibold text-black">{challenge.sponsor}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Prize</span>
                        <p className="font-semibold text-green-600">{challenge.prize}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Deadline</span>
                        <p className="font-semibold text-black">{challenge.deadline}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Difficulty</span>
                        <Badge variant="outline" className="border-black text-black">
                          {challenge.difficulty}
                        </Badge>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Participants</span>
                        <span className="font-semibold text-black">{challenge.participants.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div 
                          className="bg-black h-2 rounded-full transition-all duration-500" 
                          style={{ width: `${Math.min((challenge.participants / 5000) * 100, 100)}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Badge variant="outline" className="border-gray-300 text-gray-600">
                        {challenge.category}
                      </Badge>
                    </div>

                    <Button 
                      className="w-full bg-black text-white hover:bg-gray-800"
                      onClick={() => handleJoinChallenge(challenge.id)}
                      disabled={challenge.status === 'completed'}
                    >
                      {challenge.status === 'active' ? (
                        <>
                          <Trophy className="h-4 w-4 mr-2" />
                          Join Challenge
                        </>
                      ) : challenge.status === 'upcoming' ? (
                        <>
                          <Bell className="h-4 w-4 mr-2" />
                          Get Notified
                        </>
                      ) : (
                        'Challenge Completed'
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Mentorship Tab */}
          <TabsContent value="mentorship" className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold text-black">Expert Mentorship</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Learn from industry leaders and accelerate your fashion career with personalized guidance
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {mockMentors.map((mentor) => (
                <Card key={mentor.id} className="border-gray-200 hover:border-black transition-colors hover:shadow-xl">
                  <CardHeader className="space-y-6">
                    <div className="flex items-center gap-4">
                      <img 
                        src={mentor.profile.avatar} 
                        alt={mentor.profile.name}
                        className="w-16 h-16 rounded-full object-cover border-3 border-gray-100"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-xl font-semibold text-black">{mentor.profile.name}</h3>
                          {mentor.profile.verified && (
                            <CheckCircle className="h-5 w-5 text-blue-600" />
                          )}
                        </div>
                        <p className="text-gray-600">{mentor.profile.specialty}</p>
                        <div className="flex items-center gap-3 mt-2 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold">{mentor.profile.rating}</span>
                          </div>
                          <span className="text-gray-500">•</span>
                          <span className="text-gray-600">{mentor.experience}</span>
                          <span className="text-gray-500">•</span>
                          <span className="text-gray-600">{mentor.testimonials} reviews</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-black">Specialties</h4>
                      <div className="flex flex-wrap gap-2">
                        {mentor.specialties.map((specialty) => (
                          <Badge key={specialty} variant="outline" className="border-gray-300 text-gray-600">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-black">Session Types</h4>
                      <div className="flex flex-wrap gap-2">
                        {mentor.sessionTypes.map((type) => (
                          <Badge key={type} variant="outline" className="border-black text-black">
                            {type}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-black">Pricing</h4>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Per Hour</span>
                          <span className="text-xl font-bold text-black">${mentor.pricing.perHour}</span>
                        </div>
                        {mentor.pricing.packages.map((pkg, index) => (
                          <div key={index} className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">{pkg.sessions} Sessions</span>
                            <div className="text-right">
                              <span className="font-semibold text-green-600">${pkg.price}</span>
                              <span className="text-gray-500 ml-1">({pkg.discount}% off)</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-black">{mentor.successStories}</div>
                        <div className="text-sm text-gray-600">Success Stories</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-black">{mentor.testimonials}</div>
                        <div className="text-sm text-gray-600">Testimonials</div>
                      </div>
                    </div>

                    <Button 
                      className="w-full bg-black text-white hover:bg-gray-800"
                      onClick={() => handleBookMentor(mentor.id)}
                    >
                      <GraduationCap className="h-4 w-4 mr-2" />
                      Book Session
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Network Tab */}
          <TabsContent value="network" className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold text-black">Fashion Network</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Connect with fashion professionals, discover opportunities, and build meaningful relationships
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockTalentProfiles.map((profile) => (
                <Card key={profile.id} className="border-gray-200 hover:border-black transition-colors hover:shadow-lg">
                  <CardContent className="p-6 space-y-4">
                    <div className="text-center space-y-3">
                      <div className="relative inline-block">
                        <img 
                          src={profile.avatar} 
                          alt={profile.name}
                          className="w-20 h-20 rounded-full object-cover border-3 border-gray-100"
                        />
                        <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-white ${
                          profile.availability === 'Available' ? 'bg-green-500' :
                          profile.availability === 'Busy' ? 'bg-yellow-500' : 'bg-red-500'
                        }`} />
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center justify-center gap-2">
                          <h3 className="font-semibold text-black">{profile.name}</h3>
                          {profile.verified && (
                            <CheckCircle className="h-4 w-4 text-blue-600" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{profile.specialty}</p>
                        <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {profile.location}
                        </p>
                      </div>

                      <Badge 
                        variant="outline"
                        className={`${
                          profile.level === 'Legend' ? 'border-purple-500 text-purple-700' :
                          profile.level === 'Elite' ? 'border-gold-500 text-yellow-700' :
                          profile.level === 'Established' ? 'border-blue-500 text-blue-700' :
                          profile.level === 'Rising' ? 'border-green-500 text-green-700' :
                          'border-gray-500 text-gray-700'
                        }`}
                      >
                        {profile.level}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div>
                        <div className="font-semibold text-black">{(profile.followers / 1000).toFixed(1)}K</div>
                        <div className="text-gray-500">Followers</div>
                      </div>
                      <div>
                        <div className="font-semibold text-black">{profile.completedProjects}</div>
                        <div className="text-gray-500">Projects</div>
                      </div>
                      <div>
                        <div className="font-semibold text-black">{profile.rating}</div>
                        <div className="text-gray-500">Rating</div>
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="text-lg font-bold text-black">${profile.hourlyRate}/hr</div>
                      <div className="text-sm text-gray-600">{profile.availability}</div>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 border-gray-300 text-gray-700 hover:border-black hover:text-black"
                      >
                        <MessageCircle className="h-3 w-3 mr-1" />
                        Message
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1 bg-black text-white hover:bg-gray-800"
                        onClick={() => handleFollowCreator(profile.id)}
                      >
                        Follow
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}