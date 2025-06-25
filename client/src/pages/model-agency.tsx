import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { 
  Users, Star, MapPin, Calendar, Heart, Eye, Send, Filter,
  Camera, Briefcase, Award, TrendingUp, Clock, DollarSign,
  Instagram, Globe, Mail, Phone, User, Search, Sparkles,
  Crown, Zap, Target, MessageCircle, Video, Image as ImageIcon
} from 'lucide-react';

interface ModelProfile {
  id: string;
  name: string;
  profileImage: string;
  location: string;
  age: number;
  height: string;
  measurements: string;
  experience: string;
  specialties: string[];
  rating: number;
  totalJobs: number;
  portfolio: PortfolioImage[];
  availability: 'available' | 'busy' | 'unavailable';
  hourlyRate: number;
  languages: string[];
  social: {
    instagram?: string;
    portfolio?: string;
  };
  verified: boolean;
  featured: boolean;
}

interface PortfolioImage {
  id: string;
  url: string;
  title: string;
  category: 'fashion' | 'commercial' | 'editorial' | 'beauty' | 'fitness';
  brand?: string;
  photographer?: string;
}

interface BookingRequest {
  id: string;
  brandName: string;
  projectTitle: string;
  description: string;
  location: string;
  duration: string;
  budget: string;
  shootDate: string;
  requirements: string[];
  status: 'pending' | 'accepted' | 'declined';
}

