import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  Heart, MessageCircle, Share, Bookmark, Eye, ThumbsUp, Send, X, Play,
  Camera, Video, Upload, Palette, Wand2, Zap, Crown, Target, Globe,
  TrendingUp, Award, Filter, Search, Users, Star, Plus, Settings,
  Grid, List, Calendar, MapPin, Clock, ExternalLink, ChevronRight,
  Sparkles, Gift, ArrowRight, Building, Scissors, Shirt, PaintBucket,
  Mic, Radio, Coffee, Flame, DollarSign, ShoppingBag, Monitor, Wifi,
  CreditCard, Repeat, Tag, Package, Timer, CheckCircle, AlertCircle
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
  following: number;
  posts: number;
  rating: number;
  bio: string;
  skills: string[];
  joinedDate: string;
  portfolioUrl?: string;
  instagramUrl?: string;
}

interface TalentPost {
  id: string;
  authorId: string;
  author: TalentProfile;
  type: 'design' | 'outfit' | 'edit' | 'sketch' | 'video' | 'tutorial';
  title: string;
  description: string;
  images: string[];
  video?: string;
  tags: string[];
  likes: number;
  comments: number;
  shares: number;
  views: number;
  timeAgo: string;
  featured: boolean;
  collaboration?: {
    lookingFor: string[];
    budget?: string;
    timeline: string;
  };
}

interface TalentService {
  id: string;
  creatorId: string;
  creator: TalentProfile;
  title: string;
  description: string;
  category: string;
  type: 'sell' | 'barter';
  price?: number;
  barterFor?: string[];
  deliveryTime: string;
  images: string[];
  tags: string[];
  rating: number;
  reviews: number;
  completed: number;
  featured: boolean;
}

