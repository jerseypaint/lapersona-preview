import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  Briefcase, MapPin, DollarSign, Clock, Users, Star, Heart, Send, X, Play,
  Camera, Video, Upload, Palette, Wand2, Zap, Crown, Target, Globe,
  TrendingUp, Award, MessageCircle, Share, Bookmark, Filter, Search,
  Building, Calendar, ChevronRight, ExternalLink, Instagram, Linkedin,
  Twitter, Youtube, Eye, ThumbsUp, Sparkles, Gift, ArrowRight, Plus
} from 'lucide-react';

interface FashionJob {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'freelance' | 'internship' | 'contract';
  salary: string;
  postedTime: string;
  description: string;
  requirements: string[];
  benefits: string[];
  category: string;
  level: 'entry' | 'mid' | 'senior' | 'executive';
  remote: boolean;
  urgent: boolean;
  verified: boolean;
  logo: string;
  applicationMethod: 'portfolio' | 'video' | 'challenge' | 'traditional' | 'live-demo';
  views: number;
  applicants: number;
  tags: string[];
}

interface ApplicationMethod {
  type: string;
  icon: any;
  title: string;
  description: string;
  color: string;
}

export default function FashionJobs() {
  const [selectedJob, setSelectedJob] = useState<FashionJob | null>(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [applicationMethod, setApplicationMethod] = useState('portfolio');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterLocation, setFilterLocation] = useState('all');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const fashionJobs: FashionJob[] = [
    {
      id: '1',
      title: 'Senior Fashion Designer',
      company: 'Stella McCartney',
      location: 'London, UK',
      type: 'full-time',
      salary: '£65,000 - £85,000',
      postedTime: '2 hours ago',
      description: 'Lead the design team in creating sustainable luxury fashion pieces for our upcoming collections.',
      requirements: ['5+ years fashion design experience', 'Sustainable fashion knowledge', 'Adobe Creative Suite'],
      benefits: ['Health insurance', 'Creative freedom', 'Sustainability bonus'],
      category: 'design',
      level: 'senior',
      remote: false,
      urgent: true,
      verified: true,
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center',
      applicationMethod: 'portfolio',
      views: 1247,
      applicants: 23,
      tags: ['Sustainable', 'Luxury', 'Women\'s wear']
    },
    {
      id: '2',
      title: 'Creative Content Creator',
      company: 'Balenciaga',
      location: 'Paris, France',
      type: 'contract',
      salary: '€4,000 - €6,000/month',
      postedTime: '1 day ago',
      description: 'Create viral fashion content for social media platforms, focusing on Gen Z audience engagement.',
      requirements: ['Social media expertise', 'Video editing skills', 'Fashion knowledge'],
      benefits: ['Flexible schedule', 'Creative equipment', 'Brand collaborations'],
      category: 'content',
      level: 'mid',
      remote: true,
      urgent: false,
      verified: true,
      logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&h=100&fit=crop&crop=center',
      applicationMethod: 'video',
      views: 892,
      applicants: 156,
      tags: ['Social Media', 'Video', 'Gen Z']
    },
    {
      id: '3',
      title: 'Fashion Stylist Intern',
      company: 'Vogue Magazine',
      location: 'New York, NY',
      type: 'internship',
      salary: '$2,500/month',
      postedTime: '3 days ago',
      description: 'Support editorial styling for fashion shoots and celebrity red carpet events.',
      requirements: ['Fashion studies background', 'Portfolio required', 'Flexible schedule'],
      benefits: ['Mentorship program', 'Industry networking', 'Publication credits'],
      category: 'styling',
      level: 'entry',
      remote: false,
      urgent: false,
      verified: true,
      logo: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=100&h=100&fit=crop&crop=center',
      applicationMethod: 'challenge',
      views: 2156,
      applicants: 89,
      tags: ['Editorial', 'Celebrity', 'Networking']
    },
    {
      id: '4',
      title: 'Brand Marketing Manager',
      company: 'Off-White',
      location: 'Milan, Italy',
      type: 'full-time',
      salary: '€45,000 - €65,000',
      postedTime: '5 days ago',
      description: 'Drive brand awareness and engagement through innovative marketing campaigns and collaborations.',
      requirements: ['Marketing degree', 'Streetwear knowledge', 'Campaign management'],
      benefits: ['Brand discounts', 'Travel opportunities', 'Performance bonus'],
      category: 'marketing',
      level: 'mid',
      remote: false,
      urgent: false,
      verified: true,
      logo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&h=100&fit=crop&crop=center',
      applicationMethod: 'live-demo',
      views: 743,
      applicants: 67,
      tags: ['Streetwear', 'Campaigns', 'Collaborations']
    },
    {
      id: '5',
      title: 'Fashion Photographer',
      company: 'Freelance Network',
      location: 'Remote',
      type: 'freelance',
      salary: '$500 - $2,000/shoot',
      postedTime: '1 week ago',
      description: 'Capture stunning fashion imagery for e-commerce brands and editorial publications.',
      requirements: ['Professional camera equipment', 'Fashion photography portfolio', 'Editing skills'],
      benefits: ['Flexible schedule', 'Equipment rental support', 'Client connections'],
      category: 'photography',
      level: 'mid',
      remote: true,
      urgent: false,
      verified: false,
      logo: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=100&h=100&fit=crop&crop=center',
      applicationMethod: 'portfolio',
      views: 1089,
      applicants: 234,
      tags: ['E-commerce', 'Editorial', 'Remote']
    }
  ];

  const applicationMethods: ApplicationMethod[] = [
    {
      type: 'portfolio',
      icon: Palette,
      title: 'Visual Portfolio',
      description: 'Showcase your work through interactive mood boards and design galleries',
      color: 'bg-purple-500'
    },
    {
      type: 'video',
      icon: Video,
      title: 'Video Pitch',
      description: 'Record a 60-second video showing your personality and passion',
      color: 'bg-red-500'
    },
    {
      type: 'challenge',
      icon: Target,
      title: 'Design Challenge',
      description: 'Complete a mini-project to demonstrate your skills',
      color: 'bg-blue-500'
    },
    {
      type: 'live-demo',
      icon: Zap,
      title: 'Live Demo',
      description: 'Present your ideas in a virtual interview session',
      color: 'bg-green-500'
    },
    {
      type: 'traditional',
      icon: Upload,
      title: 'Traditional Resume',
      description: 'Upload your CV and cover letter',
      color: 'bg-gray-500'
    }
  ];

  const handleApply = (job: FashionJob) => {
    setSelectedJob(job);
    setApplicationMethod(job.applicationMethod);
    setShowApplicationModal(true);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      toast({
        title: "File Uploaded",
        description: `${file.name} is ready for submission`,
      });
    }
  };

  const submitApplication = () => {
    setShowApplicationModal(false);
    toast({
      title: "Application Submitted!",
      description: `Your ${applicationMethod} application has been sent to ${selectedJob?.company}`,
    });
  };

  const filteredJobs = fashionJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || job.category === filterCategory;
    const matchesLocation = filterLocation === 'all' || job.location.includes(filterLocation);
    return matchesSearch && matchesCategory && matchesLocation;
  });

  const JobCard = ({ job }: { job: FashionJob }) => (
    <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div 
              className="w-12 h-12 rounded-lg bg-cover bg-center"
              style={{ backgroundImage: `url(${job.logo})` }}
            />
            <div>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white group-hover:text-purple-600 transition-colors">
                {job.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 flex items-center gap-1">
                <Building className="h-4 w-4" />
                {job.company}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {job.urgent && <Badge className="bg-red-500 text-white">Urgent</Badge>}
            {job.verified && <Badge className="bg-blue-500 text-white">Verified</Badge>}
            <Button variant="ghost" size="sm">
              <Bookmark className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {job.location}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {job.type}
            </span>
            <span className="flex items-center gap-1">
              <DollarSign className="h-4 w-4" />
              {job.salary}
            </span>
          </div>

          <p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-2">
            {job.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {job.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              {job.views}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {job.applicants} applied
            </span>
            <span>{job.postedTime}</span>
          </div>

          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full ${applicationMethods.find(m => m.type === job.applicationMethod)?.color} flex items-center justify-center`}>
              {applicationMethods.find(m => m.type === job.applicationMethod)?.icon && 
                React.createElement(applicationMethods.find(m => m.type === job.applicationMethod)!.icon, { 
                  className: "h-4 w-4 text-white" 
                })
              }
            </div>
            <Button 
              onClick={() => handleApply(job)}
              className="bg-purple-600 hover:bg-purple-700"
            >
              Apply Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const ApplicationModal = () => {
    const method = applicationMethods.find(m => m.type === applicationMethod);
    
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Apply to {selectedJob?.company}
            </h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowApplicationModal(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {selectedJob?.title}
            </h3>
            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              <span>{selectedJob?.location}</span>
              <span>{selectedJob?.type}</span>
              <span>{selectedJob?.salary}</span>
            </div>
          </div>

          <div className="mb-6">
            <Label className="text-gray-900 dark:text-white mb-3 block">Choose Application Method</Label>
            <div className="grid grid-cols-2 gap-3">
              {applicationMethods.map((method) => (
                <Button
                  key={method.type}
                  variant={applicationMethod === method.type ? 'default' : 'outline'}
                  onClick={() => setApplicationMethod(method.type)}
                  className={`flex flex-col items-center p-4 h-auto ${
                    applicationMethod === method.type 
                      ? 'bg-purple-600 text-white' 
                      : 'border-gray-300 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <method.icon className="h-6 w-6 mb-2" />
                  <span className="text-sm font-medium">{method.title}</span>
                  <span className="text-xs opacity-75 text-center mt-1">{method.description}</span>
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {applicationMethod === 'portfolio' && (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-purple-300 rounded-lg p-8 text-center">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <Palette className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Upload Your Portfolio
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Show your best work with images, mood boards, or PDF portfolio
                  </p>
                  <Button 
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Choose Files
                  </Button>
                </div>
                <Textarea 
                  placeholder="Tell us about your design philosophy and creative process..."
                  className="min-h-[100px]"
                />
              </div>
            )}

            {applicationMethod === 'video' && (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-red-300 rounded-lg p-8 text-center">
                  <Video className="h-12 w-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Record Your Video Pitch
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    60-second video introducing yourself and your passion for fashion
                  </p>
                  <div className="flex gap-3 justify-center">
                    <Button 
                      onClick={() => setIsRecording(!isRecording)}
                      className={`${isRecording ? 'bg-red-600 hover:bg-red-700' : 'bg-red-500 hover:bg-red-600'}`}
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      {isRecording ? 'Stop Recording' : 'Start Recording'}
                    </Button>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Video
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {applicationMethod === 'challenge' && (
              <div className="space-y-4">
                <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Target className="h-6 w-6 text-blue-600" />
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Design Challenge
                      </h3>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      Create a mood board for a sustainable summer collection targeting Gen Z consumers. 
                      Include color palette, fabric choices, and 3 key pieces.
                    </p>
                    <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400">
                      <Clock className="h-4 w-4" />
                      <span>Time limit: 2 hours</span>
                    </div>
                  </CardContent>
                </Card>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  <Play className="h-4 w-4 mr-2" />
                  Start Challenge
                </Button>
              </div>
            )}

            {applicationMethod === 'live-demo' && (
              <div className="space-y-4">
                <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Zap className="h-6 w-6 text-green-600" />
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Schedule Live Demo
                      </h3>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      Present your marketing strategy ideas in a 15-minute virtual session with the hiring team.
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>Preferred Date</Label>
                        <Input type="date" className="mt-1" />
                      </div>
                      <div>
                        <Label>Preferred Time</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="9am">9:00 AM</SelectItem>
                            <SelectItem value="11am">11:00 AM</SelectItem>
                            <SelectItem value="2pm">2:00 PM</SelectItem>
                            <SelectItem value="4pm">4:00 PM</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {applicationMethod === 'traditional' && (
              <div className="space-y-4">
                <div>
                  <Label>Upload Resume</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mt-2">
                    <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600 dark:text-gray-400">Drop your resume here or click to browse</p>
                  </div>
                </div>
                <div>
                  <Label>Cover Letter</Label>
                  <Textarea 
                    placeholder="Write your cover letter..."
                    className="min-h-[150px] mt-2"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-6">
            <Button
              onClick={() => setShowApplicationModal(false)}
              variant="outline"
              className="flex-1"
            >
              Save Draft
            </Button>
            <Button
              onClick={submitApplication}
              className="flex-1 bg-purple-600 hover:bg-purple-700"
            >
              <Send className="h-4 w-4 mr-2" />
              Submit Application
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Fashion Jobs
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Discover your next fashion career opportunity
              </p>
            </div>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="h-4 w-4 mr-2" />
              Post a Job
            </Button>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search jobs, companies, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="design">Design</SelectItem>
                <SelectItem value="content">Content</SelectItem>
                <SelectItem value="styling">Styling</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="photography">Photography</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterLocation} onValueChange={setFilterLocation}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="London">London</SelectItem>
                <SelectItem value="Paris">Paris</SelectItem>
                <SelectItem value="New York">New York</SelectItem>
                <SelectItem value="Milan">Milan</SelectItem>
                <SelectItem value="Remote">Remote</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-purple-600 text-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="text-center">
                <div className="text-2xl font-bold">1,247</div>
                <div className="text-sm opacity-90">Active Jobs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">89</div>
                <div className="text-sm opacity-90">New This Week</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">23k</div>
                <div className="text-sm opacity-90">Fashion Professionals</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm opacity-90">Avg. Response Time</div>
              <div className="text-xl font-bold">2.3 days</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {filteredJobs.length} jobs found
          </h2>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
            <Select defaultValue="recent">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="salary">Highest Salary</SelectItem>
                <SelectItem value="views">Most Viewed</SelectItem>
                <SelectItem value="applicants">Least Competitive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Job Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" className="px-8">
            Load More Jobs
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Application Modal */}
      {showApplicationModal && <ApplicationModal />}
    </div>
  );
}