export default function ModelAgency() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('discover');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedModel, setSelectedModel] = useState<ModelProfile | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  // Mock data for models
  const models: ModelProfile[] = [
    {
      id: '1',
      name: 'Sofia Rodriguez',
      profileImage: 'https://picsum.photos/400/500?random=1',
      location: 'New York, NY',
      age: 24,
      height: "5'9\"",
      measurements: '34-24-35',
      experience: '5+ years',
      specialties: ['High Fashion', 'Editorial', 'Runway'],
      rating: 4.9,
      totalJobs: 127,
      portfolio: [
        { id: '1', url: 'https://picsum.photos/300/400?random=11', title: 'Vogue Editorial', category: 'editorial', brand: 'Vogue', photographer: 'Mario Testino' },
        { id: '2', url: 'https://picsum.photos/300/400?random=12', title: 'Chanel Campaign', category: 'fashion', brand: 'Chanel', photographer: 'Steven Meisel' },
        { id: '3', url: 'https://picsum.photos/300/400?random=13', title: 'Beauty Close-up', category: 'beauty', photographer: 'Patrick Demarchelier' }
      ],
      availability: 'available',
      hourlyRate: 500,
      languages: ['English', 'Spanish', 'French'],
      social: { instagram: '@sofia_model', portfolio: 'sofiamodeling.com' },
      verified: true,
      featured: true
    },
    {
      id: '2',
      name: 'Marcus Chen',
      profileImage: 'https://picsum.photos/400/500?random=2',
      location: 'Los Angeles, CA',
      age: 28,
      height: "6'2\"",
      measurements: '40-32-34',
      experience: '7+ years',
      specialties: ['Commercial', 'Fitness', 'Lifestyle'],
      rating: 4.8,
      totalJobs: 203,
      portfolio: [
        { id: '4', url: 'https://picsum.photos/300/400?random=14', title: 'Nike Campaign', category: 'commercial', brand: 'Nike', photographer: 'Annie Leibovitz' },
        { id: '5', url: 'https://picsum.photos/300/400?random=15', title: 'GQ Cover', category: 'editorial', brand: 'GQ', photographer: 'Bruce Weber' }
      ],
      availability: 'busy',
      hourlyRate: 450,
      languages: ['English', 'Mandarin'],
      social: { instagram: '@marcus_fits', portfolio: 'marcuschen.com' },
      verified: true,
      featured: true
    },
    {
      id: '3',
      name: 'Isabella Thompson',
      profileImage: 'https://picsum.photos/400/500?random=3',
      location: 'Miami, FL',
      age: 22,
      height: "5'8\"",
      measurements: '32-25-36',
      experience: '3+ years',
      specialties: ['Swimwear', 'Beach', 'Commercial'],
      rating: 4.7,
      totalJobs: 89,
      portfolio: [
        { id: '6', url: 'https://picsum.photos/300/400?random=16', title: 'Sports Illustrated', category: 'commercial', brand: 'Sports Illustrated', photographer: 'Yu Tsai' }
      ],
      availability: 'available',
      hourlyRate: 350,
      languages: ['English'],
      social: { instagram: '@bella_waves' },
      verified: true,
      featured: false
    },
    {
      id: '4',
      name: 'James Wilson',
      profileImage: 'https://picsum.photos/400/500?random=4',
      location: 'Chicago, IL',
      age: 26,
      height: "6'0\"",
      measurements: '38-30-32',
      experience: '4+ years',
      specialties: ['Editorial', 'Fashion', 'Art'],
      rating: 4.6,
      totalJobs: 156,
      portfolio: [],
      availability: 'available',
      hourlyRate: 400,
      languages: ['English'],
      social: { instagram: '@james_editorial' },
      verified: false,
      featured: false
    }
  ];

  const filteredModels = models.filter(model => {
    const matchesSearch = model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         model.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         model.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesSpecialty = selectedSpecialty === 'all' || 
                            model.specialties.some(s => s.toLowerCase().includes(selectedSpecialty.toLowerCase()));
    
    const matchesLocation = selectedLocation === 'all' || 
                           model.location.toLowerCase().includes(selectedLocation.toLowerCase());
    
    return matchesSearch && matchesSpecialty && matchesLocation;
  });

  const sortedModels = [...filteredModels].sort((a, b) => {
    switch (sortBy) {
      case 'featured':
        if (a.featured !== b.featured) return b.featured ? 1 : -1;
        return b.rating - a.rating;
      case 'rating':
        return b.rating - a.rating;
      case 'experience':
        return b.totalJobs - a.totalJobs;
      case 'rate_low':
        return a.hourlyRate - b.hourlyRate;
      case 'rate_high':
        return b.hourlyRate - a.hourlyRate;
      default:
        return 0;
    }
  });

  const handleBookModel = (model: ModelProfile) => {
    setSelectedModel(model);
    setShowBookingModal(true);
  };

  const handleSendBookingRequest = () => {
    toast({
      title: "Booking Request Sent",
      description: `Your booking request has been sent to ${selectedModel?.name}`,
    });
    setShowBookingModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Stylepicks Model Agency
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Connect with top fashion models and build your dream campaigns
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-green-500 text-white px-4 py-2">
                2,847 Active Models
              </Badge>
              <Badge className="bg-blue-500 text-white px-4 py-2">
                1,239 Brands
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="discover" className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              Discover Models
            </TabsTrigger>
            <TabsTrigger value="featured" className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              Featured Talent
            </TabsTrigger>
            <TabsTrigger value="campaigns" className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              Active Campaigns
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Agency Analytics
            </TabsTrigger>
          </TabsList>

          {/* Discover Models Tab */}
          <TabsContent value="discover" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Search & Filter Models
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <Label htmlFor="search">Search Models</Label>
                    <Input
                      id="search"
                      placeholder="Name, location, specialty..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="specialty">Specialty</Label>
                    <select
                      value={selectedSpecialty}
                      onChange={(e) => setSelectedSpecialty(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-black dark:focus:border-white outline-none transition-colors"
                    >
                      <option value="all">All Specialties</option>
                      <option value="fashion">High Fashion</option>
                      <option value="commercial">Commercial</option>
                      <option value="editorial">Editorial</option>
                      <option value="beauty">Beauty</option>
                      <option value="fitness">Fitness</option>
                      <option value="runway">Runway</option>
                      <option value="swimwear">Swimwear</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <select
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-black dark:focus:border-white outline-none transition-colors"
                    >
                      <option value="all">All Locations</option>
                      <option value="new york">New York</option>
                      <option value="los angeles">Los Angeles</option>
                      <option value="miami">Miami</option>
                      <option value="chicago">Chicago</option>
                      <option value="paris">Paris</option>
                      <option value="london">London</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="sort">Sort By</Label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-black dark:focus:border-white outline-none transition-colors"
                    >
                      <option value="featured">Featured First</option>
                      <option value="rating">Highest Rated</option>
                      <option value="experience">Most Experienced</option>
                      <option value="rate_low">Rate: Low to High</option>
                      <option value="rate_high">Rate: High to Low</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Models Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sortedModels.map((model) => (
                <Card key={model.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                  <div className="relative">
                    <img
                      src={model.profileImage}
                      alt={model.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {model.featured && (
                      <Badge className="absolute top-3 left-3 bg-yellow-500 text-white">
                        <Crown className="h-3 w-3 mr-1" />
                        Featured
                      </Badge>
                    )}
                    {model.verified && (
                      <Badge className="absolute top-3 right-3 bg-blue-500 text-white">
                        <Award className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                    <div className={`absolute bottom-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${
                      model.availability === 'available' 
                        ? 'bg-green-500 text-white' 
                        : model.availability === 'busy'
                        ? 'bg-orange-500 text-white'
                        : 'bg-red-500 text-white'
                    }`}>
                      {model.availability.charAt(0).toUpperCase() + model.availability.slice(1)}
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-lg">{model.name}</h3>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{model.rating}</span>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {model.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {model.age} years • {model.height}
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="h-3 w-3" />
                        {model.totalJobs} jobs completed
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-3 w-3" />
                        ${model.hourlyRate}/hour
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {model.specialties.slice(0, 3).map((specialty) => (
                        <Badge key={specialty} variant="outline" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                      {model.specialties.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{model.specialties.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="flex-1">
                            <Eye className="h-4 w-4 mr-1" />
                            View Profile
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-3">
                              <Avatar className="h-12 w-12">
                                <AvatarImage src={model.profileImage} />
                                <AvatarFallback>{model.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="flex items-center gap-2">
                                  {model.name}
                                  {model.verified && <Award className="h-4 w-4 text-blue-500" />}
                                  {model.featured && <Crown className="h-4 w-4 text-yellow-500" />}
                                </div>
                                <div className="flex items-center gap-1 text-sm text-gray-600">
                                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                  {model.rating} • {model.totalJobs} jobs
                                </div>
                              </div>
                            </DialogTitle>
                          </DialogHeader>

                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2">
                              <h4 className="font-semibold mb-3">Portfolio</h4>
                              <div className="grid grid-cols-2 gap-3">
                                {model.portfolio.map((image) => (
                                  <div key={image.id} className="relative group">
                                    <img
                                      src={image.url}
                                      alt={image.title}
                                      className="w-full h-40 object-cover rounded-lg"
                                    />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                                      <div className="text-center text-white p-2">
                                        <div className="font-medium text-sm">{image.title}</div>
                                        {image.brand && (
                                          <div className="text-xs">{image.brand}</div>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h4 className="font-semibold mb-3">Details</h4>
                              <div className="space-y-3 text-sm">
                                <div>
                                  <span className="font-medium">Location:</span> {model.location}
                                </div>
                                <div>
                                  <span className="font-medium">Age:</span> {model.age} years
                                </div>
                                <div>
                                  <span className="font-medium">Height:</span> {model.height}
                                </div>
                                <div>
                                  <span className="font-medium">Measurements:</span> {model.measurements}
                                </div>
                                <div>
                                  <span className="font-medium">Experience:</span> {model.experience}
                                </div>
                                <div>
                                  <span className="font-medium">Rate:</span> ${model.hourlyRate}/hour
                                </div>
                                <div>
                                  <span className="font-medium">Languages:</span> {model.languages.join(', ')}
                                </div>
                              </div>

                              <Separator className="my-4" />

                              <h5 className="font-medium mb-2">Specialties</h5>
                              <div className="flex flex-wrap gap-1 mb-4">
                                {model.specialties.map((specialty) => (
                                  <Badge key={specialty} variant="outline" className="text-xs">
                                    {specialty}
                                  </Badge>
                                ))}
                              </div>

                              <h5 className="font-medium mb-2">Social Links</h5>
                              <div className="space-y-2">
                                {model.social.instagram && (
                                  <div className="flex items-center gap-2 text-sm">
                                    <Instagram className="h-4 w-4" />
                                    {model.social.instagram}
                                  </div>
                                )}
                                {model.social.portfolio && (
                                  <div className="flex items-center gap-2 text-sm">
                                    <Globe className="h-4 w-4" />
                                    {model.social.portfolio}
                                  </div>
                                )}
                              </div>

                              <Button 
                                className="w-full mt-6"
                                onClick={() => handleBookModel(model)}
                              >
                                <Send className="h-4 w-4 mr-2" />
                                Book This Model
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <Button 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleBookModel(model)}
                        disabled={model.availability === 'unavailable'}
                      >
                        <Send className="h-4 w-4 mr-1" />
                        Book
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Featured Talent Tab */}
          <TabsContent value="featured" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  Featured Models This Month
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {models.filter(m => m.featured).map((model) => (
                    <div key={model.id} className="flex gap-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                      <img
                        src={model.profileImage}
                        alt={model.name}
                        className="w-20 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{model.name}</h3>
                          <Crown className="h-4 w-4 text-yellow-500" />
                          {model.verified && <Award className="h-4 w-4 text-blue-500" />}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{model.location}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3">
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            {model.rating}
                          </span>
                          <span>{model.totalJobs} jobs</span>
                          <span>${model.hourlyRate}/hr</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {model.specialties.slice(0, 2).map((specialty) => (
                            <Badge key={specialty} variant="outline" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Button size="sm" onClick={() => handleBookModel(model)}>
                        Book Now
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Active Campaigns Tab */}
          <TabsContent value="campaigns" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Summer Fashion Campaign',
                  brand: 'Zara',
                  budget: '$50,000 - $75,000',
                  deadline: '2024-07-15',
                  location: 'Miami Beach, FL',
                  requirements: ['Swimwear', 'Beach', '18-25 years'],
                  applicants: 47,
                  status: 'active'
                },
                {
                  title: 'Luxury Watch Editorial',
                  brand: 'Rolex',
                  budget: '$100,000+',
                  deadline: '2024-07-01',
                  location: 'New York, NY',
                  requirements: ['Editorial', 'Luxury', 'Male models'],
                  applicants: 23,
                  status: 'closing_soon'
                },
                {
                  title: 'Athletic Wear Collection',
                  brand: 'Nike',
                  budget: '$25,000 - $40,000',
                  deadline: '2024-07-20',
                  location: 'Los Angeles, CA',
                  requirements: ['Fitness', 'Athletic', 'Diverse'],
                  applicants: 89,
                  status: 'active'
                }
              ].map((campaign, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{campaign.title}</CardTitle>
                      <Badge 
                        className={`${
                          campaign.status === 'closing_soon' 
                            ? 'bg-orange-500' 
                            : 'bg-green-500'
                        } text-white`}
                      >
                        {campaign.status === 'closing_soon' ? 'Closing Soon' : 'Active'}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{campaign.brand}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="h-4 w-4 text-green-500" />
                        {campaign.budget}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-blue-500" />
                        Deadline: {campaign.deadline}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-red-500" />
                        {campaign.location}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="h-4 w-4 text-purple-500" />
                        {campaign.applicants} applicants
                      </div>
                    </div>

                    <div className="mb-4">
                      <h5 className="font-medium text-sm mb-2">Requirements</h5>
                      <div className="flex flex-wrap gap-1">
                        {campaign.requirements.map((req) => (
                          <Badge key={req} variant="outline" className="text-xs">
                            {req}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full">
                      View Details & Apply
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <Users className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                  <div className="text-2xl font-bold">2,847</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Active Models</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <Briefcase className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  <div className="text-2xl font-bold">1,239</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Brand Clients</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <DollarSign className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                  <div className="text-2xl font-bold">$12.4M</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Bookings</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <TrendingUp className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                  <div className="text-2xl font-bold">94.7%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Success Rate</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Top Performing Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { category: 'High Fashion', bookings: 847, revenue: '$4.2M', growth: '+23%' },
                    { category: 'Commercial', bookings: 623, revenue: '$3.1M', growth: '+18%' },
                    { category: 'Editorial', bookings: 456, revenue: '$2.8M', growth: '+15%' },
                    { category: 'Beauty', bookings: 334, revenue: '$1.9M', growth: '+12%' }
                  ].map((cat) => (
                    <div key={cat.category} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div>
                        <div className="font-medium">{cat.category}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {cat.bookings} bookings • {cat.revenue} revenue
                        </div>
                      </div>
                      <Badge className="bg-green-500 text-white">
                        {cat.growth}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Booking Modal */}
      <Dialog open={showBookingModal} onOpenChange={setShowBookingModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              Book {selectedModel?.name}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="brand-name">Brand Name</Label>
                <Input id="brand-name" placeholder="Your brand or company" />
              </div>
              <div>
                <Label htmlFor="project-title">Project Title</Label>
                <Input id="project-title" placeholder="Campaign or shoot name" />
              </div>
            </div>

            <div>
              <Label htmlFor="description">Project Description</Label>
              <Textarea 
                id="description" 
                placeholder="Describe your project, vision, and requirements..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="location">Shoot Location</Label>
                <Input id="location" placeholder="City, State/Country" />
              </div>
              <div>
                <Label htmlFor="duration">Duration</Label>
                <select className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-black dark:focus:border-white outline-none transition-colors">
                  <option value="">Select duration</option>
                  <option value="half-day">Half Day (4 hours)</option>
                  <option value="full-day">Full Day (8 hours)</option>
                  <option value="multi-day">Multi-Day</option>
                  <option value="ongoing">Ongoing Campaign</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="budget">Budget Range</Label>
                <select className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-black dark:focus:border-white outline-none transition-colors">
                  <option value="">Select budget</option>
                  <option value="1k-5k">$1,000 - $5,000</option>
                  <option value="5k-10k">$5,000 - $10,000</option>
                  <option value="10k-25k">$10,000 - $25,000</option>
                  <option value="25k-50k">$25,000 - $50,000</option>
                  <option value="50k+">$50,000+</option>
                </select>
              </div>
              <div>
                <Label htmlFor="shoot-date">Preferred Shoot Date</Label>
                <Input id="shoot-date" type="date" />
              </div>
            </div>

            <div>
              <Label htmlFor="requirements">Special Requirements</Label>
              <Textarea 
                id="requirements" 
                placeholder="Wardrobe, styling, travel requirements, etc."
                rows={2}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowBookingModal(false)}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1"
                onClick={handleSendBookingRequest}
              >
                <Send className="h-4 w-4 mr-2" />
                Send Booking Request
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}