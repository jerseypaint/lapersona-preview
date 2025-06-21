import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { Search, Star, Users, TrendingUp, DollarSign, Gift, Eye, Heart, MessageCircle, Share } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';

interface Campaign {
  id: number;
  brandName: string;
  title: string;
  description: string;
  category: string;
  budget: number;
  deliverables: string[];
  timeline: string;
  compensationType: 'money' | 'products' | 'hybrid';
  requiredFollowers: number;
  audienceDemo: string;
  status: 'open' | 'in_progress' | 'completed';
  applications: number;
  createdAt: string;
}

interface Influencer {
  id: number;
  username: string;
  displayName: string;
  followers: number;
  engagementRate: number;
  niche: string[];
  demographics: {
    age: string;
    gender: string;
    location: string[];
  };
  rates: {
    post: number;
    story: number;
    reel: number;
    ugc: number;
  };
  portfolio: string[];
  verified: boolean;
  rating: number;
  completedCampaigns: number;
}

interface Application {
  id: number;
  campaignId: number;
  influencerId: number;
  proposal: string;
  requestedCompensation: number;
  timeline: string;
  portfolio: string[];
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export default function BrandCreatorMarketplace() {
  const [activeTab, setActiveTab] = useState('campaigns');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    budget: [0, 100000],
    followers: [0, 10000000],
    compensationType: '',
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Mock data - replace with actual API calls
  const campaigns: Campaign[] = [
    {
      id: 1,
      brandName: "LuxeFashion Co",
      title: "Summer Collection Launch Campaign",
      description: "Looking for fashion influencers to showcase our new summer collection. Need authentic styling content with outfit posts and stories.",
      category: "Fashion",
      budget: 5000,
      deliverables: ["3 Instagram Posts", "5 Stories", "1 Reel"],
      timeline: "2 weeks",
      compensationType: "hybrid",
      requiredFollowers: 50000,
      audienceDemo: "18-35, Fashion enthusiasts",
      status: "open",
      applications: 23,
      createdAt: "2024-01-15"
    },
    {
      id: 2,
      brandName: "EcoStyle Brand",
      title: "Sustainable Fashion Awareness",
      description: "Partner with eco-conscious creators to promote sustainable fashion practices and our new eco-friendly line.",
      category: "Sustainability",
      budget: 3000,
      deliverables: ["2 Instagram Posts", "3 Stories", "Educational Content"],
      timeline: "3 weeks",
      compensationType: "money",
      requiredFollowers: 25000,
      audienceDemo: "25-45, Eco-conscious consumers",
      status: "open",
      applications: 15,
      createdAt: "2024-01-20"
    }
  ];

  const influencers: Influencer[] = [
    {
      id: 1,
      username: "@styleinfluencer",
      displayName: "Sarah Chen",
      followers: 125000,
      engagementRate: 4.2,
      niche: ["Fashion", "Lifestyle", "Beauty"],
      demographics: {
        age: "25-34",
        gender: "Female",
        location: ["US", "Canada"]
      },
      rates: {
        post: 1200,
        story: 300,
        reel: 800,
        ugc: 500
      },
      portfolio: ["fashion-post-1.jpg", "lifestyle-content.jpg"],
      verified: true,
      rating: 4.8,
      completedCampaigns: 47
    }
  ];

  const CampaignCard = ({ campaign }: { campaign: Campaign }) => (
    <Card className="border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg text-black dark:text-white">{campaign.title}</CardTitle>
            <p className="text-sm text-gray-600 dark:text-gray-400">{campaign.brandName}</p>
          </div>
          <Badge variant={campaign.status === 'open' ? 'default' : 'secondary'} className="bg-black text-white dark:bg-white dark:text-black">
            {campaign.status.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-700 dark:text-gray-300">{campaign.description}</p>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium text-black dark:text-white">Budget:</span>
            <p className="text-gray-600 dark:text-gray-400">${campaign.budget.toLocaleString()}</p>
          </div>
          <div>
            <span className="font-medium text-black dark:text-white">Timeline:</span>
            <p className="text-gray-600 dark:text-gray-400">{campaign.timeline}</p>
          </div>
          <div>
            <span className="font-medium text-black dark:text-white">Min Followers:</span>
            <p className="text-gray-600 dark:text-gray-400">{campaign.requiredFollowers.toLocaleString()}</p>
          </div>
          <div>
            <span className="font-medium text-black dark:text-white">Compensation:</span>
            <p className="text-gray-600 dark:text-gray-400 capitalize">{campaign.compensationType}</p>
          </div>
        </div>

        <div>
          <span className="font-medium text-black dark:text-white">Deliverables:</span>
          <div className="flex flex-wrap gap-2 mt-2">
            {campaign.deliverables.map((item, index) => (
              <Badge key={index} variant="outline" className="border-gray-300 dark:border-gray-600">
                {item}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center pt-4">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Users size={16} />
            <span>{campaign.applications} applications</span>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200">
                Apply Now
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md bg-white dark:bg-black border border-gray-200 dark:border-gray-800">
              <DialogHeader>
                <DialogTitle className="text-black dark:text-white">Apply for Campaign</DialogTitle>
              </DialogHeader>
              <ApplicationForm campaignId={campaign.id} />
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );

  const InfluencerCard = ({ influencer }: { influencer: Influencer }) => (
    <Card className="border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg text-black dark:text-white">{influencer.displayName}</CardTitle>
            <p className="text-sm text-gray-600 dark:text-gray-400">{influencer.username}</p>
          </div>
          <div className="flex items-center gap-2">
            {influencer.verified && <Badge className="bg-black text-white dark:bg-white dark:text-black">Verified</Badge>}
            <div className="flex items-center gap-1">
              <Star size={14} className="fill-yellow-400 text-yellow-400" />
              <span className="text-sm text-black dark:text-white">{influencer.rating}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium text-black dark:text-white">Followers:</span>
            <p className="text-gray-600 dark:text-gray-400">{influencer.followers.toLocaleString()}</p>
          </div>
          <div>
            <span className="font-medium text-black dark:text-white">Engagement:</span>
            <p className="text-gray-600 dark:text-gray-400">{influencer.engagementRate}%</p>
          </div>
          <div>
            <span className="font-medium text-black dark:text-white">Campaigns:</span>
            <p className="text-gray-600 dark:text-gray-400">{influencer.completedCampaigns}</p>
          </div>
          <div>
            <span className="font-medium text-black dark:text-white">Post Rate:</span>
            <p className="text-gray-600 dark:text-gray-400">${influencer.rates.post}</p>
          </div>
        </div>

        <div>
          <span className="font-medium text-black dark:text-white">Niches:</span>
          <div className="flex flex-wrap gap-2 mt-2">
            {influencer.niche.map((item, index) => (
              <Badge key={index} variant="outline" className="border-gray-300 dark:border-gray-600">
                {item}
              </Badge>
            ))}
          </div>
        </div>

        <Button className="w-full bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200">
          View Profile & Invite
        </Button>
      </CardContent>
    </Card>
  );

  const ApplicationForm = ({ campaignId }: { campaignId: number }) => {
    const [proposal, setProposal] = useState('');
    const [compensation, setCompensation] = useState('');
    const [timeline, setTimeline] = useState('');

    const submitApplication = () => {
      toast({
        title: "Application Submitted",
        description: "Your application has been sent to the brand for review.",
      });
    };

    return (
      <div className="space-y-4">
        <div>
          <Label className="text-black dark:text-white">Proposal</Label>
          <Textarea
            placeholder="Describe your creative approach for this campaign..."
            value={proposal}
            onChange={(e) => setProposal(e.target.value)}
            className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
          />
        </div>
        <div>
          <Label className="text-black dark:text-white">Requested Compensation ($)</Label>
          <Input
            type="number"
            placeholder="5000"
            value={compensation}
            onChange={(e) => setCompensation(e.target.value)}
            className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
          />
        </div>
        <div>
          <Label className="text-black dark:text-white">Delivery Timeline</Label>
          <Input
            placeholder="2 weeks"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
          />
        </div>
        <Button onClick={submitApplication} className="w-full bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200">
          Submit Application
        </Button>
      </div>
    );
  };

  const CreateCampaignForm = () => {
    const [campaignData, setCampaignData] = useState({
      title: '',
      description: '',
      budget: 0,
      timeline: '',
      compensationType: 'hybrid',
      requiredFollowers: 10000,
      deliverables: ''
    });

    const createCampaign = () => {
      toast({
        title: "Campaign Created",
        description: "Your campaign is now live and accepting applications.",
      });
    };

    return (
      <div className="space-y-6">
        <div>
          <Label className="text-black dark:text-white">Campaign Title</Label>
          <Input
            placeholder="Summer Collection Launch"
            value={campaignData.title}
            onChange={(e) => setCampaignData({...campaignData, title: e.target.value})}
            className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
          />
        </div>
        
        <div>
          <Label className="text-black dark:text-white">Description</Label>
          <Textarea
            placeholder="Describe your campaign goals and requirements..."
            value={campaignData.description}
            onChange={(e) => setCampaignData({...campaignData, description: e.target.value})}
            className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-black dark:text-white">Budget ($)</Label>
            <Input
              type="number"
              placeholder="5000"
              value={campaignData.budget}
              onChange={(e) => setCampaignData({...campaignData, budget: parseInt(e.target.value)})}
              className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
            />
          </div>
          <div>
            <Label className="text-black dark:text-white">Timeline</Label>
            <Input
              placeholder="2 weeks"
              value={campaignData.timeline}
              onChange={(e) => setCampaignData({...campaignData, timeline: e.target.value})}
              className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
            />
          </div>
        </div>

        <div>
          <Label className="text-black dark:text-white">Compensation Type</Label>
          <Select value={campaignData.compensationType} onValueChange={(value) => setCampaignData({...campaignData, compensationType: value})}>
            <SelectTrigger className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800">
              <SelectItem value="money">Money Only</SelectItem>
              <SelectItem value="products">Products Only</SelectItem>
              <SelectItem value="hybrid">Money + Products</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-black dark:text-white">Minimum Followers: {campaignData.requiredFollowers.toLocaleString()}</Label>
          <Slider
            value={[campaignData.requiredFollowers]}
            onValueChange={(value) => setCampaignData({...campaignData, requiredFollowers: value[0]})}
            max={1000000}
            min={1000}
            step={1000}
            className="mt-2"
          />
        </div>

        <div>
          <Label className="text-black dark:text-white">Deliverables (comma-separated)</Label>
          <Input
            placeholder="3 Instagram Posts, 5 Stories, 1 Reel"
            value={campaignData.deliverables}
            onChange={(e) => setCampaignData({...campaignData, deliverables: e.target.value})}
            className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
          />
        </div>

        <Button onClick={createCampaign} className="w-full bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200">
          Create Campaign
        </Button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-4">Brand Creator Exchange</h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Connect brands with influencers for authentic advertising partnerships
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gray-100 dark:bg-gray-900">
            <TabsTrigger value="campaigns" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Active Campaigns
            </TabsTrigger>
            <TabsTrigger value="influencers" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Find Creators
            </TabsTrigger>
            <TabsTrigger value="create" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Create Campaign
            </TabsTrigger>
            <TabsTrigger value="analytics" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Performance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="campaigns" className="space-y-6">
            <div className="flex gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search campaigns..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
                />
              </div>
              <Select>
                <SelectTrigger className="w-48 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800">
                  <SelectItem value="fashion">Fashion</SelectItem>
                  <SelectItem value="beauty">Beauty</SelectItem>
                  <SelectItem value="lifestyle">Lifestyle</SelectItem>
                  <SelectItem value="sustainability">Sustainability</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {campaigns.map((campaign) => (
                <CampaignCard key={campaign.id} campaign={campaign} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="influencers" className="space-y-6">
            <div className="flex gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search influencers..."
                  className="pl-10 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
                />
              </div>
              <Select>
                <SelectTrigger className="w-48 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white">
                  <SelectValue placeholder="Niche" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800">
                  <SelectItem value="fashion">Fashion</SelectItem>
                  <SelectItem value="beauty">Beauty</SelectItem>
                  <SelectItem value="lifestyle">Lifestyle</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {influencers.map((influencer) => (
                <InfluencerCard key={influencer.id} influencer={influencer} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="create" className="space-y-6">
            <Card className="max-w-2xl mx-auto border border-gray-200 dark:border-gray-800">
              <CardHeader>
                <CardTitle className="text-black dark:text-white">Create New Campaign</CardTitle>
              </CardHeader>
              <CardContent>
                <CreateCampaignForm />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border border-gray-200 dark:border-gray-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Total Campaigns</p>
                      <p className="text-2xl font-bold text-black dark:text-white">24</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-black dark:text-white" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200 dark:border-gray-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Total Reach</p>
                      <p className="text-2xl font-bold text-black dark:text-white">2.4M</p>
                    </div>
                    <Eye className="h-8 w-8 text-black dark:text-white" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200 dark:border-gray-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Avg Engagement</p>
                      <p className="text-2xl font-bold text-black dark:text-white">4.2%</p>
                    </div>
                    <Heart className="h-8 w-8 text-black dark:text-white" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200 dark:border-gray-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">ROI</p>
                      <p className="text-2xl font-bold text-black dark:text-white">340%</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-black dark:text-white" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}