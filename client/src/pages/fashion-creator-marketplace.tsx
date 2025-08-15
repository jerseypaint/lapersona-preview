import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { 
  Star, 
  TrendingUp, 
  Users, 
  DollarSign,
  Camera,
  Heart,
  MessageSquare,
  Sparkles,
  Trophy,
  Target,
  Globe,
  Video,
  ShoppingBag,
  Award,
  Crown,
  Rocket,
  Eye,
  CheckCircle,
  Shield,
  Filter,
  Search,
  Calendar,
  ArrowRight,
  Clock,
  Package,
  Send,
  Gift,
  Plus
} from "lucide-react";
import { SiInstagram, SiYoutube, SiTiktok, SiFacebook } from "react-icons/si";

interface Campaign {
  id: string;
  brandName: string;
  title: string;
  description: string;
  budget: string;
  duration: string;
  platforms: string[];
  contentTypes: string[];
  requirements: {
    followers: string;
    engagement: string;
    niche: string[];
  };
  deliverables: string[];
  paymentType: 'fixed' | 'performance' | 'hybrid';
  status: 'open' | 'in-progress' | 'completed';
  applicants: number;
  spotsAvailable: number;
  deadline: string;
  tags: string[];
  verified: boolean;
}

const mockCampaigns: Campaign[] = [
  {
    id: '1',
    brandName: 'Luxury Fashion House',
    title: 'Spring Collection Launch Campaign',
    description: 'Seeking fashion influencers to showcase our new spring luxury collection through styled content and lifestyle photography.',
    budget: '$5,000 - $15,000',
    duration: '3 weeks',
    platforms: ['Instagram', 'TikTok', 'YouTube'],
    contentTypes: ['Posts', 'Stories', 'Reels', 'IGTV'],
    requirements: {
      followers: '100K+',
      engagement: '5%+',
      niche: ['Fashion', 'Lifestyle', 'Luxury']
    },
    deliverables: ['10 Instagram Posts', '20 Stories', '5 Reels', '2 IGTV Videos'],
    paymentType: 'fixed',
    status: 'open',
    applicants: 47,
    spotsAvailable: 3,
    deadline: '2024-03-15',
    tags: ['luxury', 'spring', 'fashion', 'lifestyle'],
    verified: true
  },
  {
    id: '2',
    brandName: 'Sustainable Fashion Co.',
    title: 'Eco-Friendly Apparel Campaign',
    description: 'Partner with us to promote sustainable fashion and eco-conscious lifestyle choices.',
    budget: '$2,000 - $8,000',
    duration: '4 weeks',
    platforms: ['Instagram', 'TikTok'],
    contentTypes: ['Posts', 'Stories', 'Reels'],
    requirements: {
      followers: '50K+',
      engagement: '4%+',
      niche: ['Sustainability', 'Fashion', 'Environment']
    },
    deliverables: ['8 Instagram Posts', '15 Stories', '6 Reels'],
    paymentType: 'performance',
    status: 'open',
    applicants: 23,
    spotsAvailable: 5,
    deadline: '2024-03-20',
    tags: ['sustainable', 'eco-friendly', 'green', 'ethical'],
    verified: true
  }
];

