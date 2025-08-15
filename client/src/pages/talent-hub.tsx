import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { 
  Search, Filter, Star, Users, TrendingUp, Award, Trophy, Calendar,
  MapPin, Clock, Eye, Heart, MessageCircle, Share2, Bookmark,
  Play, Camera, Video, Palette, Wand2, Crown, Target, Globe,
  User, Settings, Bell, Plus, Grid, List, ChevronRight,
  ArrowUp, ArrowDown, Zap, Gift, Building, Briefcase,
  GraduationCap, Handshake, Radio, CheckCircle, ExternalLink,
  Download, Upload, Send, Code, Layers, Scissors, Shirt,
  Monitor, Smartphone, Tablet, Mic, Headphones, Image,
  FileText, BarChart3, PieChart, LineChart, DollarSign,
  ShoppingBag, Package, Truck, Store, CreditCard, Wallet,
  Lock, Shield, Verified, AlertCircle, Info, HelpCircle,
  ThumbsUp, ThumbsDown, Flag, MoreHorizontal, X, Check,
  RefreshCw, Archive, Trash2, Edit, Copy, Link, QrCode,
  Facebook, Twitter, Instagram, Youtube, Linkedin, Mail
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
  skills: string[];
  portfolio: {
    totalProjects: number;
    featuredWorks: number;
    collaborations: number;
    awards: number;
  };
  socialMedia: {
    instagram: string;
    tiktok: string;
    youtube: string;
  };
  responseTime: string;
  languages: string[];
  certifications: string[];
  workingHours: string;
  earnings: {
    total: number;
    thisMonth: number;
    avgPerProject: number;
  };
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  category: string;
  prize: string;
  participants: number;
  deadline: string;
  sponsor: string;
  status: 'active' | 'upcoming' | 'completed';
}

