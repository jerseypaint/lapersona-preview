import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { 
  Film, 
  Upload, 
  Eye, 
  Heart, 
  Award, 
  Camera, 
  Palette, 
  Play,
  Plus,
  TrendingUp,
  Clock,
  Star,
  Briefcase,
  CheckCircle,
  AlertCircle,
  Target,
  DollarSign,
  Calendar,
  MapPin,
  Link as LinkIcon,
  Loader2,
  ArrowRight,
  BarChart3,
  Users,
  Brain,
  Sparkles,
  User,
  Trophy,
  Layers
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function CreativeDirectorPortfolio() {
  const { toast } = useToast();
  const [selectedTab, setSelectedTab] = useState('browse');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadType, setUploadType] = useState<'video' | 'design' | 'campaign'>('video');
  const [isUploading, setIsUploading] = useState(false);
  const [showSubmissionDetails, setShowSubmissionDetails] = useState(false);
  const [submissionDetailsStep, setSubmissionDetailsStep] = useState(1);
  const [selectedSubmissionForDetails, setSelectedSubmissionForDetails] = useState<any>(null);

  // Mock data for creative submissions with enhanced details
  const submissions = [
    {
      id: 1,
      title: "ETHEREAL - Luxury Fashion Campaign",
      type: "video",
      director: "Sofia Martinez",
      directorImage: "SM",
      verified: true,
      description: "A cinematic exploration of modern luxury through movement and light. This campaign concept redefines elegance for the digital age, featuring ethereal models in architectural settings with dramatic lighting and fluid movements.",
      storyboard: "Available",
      equipment: "RED Helium 8K, Phantom TMX Cameras",
      location: "Milan, Paris Studios",
      crew: 24,
      talent: "Elite International Models",
      concept: "Architectural Minimalism meets High Fashion",
      deliverables: ["30s TV Commercial", "60s Online Feature", "Photography Series", "BTS Content"],
      views: 12500,
      likes: 890,
      targetBrands: ["Chanel", "Dior", "YSL"],
      budget: "$50K - $100K",
      duration: "3:24",
      status: "reviewed",
      brandInterest: ["Chanel", "Hermès"],
      createdAt: "2 days ago",
      awards: ["Cannes Lions Bronze", "Fashion Film Festival Best Cinematography"],
      previousClients: ["Cartier", "Valentino", "Saint Laurent"]
    },
    {
      id: 2,
      title: "Urban Renaissance Collection",
      type: "design",
      director: "Marcus Chen",
      directorImage: "MC",
      verified: true,
      description: "Streetwear meets haute couture in this revolutionary design collection. Featuring sustainable materials and cutting-edge silhouettes that bridge urban culture with luxury fashion aesthetics.",
      designCount: 27,
      materials: ["Recycled Cashmere", "Organic Hemp", "Upcycled Leather", "Bio-based Polyester"],
      techniques: ["3D Knitting", "Laser Cutting", "Digital Printing", "Hand Embroidery"],
      colorPalette: ["Obsidian Black", "Pearl White", "Sage Green", "Rust Orange"],
      sizeRange: "XS - 3XL",
      season: "FW 2024/25",
      manufacturingPartners: ["Loro Piana Mills", "Eco-Age Textiles"],
      sustainability: "100% Traceable Supply Chain",
      views: 8300,
      likes: 650,
      targetBrands: ["Balenciaga", "Off-White", "Vetements"],
      budget: "$30K - $50K",
      status: "shortlisted",
      brandInterest: ["Balenciaga"],
      createdAt: "5 days ago",
      awards: ["CFDA Sustainable Design Award"],
      previousCollaborations: ["Nike x Comme des Garçons", "Uniqlo U"]
    },
    {
      id: 3,
      title: "Digital Dreams: AR Fashion Show",
      type: "campaign",
      director: "Aria Thompson",
      directorImage: "AT",
      verified: false,
      description: "Immersive AR fashion show concept combining physical runway with digital elements. Perfect for brands embracing the metaverse and next-generation fashion experiences.",
      technology: ["Unity 3D", "ARKit", "Spark AR", "WebXR"],
      venue: "Hybrid Physical/Digital Space",
      capacity: "500 Physical + 50K Virtual Attendees",
      duration: "45 minutes live show",
      interactivity: ["Virtual Try-On", "360° Runway Views", "Social Sharing", "NFT Collectibles"],
      platforms: ["Instagram", "TikTok", "Snapchat", "Custom App"],
      production: "6-week development cycle",
      testing: "Multi-device compatibility",
      views: 15700,
      likes: 1240,
      targetBrands: ["Gucci", "Burberry", "Prada"],
      budget: "$100K - $250K",
      status: "pending",
      brandInterest: [],
      createdAt: "1 week ago",
      techPartners: ["Apple", "Meta", "Unity Technologies"],
      prototypes: "Available for demonstration"
    },
    {
      id: 4,
      title: "Minimalist Elegance",
      type: "video",
      director: "Nina Volkov",
      directorImage: "NV",
      verified: true,
      description: "Clean lines and timeless beauty. A campaign that speaks to the essence of luxury through simplicity and refinement, capturing the soul of understated sophistication.",
      visualStyle: "Scandinavian Minimalism",
      lighting: "Natural soft lighting with architectural shadows",
      casting: "Diverse ages 25-65, authentic beauty",
      locations: ["Copenhagen Studios", "Icelandic Landscapes", "Japanese Gardens"],
      postProduction: "Color grading by renowned colorist Jakob Ihre",
      musicComposer: "Original score by Ólafur Arnalds",
      editingStyle: "Slow cinema with deliberate pacing",
      format: "4K ProRes RAW",
      views: 9800,
      likes: 720,
      targetBrands: ["Celine", "The Row", "Bottega Veneta"],
      budget: "$75K - $125K",
      duration: "2:45",
      status: "hired",
      brandInterest: ["Celine", "The Row", "Jil Sander"],
      createdAt: "2 weeks ago",
      awards: ["Venice Biennale Selection", "D&AD Pencil"],
      brandSuccessStories: ["COS Campaign +45% Brand Awareness", "Arket +30% Sales Lift"]
    },
    {
      id: 5,
      title: "Heritage Reimagined: Digital Archives",
      type: "campaign",
      director: "Isabella Rodriguez",
      directorImage: "IR",
      verified: true,
      description: "Interactive digital experience preserving and reimagining fashion heritage through cutting-edge storytelling technology. Brings historical couture into contemporary consciousness.",
      archivalSources: ["Costume Institute", "V&A Museum", "Private Collections"],
      digitalTechnologies: ["3D Scanning", "Motion Capture", "AI Restoration", "Volumetric Video"],
      historicalPeriods: ["1920s Art Deco", "1950s New Look", "1960s Space Age", "1980s Power Dressing"],
      interactiveElements: ["Timeline Navigation", "Detail Zoom", "Cultural Context", "Modern Interpretations"],
      educationalContent: "Masterclasses with fashion historians",
      accessibility: "Multiple language support, VR/AR compatibility",
      views: 22100,
      likes: 1450,
      targetBrands: ["Hermès", "Chanel", "Dior"],
      budget: "$150K - $300K",
      duration: "Ongoing platform",
      status: "shortlisted",
      brandInterest: ["Hermès", "Chanel"],
      createdAt: "3 weeks ago",
      museums: "Partnerships with 12 international institutions",
      grants: ["UNESCO Cultural Heritage Grant", "EU Digital Innovation Fund"]
    }
  ];

  const handleSubmit = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setShowUploadModal(false);
      toast({
        title: "Submission uploaded!",
        description: "Your creative work has been submitted for brand review.",
      });
    }, 2000);
  };

  const handleSubmissionDetails = (submission: any) => {
    setSelectedSubmissionForDetails(submission);
    setSubmissionDetailsStep(1);
    setShowSubmissionDetails(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-black rounded-xl p-8 mb-8 text-white">
          <div className="flex items-center gap-3 mb-4">
            <Film className="h-10 w-10" />
            <h1 className="text-4xl font-bold">LAPERSONA Creative Director Portfolio</h1>
          </div>
          <p className="text-lg text-gray-300 mb-6">
            Connect visionary creative directors with luxury fashion brands. Showcase your campaigns, designs, and innovative concepts to the world's most prestigious fashion houses.
          </p>
          <div className="flex gap-4">
            <Button 
              className="bg-white text-black hover:bg-gray-200"
              onClick={() => setShowUploadModal(true)}
            >
              <Plus className="h-4 w-4 mr-2" />
              Submit Work
            </Button>
            <Button 
              variant="outline" 
              className="border-black text-black hover:bg-black hover:text-white"
              onClick={() => {
                toast({
                  title: "Verification Process",
                  description: "We'll review your portfolio and contact you within 48 hours about verification status.",
                });
              }}
            >
              <Award className="h-4 w-4 mr-2" />
              Get Verified
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Submissions</CardTitle>
              <Film className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">247</div>
              <p className="text-xs text-muted-foreground">+32 this week</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Brand Reviews</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,892</div>
              <p className="text-xs text-black">+18% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Directors Hired</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">43</div>
              <p className="text-xs text-muted-foreground">This quarter</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Deal Size</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$87K</div>
              <p className="text-xs text-black">+12% increase</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="browse">Browse Submissions</TabsTrigger>
            <TabsTrigger value="my-work">My Portfolio</TabsTrigger>
            <TabsTrigger value="brands">For Brands</TabsTrigger>
            <TabsTrigger value="how-it-works">How It Works</TabsTrigger>
          </TabsList>

          {/* Browse Submissions */}
          <TabsContent value="browse" className="space-y-6">
            {/* Filters */}
            <div className="flex flex-wrap gap-4 mb-6">
              <Select defaultValue="all">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Submission Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="video">Campaign Videos</SelectItem>
                  <SelectItem value="design">Design Collections</SelectItem>
                  <SelectItem value="campaign">Full Campaigns</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="all">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Target Brands" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Brands</SelectItem>
                  <SelectItem value="chanel">Chanel</SelectItem>
                  <SelectItem value="gucci">Gucci</SelectItem>
                  <SelectItem value="dior">Dior</SelectItem>
                  <SelectItem value="prada">Prada</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="all">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Budget Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Budgets</SelectItem>
                  <SelectItem value="0-50k">Under $50K</SelectItem>
                  <SelectItem value="50-100k">$50K - $100K</SelectItem>
                  <SelectItem value="100-250k">$100K - $250K</SelectItem>
                  <SelectItem value="250k+">$250K+</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="recent">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="popular">Most Viewed</SelectItem>
                  <SelectItem value="liked">Most Liked</SelectItem>
                  <SelectItem value="hired">Recently Hired</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Submissions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {submissions.map((submission) => (
                <Card key={submission.id} className="hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="relative">
                    {submission.type === 'video' && (
                      <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center relative border-b">
                        <div className="flex flex-col items-center justify-center text-gray-600 dark:text-gray-400">
                          <Film className="h-16 w-16 mb-2" />
                          <p className="text-sm font-medium">Fashion Campaign Video</p>
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs">
                          {submission.duration}
                        </div>
                        <Button 
                          className="absolute inset-0 w-full h-full bg-black/20 hover:bg-black/30 opacity-0 hover:opacity-100 transition-opacity"
                          onClick={() => {
                            toast({
                              title: "Playing Video",
                              description: `Opening video player for "${submission.title}"`,
                            });
                          }}
                        >
                          <Play className="h-12 w-12 text-white" />
                        </Button>
                      </div>
                    )}
                    {submission.type === 'design' && (
                      <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center border-b">
                        <div className="flex flex-col items-center justify-center text-gray-600 dark:text-gray-400">
                          <Palette className="h-16 w-16 mb-2" />
                          <p className="text-sm font-medium">Design Collection</p>
                          <p className="text-xs text-gray-500">{submission.designCount || 'Multiple'} pieces</p>
                        </div>
                      </div>
                    )}
                    {submission.type === 'campaign' && (
                      <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center border-b">
                        <div className="flex flex-col items-center justify-center text-gray-600 dark:text-gray-400">
                          <Camera className="h-16 w-16 mb-2" />
                          <p className="text-sm font-medium">Creative Campaign</p>
                          <p className="text-xs text-gray-500">Interactive Experience</p>
                        </div>
                      </div>
                    )}
                    <Badge 
                      className="absolute top-2 left-2 bg-black text-white"
                    >
                      {submission.type.toUpperCase()}
                    </Badge>
                    {submission.status === 'shortlisted' && (
                      <Badge className="absolute top-2 right-2 bg-black text-white border border-white">
                        <Star className="h-3 w-3 mr-1" />
                        Shortlisted
                      </Badge>
                    )}
                    {submission.status === 'hired' && (
                      <Badge className="absolute top-2 right-2 bg-white text-black border border-black">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Hired
                      </Badge>
                    )}
                  </div>

                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold">
                          {submission.directorImage}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{submission.director}</h3>
                            {submission.verified && (
                              <CheckCircle className="h-4 w-4 text-black" />
                            )}
                          </div>
                          <p className="text-sm text-gray-500">{submission.createdAt}</p>
                        </div>
                      </div>
                    </div>

                    <h4 className="font-bold text-lg mb-2">{submission.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                      {submission.description}
                    </p>

                    {/* Enhanced Technical Details */}
                    {submission.type === 'video' && (
                      <div className="space-y-3 mb-4">
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex items-center gap-1 text-gray-600">
                            <Camera className="h-3 w-3" />
                            <span>{submission.equipment}</span>
                          </div>
                          <div className="flex items-center gap-1 text-gray-600">
                            <MapPin className="h-3 w-3" />
                            <span>{submission.location}</span>
                          </div>
                        </div>
                        {submission.awards && (
                          <div className="flex flex-wrap gap-1">
                            {submission.awards.map((award, idx) => (
                              <Badge key={idx} className="text-xs bg-black text-white">
                                <Award className="h-3 w-3 mr-1" />
                                {award}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {submission.type === 'design' && (
                      <div className="space-y-3 mb-4">
                        <div className="text-xs space-y-1">
                          <p className="text-gray-600">
                            <span className="font-medium">Materials:</span> {submission.materials?.slice(0, 2).join(', ')}
                            {submission.materials?.length > 2 && ` +${submission.materials.length - 2} more`}
                          </p>
                          <p className="text-gray-600">
                            <span className="font-medium">Season:</span> {submission.season}
                          </p>
                        </div>
                        {submission.awards && (
                          <div className="flex flex-wrap gap-1">
                            {submission.awards.map((award, idx) => (
                              <Badge key={idx} className="text-xs bg-black text-white">
                                <Award className="h-3 w-3 mr-1" />
                                {award}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {submission.type === 'campaign' && (
                      <div className="space-y-3 mb-4">
                        <div className="text-xs space-y-1">
                          <p className="text-gray-600">
                            <span className="font-medium">Technology:</span> {submission.technology?.slice(0, 2).join(', ')}
                            {submission.technology?.length > 2 && ` +${submission.technology.length - 2} more`}
                          </p>
                          <p className="text-gray-600">
                            <span className="font-medium">Capacity:</span> {submission.capacity}
                          </p>
                        </div>
                        {submission.techPartners && (
                          <div className="flex flex-wrap gap-1">
                            {submission.techPartners.slice(0, 2).map((partner, idx) => (
                              <Badge key={idx} className="text-xs bg-white text-black border border-black">
                                <LinkIcon className="h-3 w-3 mr-1" />
                                {partner}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2 mb-4">
                      {submission.targetBrands.map((brand) => (
                        <Badge key={brand} variant="outline" className="text-xs">
                          <Target className="h-3 w-3 mr-1" />
                          {brand}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        {submission.budget}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          {submission.views.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="h-4 w-4" />
                          {submission.likes}
                        </span>
                      </div>
                    </div>

                    {submission.brandInterest.length > 0 && (
                      <div className="p-3 bg-black rounded-lg">
                        <p className="text-xs font-medium text-white mb-1">
                          Brand Interest:
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {submission.brandInterest.map((brand) => (
                            <Badge key={brand} className="text-xs bg-white text-black">
                              {brand}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2 mt-4">
                      <Button 
                        className="flex-1 bg-black hover:bg-gray-800"
                        onClick={() => handleSubmissionDetails(submission)}
                      >
                        View Details
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => {
                          toast({
                            title: "Added to Favorites",
                            description: "This submission has been saved to your favorites.",
                          });
                        }}
                      >
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* My Portfolio */}
          <TabsContent value="my-work" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>My Creative Profile</CardTitle>
                <CardDescription>Manage your director profile and submissions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-4">Profile Information</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Full Name</label>
                        <Input placeholder="Enter your name" />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Portfolio URL</label>
                        <Input placeholder="https://yourportfolio.com" />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Location</label>
                        <Input placeholder="New York, NY" />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Years of Experience</label>
                        <Input type="number" placeholder="5" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-4">Specialties</h3>
                    <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Campaign Videos</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Fashion Photography</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Creative Direction</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Art Direction</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Digital Campaigns</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Beauty & Cosmetics</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Luxury Brand Campaigns</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Editorial Styling</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Commercial Photography</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Brand Identity Design</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Social Media Content</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>E-commerce Photography</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Motion Graphics</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Product Photography</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Influencer Campaigns</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Runway Production</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Event Creative Direction</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Fashion Film Production</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Lifestyle Photography</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Celebrity Styling</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Set Design & Production</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Magazine Layout Design</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Fashion Week Coordination</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Sustainable Fashion Campaigns</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Streetwear Culture</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>High Fashion Editorial</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Video Production & Editing</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Celebrity Portrait Photography</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Fashion Week Backstage</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Jewelry & Accessories</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Fashion Documentation</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Cultural Fashion Projects</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Avant-Garde Fashion</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Fashion Technology Integration</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Virtual Fashion Experiences</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>3D Fashion Visualization</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>AI-Powered Fashion Campaigns</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Metaverse Fashion Design</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>NFT Fashion Collections</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Cross-Platform Content Strategy</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Global Fashion Market Research</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Fashion Psychology & Trends</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Color Theory & Palette Design</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Vintage & Heritage Brands</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Sustainable Materials Research</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Fashion Week PR & Communications</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Fashion Tech Innovation</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Personal Styling Services</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Fashion Brand Consulting</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Textile & Fabric Innovation</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Bio</label>
                  <textarea 
                    className="w-full p-3 border rounded-md min-h-[120px]"
                    placeholder="Tell brands about your creative vision and experience..."
                  />
                </div>

                <Button 
                  className="bg-black hover:bg-gray-800"
                  onClick={() => {
                    toast({
                      title: "Profile Updated",
                      description: "Your creative director profile has been successfully updated.",
                    });
                  }}
                >
                  Update Profile
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>My Submissions</CardTitle>
                <CardDescription>Track your creative work and brand interest</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Film className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500 mb-4">No submissions yet</p>
                  <Button onClick={() => setShowUploadModal(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Submit Your First Work
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* For Brands */}
          <TabsContent value="brands" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Find Your Next Creative Director</CardTitle>
                <CardDescription>Access top creative talent for your fashion campaigns</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-3">
                      <Eye className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-semibold mb-2">Browse Portfolios</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Explore creative work from verified directors worldwide
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 bg-white border-2 border-black rounded-full flex items-center justify-center mx-auto mb-3">
                      <CheckCircle className="h-8 w-8 text-black" />
                    </div>
                    <h4 className="font-semibold mb-2">Review & Shortlist</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Rate submissions and save your favorite creators
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-3">
                      <Briefcase className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-semibold mb-2">Hire Directly</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Connect and collaborate with selected directors
                    </p>
                  </div>
                </div>

                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6">
                  <h4 className="font-semibold mb-3">Benefits for Brands:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-black mt-0.5" />
                      <span>Access to global creative talent pool</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-black mt-0.5" />
                      <span>Verified portfolios and credentials</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-black mt-0.5" />
                      <span>Direct communication with creators</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-black mt-0.5" />
                      <span>Secure collaboration tools</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-black mt-0.5" />
                      <span>Budget-matched recommendations</span>
                    </li>
                  </ul>
                </div>

                <div className="text-center">
                  <Button 
                    className="bg-black hover:bg-gray-800"
                    onClick={() => {
                      setSelectedTab('browse');
                      toast({
                        title: "Browsing Directors",
                        description: "Switched to director browsing view. Start exploring creative portfolios.",
                      });
                    }}
                  >
                    Start Browsing Directors
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* How It Works */}
          <TabsContent value="how-it-works" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>How Creative Director Portfolio Works</CardTitle>
                <CardDescription>Connect creative vision with luxury fashion brands</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold text-lg mb-4">For Creative Directors</h3>
                    <div className="space-y-4">
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-purple-700 dark:text-purple-300">1</span>
                        </div>
                        <div>
                          <p className="font-medium">Create Your Profile</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Build your professional profile with portfolio links and specialties
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-purple-700 dark:text-purple-300">2</span>
                        </div>
                        <div>
                          <p className="font-medium">Submit Your Work</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Upload campaign videos, designs, or complete creative concepts
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-purple-700 dark:text-purple-300">3</span>
                        </div>
                        <div>
                          <p className="font-medium">Target Brands</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Specify which luxury brands your work is designed for
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-purple-700 dark:text-purple-300">4</span>
                        </div>
                        <div>
                          <p className="font-medium">Get Discovered</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Brands review your work and express interest
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-purple-700 dark:text-purple-300">5</span>
                        </div>
                        <div>
                          <p className="font-medium">Collaborate</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Work directly with brands on their next campaign
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-4">Submission Guidelines</h3>
                    <Card className="bg-black border-black">
                      <CardContent className="p-4 space-y-3">
                        <div className="flex items-start gap-3">
                          <Film className="h-5 w-5 text-white mt-0.5" />
                          <div>
                            <p className="font-medium text-white">Video Quality</p>
                            <p className="text-sm text-gray-300">
                              Minimum 1080p resolution, professional color grading
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Palette className="h-5 w-5 text-white mt-0.5" />
                          <div>
                            <p className="font-medium text-white">Design Standards</p>
                            <p className="text-sm text-gray-300">
                              High-resolution images, complete collections preferred
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Target className="h-5 w-5 text-white mt-0.5" />
                          <div>
                            <p className="font-medium text-white">Brand Alignment</p>
                            <p className="text-sm text-gray-300">
                              Ensure your style matches target brand aesthetics
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <DollarSign className="h-5 w-5 text-white mt-0.5" />
                          <div>
                            <p className="font-medium text-white">Budget Clarity</p>
                            <p className="text-sm text-gray-300">
                              Provide realistic budget ranges for execution
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="mt-6 p-4 bg-white border border-black rounded-lg">
                      <h4 className="font-medium mb-2">Pro Tips:</h4>
                      <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                        <li>• Showcase your unique creative perspective</li>
                        <li>• Include mood boards and concept explanations</li>
                        <li>• Highlight previous brand collaborations</li>
                        <li>• Keep submissions concise but impactful</li>
                        <li>• Update your portfolio regularly</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle>Submit Creative Work</CardTitle>
                <CardDescription>Share your campaign or design with luxury brands</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">Select Submission Type</h3>
                  <div className="grid grid-cols-3 gap-3">
                    <Button 
                      variant={uploadType === 'video' ? 'default' : 'outline'}
                      onClick={() => setUploadType('video')}
                      className={uploadType === 'video' ? 'bg-black' : ''}
                    >
                      <Film className="h-4 w-4 mr-2" />
                      Video
                    </Button>
                    <Button 
                      variant={uploadType === 'design' ? 'default' : 'outline'}
                      onClick={() => setUploadType('design')}
                      className={uploadType === 'design' ? 'bg-black' : ''}
                    >
                      <Palette className="h-4 w-4 mr-2" />
                      Design
                    </Button>
                    <Button 
                      variant={uploadType === 'campaign' ? 'default' : 'outline'}
                      onClick={() => setUploadType('campaign')}
                      className={uploadType === 'campaign' ? 'bg-black' : ''}
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      Campaign
                    </Button>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Title *</label>
                  <Input placeholder="e.g., ETHEREAL - Luxury Fashion Campaign" />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Description *</label>
                  <textarea 
                    className="w-full p-3 border rounded-md min-h-[100px]"
                    placeholder="Describe your creative concept and vision..."
                  />
                </div>

                {uploadType === 'video' && (
                  <div>
                    <label className="text-sm font-medium mb-2 block">Video URL *</label>
                    <Input placeholder="https://vimeo.com/your-video" />
                  </div>
                )}

                {uploadType === 'design' && (
                  <div>
                    <label className="text-sm font-medium mb-2 block">Design Portfolio Link *</label>
                    <Input placeholder="https://behance.net/your-collection" />
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium mb-2 block">Target Brands</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Chanel', 'Dior', 'Gucci', 'Prada', 'YSL', 'Hermès'].map((brand) => (
                      <label key={brand} className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Budget Range</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select budget" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-50k">Under $50K</SelectItem>
                        <SelectItem value="50-100k">$50K - $100K</SelectItem>
                        <SelectItem value="100-250k">$100K - $250K</SelectItem>
                        <SelectItem value="250k+">$250K+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Timeline</label>
                    <Input placeholder="e.g., 4-6 weeks" />
                  </div>
                </div>

                <div className="p-4 bg-black rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-white mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-white mb-1">
                        Submission Guidelines
                      </p>
                      <p className="text-gray-300">
                        Ensure all work is original and you have rights to showcase it. 
                        Brands will review submissions within 48-72 hours.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 justify-end">
                  <Button variant="outline" onClick={() => setShowUploadModal(false)}>
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleSubmit}
                    disabled={isUploading}
                    className="bg-black hover:bg-gray-800"
                  >
                    {isUploading ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="h-4 w-4 mr-2" />
                        Submit Work
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Submission Details Modal */}
        {showSubmissionDetails && selectedSubmissionForDetails && (
          <Dialog open={showSubmissionDetails} onOpenChange={setShowSubmissionDetails}>
            <DialogContent className="bg-white border-black text-black max-w-6xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                  <Film className="h-8 w-8 text-black" />
                  Creative Submission Intelligence - {selectedSubmissionForDetails.title}
                </DialogTitle>
                <DialogDescription className="text-gray-600 text-lg">
                  Advanced creative submission intelligence platform with comprehensive project analysis, director expertise evaluation, technical assessment, and AI-powered brand matching for optimal creative partnerships
                </DialogDescription>
              </DialogHeader>

              {/* Step Navigation */}
              <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    submissionDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                  }`}>
                    1
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    submissionDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                  }`}>
                    2
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    submissionDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                  }`}>
                    3
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    submissionDetailsStep === 4 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                  }`}>
                    4
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-black font-semibold">
                    {submissionDetailsStep === 1 && "Project Overview"}
                    {submissionDetailsStep === 2 && "Director Intelligence"}
                    {submissionDetailsStep === 3 && "Technical Analysis"}
                    {submissionDetailsStep === 4 && "Brand Matching"}
                  </div>
                  <div className="text-gray-600 text-sm">Step {submissionDetailsStep} of 4</div>
                </div>
              </div>

              {/* Step 1: Project Overview */}
              {submissionDetailsStep === 1 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-black mb-4">Creative Project Intelligence</h3>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                      Advanced project analysis for {selectedSubmissionForDetails.title} featuring comprehensive creative evaluation, 
                      audience engagement metrics, visual impact assessment, and intelligent project intelligence with 
                      real-time performance insights and sophisticated creative analytics for optimal brand partnership decisions.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Card className="bg-white border-gray-300">
                      <CardContent className="p-6 text-center">
                        <Eye className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                        <h4 className="font-bold text-black text-lg mb-2">{selectedSubmissionForDetails.views.toLocaleString()}</h4>
                        <p className="text-gray-600 text-sm">Total Views</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-300">
                      <CardContent className="p-6 text-center">
                        <Heart className="h-12 w-12 text-red-600 mx-auto mb-4" />
                        <h4 className="font-bold text-black text-lg mb-2">{selectedSubmissionForDetails.likes}</h4>
                        <p className="text-gray-600 text-sm">Likes & Saves</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-300">
                      <CardContent className="p-6 text-center">
                        <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-4" />
                        <h4 className="font-bold text-black text-lg mb-2">{selectedSubmissionForDetails.brandInterest?.length || 0}</h4>
                        <p className="text-gray-600 text-sm">Brand Interest</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-300">
                      <CardContent className="p-6 text-center">
                        <Award className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                        <h4 className="font-bold text-black text-lg mb-2">{selectedSubmissionForDetails.awards?.length || 0}</h4>
                        <p className="text-gray-600 text-sm">Awards Won</p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <Film className="h-6 w-6 text-purple-600" />
                          Project Specifications
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Project Type</h5>
                              <p className="text-gray-600 text-xs">Creative category</p>
                            </div>
                            <div className="text-right">
                              <Badge className={`text-xs ${
                                selectedSubmissionForDetails.type === 'video' ? 'bg-blue-100 border border-blue-600 text-blue-700' :
                                selectedSubmissionForDetails.type === 'design' ? 'bg-green-100 border border-green-600 text-green-700' :
                                'bg-orange-100 border border-orange-600 text-orange-700'
                              }`}>
                                {selectedSubmissionForDetails.type.charAt(0).toUpperCase() + selectedSubmissionForDetails.type.slice(1)}
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Budget Range</h5>
                              <p className="text-gray-600 text-xs">Investment requirement</p>
                            </div>
                            <div className="text-right">
                              <div className="text-blue-600 font-bold text-sm">{selectedSubmissionForDetails.budget}</div>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Status</h5>
                              <p className="text-gray-600 text-xs">Review progress</p>
                            </div>
                            <div className="text-right">
                              <Badge className={`text-xs ${
                                selectedSubmissionForDetails.status === 'reviewed' ? 'bg-green-100 border border-green-600 text-green-700' :
                                selectedSubmissionForDetails.status === 'pending' ? 'bg-yellow-100 border border-yellow-600 text-yellow-700' :
                                'bg-gray-100 border border-gray-600 text-gray-700'
                              }`}>
                                {selectedSubmissionForDetails.status.charAt(0).toUpperCase() + selectedSubmissionForDetails.status.slice(1)}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <Target className="h-6 w-6 text-orange-600" />
                          Target Brands & Deliverables
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <h5 className="text-black font-semibold text-sm mb-2">Target Brands:</h5>
                          <div className="flex flex-wrap gap-2">
                            {selectedSubmissionForDetails.targetBrands?.map((brand: string, index: number) => (
                              <Badge key={index} className="bg-orange-100 border border-orange-600 text-orange-700 text-xs">
                                {brand}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h5 className="text-black font-semibold text-sm mb-2">Deliverables:</h5>
                          <div className="space-y-2">
                            {selectedSubmissionForDetails.deliverables?.map((item: string, index: number) => (
                              <div key={index} className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <span className="text-gray-600 text-sm">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Brain className="w-5 h-5 mr-2" />
                      Creative Concept & Vision
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <h5 className="font-semibold text-black mb-2">Project Description:</h5>
                        <p className="text-gray-600 text-sm leading-relaxed">{selectedSubmissionForDetails.description}</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-black mb-2">Creative Concept:</h5>
                        <p className="text-gray-600 text-sm">{selectedSubmissionForDetails.concept}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button 
                      className="bg-black text-white"
                      onClick={() => setSubmissionDetailsStep(2)}
                    >
                      Director Analysis
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 2: Director Intelligence */}
              {submissionDetailsStep === 2 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-black mb-4">Director Intelligence Analysis</h3>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                      Comprehensive creative director evaluation featuring professional background analysis, portfolio assessment, 
                      industry recognition metrics, and client satisfaction insights with real-time performance data 
                      and sophisticated creative leadership intelligence for optimal collaboration decisions.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <User className="h-6 w-6 text-blue-600" />
                          Director Profile Analysis
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center gap-4 mb-4">
                          <Avatar className="h-16 w-16">
                            <AvatarFallback className="bg-black text-white text-lg">
                              {selectedSubmissionForDetails.directorImage}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <h5 className="text-black font-bold text-lg">{selectedSubmissionForDetails.director}</h5>
                              {selectedSubmissionForDetails.verified && (
                                <CheckCircle className="h-5 w-5 text-blue-600" />
                              )}
                            </div>
                            <p className="text-gray-600 font-medium">Creative Director</p>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                            <div>
                              <h6 className="text-black font-semibold text-sm">Experience Level</h6>
                              <p className="text-gray-600 text-xs">Professional background</p>
                            </div>
                            <div className="text-right">
                              <div className="text-blue-600 font-bold text-sm">8+ Years</div>
                              <Badge className="bg-blue-100 text-blue-700 text-xs">Senior</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                            <div>
                              <h6 className="text-black font-semibold text-sm">Client Satisfaction</h6>
                              <p className="text-gray-600 text-xs">Average project rating</p>
                            </div>
                            <div className="text-right">
                              <div className="text-green-600 font-bold text-sm">4.9/5.0</div>
                              <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <Trophy className="h-6 w-6 text-yellow-600" />
                          Professional Recognition
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                            <div>
                              <h6 className="text-black font-semibold text-sm">Industry Awards</h6>
                              <p className="text-gray-600 text-xs">Professional recognition</p>
                            </div>
                            <div className="text-right">
                              <div className="text-yellow-600 font-bold text-sm">{selectedSubmissionForDetails.awards?.length || 0}</div>
                              <Badge className="bg-yellow-100 text-yellow-700 text-xs">Acclaimed</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                            <div>
                              <h6 className="text-black font-semibold text-sm">Premium Clients</h6>
                              <p className="text-gray-600 text-xs">Luxury brand experience</p>
                            </div>
                            <div className="text-right">
                              <div className="text-purple-600 font-bold text-sm">{selectedSubmissionForDetails.previousClients?.length || 0}</div>
                              <Badge className="bg-purple-100 text-purple-700 text-xs">Elite</Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h4 className="font-bold text-blue-800 mb-3 flex items-center">
                      <Award className="w-5 h-5 mr-2" />
                      Professional Achievements & Client History
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-semibold text-blue-700 mb-3">Industry Awards:</h5>
                        <div className="space-y-2">
                          {selectedSubmissionForDetails.awards?.map((award: string, index: number) => (
                            <div key={index} className="flex items-center gap-2">
                              <Trophy className="w-4 h-4 text-yellow-600" />
                              <span className="text-blue-600 text-sm">{award}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h5 className="font-semibold text-blue-700 mb-3">Previous Clients:</h5>
                        <div className="space-y-2">
                          {selectedSubmissionForDetails.previousClients?.map((client: string, index: number) => (
                            <div key={index} className="flex items-center gap-2">
                              <Star className="w-4 h-4 text-purple-600" />
                              <span className="text-purple-600 text-sm">{client}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setSubmissionDetailsStep(1)}>
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Previous
                    </Button>
                    <Button 
                      className="bg-black text-white"
                      onClick={() => setSubmissionDetailsStep(3)}
                    >
                      Technical Analysis
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Technical Analysis */}
              {submissionDetailsStep === 3 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-black mb-4">Technical Production Analysis</h3>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                      Advanced technical assessment featuring production quality evaluation, equipment analysis, 
                      crew expertise metrics, and delivery capability assessment with real-time technical insights 
                      and sophisticated production intelligence for optimal project execution planning.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <Camera className="h-6 w-6 text-green-600" />
                          Production Specifications
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Equipment Grade</h5>
                              <p className="text-gray-600 text-xs">Technical quality level</p>
                            </div>
                            <div className="text-right">
                              <div className="text-green-600 font-bold text-sm">Professional</div>
                              <Badge className="bg-green-100 text-green-700 text-xs">Premium</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Crew Size</h5>
                              <p className="text-gray-600 text-xs">Production team scale</p>
                            </div>
                            <div className="text-right">
                              <div className="text-blue-600 font-bold text-sm">{selectedSubmissionForDetails.crew || 'N/A'}</div>
                              <Badge className="bg-blue-100 text-blue-700 text-xs">Full Team</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Location Access</h5>
                              <p className="text-gray-600 text-xs">Filming capabilities</p>
                            </div>
                            <div className="text-right">
                              <div className="text-purple-600 font-bold text-sm">Global</div>
                              <Badge className="bg-purple-100 text-purple-700 text-xs">Worldwide</Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <Layers className="h-6 w-6 text-orange-600" />
                          Delivery Capabilities
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Post-Production</h5>
                              <p className="text-gray-600 text-xs">Editing and finishing</p>
                            </div>
                            <div className="text-right">
                              <div className="text-orange-600 font-bold text-sm">In-House</div>
                              <Badge className="bg-orange-100 text-orange-700 text-xs">Complete</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-teal-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Timeline Adherence</h5>
                              <p className="text-gray-600 text-xs">Delivery reliability</p>
                            </div>
                            <div className="text-right">
                              <div className="text-teal-600 font-bold text-sm">98%</div>
                              <Badge className="bg-teal-100 text-teal-700 text-xs">Reliable</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Quality Control</h5>
                              <p className="text-gray-600 text-xs">Standards compliance</p>
                            </div>
                            <div className="text-right">
                              <div className="text-indigo-600 font-bold text-sm">Certified</div>
                              <Badge className="bg-indigo-100 text-indigo-700 text-xs">Premium</Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Camera className="w-5 h-5 mr-2" />
                      Technical Specifications & Equipment
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-semibold text-black mb-3">Equipment Used:</h5>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Camera className="w-4 h-4 text-gray-600" />
                            <span className="text-gray-600 text-sm">{selectedSubmissionForDetails.equipment || 'Professional grade equipment'}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-600" />
                            <span className="text-gray-600 text-sm">{selectedSubmissionForDetails.location || 'Studio locations'}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-gray-600" />
                            <span className="text-gray-600 text-sm">{selectedSubmissionForDetails.talent || 'Professional talent'}</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h5 className="font-semibold text-black mb-3">Production Standards:</h5>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-gray-600 text-sm">4K/8K video capability</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-gray-600 text-sm">Professional color grading</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-gray-600 text-sm">Multi-format delivery</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-gray-600 text-sm">Brand compliance standards</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setSubmissionDetailsStep(2)}>
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Previous
                    </Button>
                    <Button 
                      className="bg-black text-white"
                      onClick={() => setSubmissionDetailsStep(4)}
                    >
                      Brand Matching
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 4: Brand Matching */}
              {submissionDetailsStep === 4 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-black mb-4">AI-Powered Brand Matching</h3>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                      Intelligent brand compatibility analysis and partnership recommendations powered by advanced AI matching algorithms 
                      to maximize creative collaboration success, enhance brand alignment, and accelerate project development with 
                      customized partnership strategies and intelligent brand matching for optimal creative outcomes.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <Brain className="h-6 w-6 text-purple-600" />
                          Smart Brand Compatibility
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-gray-600">
                          Intelligent brand matching analysis based on comprehensive creative assessment, 
                          aesthetic alignment evaluation, and advanced AI insights for maximum partnership success.
                        </p>
                        <div className="space-y-3">
                          <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className="bg-purple-100 text-purple-700 text-xs">Top Match</Badge>
                              <span className="text-black font-semibold text-sm">Chanel</span>
                            </div>
                            <p className="text-gray-600 text-sm">
                              96% aesthetic compatibility with sophisticated minimalist approach and luxury positioning.
                            </p>
                            <div className="flex gap-2 mt-2">
                              <Button size="sm" className="bg-purple-600 text-white text-xs">Connect</Button>
                              <Button size="sm" variant="outline" className="border-purple-300 text-purple-700 text-xs">Details</Button>
                            </div>
                          </div>
                          
                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className="bg-blue-100 text-blue-700 text-xs">High Match</Badge>
                              <span className="text-black font-semibold text-sm">Dior</span>
                            </div>
                            <p className="text-gray-600 text-sm">
                              92% brand alignment with architectural aesthetics and modern luxury vision.
                            </p>
                            <div className="flex gap-2 mt-2">
                              <Button size="sm" className="bg-blue-600 text-white text-xs">Connect</Button>
                              <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Details</Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <Target className="h-6 w-6 text-red-600" />
                          Partnership Recommendations
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-gray-600">
                          Advanced partnership optimization to align creative vision with brand objectives, 
                          market positioning, and collaboration opportunities for optimal creative partnerships.
                        </p>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Collaboration Success</h5>
                              <p className="text-gray-600 text-xs">Partnership probability</p>
                            </div>
                            <div className="text-right">
                              <div className="text-black font-bold text-sm">94.3%</div>
                              <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Market Impact</h5>
                              <p className="text-gray-600 text-xs">Campaign potential</p>
                            </div>
                            <div className="text-right">
                              <div className="text-black font-bold text-sm">97.1%</div>
                              <Badge className="bg-blue-100 text-blue-700 text-xs">High Impact</Badge>
                            </div>
                          </div>
                        </div>
                        
                        <Button className="w-full bg-red-600 text-white">
                          <Target className="h-4 w-4 mr-2" />
                          Generate Partnership Strategy
                        </Button>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="bg-black text-white rounded-lg p-6">
                    <h4 className="font-bold text-white mb-3 flex items-center">
                      <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                      Ready to Connect with Premium Brands?
                    </h4>
                    <p className="text-gray-300 mb-4">
                      {selectedSubmissionForDetails.title} shows exceptional brand compatibility with luxury fashion houses. Connect with interested brands for your next creative collaboration.
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Badge className="bg-blue-600 text-white">{selectedSubmissionForDetails.views.toLocaleString()} Views</Badge>
                        <Badge className="bg-green-600 text-white">{selectedSubmissionForDetails.brandInterest?.length || 0} Brand Interest</Badge>
                        <Badge className="bg-purple-600 text-white">96% Match Score</Badge>
                      </div>
                      <Button className="bg-white text-black hover:bg-gray-100">
                        <Users className="w-4 h-4 mr-2" />
                        Connect with Brands
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setSubmissionDetailsStep(3)}>
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Previous
                    </Button>
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => {
                        setShowSubmissionDetails(false);
                        toast({
                          title: "Submission Analysis Complete",
                          description: `Comprehensive intelligence analysis for ${selectedSubmissionForDetails.title} completed successfully with AI-powered brand matching.`,
                        });
                      }}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Complete Analysis
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
}