export default function FashionCreatorMarketplace() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const { toast } = useToast();

  // Application Modal States
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [selectedCampaignForApplication, setSelectedCampaignForApplication] = useState<Campaign | null>(null);
  const [applicationStep, setApplicationStep] = useState(1);
  const [applicationData, setApplicationData] = useState({
    // Step 1: Creator Profile
    creatorName: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    bio: '',
    experience: '',
    // Step 2: Platform Analytics
    platforms: {
      instagram: { username: '', followers: '', engagement: '', averageLikes: '', averageComments: '' },
      tiktok: { username: '', followers: '', engagement: '', averageViews: '', averageLikes: '' },
      youtube: { username: '', followers: '', engagement: '', averageViews: '', subscribers: '' },
      twitter: { username: '', followers: '', engagement: '', averageRetweets: '', averageLikes: '' }
    },
    // Step 3: Content Portfolio
    portfolioLinks: [] as string[],
    contentExamples: [] as { type: string; url: string; description: string; metrics: string }[],
    brandCollaborations: [] as { brand: string; campaign: string; results: string; date: string }[],
    contentStyle: [] as string[],
    nicheExpertise: [] as string[],
    // Step 4: Campaign Proposal
    proposalTitle: '',
    proposalDescription: '',
    contentStrategy: '',
    deliverables: [] as { type: string; quantity: number; timeline: string; description: string }[],
    timeline: {
      startDate: '',
      endDate: '',
      milestones: [] as { date: string; deliverable: string; description: string }[]
    },
    budget: {
      totalAsk: '',
      breakdown: [] as { item: string; cost: string; description: string }[],
      paymentTerms: ''
    },
    additionalServices: [] as string[],
    mediaKit: null as File | null,
    references: [] as { name: string; company: string; email: string; relationship: string }[]
  });

  const handleApply = (campaignId: string) => {
    const campaign = mockCampaigns.find(c => c.id === campaignId);
    if (campaign) {
      setSelectedCampaignForApplication(campaign);
      setIsApplicationModalOpen(true);
      setApplicationStep(1);
    }
  };

  const filteredCampaigns = mockCampaigns.filter(campaign => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         campaign.brandName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         campaign.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFilter = selectedFilter === 'all' || 
                         (selectedFilter === 'verified' && campaign.verified) ||
                         (selectedFilter === 'high-paying' && parseInt(campaign.budget.split(' - ')[1].replace(/[^0-9]/g, '')) > 10000);
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black mb-4">Fashion Creator Marketplace</h1>
          <p className="text-gray-600 text-lg">Connect with top fashion brands and monetize your creativity</p>
        </div>

        {/* Filters and Search */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search campaigns, brands, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select value={selectedFilter} onValueChange={setSelectedFilter}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Filter campaigns" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Campaigns</SelectItem>
              <SelectItem value="verified">Verified Only</SelectItem>
              <SelectItem value="high-paying">High Paying</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="campaigns" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="campaigns">Available Campaigns</TabsTrigger>
            <TabsTrigger value="applications">My Applications</TabsTrigger>
            <TabsTrigger value="earnings">Earnings</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="campaigns">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCampaigns.map((campaign) => (
                <Card key={campaign.id} className="border border-gray-200 hover:border-gray-400 transition-colors">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2 text-black">{campaign.title}</CardTitle>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary" className="text-xs">{campaign.brandName}</Badge>
                          {campaign.verified && <CheckCircle className="h-4 w-4 text-green-500" />}
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-sm line-clamp-3">
                      {campaign.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Budget:</span>
                        <p className="font-semibold text-green-600">{campaign.budget}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Duration:</span>
                        <p className="font-semibold">{campaign.duration}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {campaign.platforms.map((platform) => (
                        <Badge key={platform} variant="outline" className="text-xs">
                          {platform}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{campaign.applicants} applicants</span>
                      <span>{campaign.spotsAvailable} spots left</span>
                    </div>

                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="flex-1" onClick={() => setSelectedCampaign(campaign)}>
                            <Eye className="h-4 w-4 mr-1" />
                            View Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>{selectedCampaign?.title}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <p>{selectedCampaign?.description}</p>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <h4 className="font-semibold mb-2">Requirements</h4>
                                <ul className="text-sm space-y-1">
                                  <li>Followers: {selectedCampaign?.requirements.followers}</li>
                                  <li>Engagement: {selectedCampaign?.requirements.engagement}</li>
                                  <li>Niche: {selectedCampaign?.requirements.niche.join(', ')}</li>
                                </ul>
                              </div>
                              <div>
                                <h4 className="font-semibold mb-2">Deliverables</h4>
                                <ul className="text-sm space-y-1">
                                  {selectedCampaign?.deliverables.map((item, index) => (
                                    <li key={index}>• {item}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button size="sm" className="flex-1 bg-black text-white" onClick={() => handleApply(campaign.id)}>
                        <Send className="h-4 w-4 mr-1" />
                        Apply Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="applications">
            <Card className="border border-gray-300">
              <CardHeader>
                <CardTitle className="text-black">My Applications</CardTitle>
                <CardDescription>Track your campaign applications and their status</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500 text-center py-8">No applications yet. Apply to campaigns to see them here!</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="earnings">
            <Card className="border border-gray-300">
              <CardHeader>
                <CardTitle className="text-black">Earnings Overview</CardTitle>
                <CardDescription>Track your creator earnings and payments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Complete campaigns to start earning!</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile">
            <Card className="border border-gray-300">
              <CardHeader>
                <CardTitle className="text-black">Creator Profile</CardTitle>
                <CardDescription>Manage your creator profile and portfolio</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Display Name</label>
                    <Input placeholder="Your creator name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Bio</label>
                    <textarea 
                      className="w-full p-3 border rounded-md min-h-[100px]"
                      placeholder="Tell brands about yourself..."
                    />
                  </div>
                  <Button className="bg-black text-white">
                    Update Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Comprehensive Application Modal */}
        <Dialog open={isApplicationModalOpen} onOpenChange={() => setIsApplicationModalOpen(false)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
                <Send className="h-6 w-6" />
                Apply to Campaign: {selectedCampaignForApplication?.title}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Progress Steps */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    applicationStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    1
                  </div>
                  <span className={`text-sm ${applicationStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Creator Profile
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${applicationStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    applicationStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    2
                  </div>
                  <span className={`text-sm ${applicationStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Platform Analytics
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${applicationStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    applicationStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    3
                  </div>
                  <span className={`text-sm ${applicationStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Content Portfolio
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${applicationStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    applicationStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    4
                  </div>
                  <span className={`text-sm ${applicationStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Campaign Proposal
                  </span>
                </div>
              </div>

              {/* Campaign Overview Banner */}
              <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-blue-500">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-black">{selectedCampaignForApplication?.brandName}</h4>
                    <p className="text-sm text-gray-600">{selectedCampaignForApplication?.budget} • {selectedCampaignForApplication?.duration} • {selectedCampaignForApplication?.applicants} applicants</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-blue-100 text-blue-800">Premium Campaign</Badge>
                    {selectedCampaignForApplication?.verified && (
                      <Badge variant="outline" className="border-green-300 text-green-600">
                        <Shield className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Step 1: Creator Profile */}
              {applicationStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Creator Profile Information</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Basic Information</h4>
                      
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Creator Name*</label>
                        <Input
                          value={applicationData.creatorName}
                          onChange={(e) => setApplicationData(prev => ({ ...prev, creatorName: e.target.value }))}
                          placeholder="Your professional creator name"
                          className="border-gray-300"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Email Address*</label>
                        <Input
                          type="email"
                          value={applicationData.email}
                          onChange={(e) => setApplicationData(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="your@email.com"
                          className="border-gray-300"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Phone Number</label>
                        <Input
                          value={applicationData.phone}
                          onChange={(e) => setApplicationData(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="+1 (555) 123-4567"
                          className="border-gray-300"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Location</label>
                        <Input
                          value={applicationData.location}
                          onChange={(e) => setApplicationData(prev => ({ ...prev, location: e.target.value }))}
                          placeholder="City, State/Country"
                          className="border-gray-300"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Website/Portfolio URL</label>
                        <Input
                          value={applicationData.website}
                          onChange={(e) => setApplicationData(prev => ({ ...prev, website: e.target.value }))}
                          placeholder="https://yourwebsite.com"
                          className="border-gray-300"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Professional Background</h4>
                      
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Creator Bio*</label>
                        <textarea
                          value={applicationData.bio}
                          onChange={(e) => setApplicationData(prev => ({ ...prev, bio: e.target.value }))}
                          placeholder="Tell brands about yourself, your style, and what makes you unique..."
                          className="w-full p-3 border border-gray-300 rounded-md min-h-[120px] text-black"
                          rows={5}
                        />
                        <p className="text-xs text-gray-500 mt-1">Minimum 100 characters</p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Content Creation Experience*</label>
                        <Select
                          value={applicationData.experience}
                          onValueChange={(value) => setApplicationData(prev => ({ ...prev, experience: value }))}
                        >
                          <SelectTrigger className="border-gray-300">
                            <SelectValue placeholder="Select your experience level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="beginner">Beginner (0-1 years)</SelectItem>
                            <SelectItem value="intermediate">Intermediate (1-3 years)</SelectItem>
                            <SelectItem value="experienced">Experienced (3-5 years)</SelectItem>
                            <SelectItem value="expert">Expert (5+ years)</SelectItem>
                            <SelectItem value="professional">Professional Creator (Full-time)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h5 className="font-medium text-blue-800 mb-2">💡 Profile Tips</h5>
                        <div className="space-y-1 text-sm text-blue-700">
                          <div>• Use a professional tone that reflects your brand</div>
                          <div>• Highlight your unique content style and aesthetic</div>
                          <div>• Mention relevant brand collaborations or achievements</div>
                          <div>• Include your content creation specialties and niches</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Profile Completeness */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Profile Completeness</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Basic Information</span>
                        <span className="font-medium text-green-600">
                          {[applicationData.creatorName, applicationData.email].filter(Boolean).length}/2 Complete
                        </span>
                      </div>
                      <Progress 
                        value={([applicationData.creatorName, applicationData.email].filter(Boolean).length / 2) * 100} 
                        className="h-2"
                      />
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Professional Details</span>
                        <span className="font-medium text-blue-600">
                          {[applicationData.bio, applicationData.experience].filter(Boolean).length}/2 Complete
                        </span>
                      </div>
                      <Progress 
                        value={([applicationData.bio, applicationData.experience].filter(Boolean).length / 2) * 100} 
                        className="h-2"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Platform Analytics */}
              {applicationStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Platform Analytics & Social Media</h3>
                  
                  <div className="grid gap-6">
                    {/* Instagram Analytics */}
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <SiInstagram className="h-6 w-6 text-pink-600" />
                        <h4 className="font-semibold text-black">Instagram Analytics</h4>
                        <Badge variant="outline" className="border-pink-300 text-pink-600">Required</Badge>
                      </div>
                      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Username*</label>
                          <Input
                            value={applicationData.platforms.instagram.username}
                            onChange={(e) => setApplicationData(prev => ({
                              ...prev,
                              platforms: { ...prev.platforms, instagram: { ...prev.platforms.instagram, username: e.target.value }}
                            }))}
                            placeholder="@username"
                            className="border-gray-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Followers*</label>
                          <Input
                            value={applicationData.platforms.instagram.followers}
                            onChange={(e) => setApplicationData(prev => ({
                              ...prev,
                              platforms: { ...prev.platforms, instagram: { ...prev.platforms.instagram, followers: e.target.value }}
                            }))}
                            placeholder="100K"
                            className="border-gray-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Engagement Rate*</label>
                          <Input
                            value={applicationData.platforms.instagram.engagement}
                            onChange={(e) => setApplicationData(prev => ({
                              ...prev,
                              platforms: { ...prev.platforms, instagram: { ...prev.platforms.instagram, engagement: e.target.value }}
                            }))}
                            placeholder="5.2%"
                            className="border-gray-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Avg. Likes</label>
                          <Input
                            value={applicationData.platforms.instagram.averageLikes}
                            onChange={(e) => setApplicationData(prev => ({
                              ...prev,
                              platforms: { ...prev.platforms, instagram: { ...prev.platforms.instagram, averageLikes: e.target.value }}
                            }))}
                            placeholder="5,200"
                            className="border-gray-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Avg. Comments</label>
                          <Input
                            value={applicationData.platforms.instagram.averageComments}
                            onChange={(e) => setApplicationData(prev => ({
                              ...prev,
                              platforms: { ...prev.platforms, instagram: { ...prev.platforms.instagram, averageComments: e.target.value }}
                            }))}
                            placeholder="250"
                            className="border-gray-300"
                          />
                        </div>
                      </div>
                    </div>

                    {/* TikTok Analytics */}
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <SiTiktok className="h-6 w-6 text-black" />
                        <h4 className="font-semibold text-black">TikTok Analytics</h4>
                        <Badge variant="outline" className="border-gray-300 text-gray-600">Optional</Badge>
                      </div>
                      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Username</label>
                          <Input
                            value={applicationData.platforms.tiktok.username}
                            onChange={(e) => setApplicationData(prev => ({
                              ...prev,
                              platforms: { ...prev.platforms, tiktok: { ...prev.platforms.tiktok, username: e.target.value }}
                            }))}
                            placeholder="@username"
                            className="border-gray-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Followers</label>
                          <Input
                            value={applicationData.platforms.tiktok.followers}
                            onChange={(e) => setApplicationData(prev => ({
                              ...prev,
                              platforms: { ...prev.platforms, tiktok: { ...prev.platforms.tiktok, followers: e.target.value }}
                            }))}
                            placeholder="50K"
                            className="border-gray-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Engagement Rate</label>
                          <Input
                            value={applicationData.platforms.tiktok.engagement}
                            onChange={(e) => setApplicationData(prev => ({
                              ...prev,
                              platforms: { ...prev.platforms, tiktok: { ...prev.platforms.tiktok, engagement: e.target.value }}
                            }))}
                            placeholder="8.5%"
                            className="border-gray-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Avg. Views</label>
                          <Input
                            value={applicationData.platforms.tiktok.averageViews}
                            onChange={(e) => setApplicationData(prev => ({
                              ...prev,
                              platforms: { ...prev.platforms, tiktok: { ...prev.platforms.tiktok, averageViews: e.target.value }}
                            }))}
                            placeholder="25K"
                            className="border-gray-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Avg. Likes</label>
                          <Input
                            value={applicationData.platforms.tiktok.averageLikes}
                            onChange={(e) => setApplicationData(prev => ({
                              ...prev,
                              platforms: { ...prev.platforms, tiktok: { ...prev.platforms.tiktok, averageLikes: e.target.value }}
                            }))}
                            placeholder="2,100"
                            className="border-gray-300"
                          />
                        </div>
                      </div>
                    </div>

                    {/* YouTube Analytics */}
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <SiYoutube className="h-6 w-6 text-red-600" />
                        <h4 className="font-semibold text-black">YouTube Analytics</h4>
                        <Badge variant="outline" className="border-gray-300 text-gray-600">Optional</Badge>
                      </div>
                      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Channel Name</label>
                          <Input
                            value={applicationData.platforms.youtube.username}
                            onChange={(e) => setApplicationData(prev => ({
                              ...prev,
                              platforms: { ...prev.platforms, youtube: { ...prev.platforms.youtube, username: e.target.value }}
                            }))}
                            placeholder="Channel Name"
                            className="border-gray-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Subscribers</label>
                          <Input
                            value={applicationData.platforms.youtube.subscribers}
                            onChange={(e) => setApplicationData(prev => ({
                              ...prev,
                              platforms: { ...prev.platforms, youtube: { ...prev.platforms.youtube, subscribers: e.target.value }}
                            }))}
                            placeholder="10K"
                            className="border-gray-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Engagement Rate</label>
                          <Input
                            value={applicationData.platforms.youtube.engagement}
                            onChange={(e) => setApplicationData(prev => ({
                              ...prev,
                              platforms: { ...prev.platforms, youtube: { ...prev.platforms.youtube, engagement: e.target.value }}
                            }))}
                            placeholder="4.2%"
                            className="border-gray-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Avg. Views</label>
                          <Input
                            value={applicationData.platforms.youtube.averageViews}
                            onChange={(e) => setApplicationData(prev => ({
                              ...prev,
                              platforms: { ...prev.platforms, youtube: { ...prev.platforms.youtube, averageViews: e.target.value }}
                            }))}
                            placeholder="5K"
                            className="border-gray-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Total Videos</label>
                          <Input
                            value={applicationData.platforms.youtube.followers}
                            onChange={(e) => setApplicationData(prev => ({
                              ...prev,
                              platforms: { ...prev.platforms, youtube: { ...prev.platforms.youtube, followers: e.target.value }}
                            }))}
                            placeholder="150"
                            className="border-gray-300"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Analytics Summary */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Analytics Summary</h4>
                    <div className="grid md:grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-black">
                          {applicationData.platforms.instagram.followers || 'N/A'}
                        </div>
                        <div className="text-sm text-gray-600">Instagram Followers</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-600">
                          {applicationData.platforms.instagram.engagement || 'N/A'}
                        </div>
                        <div className="text-sm text-gray-600">Engagement Rate</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600">
                          {[applicationData.platforms.instagram.username, applicationData.platforms.tiktok.username, applicationData.platforms.youtube.username].filter(Boolean).length}
                        </div>
                        <div className="text-sm text-gray-600">Active Platforms</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Content Portfolio */}
              {applicationStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Content Portfolio & Experience</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Portfolio Links</h4>
                      
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Portfolio URLs</label>
                        <div className="space-y-2">
                          {applicationData.portfolioLinks.map((link, index) => (
                            <div key={index} className="flex gap-2">
                              <Input
                                value={link}
                                onChange={(e) => {
                                  const newLinks = [...applicationData.portfolioLinks];
                                  newLinks[index] = e.target.value;
                                  setApplicationData(prev => ({ ...prev, portfolioLinks: newLinks }));
                                }}
                                placeholder="https://..."
                                className="border-gray-300"
                              />
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  const newLinks = applicationData.portfolioLinks.filter((_, i) => i !== index);
                                  setApplicationData(prev => ({ ...prev, portfolioLinks: newLinks }));
                                }}
                              >
                                Remove
                              </Button>
                            </div>
                          ))}
                          <Button
                            variant="outline"
                            onClick={() => setApplicationData(prev => ({ ...prev, portfolioLinks: [...prev.portfolioLinks, ''] }))}
                            className="w-full"
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Add Portfolio Link
                          </Button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Content Style Tags</label>
                        <div className="flex flex-wrap gap-2 mb-2">
                          {['Minimalist', 'Colorful', 'Dark & Moody', 'Bright & Airy', 'Vintage', 'Modern', 'Bohemian', 'Luxurious', 'Casual', 'Editorial'].map((style) => (
                            <button
                              key={style}
                              onClick={() => {
                                const isSelected = applicationData.contentStyle.includes(style);
                                if (isSelected) {
                                  setApplicationData(prev => ({
                                    ...prev,
                                    contentStyle: prev.contentStyle.filter(s => s !== style)
                                  }));
                                } else {
                                  setApplicationData(prev => ({
                                    ...prev,
                                    contentStyle: [...prev.contentStyle, style]
                                  }));
                                }
                              }}
                              className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                                applicationData.contentStyle.includes(style)
                                  ? 'bg-black text-white border-black'
                                  : 'bg-white text-gray-700 border-gray-300 hover:border-black'
                              }`}
                            >
                              {style}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Niche Expertise</label>
                        <div className="flex flex-wrap gap-2 mb-2">
                          {['Fashion', 'Beauty', 'Lifestyle', 'Travel', 'Fitness', 'Food', 'Tech', 'Home Decor', 'Parenting', 'Business'].map((niche) => (
                            <button
                              key={niche}
                              onClick={() => {
                                const isSelected = applicationData.nicheExpertise.includes(niche);
                                if (isSelected) {
                                  setApplicationData(prev => ({
                                    ...prev,
                                    nicheExpertise: prev.nicheExpertise.filter(n => n !== niche)
                                  }));
                                } else {
                                  setApplicationData(prev => ({
                                    ...prev,
                                    nicheExpertise: [...prev.nicheExpertise, niche]
                                  }));
                                }
                              }}
                              className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                                applicationData.nicheExpertise.includes(niche)
                                  ? 'bg-blue-600 text-white border-blue-600'
                                  : 'bg-white text-gray-700 border-gray-300 hover:border-blue-600'
                              }`}
                            >
                              {niche}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Brand Collaborations</h4>
                      
                      <div className="space-y-3">
                        {applicationData.brandCollaborations.map((collab, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded border border-gray-200">
                            <div className="grid grid-cols-2 gap-2 mb-2">
                              <Input
                                value={collab.brand}
                                onChange={(e) => {
                                  const newCollabs = [...applicationData.brandCollaborations];
                                  newCollabs[index] = { ...newCollabs[index], brand: e.target.value };
                                  setApplicationData(prev => ({ ...prev, brandCollaborations: newCollabs }));
                                }}
                                placeholder="Brand Name"
                                className="border-gray-300 text-sm"
                              />
                              <Input
                                value={collab.date}
                                onChange={(e) => {
                                  const newCollabs = [...applicationData.brandCollaborations];
                                  newCollabs[index] = { ...newCollabs[index], date: e.target.value };
                                  setApplicationData(prev => ({ ...prev, brandCollaborations: newCollabs }));
                                }}
                                placeholder="Date"
                                className="border-gray-300 text-sm"
                              />
                            </div>
                            <Input
                              value={collab.campaign}
                              onChange={(e) => {
                                const newCollabs = [...applicationData.brandCollaborations];
                                newCollabs[index] = { ...newCollabs[index], campaign: e.target.value };
                                setApplicationData(prev => ({ ...prev, brandCollaborations: newCollabs }));
                              }}
                              placeholder="Campaign Description"
                              className="border-gray-300 text-sm mb-2"
                            />
                            <div className="flex gap-2">
                              <Input
                                value={collab.results}
                                onChange={(e) => {
                                  const newCollabs = [...applicationData.brandCollaborations];
                                  newCollabs[index] = { ...newCollabs[index], results: e.target.value };
                                  setApplicationData(prev => ({ ...prev, brandCollaborations: newCollabs }));
                                }}
                                placeholder="Results/Metrics"
                                className="border-gray-300 text-sm"
                              />
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  const newCollabs = applicationData.brandCollaborations.filter((_, i) => i !== index);
                                  setApplicationData(prev => ({ ...prev, brandCollaborations: newCollabs }));
                                }}
                              >
                                Remove
                              </Button>
                            </div>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          onClick={() => setApplicationData(prev => ({
                            ...prev,
                            brandCollaborations: [...prev.brandCollaborations, { brand: '', campaign: '', results: '', date: '' }]
                          }))}
                          className="w-full"
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Add Brand Collaboration
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Portfolio Preview */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-800 mb-3">Portfolio Summary</h4>
                    <div className="grid md:grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-xl font-bold text-blue-800">{applicationData.portfolioLinks.filter(Boolean).length}</div>
                        <div className="text-sm text-blue-600">Portfolio Links</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-blue-800">{applicationData.contentStyle.length}</div>
                        <div className="text-sm text-blue-600">Content Styles</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-blue-800">{applicationData.nicheExpertise.length}</div>
                        <div className="text-sm text-blue-600">Niche Areas</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-blue-800">{applicationData.brandCollaborations.filter(c => c.brand).length}</div>
                        <div className="text-sm text-blue-600">Brand Collabs</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Campaign Proposal */}
              {applicationStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Campaign Proposal & Final Details</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Proposal Overview</h4>
                      
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Proposal Title*</label>
                        <Input
                          value={applicationData.proposalTitle}
                          onChange={(e) => setApplicationData(prev => ({ ...prev, proposalTitle: e.target.value }))}
                          placeholder="Creative title for your proposal"
                          className="border-gray-300"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Content Strategy*</label>
                        <textarea
                          value={applicationData.contentStrategy}
                          onChange={(e) => setApplicationData(prev => ({ ...prev, contentStrategy: e.target.value }))}
                          placeholder="Describe your creative approach, content themes, and how you'll align with the brand..."
                          className="w-full p-3 border border-gray-300 rounded-md min-h-[120px] text-black"
                          rows={5}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Budget Request*</label>
                        <Input
                          value={applicationData.budget.totalAsk}
                          onChange={(e) => setApplicationData(prev => ({
                            ...prev,
                            budget: { ...prev.budget, totalAsk: e.target.value }
                          }))}
                          placeholder="$5,000"
                          className="border-gray-300"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Payment Terms</label>
                        <Select
                          value={applicationData.budget.paymentTerms}
                          onValueChange={(value) => setApplicationData(prev => ({
                            ...prev,
                            budget: { ...prev.budget, paymentTerms: value }
                          }))}
                        >
                          <SelectTrigger className="border-gray-300">
                            <SelectValue placeholder="Select payment terms" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="50-50">50% upfront, 50% on completion</SelectItem>
                            <SelectItem value="30-70">30% upfront, 70% on completion</SelectItem>
                            <SelectItem value="full-upfront">100% upfront</SelectItem>
                            <SelectItem value="on-completion">100% on completion</SelectItem>
                            <SelectItem value="milestone">Milestone-based payments</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Deliverables & Timeline</h4>
                      
                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Project Start Date</label>
                        <Input
                          type="date"
                          value={applicationData.timeline.startDate}
                          onChange={(e) => setApplicationData(prev => ({
                            ...prev,
                            timeline: { ...prev.timeline, startDate: e.target.value }
                          }))}
                          className="border-gray-300"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Project End Date</label>
                        <Input
                          type="date"
                          value={applicationData.timeline.endDate}
                          onChange={(e) => setApplicationData(prev => ({
                            ...prev,
                            timeline: { ...prev.timeline, endDate: e.target.value }
                          }))}
                          className="border-gray-300"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-black mb-2">Additional Services</label>
                        <div className="space-y-2">
                          {['Professional Photography', 'Video Editing', 'Graphic Design', 'Social Media Management', 'Content Planning', 'Analytics Reporting'].map((service) => (
                            <div key={service} className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                id={service}
                                checked={applicationData.additionalServices.includes(service)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setApplicationData(prev => ({
                                      ...prev,
                                      additionalServices: [...prev.additionalServices, service]
                                    }));
                                  } else {
                                    setApplicationData(prev => ({
                                      ...prev,
                                      additionalServices: prev.additionalServices.filter(s => s !== service)
                                    }));
                                  }
                                }}
                                className="rounded border-gray-300"
                              />
                              <label htmlFor={service} className="text-sm text-black">{service}</label>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Application Summary */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-semibold text-green-800 mb-3">🎉 Application Ready!</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-green-700">Creator Profile</span>
                          <span className="font-medium text-green-800">Complete</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-green-700">Platform Analytics</span>
                          <span className="font-medium text-green-800">
                            {[applicationData.platforms.instagram.username, applicationData.platforms.tiktok.username, applicationData.platforms.youtube.username].filter(Boolean).length} Platforms
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-green-700">Portfolio Links</span>
                          <span className="font-medium text-green-800">{applicationData.portfolioLinks.filter(Boolean).length} Links</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-green-700">Content Style</span>
                          <span className="font-medium text-green-800">{applicationData.contentStyle.length} Styles</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-green-700">Budget Request</span>
                          <span className="font-medium text-green-800">{applicationData.budget.totalAsk || 'Not specified'}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-green-700">Additional Services</span>
                          <span className="font-medium text-green-800">{applicationData.additionalServices.length} Services</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Final Checklist */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Final Checklist</h4>
                    <div className="space-y-2">
                      {[
                        { item: 'Creator profile completed', checked: applicationData.creatorName && applicationData.email && applicationData.bio },
                        { item: 'Instagram analytics provided', checked: applicationData.platforms.instagram.username && applicationData.platforms.instagram.followers },
                        { item: 'Portfolio links added', checked: applicationData.portfolioLinks.filter(Boolean).length > 0 },
                        { item: 'Content strategy described', checked: applicationData.contentStrategy },
                        { item: 'Budget request specified', checked: applicationData.budget.totalAsk }
                      ].map((check, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className={`h-4 w-4 ${check.checked ? 'text-green-600' : 'text-gray-400'}`} />
                          <span className={`text-sm ${check.checked ? 'text-green-800' : 'text-gray-600'}`}>
                            {check.item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                <div className="flex items-center gap-2">
                  {applicationStep > 1 && (
                    <Button 
                      variant="outline" 
                      onClick={() => setApplicationStep(applicationStep - 1)}
                      className="border-gray-300"
                    >
                      <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                      Previous
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {applicationStep === 4 && (
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Ready to submit application</div>
                      <div className="text-xl font-bold text-black">{selectedCampaignForApplication?.brandName}</div>
                    </div>
                  )}
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      if (applicationStep < 4) {
                        setApplicationStep(applicationStep + 1);
                      } else {
                        // Submit application
                        toast({
                          title: "Application Submitted Successfully!",
                          description: `Your application to ${selectedCampaignForApplication?.brandName} has been sent. You'll hear back within 24-48 hours.`,
                        });
                        setIsApplicationModalOpen(false);
                        setApplicationStep(1);
                        // Reset form data
                        setApplicationData({
                          creatorName: '', email: '', phone: '', location: '', website: '', bio: '', experience: '',
                          platforms: {
                            instagram: { username: '', followers: '', engagement: '', averageLikes: '', averageComments: '' },
                            tiktok: { username: '', followers: '', engagement: '', averageViews: '', averageLikes: '' },
                            youtube: { username: '', followers: '', engagement: '', averageViews: '', subscribers: '' },
                            twitter: { username: '', followers: '', engagement: '', averageRetweets: '', averageLikes: '' }
                          },
                          portfolioLinks: [], contentExamples: [], brandCollaborations: [], contentStyle: [], nicheExpertise: [],
                          proposalTitle: '', proposalDescription: '', contentStrategy: '', deliverables: [],
                          timeline: { startDate: '', endDate: '', milestones: [] },
                          budget: { totalAsk: '', breakdown: [], paymentTerms: '' },
                          additionalServices: [], mediaKit: null, references: []
                        });
                      }
                    }}
                  >
                    {applicationStep === 4 ? (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Submit Application
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}