export default function TalentHub() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Modal states
  const [isJoinChallengeModalOpen, setIsJoinChallengeModalOpen] = useState(false);
  const [isChallengeDetailsModalOpen, setIsChallengeDetailsModalOpen] = useState(false);
  const [selectedChallengeForDetails, setSelectedChallengeForDetails] = useState<Challenge | null>(null);
  const [joinChallengeStep, setJoinChallengeStep] = useState(1);

  // Form states
  const [challengeForm, setChallengeForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    portfolio: '',
    motivation: '',
    concept: '',
    timeline: '',
    resources: ''
  });

  const [profiles] = useState<TalentProfile[]>([
    {
      id: '1',
      name: 'Zara Chen',
      username: '@zarachen',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      location: 'New York, NY',
      specialty: 'Fashion Photography',
      verified: true,
      followers: 125000,
      rating: 4.9,
      level: 'Elite',
      completedProjects: 247,
      hourlyRate: 85,
      availability: 'Available',
      skills: ['Editorial Photography', 'Fashion Styling', 'Creative Direction', 'Brand Photography', 'Portrait Photography'],
      portfolio: { totalProjects: 247, featuredWorks: 18, collaborations: 89, awards: 12 },
      socialMedia: { instagram: '@zarachen', tiktok: '@zarachenphoto', youtube: 'Zara Chen Photography' },
      responseTime: '< 2 hours',
      languages: ['English', 'Mandarin', 'Spanish'],
      certifications: ['Adobe Certified Expert', 'Fashion Photography Institute'],
      workingHours: '9 AM - 7 PM EST',
      earnings: { total: 127500, thisMonth: 12800, avgPerProject: 1250 }
    },
    {
      id: '2',
      name: 'Maya Rodriguez',
      username: '@mayar_designs',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      location: 'Los Angeles, CA',
      specialty: 'Fashion Design',
      verified: true,
      followers: 89000,
      rating: 4.8,
      level: 'Established',
      completedProjects: 156,
      hourlyRate: 75,
      availability: 'Available',
      skills: ['Fashion Design', 'Pattern Making', 'Textile Design', 'Sustainable Fashion', 'Technical Drawing'],
      portfolio: { totalProjects: 156, featuredWorks: 24, collaborations: 67, awards: 8 },
      socialMedia: { instagram: '@mayar_designs', tiktok: '@mayarodfashion', youtube: 'Maya Rodriguez Designs' },
      responseTime: '< 4 hours',
      languages: ['English', 'Spanish'],
      certifications: ['Parsons Fashion Design', 'Sustainable Fashion Certificate'],
      workingHours: '10 AM - 6 PM PST',
      earnings: { total: 98750, thisMonth: 8500, avgPerProject: 890 }
    }
  ]);

  const [challenges] = useState<Challenge[]>([
    {
      id: '1',
      title: 'Sustainable Fashion Innovation Challenge',
      description: 'Create eco-friendly fashion designs using sustainable materials and production methods.',
      difficulty: 'Advanced',
      category: 'Fashion Design',
      prize: '$25,000',
      participants: 2847,
      deadline: 'March 15, 2025',
      sponsor: 'EcoFashion Alliance',
      status: 'active'
    },
    {
      id: '2',
      title: 'Street Style Photography Contest',
      description: 'Capture the essence of urban fashion through authentic street photography.',
      difficulty: 'Intermediate',
      category: 'Photography',
      prize: '$15,000',
      participants: 1952,
      deadline: 'February 28, 2025',
      sponsor: 'Urban Style Magazine',
      status: 'active'
    }
  ]);

  const handleJoinChallenge = (challengeId: string) => {
    setIsJoinChallengeModalOpen(true);
    setJoinChallengeStep(1);
    setChallengeForm({
      fullName: '',
      email: '',
      phone: '',
      experience: '',
      portfolio: '',
      motivation: '',
      concept: '',
      timeline: '',
      resources: ''
    });
  };

  const handleViewDetails = (challenge: Challenge) => {
    setSelectedChallengeForDetails(challenge);
    setIsChallengeDetailsModalOpen(true);
  };

  const filteredProfiles = profiles.filter(profile => {
    const matchesSearch = profile.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         profile.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         profile.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesSpecialty = selectedSpecialty === 'all' || profile.specialty === selectedSpecialty;
    const matchesLevel = selectedLevel === 'all' || profile.level === selectedLevel;
    
    return matchesSearch && matchesSpecialty && matchesLevel;
  });

  const renderProfile = (profile: TalentProfile) => (
    <Card key={profile.id} className="bg-white border-gray-200 hover:border-black transition-colors">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <img 
              src={profile.avatar} 
              alt={profile.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-black">{profile.name}</h3>
                {profile.verified && <Verified className="h-4 w-4 text-blue-500" />}
              </div>
              <p className="text-sm text-gray-600">{profile.username}</p>
            </div>
          </div>
          <Badge variant="outline" className={`
            ${profile.level === 'Elite' ? 'border-purple-500 text-purple-700' :
              profile.level === 'Established' ? 'border-blue-500 text-blue-700' :
              profile.level === 'Rising' ? 'border-green-500 text-green-700' :
              'border-gray-300 text-gray-600'}
          `}>
            {profile.level}
          </Badge>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="h-4 w-4" />
            {profile.location}
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Briefcase className="h-4 w-4" />
            {profile.specialty}
          </div>

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-yellow-500 fill-current" />
              <span className="font-medium text-black">{profile.rating}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-600">
              <Users className="h-4 w-4" />
              {profile.followers.toLocaleString()}
            </div>
            <Badge className={`text-xs ${
              profile.availability === 'Available' ? 'bg-green-100 text-green-800' :
              profile.availability === 'Busy' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {profile.availability}
            </Badge>
          </div>

          <div className="flex flex-wrap gap-2">
            {profile.skills.slice(0, 3).map((skill, index) => (
              <Badge key={index} variant="outline" className="border-gray-300 text-gray-600 text-xs">
                {skill}
              </Badge>
            ))}
            {profile.skills.length > 3 && (
              <Badge variant="outline" className="border-gray-300 text-gray-600 text-xs">
                +{profile.skills.length - 3} more
              </Badge>
            )}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="text-sm">
              <span className="font-semibold text-black">${profile.hourlyRate}/hr</span>
              <span className="text-gray-600 ml-2">• {profile.completedProjects} projects</span>
            </div>
            <Button size="sm" className="bg-black text-white hover:bg-gray-800">
              Book Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-black mb-4">Advanced Talent Hub</h1>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Connect with top fashion professionals, discover exciting challenges, and build your creative network
              </p>
            </div>

            {/* Navigation Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-6 bg-gray-100">
                <TabsTrigger value="discover" className="text-sm">Discover Talent</TabsTrigger>
                <TabsTrigger value="challenges" className="text-sm">Challenges</TabsTrigger>
                <TabsTrigger value="mentorship" className="text-sm">Mentorship</TabsTrigger>
                <TabsTrigger value="network" className="text-sm">Network</TabsTrigger>
                <TabsTrigger value="portfolio" className="text-sm">Portfolio Manager</TabsTrigger>
                <TabsTrigger value="analytics" className="text-sm">Analytics Hub</TabsTrigger>
              </TabsList>

              {/* Discover Talent Tab */}
              <TabsContent value="discover" className="space-y-6 mt-8">
                {/* Search and Filters */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex flex-col lg:flex-row gap-4 items-end">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-black mb-2">Search Talent</label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Search by name, specialty, or skills..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10 bg-white border-gray-300 focus:border-black"
                        />
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Specialty</label>
                        <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                          <SelectTrigger className="w-48 bg-white border-gray-300">
                            <SelectValue placeholder="All Specialties" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Specialties</SelectItem>
                            <SelectItem value="Fashion Photography">Fashion Photography</SelectItem>
                            <SelectItem value="Fashion Design">Fashion Design</SelectItem>
                            <SelectItem value="Styling">Styling</SelectItem>
                            <SelectItem value="Modeling">Modeling</SelectItem>
                            <SelectItem value="Creative Direction">Creative Direction</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Level</label>
                        <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                          <SelectTrigger className="w-40 bg-white border-gray-300">
                            <SelectValue placeholder="All Levels" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Levels</SelectItem>
                            <SelectItem value="Emerging">Emerging</SelectItem>
                            <SelectItem value="Rising">Rising</SelectItem>
                            <SelectItem value="Established">Established</SelectItem>
                            <SelectItem value="Elite">Elite</SelectItem>
                            <SelectItem value="Legend">Legend</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-end gap-2">
                        <Button
                          variant="outline"
                          onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                          className="border-gray-300 hover:border-black"
                        >
                          <Filter className="h-4 w-4 mr-2" />
                          Filters
                        </Button>

                        <Button
                          variant="outline"
                          onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                          className="border-gray-300 hover:border-black"
                        >
                          {viewMode === 'grid' ? <List className="h-4 w-4" /> : <Grid className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Results */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProfiles.map(renderProfile)}
                </div>
              </TabsContent>

              {/* Challenges Tab */}
              <TabsContent value="challenges" className="space-y-6 mt-8">
                <div className="grid md:grid-cols-2 gap-6">
                  {challenges.map((challenge) => (
                    <Card key={challenge.id} className="bg-white border-gray-200 hover:border-black transition-colors">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-xl text-black mb-2">{challenge.title}</CardTitle>
                            <CardDescription className="text-gray-700">
                              {challenge.description}
                            </CardDescription>
                          </div>
                          <Badge className={`ml-4 ${
                            challenge.status === 'active' ? 'bg-green-100 text-green-800' :
                            challenge.status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {challenge.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Trophy className="h-4 w-4 text-yellow-600" />
                            <span className="font-semibold text-black">{challenge.prize}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {challenge.participants.toLocaleString()} participants
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm">
                          <Badge variant="outline" className="border-black text-black">
                            {challenge.difficulty}
                          </Badge>
                          <Badge variant="outline" className="border-gray-300 text-gray-600">
                            {challenge.category}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="h-4 w-4" />
                          Deadline: {challenge.deadline}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Building className="h-4 w-4" />
                          Sponsored by {challenge.sponsor}
                        </div>

                        <div className="flex gap-2 pt-4">
                          <Button 
                            variant="outline" 
                            className="flex-1 border-gray-300 hover:border-black"
                            onClick={() => handleViewDetails(challenge)}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                          <Button 
                            className="flex-1 bg-black text-white hover:bg-gray-800"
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
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Other tabs (simplified for space) */}
              <TabsContent value="mentorship" className="space-y-6 mt-8">
                <div className="text-center py-12">
                  <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-black mb-2">Mentorship Program</h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    Connect with industry mentors and accelerate your fashion career through personalized guidance.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="network" className="space-y-6 mt-8">
                <div className="text-center py-12">
                  <Globe className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-black mb-2">Professional Network</h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    Build meaningful connections with fashion professionals worldwide.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="portfolio" className="space-y-6 mt-8">
                <div className="text-center py-12">
                  <Briefcase className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-black mb-2">Portfolio Manager</h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    Showcase your work with our advanced portfolio management tools.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6 mt-8">
                <div className="text-center py-12">
                  <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-black mb-2">Analytics Hub</h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    Track your performance and growth with comprehensive analytics.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Challenge Details Modal */}
      <Dialog open={isChallengeDetailsModalOpen} onOpenChange={setIsChallengeDetailsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black">
              {selectedChallengeForDetails?.title}
            </DialogTitle>
          </DialogHeader>

          {selectedChallengeForDetails && (
            <div className="space-y-6">
              {/* Challenge Summary */}
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                      {selectedChallengeForDetails.description}
                    </p>
                    
                    <div className="flex items-center gap-3 flex-wrap">
                      <Badge className={`${
                        selectedChallengeForDetails.status === 'active' ? 'bg-green-100 text-green-800' :
                        selectedChallengeForDetails.status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {selectedChallengeForDetails.status.charAt(0).toUpperCase() + selectedChallengeForDetails.status.slice(1)}
                      </Badge>
                      <Badge variant="outline" className="border-black text-black">
                        {selectedChallengeForDetails.difficulty}
                      </Badge>
                      <Badge variant="outline" className="border-gray-300 text-gray-600">
                        {selectedChallengeForDetails.category}
                      </Badge>
                    </div>
                  </div>

                  <div className="text-center space-y-4">
                    <div>
                      <Trophy className="h-12 w-12 text-yellow-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-black">{selectedChallengeForDetails.prize}</div>
                      <div className="text-sm text-gray-600">Total Prize Pool</div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="font-semibold text-black">{selectedChallengeForDetails.participants.toLocaleString()}</div>
                        <div className="text-gray-600">Participants</div>
                      </div>
                      <div>
                        <div className="font-semibold text-black">{selectedChallengeForDetails.deadline}</div>
                        <div className="text-gray-600">Deadline</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Challenge Details */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-black mb-4">Challenge Objective</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Create innovative sustainable fashion pieces that push the boundaries of eco-friendly design while maintaining high-end luxury aesthetics. This challenge focuses on demonstrating how sustainability and luxury can coexist in modern fashion.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-black mb-4">What You'll Create</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="font-medium text-black mb-2">Design Portfolio</div>
                      <div className="text-sm text-gray-600">3-5 complete outfit designs with technical specifications</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="font-medium text-black mb-2">Sustainability Report</div>
                      <div className="text-sm text-gray-600">Detailed analysis of materials and production methods</div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <div className="font-medium text-black mb-2">Prototype Creation</div>
                      <div className="text-sm text-gray-600">Physical or digital prototype of signature piece</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-black mb-4">Judging Criteria</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Innovation</span>
                        <span className="font-bold text-black">30%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Sustainability</span>
                        <span className="font-bold text-black">25%</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Execution</span>
                        <span className="font-bold text-black">25%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Presentation</span>
                        <span className="font-bold text-black">20%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-black mb-4">Requirements</h3>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <ul className="text-sm text-gray-700 space-y-2">
                      <li>• Minimum 3 complete outfit designs</li>
                      <li>• High-resolution images (300 DPI minimum)</li>
                      <li>• Technical flats and detail drawings</li>
                      <li>• Sustainability impact assessment</li>
                      <li>• Minimum 70% sustainable materials</li>
                      <li>• Submit before deadline: {selectedChallengeForDetails.deadline}</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-black mb-4">Expert Judges</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { name: "Stella McCartney", role: "Sustainable Fashion Pioneer" },
                      { name: "Gabriela Hearst", role: "Luxury Sustainability Expert" },
                      { name: "Livia Firth", role: "Green Carpet Challenge Founder" }
                    ].map((judge, index) => (
                      <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="font-medium text-black">{judge.name}</div>
                        <div className="text-sm text-gray-600">{judge.role}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <Button 
                  variant="outline" 
                  onClick={() => setIsChallengeDetailsModalOpen(false)}
                  className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
                >
                  Close Details
                </Button>

                <div className="flex gap-3">
                  <Button 
                    variant="outline"
                    className="border-gray-300 hover:border-black"
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Challenge
                  </Button>
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      setIsChallengeDetailsModalOpen(false);
                      handleJoinChallenge(selectedChallengeForDetails.id);
                    }}
                    disabled={selectedChallengeForDetails.status === 'completed'}
                  >
                    {selectedChallengeForDetails.status === 'active' ? (
                      <>
                        <Trophy className="h-4 w-4 mr-2" />
                        Join Challenge
                      </>
                    ) : selectedChallengeForDetails.status === 'upcoming' ? (
                      <>
                        <Bell className="h-4 w-4 mr-2" />
                        Get Notified
                      </>
                    ) : (
                      'Challenge Completed'
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Join Challenge Modal */}
      <Dialog open={isJoinChallengeModalOpen} onOpenChange={setIsJoinChallengeModalOpen}>
        <DialogContent className="max-w-2xl bg-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-black">Join Challenge</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Step Indicator */}
            <div className="flex items-center justify-center space-x-4 mb-6">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className={`flex items-center ${step < 4 ? 'flex-1' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step <= joinChallengeStep 
                      ? 'bg-black text-white' 
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step}
                  </div>
                  {step < 4 && (
                    <div className={`flex-1 h-0.5 mx-2 ${
                      step < joinChallengeStep ? 'bg-black' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            {/* Step Content */}
            {joinChallengeStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-black">Personal Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Full Name</label>
                    <Input
                      value={challengeForm.fullName}
                      onChange={(e) => setChallengeForm({...challengeForm, fullName: e.target.value})}
                      placeholder="Enter your full name"
                      className="border-gray-300 focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">Email</label>
                    <Input
                      type="email"
                      value={challengeForm.email}
                      onChange={(e) => setChallengeForm({...challengeForm, email: e.target.value})}
                      placeholder="Enter your email"
                      className="border-gray-300 focus:border-black"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Phone Number</label>
                  <Input
                    value={challengeForm.phone}
                    onChange={(e) => setChallengeForm({...challengeForm, phone: e.target.value})}
                    placeholder="Enter your phone number"
                    className="border-gray-300 focus:border-black"
                  />
                </div>
              </div>
            )}

            {joinChallengeStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-black">Experience Assessment</h3>
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Relevant Experience</label>
                  <Textarea
                    value={challengeForm.experience}
                    onChange={(e) => setChallengeForm({...challengeForm, experience: e.target.value})}
                    placeholder="Describe your relevant experience in fashion design or sustainability..."
                    className="border-gray-300 focus:border-black min-h-[100px]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Portfolio Link</label>
                  <Input
                    value={challengeForm.portfolio}
                    onChange={(e) => setChallengeForm({...challengeForm, portfolio: e.target.value})}
                    placeholder="Link to your portfolio or relevant work"
                    className="border-gray-300 focus:border-black"
                  />
                </div>
              </div>
            )}

            {joinChallengeStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-black">Concept Submission</h3>
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Initial Concept</label>
                  <Textarea
                    value={challengeForm.concept}
                    onChange={(e) => setChallengeForm({...challengeForm, concept: e.target.value})}
                    placeholder="Describe your initial concept for the challenge..."
                    className="border-gray-300 focus:border-black min-h-[120px]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-black mb-2">Motivation</label>
                  <Textarea
                    value={challengeForm.motivation}
                    onChange={(e) => setChallengeForm({...challengeForm, motivation: e.target.value})}
                    placeholder="Why do you want to participate in this challenge?"
                    className="border-gray-300 focus:border-black min-h-[100px]"
                  />
                </div>
              </div>
            )}

            {joinChallengeStep === 4 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-black">Final Review</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div>
                    <span className="font-medium text-black">Name:</span>
                    <span className="ml-2 text-gray-700">{challengeForm.fullName}</span>
                  </div>
                  <div>
                    <span className="font-medium text-black">Email:</span>
                    <span className="ml-2 text-gray-700">{challengeForm.email}</span>
                  </div>
                  <div>
                    <span className="font-medium text-black">Portfolio:</span>
                    <span className="ml-2 text-gray-700">{challengeForm.portfolio}</span>
                  </div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-green-800">
                    By submitting this application, you agree to the challenge terms and conditions. 
                    You will receive a confirmation email once your application is processed.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6 border-t border-gray-100">
              <Button 
                variant="outline" 
                onClick={() => {
                  if (joinChallengeStep > 1) {
                    setJoinChallengeStep(joinChallengeStep - 1);
                  } else {
                    setIsJoinChallengeModalOpen(false);
                  }
                }}
                className="border-gray-300 hover:border-black"
              >
                {joinChallengeStep === 1 ? 'Cancel' : 'Previous'}
              </Button>

              <Button 
                className="bg-black text-white hover:bg-gray-800"
                onClick={() => {
                  if (joinChallengeStep < 4) {
                    setJoinChallengeStep(joinChallengeStep + 1);
                  } else {
                    // Submit the challenge application
                    toast({
                      title: "Application Submitted!",
                      description: "Your challenge application has been submitted successfully. You'll receive a confirmation email shortly.",
                    });
                    setIsJoinChallengeModalOpen(false);
                    setJoinChallengeStep(1);
                  }
                }}
              >
                {joinChallengeStep === 4 ? 'Submit Application' : 'Next'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}