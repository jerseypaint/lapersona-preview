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
import Header from "@/components/header";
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
    contentTypes: ['Posts', 'Stories', 'Reels', 'Videos'],
    requirements: {
      followers: '50K+',
      engagement: '3%+',
      niche: ['Fashion', 'Lifestyle', 'Luxury']
    },
    deliverables: ['10 Instagram Posts', '5 Reels', '20 Stories', '2 YouTube Videos'],
    paymentType: 'fixed',
    status: 'open',
    applicants: 47,
    spotsAvailable: 8,
    deadline: '2024-02-15',
    tags: ['Fashion', 'Luxury', 'Spring', 'Collection'],
    verified: true
  }
];

export default function FashionCreatorMarketplace() {
  const [activeTab, setActiveTab] = useState("campaigns");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const { toast } = useToast();

  const handleSubmitApplication = () => {
    toast({
      title: "Application Submitted",
      description: "Your campaign application has been submitted successfully!",
    });
    setSelectedCampaign(null);
  };

  const filteredCampaigns = mockCampaigns.filter(campaign =>
    campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campaign.brandName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campaign.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black mb-4">Creator Marketplace</h1>
          <p className="text-gray-600 text-lg">Connect with brands and monetize your creative talent</p>
        </div>

        {/* Search & Filters */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search campaigns, brands, or categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 border-gray-300"
            />
          </div>
          <Button variant="outline" className="border-black text-black">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="campaigns" className="text-black">Active Campaigns</TabsTrigger>
            <TabsTrigger value="applications" className="text-black">My Applications</TabsTrigger>
            <TabsTrigger value="earnings" className="text-black">Earnings</TabsTrigger>
            <TabsTrigger value="profile" className="text-black">Creator Profile</TabsTrigger>
          </TabsList>

          {/* Active Campaigns Tab */}
          <TabsContent value="campaigns" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCampaigns.map((campaign) => (
                <Card key={campaign.id} className="border border-gray-300 hover:border-black transition-colors">
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            {campaign.brandName.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-black">{campaign.brandName}</p>
                          {campaign.verified && (
                            <div className="flex items-center gap-1">
                              <CheckCircle className="h-3 w-3 text-blue-600" />
                              <span className="text-xs text-blue-600">Verified</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {campaign.status}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg text-black leading-tight">
                      {campaign.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-gray-600">
                      {campaign.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Campaign Details */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Budget:</span>
                        <span className="font-semibold text-black">{campaign.budget}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Duration:</span>
                        <span className="font-semibold text-black">{campaign.duration}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Spots Available:</span>
                        <span className="font-semibold text-black">
                          {campaign.spotsAvailable} / {campaign.applicants + campaign.spotsAvailable}
                        </span>
                      </div>
                    </div>

                    {/* Platforms */}
                    <div className="flex flex-wrap gap-2">
                      {campaign.platforms.map((platform) => (
                        <Badge key={platform} variant="outline" className="text-xs border-gray-300">
                          {platform === "Instagram" && <SiInstagram className="h-3 w-3 mr-1 text-pink-400" />}
                          {platform === "TikTok" && <SiTiktok className="h-3 w-3 mr-1 text-black" />}
                          {platform === "YouTube" && <SiYoutube className="h-3 w-3 mr-1 text-red-400" />}
                          {platform === "Facebook" && <SiFacebook className="h-3 w-3 mr-1 text-blue-400" />}
                          {platform}
                        </Badge>
                      ))}
                    </div>

                    {/* Apply Button */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          className="w-full bg-black text-white hover:bg-gray-800"
                          onClick={() => setSelectedCampaign(campaign)}
                        >
                          <Send className="h-4 w-4 mr-2" />
                          Apply Now
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Apply to Campaign</DialogTitle>
                        </DialogHeader>
                        {selectedCampaign && (
                          <div className="space-y-6">
                            <div>
                              <h3 className="font-semibold mb-2">{selectedCampaign.title}</h3>
                              <p className="text-sm text-gray-600">{selectedCampaign.description}</p>
                            </div>
                            
                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-medium mb-2">Why are you perfect for this campaign?</label>
                                <textarea 
                                  className="w-full p-3 border rounded-md min-h-[100px]"
                                  placeholder="Describe your experience and why you'd be great for this campaign..."
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-medium mb-2">Portfolio Links</label>
                                <Input placeholder="Add links to your best work..." />
                              </div>

                              <div className="flex gap-3 justify-end">
                                <Button variant="outline">Cancel</Button>
                                <Button onClick={handleSubmitApplication} className="bg-black text-white">
                                  <Send className="h-4 w-4 mr-2" />
                                  Submit Application
                                </Button>
                              </div>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Other Tabs - Simplified for now */}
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