export default function TalentHub() {
  const [activeTab, setActiveTab] = useState('explore');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showLiveModal, setShowLiveModal] = useState(false);
  const [showMentorshipModal, setShowMentorshipModal] = useState(false);
  const [showMarketplaceModal, setShowMarketplaceModal] = useState(false);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [marketplaceView, setMarketplaceView] = useState('all');
  const [isLive, setIsLive] = useState(false);
  const [liveViewers, setLiveViewers] = useState(0);
  const { toast } = useToast();

  const talentPosts: TalentPost[] = [
    {
      id: '1',
      authorId: 'maya_designs',
      author: {
        id: 'maya_designs',
        name: 'Maya Rodriguez',
        username: '@maya_designs',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
        location: 'Los Angeles, CA',
        specialty: 'Sustainable Fashion Designer',
        verified: true,
        followers: 12400,
        following: 890,
        posts: 156,
        rating: 4.9,
        bio: 'Creating conscious fashion for the next generation. Sustainable materials, ethical production.',
        skills: ['Sustainable Design', 'Pattern Making', 'Eco Materials', 'Zero Waste'],
        joinedDate: '2022-03-15',
        portfolioUrl: 'mayadesigns.com',
        instagramUrl: '@maya_designs'
      },
      type: 'design',
      title: 'Upcycled Denim Collection - Zero Waste Design',
      description: 'Transformed vintage denim into modern pieces using zero-waste pattern making techniques. Each piece tells a story of sustainability and innovation.',
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&h=500&fit=crop'
      ],
      tags: ['Sustainable', 'Upcycling', 'Denim', 'Zero Waste', 'Eco Fashion'],
      likes: 1247,
      comments: 89,
      shares: 156,
      views: 8924,
      timeAgo: '2 hours ago',
      featured: true,
      collaboration: {
        lookingFor: ['Pattern Makers', 'Sustainable Fabric Suppliers'],
        budget: '$2,000 - $5,000',
        timeline: '3-4 months'
      }
    },
    {
      id: '2',
      authorId: 'alex_styling',
      author: {
        id: 'alex_styling',
        name: 'Alex Chen',
        username: '@alex_styling',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        location: 'New York, NY',
        specialty: 'Editorial Stylist',
        verified: true,
        followers: 8700,
        following: 1250,
        posts: 203,
        rating: 4.8,
        bio: 'Editorial stylist working with top fashion magazines. Specializing in avant-garde and conceptual styling.',
        skills: ['Editorial Styling', 'Color Theory', 'Trend Forecasting', 'Brand Consulting'],
        joinedDate: '2021-11-08',
        instagramUrl: '@alex_styling'
      },
      type: 'edit',
      title: 'Avant-Garde Editorial Series - "Future Nostalgia"',
      description: 'A visual exploration of how vintage silhouettes can be reimagined for the digital age. Shot for upcoming Vogue editorial.',
      images: [
        'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=600&fit=crop'
      ],
      tags: ['Editorial', 'Avant-garde', 'Future Fashion', 'Vogue', 'Conceptual'],
      likes: 2134,
      comments: 234,
      shares: 445,
      views: 15678,
      timeAgo: '5 hours ago',
      featured: true,
      collaboration: {
        lookingFor: ['Photographers', 'Makeup Artists', 'Set Designers'],
        timeline: 'Immediate'
      }
    },
    {
      id: '3',
      authorId: 'sarah_tech',
      author: {
        id: 'sarah_tech',
        name: 'Sarah Kim',
        username: '@sarah_tech',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        location: 'Seoul, Korea',
        specialty: 'Fashion Tech Designer',
        verified: false,
        followers: 3400,
        following: 567,
        posts: 78,
        rating: 4.7,
        bio: 'Bridging fashion and technology. Creating wearable tech that enhances human connection.',
        skills: ['Wearable Tech', '3D Printing', 'Smart Fabrics', 'IoT Fashion'],
        joinedDate: '2023-01-20'
      },
      type: 'video',
      title: 'Smart Fabric Color-Changing Dress Prototype',
      description: 'Interactive dress that changes colors based on heart rate and ambient lighting. Built with conductive threads and micro-LEDs.',
      images: ['https://images.unsplash.com/photo-1566479179817-02e019cd5b8e?w=400&h=600&fit=crop'],
      video: 'demo_video.mp4',
      tags: ['Fashion Tech', 'Smart Fabrics', 'Wearable Tech', 'Innovation', 'LED'],
      likes: 892,
      comments: 156,
      shares: 234,
      views: 5432,
      timeAgo: '1 day ago',
      featured: false,
      collaboration: {
        lookingFor: ['Electronics Engineers', 'Fashion Designers', 'Investors'],
        budget: '$10,000 - $25,000',
        timeline: '6 months'
      }
    },
    {
      id: '4',
      authorId: 'carlos_street',
      author: {
        id: 'carlos_street',
        name: 'Carlos Martinez',
        username: '@carlos_street',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
        location: 'Mexico City, Mexico',
        specialty: 'Street Style Photographer',
        verified: true,
        followers: 15600,
        following: 890,
        posts: 445,
        rating: 4.9,
        bio: 'Capturing authentic street style from around the world. Available for brand collaborations.',
        skills: ['Street Photography', 'Fashion Photography', 'Photo Editing', 'Brand Content'],
        joinedDate: '2020-08-12',
        portfolioUrl: 'carlosstreet.photo'
      },
      type: 'outfit',
      title: 'Mexico City Street Style - Urban Fusion',
      description: 'Documenting how traditional Mexican textiles are being incorporated into modern streetwear by local creatives.',
      images: [
        'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop'
      ],
      tags: ['Street Style', 'Mexican Fashion', 'Cultural Fusion', 'Textiles', 'Urban'],
      likes: 1567,
      comments: 123,
      shares: 278,
      views: 9876,
      timeAgo: '3 days ago',
      featured: false
    }
  ];

  const talentServices: TalentService[] = [
    {
      id: '1',
      creatorId: 'maya_designs',
      creator: talentPosts[0].author,
      title: 'Custom Sustainable Fashion Design',
      description: 'I will create a unique, eco-friendly garment design using sustainable materials and zero-waste techniques.',
      category: 'design',
      type: 'sell',
      price: 450,
      deliveryTime: '7 days',
      images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop'],
      tags: ['Custom Design', 'Sustainable', 'Eco-friendly'],
      rating: 4.9,
      reviews: 47,
      completed: 156,
      featured: true
    },
    {
      id: '2',
      creatorId: 'alex_styling',
      creator: talentPosts[1].author,
      title: 'Editorial Photoshoot Styling',
      description: 'Professional styling services for fashion editorials, lookbooks, and brand campaigns.',
      category: 'styling',
      type: 'sell',
      price: 800,
      deliveryTime: '3 days',
      images: ['https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&h=300&fit=crop'],
      tags: ['Editorial', 'Professional', 'Brand Campaign'],
      rating: 4.8,
      reviews: 89,
      completed: 234,
      featured: true
    },
    {
      id: '3',
      creatorId: 'sarah_tech',
      creator: talentPosts[2].author,
      title: 'Smart Fabric Development',
      description: 'Will trade smart fabric prototyping services for 3D modeling and pattern making expertise.',
      category: 'tech',
      type: 'barter',
      barterFor: ['3D Modeling', 'Pattern Making', 'Fashion Illustration'],
      deliveryTime: '14 days',
      images: ['https://images.unsplash.com/photo-1566479179817-02e019cd5b8e?w=400&h=300&fit=crop'],
      tags: ['Fashion Tech', 'Smart Fabrics', 'Innovation'],
      rating: 4.7,
      reviews: 23,
      completed: 45,
      featured: false
    },
    {
      id: '4',
      creatorId: 'carlos_street',
      creator: talentPosts[3].author,
      title: 'Street Style Photography Session',
      description: 'Authentic street style photography for personal portfolios or brand content creation.',
      category: 'photography',
      type: 'sell',
      price: 350,
      deliveryTime: '2 days',
      images: ['https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&h=300&fit=crop'],
      tags: ['Street Style', 'Portfolio', 'Brand Content'],
      rating: 4.9,
      reviews: 156,
      completed: 445,
      featured: false
    }
  ];

  const categories = [
    { id: 'all', label: 'All Talent', icon: Globe },
    { id: 'design', label: 'Fashion Design', icon: Palette },
    { id: 'styling', label: 'Styling', icon: Shirt },
    { id: 'photography', label: 'Photography', icon: Camera },
    { id: 'illustration', label: 'Illustration', icon: PaintBucket },
    { id: 'tech', label: 'Fashion Tech', icon: Zap },
    { id: 'crafts', label: 'Crafts & Making', icon: Scissors }
  ];

  const handleCreatePost = () => {
    setShowCreateModal(true);
  };

  const TalentCard = ({ post }: { post: TalentPost }) => (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer bg-white dark:bg-gray-900">
      <div className="relative">
        <div className="aspect-square overflow-hidden">
          <img 
            src={post.images[0]} 
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {post.type === 'video' && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <div className="bg-white/90 rounded-full p-3">
                <Play className="h-6 w-6 text-black ml-1" />
              </div>
            </div>
          )}
          {post.featured && (
            <div className="absolute top-3 left-3">
              <Badge className="bg-yellow-500 text-black">
                <Crown className="h-3 w-3 mr-1" />
                Featured
              </Badge>
            </div>
          )}
          <div className="absolute top-3 right-3">
            <Badge className={`
              ${post.type === 'design' ? 'bg-purple-600' : ''}
              ${post.type === 'outfit' ? 'bg-blue-600' : ''}
              ${post.type === 'edit' ? 'bg-green-600' : ''}
              ${post.type === 'video' ? 'bg-red-600' : ''}
              ${post.type === 'sketch' ? 'bg-orange-600' : ''}
              text-white
            `}>
              {post.type.toUpperCase()}
            </Badge>
          </div>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <img 
            src={post.author.avatar} 
            alt={post.author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-gray-900 dark:text-white truncate">
                {post.author.name}
              </h4>
              {post.author.verified && (
                <div className="bg-blue-500 rounded-full p-0.5">
                  <Star className="h-3 w-3 text-white fill-current" />
                </div>
              )}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {post.author.specialty}
            </p>
          </div>
          <Button variant="outline" size="sm">
            Follow
          </Button>
        </div>

        <h3 className="font-medium text-gray-900 dark:text-white mb-2 line-clamp-2">
          {post.title}
        </h3>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
          {post.description}
        </p>

        <div className="flex flex-wrap gap-1 mb-3">
          {post.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              #{tag}
            </Badge>
          ))}
        </div>

        {post.collaboration && (
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 mb-3">
            <div className="flex items-center gap-2 mb-2">
              <Users className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900 dark:text-blue-300">
                Open for Collaboration
              </span>
            </div>
            <p className="text-xs text-blue-700 dark:text-blue-400">
              Looking for: {post.collaboration.lookingFor.join(', ')}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Heart className="h-4 w-4" />
              {post.likes}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="h-4 w-4" />
              {post.comments}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              {post.views}
            </span>
          </div>
          <span>{post.timeAgo}</span>
        </div>
      </CardContent>
    </Card>
  );

  const CreatePostModal = () => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Share Your Talent
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowCreateModal(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="space-y-6">
          <div>
            <Label className="text-gray-900 dark:text-white mb-3 block">Content Type</Label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { type: 'design', icon: Palette, label: 'Design' },
                { type: 'outfit', icon: Shirt, label: 'Outfit' },
                { type: 'video', icon: Video, label: 'Video' },
                { type: 'edit', icon: Camera, label: 'Edit' },
                { type: 'sketch', icon: PaintBucket, label: 'Sketch' },
                { type: 'tutorial', icon: Play, label: 'Tutorial' }
              ].map(({ type, icon: Icon, label }) => (
                <Button
                  key={type}
                  variant="outline"
                  className="flex flex-col items-center p-4 h-auto border-gray-300"
                >
                  <Icon className="h-5 w-5 mb-2" />
                  <span className="text-sm">{label}</span>
                </Button>
              ))}
            </div>
          </div>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Upload Your Work
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Share images, videos, or documents of your fashion work
            </p>
            <Button className="bg-black hover:bg-gray-800">
              Choose Files
            </Button>
          </div>

          <div>
            <Label htmlFor="title" className="text-gray-900 dark:text-white">Title</Label>
            <Input
              id="title"
              placeholder="Give your work a compelling title..."
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="description" className="text-gray-900 dark:text-white">Description</Label>
            <Textarea
              id="description"
              placeholder="Tell the story behind your work, your process, inspiration..."
              className="mt-1"
              rows={4}
            />
          </div>

          <div>
            <Label htmlFor="tags" className="text-gray-900 dark:text-white">Tags</Label>
            <Input
              id="tags"
              placeholder="sustainable, upcycling, street style..."
              className="mt-1"
            />
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <Label className="text-gray-900 dark:text-white mb-3 block">
              Open for Collaboration?
            </Label>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <input type="checkbox" id="collaboration" className="rounded" />
                <label htmlFor="collaboration" className="text-sm text-gray-700 dark:text-gray-300">
                  I'm looking for collaborators on this project
                </label>
              </div>
              <Input placeholder="What kind of collaborators are you looking for?" />
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="Budget range (optional)" />
                <Input placeholder="Timeline" />
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => setShowCreateModal(false)}
              variant="outline"
              className="flex-1"
            >
              Save Draft
            </Button>
            <Button
              className="flex-1 bg-black hover:bg-gray-800"
            >
              <Send className="h-4 w-4 mr-2" />
              Share Talent
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Fashion Talent Hub
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Discover, connect, and collaborate with fashion creatives worldwide
              </p>
            </div>
            <Button 
              onClick={handleCreatePost}
              className="bg-black hover:bg-gray-800"
            >
              <Plus className="h-4 w-4 mr-2" />
              Share Talent
            </Button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-6 mb-4">
            {[
              { tab: 'explore', label: 'Explore', icon: Globe },
              { tab: 'trending', label: 'Trending', icon: TrendingUp },
              { tab: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
              { tab: 'collaborations', label: 'Collaborations', icon: Users },
              { tab: 'featured', label: 'Featured', icon: Crown }
            ].map(({ tab, label, icon: Icon }) => (
              <Button
                key={tab}
                variant={activeTab === tab ? 'default' : 'ghost'}
                onClick={() => setActiveTab(tab)}
                className={`${
                  activeTab === tab 
                    ? 'bg-black text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="h-4 w-4 mr-2" />
                {label}
              </Button>
            ))}
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search talents, skills, or projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
              <div className="flex border rounded-lg">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Events Banner */}
      <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                <span className="font-semibold">LIVE NOW</span>
              </div>
              <span>Fashion Week Paris Behind the Scenes with Maya Rodriguez</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm">2.3k watching</span>
              <Button size="sm" className="bg-white text-red-600 hover:bg-gray-100">
                Join Live
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 py-4">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold">12.4k</div>
              <div className="text-sm opacity-90">Active Creatives</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">3.8k</div>
              <div className="text-sm opacity-90">Projects Shared</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">890</div>
              <div className="text-sm opacity-90">Collaborations</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">156</div>
              <div className="text-sm opacity-90">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">$2.4M</div>
              <div className="text-sm opacity-90">Earned Together</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">24</div>
              <div className="text-sm opacity-90">Live Streams</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Trending Hashtags */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Trending Now</h3>
          <div className="flex flex-wrap gap-2">
            {['#SustainableFashion', '#StreetStyle', '#FashionTech', '#Upcycling', '#HandMade', '#FashionWeek', '#VintageStyle', '#EthicalFashion'].map((tag) => (
              <Badge key={tag} className="bg-gray-100 text-gray-800 hover:bg-gray-200 cursor-pointer px-3 py-1">
                {tag} <span className="ml-2 text-xs">+{Math.floor(Math.random() * 500) + 100}</span>
              </Badge>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className={`${
                  selectedCategory === category.id 
                    ? 'bg-black text-white' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className="h-4 w-4 mr-2" />
                {category.label}
              </Button>
            );
          })}
        </div>

        {/* Content based on active tab */}
        {activeTab === 'marketplace' ? (
          <div>
            {/* Marketplace Sub-navigation */}
            <div className="flex items-center gap-4 mb-6">
              {[
                { view: 'all', label: 'All Services', icon: ShoppingBag },
                { view: 'sell', label: 'For Sale', icon: CreditCard },
                { view: 'barter', label: 'Barter Exchange', icon: Repeat }
              ].map(({ view, label, icon: Icon }) => (
                <Button
                  key={view}
                  variant={marketplaceView === view ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setMarketplaceView(view)}
                  className={marketplaceView === view ? 'bg-black text-white' : ''}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {label}
                </Button>
              ))}
              <Button 
                onClick={() => setShowServiceModal(true)}
                className="ml-auto bg-green-600 hover:bg-green-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                List Service
              </Button>
            </div>

            {/* Services Grid */}
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {talentServices
                .filter(service => marketplaceView === 'all' || service.type === marketplaceView)
                .map((service) => (
                <Card key={service.id} className="group hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <div className="relative">
                    <img 
                      src={service.images[0]} 
                      alt={service.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge className={`${
                        service.type === 'sell' ? 'bg-green-600' : 'bg-blue-600'
                      } text-white`}>
                        {service.type === 'sell' ? 'For Sale' : 'Barter'}
                      </Badge>
                    </div>
                    {service.featured && (
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-yellow-500 text-black">
                          <Crown className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      </div>
                    )}
                  </div>

                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <img 
                        src={service.creator.avatar} 
                        alt={service.creator.name}
                        className="w-8 h-8 rounded-full"
                      />
                      <div>
                        <h4 className="font-medium text-sm">{service.creator.name}</h4>
                        <div className="flex items-center gap-1">
                          <div className="flex text-yellow-400 text-xs">
                            {'★'.repeat(Math.floor(service.rating))}
                          </div>
                          <span className="text-xs text-gray-500">({service.reviews})</span>
                        </div>
                      </div>
                    </div>

                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                      {service.title}
                    </h3>

                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                      {service.description}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {service.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {service.type === 'sell' ? (
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-lg font-bold text-green-600">${service.price}</span>
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Timer className="h-3 w-3" />
                            {service.deliveryTime}
                          </div>
                        </div>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          Order Now
                        </Button>
                      </div>
                    ) : (
                      <div>
                        <div className="mb-2">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Looking for:
                          </span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {service.barterFor?.slice(0, 2).map((item) => (
                              <Badge key={item} className="bg-blue-100 text-blue-800 text-xs">
                                {item}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700">
                          <Repeat className="h-3 w-3 mr-1" />
                          Propose Trade
                        </Button>
                      </div>
                    )}

                    <div className="flex items-center gap-4 text-xs text-gray-500 mt-3 pt-3 border-t">
                      <span className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" />
                        {service.completed} completed
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3" />
                        {service.rating}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <div>
            {/* Talent Grid */}
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'grid-cols-1'
            }`}>
              {talentPosts.map((post) => (
                <TalentCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        )}

        {/* Featured Collaborations */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Users className="h-5 w-5" />
            Active Collaborations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border">
              <h4 className="font-medium mb-2">Sustainable Fashion Collective</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Looking for 3 more designers for eco-friendly collection</p>
              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  <img className="w-6 h-6 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=50&h=50&fit=crop&crop=face" alt="" />
                  <img className="w-6 h-6 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face" alt="" />
                </div>
                <Button size="sm" className="bg-green-600 hover:bg-green-700">Join</Button>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border">
              <h4 className="font-medium mb-2">Fashion Week Documentation</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Photographer + videographer needed for Paris Fashion Week</p>
              <div className="flex items-center justify-between">
                <Badge className="bg-blue-100 text-blue-800">$2,500</Badge>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Apply</Button>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border">
              <h4 className="font-medium mb-2">Tech Fashion Startup</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Seeking fashion designers for smart clothing line</p>
              <div className="flex items-center justify-between">
                <Badge className="bg-purple-100 text-purple-800">Equity</Badge>
                <Button size="sm" className="bg-purple-600 hover:bg-purple-700">Learn More</Button>
              </div>
            </div>
          </div>
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" className="px-8">
            Load More Talent
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>

        {/* Virtual Events Section */}
        <div className="mt-16 bg-black text-white rounded-xl p-8">
          <h3 className="text-2xl font-bold mb-6 text-center">Upcoming Virtual Events</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/10 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Monitor className="h-6 w-6" />
                <div>
                  <h4 className="font-semibold">Fashion Design Masterclass</h4>
                  <p className="text-sm opacity-80">with Stella McCartney</p>
                </div>
              </div>
              <p className="text-sm mb-4">Learn sustainable design principles and pattern making techniques</p>
              <div className="flex items-center justify-between">
                <span className="text-sm">Tomorrow, 3:00 PM EST</span>
                <Button size="sm" className="bg-white text-black hover:bg-gray-100">
                  Register
                </Button>
              </div>
            </div>
            <div className="bg-white/10 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Wifi className="h-6 w-6" />
                <div>
                  <h4 className="font-semibold">Portfolio Review Session</h4>
                  <p className="text-sm opacity-80">Live feedback from industry experts</p>
                </div>
              </div>
              <p className="text-sm mb-4">Get professional feedback on your fashion portfolio</p>
              <div className="flex items-center justify-between">
                <span className="text-sm">Friday, 7:00 PM EST</span>
                <Button size="sm" className="bg-white text-black hover:bg-gray-100">
                  Join Queue
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Stream Modal */}
      {showLiveModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 max-w-lg w-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Go Live</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowLiveModal(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="space-y-4">
              <div>
                <Label>Stream Title</Label>
                <Input placeholder="What are you working on today?" className="mt-1" />
              </div>
              <div>
                <Label>Category</Label>
                <Select>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="design">Design Process</SelectItem>
                    <SelectItem value="tutorial">Tutorial</SelectItem>
                    <SelectItem value="review">Portfolio Review</SelectItem>
                    <SelectItem value="q&a">Q&A Session</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-3">
                <Button onClick={() => setShowLiveModal(false)} variant="outline" className="flex-1">
                  Cancel
                </Button>
                <Button className="flex-1 bg-red-600 hover:bg-red-700">
                  <Radio className="h-4 w-4 mr-2" />
                  Start Live Stream
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mentorship Modal */}
      {showMentorshipModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Find a Mentor</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowMentorshipModal(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  name: 'Sarah Chen',
                  specialty: 'Sustainable Fashion Designer',
                  experience: '15 years at Patagonia',
                  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
                  rating: 4.9,
                  price: '$150/hour'
                },
                {
                  name: 'Marcus Rodriguez',
                  specialty: 'Fashion Tech Entrepreneur',
                  experience: 'Founded 3 fashion startups',
                  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
                  rating: 4.8,
                  price: '$200/hour'
                }
              ].map((mentor) => (
                <div key={mentor.name} className="border rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <img src={mentor.avatar} alt={mentor.name} className="w-12 h-12 rounded-full" />
                    <div>
                      <h4 className="font-semibold">{mentor.name}</h4>
                      <p className="text-sm text-gray-600">{mentor.specialty}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{mentor.experience}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex text-yellow-400">
                        {'★'.repeat(Math.floor(mentor.rating))}
                      </div>
                      <span className="text-sm">{mentor.rating}</span>
                    </div>
                    <span className="font-semibold">{mentor.price}</span>
                  </div>
                  <Button className="w-full mt-3 bg-blue-600 hover:bg-blue-700">
                    Book Session
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Service Listing Modal */}
      {showServiceModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                List Your Service
              </h2>
              <Button variant="ghost" size="sm" onClick={() => setShowServiceModal(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-6">
              <div>
                <Label className="text-gray-900 dark:text-white mb-3 block">Service Type</Label>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="flex flex-col items-center p-4 h-auto">
                    <CreditCard className="h-6 w-6 mb-2" />
                    <span className="font-medium">Sell Service</span>
                    <span className="text-xs text-gray-500">Set a fixed price</span>
                  </Button>
                  <Button variant="outline" className="flex flex-col items-center p-4 h-auto">
                    <Repeat className="h-6 w-6 mb-2" />
                    <span className="font-medium">Barter Exchange</span>
                    <span className="text-xs text-gray-500">Trade for other services</span>
                  </Button>
                </div>
              </div>

              <div>
                <Label htmlFor="service-title">Service Title</Label>
                <Input
                  id="service-title"
                  placeholder="e.g., Custom Fashion Design Consultation"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="service-description">Description</Label>
                <Textarea
                  id="service-description"
                  placeholder="Describe your service, what's included, your experience..."
                  className="mt-1"
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="design">Fashion Design</SelectItem>
                      <SelectItem value="styling">Styling</SelectItem>
                      <SelectItem value="photography">Photography</SelectItem>
                      <SelectItem value="illustration">Illustration</SelectItem>
                      <SelectItem value="tech">Fashion Tech</SelectItem>
                      <SelectItem value="consulting">Consulting</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="delivery-time">Delivery Time</Label>
                  <Select>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select timeline" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-day">1 Day</SelectItem>
                      <SelectItem value="3-days">3 Days</SelectItem>
                      <SelectItem value="1-week">1 Week</SelectItem>
                      <SelectItem value="2-weeks">2 Weeks</SelectItem>
                      <SelectItem value="1-month">1 Month</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="pricing">Pricing & Exchange</Label>
                <div className="mt-2 space-y-3">
                  <Input placeholder="Price (e.g., $250)" />
                  <Input placeholder="Or list what you'd like to trade for (e.g., Photography, 3D Modeling)" />
                </div>
              </div>

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Package className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                  Upload Portfolio Examples
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  Show examples of your work to attract clients
                </p>
                <Button variant="outline">
                  Choose Files
                </Button>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setShowServiceModal(false)}
                  variant="outline"
                  className="flex-1"
                >
                  Save as Draft
                </Button>
                <Button className="flex-1 bg-green-600 hover:bg-green-700">
                  <Tag className="h-4 w-4 mr-2" />
                  List Service
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Post Modal */}
      {showCreateModal && <CreatePostModal />}
    </div>
  );
}