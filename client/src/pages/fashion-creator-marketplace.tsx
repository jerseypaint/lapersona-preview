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

  const handleApply = (campaignId: string) => {
    toast({
      title: "Application Submitted!",
      description: "Your application has been sent to the brand. You'll hear back within 24-48 hours.",
    });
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
      </div>
    </div>
  );
}