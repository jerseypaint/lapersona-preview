import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { 
  Heart, MessageCircle, Search, Filter, Settings, Plus, Share2, Flag, 
  Bookmark, Eye, EyeOff, Clock, TrendingUp, Star, Send, Copy, Link,
  Shield, Lock, ThumbsUp, ThumbsDown, MoreHorizontal, Calendar,
  Users, Target, BarChart3, HelpCircle, Lightbulb, Award
} from "lucide-react";

interface FashionConfession {
  id: string;
  title: string;
  confession: string;
  category: 'fashion-mistake' | 'guilty-pleasure' | 'secret-obsession' | 'shopping-addiction' | 'style-regret' | 'crush-confession' | 'trend-prediction' | 'brand-experience' | 'fashion-fail' | 'style-discovery';
  subcategory?: string;
  timestamp: string;
  likes: number;
  dislikes: number;
  comments: number;
  shares: number;
  bookmarks: number;
  isAnonymous: boolean;
  mood: 'embarrassed' | 'proud' | 'regretful' | 'shameless' | 'confused' | 'excited' | 'angry' | 'hopeful' | 'nostalgic' | 'guilty';
  intensity: number; // 1-10 scale
  tags: string[];
  ageRange: string;
  location: string;
  budgetRange?: string;
  isVerified: boolean;
  hasPhotos: boolean;
  hasVideo: boolean;
  engagement: {
    totalViews: number;
    uniqueViewers: number;
    avgReadTime: number;
    shareCount: number;
  };
  author?: {
    username: string;
    avatar?: string;
    level: string;
    badges: string[];
  };
}

interface Comment {
  id: string;
  confessionId: string;
  content: string;
  author: string;
  timestamp: string;
  likes: number;
  isAnonymous: boolean;
  replies: Comment[];
}

interface SupportResource {
  id: string;
  title: string;
  type: 'article' | 'therapist' | 'support-group' | 'helpline';
  description: string;
  rating: number;
  price?: string;
  availability: string;
}

const mockConfessions: FashionConfession[] = [
  {
    id: '1',
    title: 'My $4,500 Birkin Bag Regret',
    confession: 'I saw this gorgeous Birkin bag at the boutique and I just HAD to have it. I used my entire monthly salary of $4,500 plus dipped into my emergency savings. For three months straight, I lived on instant ramen and avoided going out with friends. The worst part? I\'m too scared to actually use the bag because I might damage it. It sits in my closet in its dust bag, mocking me every morning. My friends think I\'m financially responsible but I\'m actually broke because of one impulsive luxury purchase.',
    category: 'shopping-addiction',
    subcategory: 'Luxury Impulse',
    timestamp: '2024-01-15T10:30:00Z',
    likes: 342,
    dislikes: 23,
    comments: 89,
    shares: 45,
    bookmarks: 156,
    isAnonymous: true,
    mood: 'regretful',
    intensity: 9,
    tags: ['hermes', 'birkin', 'luxury', 'debt', 'impulse-buying', 'financial-stress'],
    ageRange: '25-30',
    location: 'New York, NY',
    budgetRange: '$3000-5000/month',
    isVerified: true,
    hasPhotos: false,
    hasVideo: false,
    engagement: {
      totalViews: 2847,
      uniqueViewers: 1923,
      avgReadTime: 45.2,
      shareCount: 67
    },
    author: {
      username: 'StyleSeeker92',
      level: 'Community Supporter',
      badges: ['First Confession', 'Honest Truth Teller', 'Financial Awareness']
    }
  },
  {
    id: '2',
    title: 'Wearing Fast Fashion to Fashion Week',
    confession: 'I attended three major Fashion Week events this year wearing the same $29 Zara blazer, $15 H&M pants, and $40 Target shoes. I just changed my accessories and hair each time. Everyone complimented my "different looks" and asked where I got my pieces. I smiled and said vague things like "oh, this old thing" while dying inside knowing I was surrounded by people wearing $3000 outfits. The irony? I got more genuine compliments than people in head-to-toe designer.',
    category: 'fashion-fail',
    subcategory: 'Event Fashion',
    timestamp: '2024-01-14T15:45:00Z',
    likes: 1247,
    dislikes: 34,
    comments: 203,
    shares: 178,
    bookmarks: 389,
    isAnonymous: true,
    mood: 'proud',
    intensity: 6,
    tags: ['fashion-week', 'fast-fashion', 'budget-styling', 'confidence', 'authenticity'],
    ageRange: '22-27',
    location: 'Los Angeles, CA',
    budgetRange: '$500-1000/month',
    isVerified: true,
    hasPhotos: true,
    hasVideo: false,
    engagement: {
      totalViews: 8934,
      uniqueViewers: 6721,
      avgReadTime: 52.8,
      shareCount: 234
    },
    author: {
      username: 'BudgetFashionista',
      level: 'Style Influencer',
      badges: ['Viral Post', 'Budget Genius', 'Authenticity Advocate']
    }
  },
  {
    id: '3',
    title: 'I Stalk My Ex\'s New Girlfriend\'s Outfits',
    confession: 'Every morning I check my ex\'s new girlfriend\'s Instagram to see what she\'s wearing. Not because I miss him, but because she has incredible style and I\'ve been secretly copying her outfits for 6 months. I\'ve bought similar pieces to what she wears and even got the same haircut. My friends keep complimenting my "glow up" not knowing it\'s just me channeling someone else\'s aesthetic. I\'ve spent over $1200 trying to recreate her looks. She\'s unknowingly become my style icon and I feel both grateful and guilty.',
    category: 'secret-obsession',
    subcategory: 'Style Inspiration',
    timestamp: '2024-01-13T20:15:00Z',
    likes: 892,
    dislikes: 67,
    comments: 154,
    shares: 89,
    bookmarks: 267,
    isAnonymous: true,
    mood: 'guilty',
    intensity: 7,
    tags: ['style-copying', 'social-media', 'inspiration', 'identity', 'relationship'],
    ageRange: '20-25',
    location: 'Chicago, IL',
    budgetRange: '$200-500/month',
    isVerified: false,
    hasPhotos: false,
    hasVideo: false,
    engagement: {
      totalViews: 4521,
      uniqueViewers: 3287,
      avgReadTime: 38.7,
      shareCount: 134
    }
  },
  {
    id: '4',
    title: 'My Designer Consignment Store Side Hustle',
    confession: 'I\'ve been buying designer pieces from wealthy neighborhoods\' garage sales and estate sales for dirt cheap, then reselling them on consignment for 10-20x the price. Last month I found a pristine Chanel bag for $50 and sold it for $2800. I\'ve made over $15k this year from this "hobby" but I feel like I\'m deceiving people somehow, even though everything is authentic and I\'m providing a service. My family thinks I\'m just really good at finding deals for myself.',
    category: 'guilty-pleasure',
    subcategory: 'Side Business',
    timestamp: '2024-01-12T14:22:00Z',
    likes: 567,
    dislikes: 12,
    comments: 78,
    shares: 34,
    bookmarks: 145,
    isAnonymous: true,
    mood: 'excited',
    intensity: 5,
    tags: ['consignment', 'business', 'designer', 'profit', 'entrepreneurship'],
    ageRange: '28-35',
    location: 'Beverly Hills, CA',
    budgetRange: '$1000-3000/month',
    isVerified: true,
    hasPhotos: false,
    hasVideo: false,
    engagement: {
      totalViews: 3456,
      uniqueViewers: 2891,
      avgReadTime: 41.3,
      shareCount: 89
    }
  }
];

const mockSupportResources: SupportResource[] = [
  {
    id: '1',
    title: 'Dr. Sarah Thompson - Fashion Psychology Specialist',
    type: 'therapist',
    description: 'Specialized therapist helping with shopping addiction, body image, and style-related anxiety.',
    rating: 4.9,
    price: '$120/session',
    availability: 'Available weekdays'
  },
  {
    id: '2',
    title: 'Financial Recovery from Fashion Spending',
    type: 'support-group',
    description: 'Weekly support group for those recovering from compulsive fashion spending.',
    rating: 4.7,
    availability: 'Tuesdays 7PM EST'
  },
  {
    id: '3',
    title: 'Mindful Shopping: Breaking the Cycle',
    type: 'article',
    description: 'Comprehensive guide to developing healthy shopping habits and overcoming impulse purchases.',
    rating: 4.8,
    availability: 'Available now'
  }
];

export default function FashionConfessions() {
  const { toast } = useToast();
  
  // Enhanced state management
  const [activeTab, setActiveTab] = useState('latest');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredConfessions, setFilteredConfessions] = useState(mockConfessions);
  const [selectedConfession, setSelectedConfession] = useState<FashionConfession | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showNewConfession, setShowNewConfession] = useState(false);
  
  // Filter states
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [moodFilter, setMoodFilter] = useState('all');
  const [intensityFilter, setIntensityFilter] = useState([1, 10]);
  const [sortBy, setSortBy] = useState('recent');
  
  // User interaction states
  const [userReactions, setUserReactions] = useState<Record<string, 'like' | 'dislike' | null>>({});
  const [bookmarkedConfessions, setBookmarkedConfessions] = useState<string[]>([]);
  
  // New confession form
  const [newConfession, setNewConfession] = useState({
    title: '',
    confession: '',
    category: '',
    mood: '',
    intensity: 5,
    isAnonymous: true,
    tags: [] as string[]
  });

  // Enhanced filtering logic
  useEffect(() => {
    let filtered = [...mockConfessions];
    
    if (searchQuery) {
      filtered = filtered.filter(confession => 
        confession.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        confession.confession.toLowerCase().includes(searchQuery.toLowerCase()) ||
        confession.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(confession => confession.category === categoryFilter);
    }
    
    if (moodFilter !== 'all') {
      filtered = filtered.filter(confession => confession.mood === moodFilter);
    }
    
    filtered = filtered.filter(confession => 
      confession.intensity >= intensityFilter[0] && confession.intensity <= intensityFilter[1]
    );
    
    // Sorting
    switch (sortBy) {
      case 'popular':
        filtered.sort((a, b) => b.likes - a.likes);
        break;
      case 'controversial':
        filtered.sort((a, b) => (b.likes + b.dislikes) - (a.likes + a.dislikes));
        break;
      case 'recent':
      default:
        filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        break;
    }
    
    setFilteredConfessions(filtered);
  }, [searchQuery, categoryFilter, moodFilter, intensityFilter, sortBy]);

  const handleReaction = (confessionId: string, reaction: 'like' | 'dislike') => {
    setUserReactions(prev => ({
      ...prev,
      [confessionId]: prev[confessionId] === reaction ? null : reaction
    }));
    
    toast({
      title: reaction === 'like' ? "Liked confession" : "Disliked confession",
      description: "Your reaction has been recorded anonymously."
    });
  };

  const handleBookmark = (confessionId: string) => {
    setBookmarkedConfessions(prev => 
      prev.includes(confessionId) 
        ? prev.filter(id => id !== confessionId)
        : [...prev, confessionId]
    );
    
    toast({
      title: bookmarkedConfessions.includes(confessionId) ? "Removed from saved" : "Saved confession",
      description: "You can find saved confessions in the Saved tab."
    });
  };

  const getIntensityColor = (intensity: number) => {
    if (intensity <= 3) return 'bg-green-500';
    if (intensity <= 6) return 'bg-yellow-500';
    if (intensity <= 8) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getIntensityLabel = (intensity: number) => {
    if (intensity <= 3) return 'Mild';
    if (intensity <= 6) return 'Moderate';
    if (intensity <= 8) return 'Strong';
    return 'Intense';
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = Math.floor((now.getTime() - time.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    const diffInWeeks = Math.floor(diffInDays / 7);
    return `${diffInWeeks}w ago`;
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Enhanced Header */}
          <div className="mb-8">
            <div className="text-center mb-6">
              <h1 className="text-4xl font-bold text-black mb-4 flex items-center justify-center gap-3">
                <span className="text-3xl">🤫</span>
                Anonymous Fashion Confessions
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                A safe space to share your deepest fashion truths, secrets, and discoveries. Every story matters.
              </p>
            </div>
            
            {/* Enhanced Controls */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
              <Dialog open={showNewConfession} onOpenChange={setShowNewConfession}>
                <DialogTrigger asChild>
                  <Button className="bg-black text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Share Confession
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white border-black">
                  <DialogHeader>
                    <DialogTitle className="text-black text-xl flex items-center gap-2">
                      <Shield className="w-5 h-5 text-green-600" />
                      Share Your Fashion Confession
                    </DialogTitle>
                    <p className="text-gray-600 text-sm">
                      Share your story anonymously and securely. Your identity will remain protected.
                    </p>
                  </DialogHeader>
                  
                  <div className="space-y-6">
                    {/* Privacy Notice */}
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-green-800 mb-1">Your Privacy is Protected</h4>
                          <p className="text-green-700 text-sm">
                            All confessions are encrypted and stored securely. You can choose to remain completely anonymous or use a username.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Basic Information */}
                    <div className="space-y-4">
                      <div>
                        <Label className="text-black font-medium mb-2 block">
                          Confession Title <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          placeholder="Give your confession a compelling title..."
                          className="border-black text-black placeholder-gray-500"
                          maxLength={100}
                          value={newConfession.title}
                          onChange={(e) => setNewConfession(prev => ({ ...prev, title: e.target.value }))}
                        />
                        <p className="text-xs text-gray-500 mt-1">Make it catchy but respectful (max 100 characters)</p>
                      </div>

                      <div>
                        <Label className="text-black font-medium mb-2 block">
                          Your Story <span className="text-red-500">*</span>
                        </Label>
                        <textarea
                          placeholder="Share your fashion confession in detail. What happened? How did it make you feel? What did you learn?"
                          className="w-full min-h-[150px] p-3 border border-black rounded-md text-black placeholder-gray-500 resize-y"
                          maxLength={2000}
                          value={newConfession.confession}
                          onChange={(e) => setNewConfession(prev => ({ ...prev, confession: e.target.value }))}
                        />
                        <p className="text-xs text-gray-500 mt-1">Be authentic and detailed (max 2000 characters)</p>
                      </div>
                    </div>

                    {/* Category and Mood */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-black font-medium mb-2 block">Category</Label>
                        <Select value={newConfession.category} onValueChange={(value) => setNewConfession(prev => ({ ...prev, category: value }))}>
                          <SelectTrigger className="border-black text-black">
                            <SelectValue placeholder="Choose category" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="fashion-mistake">Fashion Mistakes</SelectItem>
                            <SelectItem value="guilty-pleasure">Guilty Pleasures</SelectItem>
                            <SelectItem value="secret-obsession">Secret Obsessions</SelectItem>
                            <SelectItem value="shopping-addiction">Shopping Addiction</SelectItem>
                            <SelectItem value="style-regret">Style Regrets</SelectItem>
                            <SelectItem value="crush-confession">Crush Confessions</SelectItem>
                            <SelectItem value="trend-prediction">Trend Predictions</SelectItem>
                            <SelectItem value="brand-experience">Brand Experiences</SelectItem>
                            <SelectItem value="fashion-fail">Fashion Fails</SelectItem>
                            <SelectItem value="style-discovery">Style Discoveries</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="text-black font-medium mb-2 block">Current Mood</Label>
                        <Select value={newConfession.mood} onValueChange={(value) => setNewConfession(prev => ({ ...prev, mood: value }))}>
                          <SelectTrigger className="border-black text-black">
                            <SelectValue placeholder="How are you feeling?" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="embarrassed">😳 Embarrassed</SelectItem>
                            <SelectItem value="proud">😊 Proud</SelectItem>
                            <SelectItem value="regretful">😔 Regretful</SelectItem>
                            <SelectItem value="shameless">😎 Shameless</SelectItem>
                            <SelectItem value="confused">🤔 Confused</SelectItem>
                            <SelectItem value="excited">🤩 Excited</SelectItem>
                            <SelectItem value="angry">😠 Angry</SelectItem>
                            <SelectItem value="hopeful">🙏 Hopeful</SelectItem>
                            <SelectItem value="nostalgic">💭 Nostalgic</SelectItem>
                            <SelectItem value="guilty">😅 Guilty</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Intensity and Details */}
                    <div className="space-y-4">
                      <div>
                        <Label className="text-black font-medium mb-2 block">Emotional Intensity</Label>
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-gray-600">Mild</span>
                          <div className="flex-1 flex items-center gap-2">
                            {[1, 2, 3, 4, 5].map((level) => (
                              <button
                                key={level}
                                onClick={() => setNewConfession(prev => ({ ...prev, intensity: level }))}
                                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all
                                  ${newConfession.intensity === level 
                                    ? 'border-black bg-black text-white' 
                                    : level <= 2 
                                      ? 'border-green-400 bg-green-100 text-green-700 hover:bg-green-200' 
                                      : level <= 4 
                                        ? 'border-yellow-400 bg-yellow-100 text-yellow-700 hover:bg-yellow-200' 
                                        : 'border-red-400 bg-red-100 text-red-700 hover:bg-red-200'
                                  }`}
                              >
                                {level}
                              </button>
                            ))}
                          </div>
                          <span className="text-sm text-gray-600">Intense</span>
                        </div>
                      </div>

                      <div>
                        <Label className="text-black font-medium mb-2 block">Tags (Optional)</Label>
                        <Input
                          placeholder="Add tags separated by commas (e.g., vintage, thrifting, designer)"
                          className="border-black text-black placeholder-gray-500"
                          onChange={(e) => {
                            const tagString = e.target.value;
                            const tagsArray = tagString.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
                            setNewConfession(prev => ({ ...prev, tags: tagsArray }));
                          }}
                        />
                        <p className="text-xs text-gray-500 mt-1">Help others find your story with relevant tags</p>
                      </div>
                    </div>

                    {/* Privacy Settings */}
                    <div className="space-y-4 p-4 border border-gray-200 rounded-lg">
                      <h4 className="font-medium text-black">Privacy Settings</h4>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-black font-medium">Post Anonymously</Label>
                          <p className="text-xs text-gray-600">Hide your username and profile</p>
                        </div>
                        <Switch 
                          checked={newConfession.isAnonymous} 
                          onCheckedChange={(checked) => setNewConfession(prev => ({ ...prev, isAnonymous: checked }))}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-black font-medium">Allow Comments</Label>
                          <p className="text-xs text-gray-600">Let others respond to your confession</p>
                        </div>
                        <Switch defaultChecked />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-black font-medium">Share Location</Label>
                          <p className="text-xs text-gray-600">Show general region (e.g., "West Coast")</p>
                        </div>
                        <Switch />
                      </div>
                    </div>

                    {/* Optional Photo Upload */}
                    <div className="space-y-3">
                      <Label className="text-black font-medium">Add Photos (Optional)</Label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <div className="text-gray-400 mb-2">
                          <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                          </svg>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          Drag & drop photos here, or click to select
                        </p>
                        <p className="text-xs text-gray-500">
                          Maximum 3 photos, 5MB each. Photos will be automatically blurred to protect privacy.
                        </p>
                        <Button variant="outline" className="mt-3 border-black text-black">
                          Choose Files
                        </Button>
                      </div>
                    </div>

                    {/* Content Guidelines */}
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <h4 className="font-medium text-black mb-2">Community Guidelines</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Be respectful and supportive of others</li>
                        <li>• No harassment, hate speech, or discrimination</li>
                        <li>• Avoid sharing personal information of others</li>
                        <li>• Keep content appropriate and relevant to fashion</li>
                        <li>• No spam, advertising, or self-promotion</li>
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <Button 
                        variant="outline" 
                        onClick={() => setShowNewConfession(false)}
                        className="border-black text-black"
                      >
                        Cancel
                      </Button>
                      <div className="flex items-center gap-3">
                        <Button variant="outline" className="border-gray-400 text-gray-600">
                          Save as Draft
                        </Button>
                        <Button 
                          onClick={() => {
                            // Validate form
                            if (!newConfession.title || !newConfession.confession) {
                              toast({
                                title: "Please fill in required fields",
                                description: "Title and story are required to share your confession."
                              });
                              return;
                            }
                            
                            // Reset form and close dialog
                            setNewConfession({
                              title: '',
                              confession: '',
                              category: '',
                              mood: '',
                              intensity: 5,
                              isAnonymous: true,
                              tags: []
                            });
                            setShowNewConfession(false);
                            
                            toast({
                              title: "Confession shared successfully!",
                              description: "Your story has been posted anonymously and securely."
                            });
                          }}
                          className="bg-black text-white"
                          disabled={!newConfession.title || !newConfession.confession}
                        >
                          <Shield className="w-4 h-4 mr-2" />
                          Share Confession
                        </Button>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog open={showFilters} onOpenChange={setShowFilters}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="border-black text-black">
                    <Filter className="h-4 w-4 mr-2" />
                    Filters {categoryFilter !== 'all' || moodFilter !== 'all' ? '(Active)' : ''}
                  </Button>
                </DialogTrigger>
              </Dialog>

              <Dialog open={showSettings} onOpenChange={setShowSettings}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="border-black text-black">
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Button>
                </DialogTrigger>
              </Dialog>
            </div>

            {/* Enhanced Search & Sort */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 max-w-4xl mx-auto">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search confessions, tags, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-black text-black placeholder-gray-500"
                />
              </div>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48 border-black text-black">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent className="bg-white border-black">
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="controversial">Most Controversial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Enhanced Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
              <div className="text-center p-4 border border-black rounded-lg">
                <div className="text-2xl font-bold text-black">2.7K</div>
                <div className="text-sm text-gray-600">Total Confessions</div>
              </div>
              <div className="text-center p-4 border border-black rounded-lg">
                <div className="text-2xl font-bold text-black">127</div>
                <div className="text-sm text-gray-600">Today</div>
              </div>
              <div className="text-center p-4 border border-black rounded-lg">
                <div className="text-2xl font-bold text-black">4.8</div>
                <div className="text-sm text-gray-600">Avg Rating</div>
              </div>
              <div className="text-center p-4 border border-black rounded-lg">
                <div className="text-2xl font-bold text-black">89%</div>
                <div className="text-sm text-gray-600">Anonymous</div>
              </div>
            </div>

            {/* Active filters display */}
            {(categoryFilter !== 'all' || moodFilter !== 'all') && (
              <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                <span className="text-sm text-gray-600">Active filters:</span>
                {categoryFilter !== 'all' && (
                  <Badge variant="outline" className="border-black text-black">
                    {categoryFilter} 
                    <button onClick={() => setCategoryFilter('all')} className="ml-1">×</button>
                  </Badge>
                )}
                {moodFilter !== 'all' && (
                  <Badge variant="outline" className="border-black text-black">
                    {moodFilter}
                    <button onClick={() => setMoodFilter('all')} className="ml-1">×</button>
                  </Badge>
                )}
              </div>
            )}
          </div>

          {/* Navigation Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8 bg-white border border-black">
              <TabsTrigger value="latest" className="data-[state=active]:bg-black data-[state=active]:text-white">
                Latest
              </TabsTrigger>
              <TabsTrigger value="trending" className="data-[state=active]:bg-black data-[state=active]:text-white">
                Trending
              </TabsTrigger>
              <TabsTrigger value="support" className="data-[state=active]:bg-black data-[state=active]:text-white">
                Support
              </TabsTrigger>
              <TabsTrigger value="saved" className="data-[state=active]:bg-black data-[state=active]:text-white">
                Saved
              </TabsTrigger>
            </TabsList>

            <TabsContent value="latest">
              <div className="space-y-6">
                {filteredConfessions.map((confession) => (
                  <Card key={confession.id} className="border-2 border-black bg-white overflow-hidden">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-3">
                            {confession.author && (
                              <div className="flex items-center gap-2">
                                <Avatar className="h-6 w-6 border border-black">
                                  <AvatarFallback className="text-xs bg-gray-100 text-black">
                                    {confession.author.username.charAt(0).toUpperCase()}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-sm text-gray-600">{confession.author.username}</span>
                                <Badge variant="outline" className="text-xs border-black text-black">
                                  {confession.author.level}
                                </Badge>
                              </div>
                            )}
                            {confession.isAnonymous && !confession.author && (
                              <div className="flex items-center gap-2">
                                <Shield className="h-4 w-4 text-green-600" />
                                <span className="text-sm text-green-600 font-medium">Anonymous User</span>
                              </div>
                            )}
                            <span className="text-xs text-gray-500 ml-auto">
                              {formatTimeAgo(confession.timestamp)}
                            </span>
                          </div>
                          
                          <CardTitle className="text-xl text-black mb-3 leading-tight cursor-pointer" 
                                     onClick={() => setSelectedConfession(confession)}>
                            {confession.title}
                          </CardTitle>
                          
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <Badge variant="outline" className="text-xs border-black text-black">
                              {confession.category.replace('-', ' ')}
                            </Badge>
                            <Badge variant="outline" className="text-xs border-gray-400 text-gray-600">
                              {confession.mood}
                            </Badge>
                            <div className="flex items-center gap-1">
                              <div className={`w-2 h-2 rounded-full ${getIntensityColor(confession.intensity)}`}></div>
                              <span className="text-xs text-gray-500">{getIntensityLabel(confession.intensity)}</span>
                            </div>
                            {confession.isVerified && (
                              <Badge className="bg-blue-100 text-blue-700 text-xs">
                                <Star className="w-3 h-3 mr-1" />
                                Verified
                              </Badge>
                            )}
                            {confession.hasPhotos && (
                              <Badge variant="outline" className="text-xs border-purple-400 text-purple-600">
                                📷 Photos
                              </Badge>
                            )}
                          </div>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-1 mb-3">
                            {confession.tags.slice(0, 4).map(tag => (
                              <Badge key={tag} variant="outline" className="text-xs border-gray-300 text-gray-600">
                                #{tag}
                              </Badge>
                            ))}
                            {confession.tags.length > 4 && (
                              <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">
                                +{confession.tags.length - 4} more
                              </Badge>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex flex-col items-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleBookmark(confession.id)}
                            className="text-gray-400"
                          >
                            <Bookmark className={`w-4 h-4 ${bookmarkedConfessions.includes(confession.id) ? 'fill-current text-yellow-500' : ''}`} />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-gray-400">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      <p className="text-gray-800 mb-4 leading-relaxed text-base cursor-pointer"
                         onClick={() => setSelectedConfession(confession)}>
                        {confession.confession.length > 300 
                          ? `${confession.confession.substring(0, 300)}...` 
                          : confession.confession}
                      </p>
                      
                      {/* Engagement Stats */}
                      <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            <span>{confession.engagement.totalViews.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{confession.engagement.avgReadTime}s avg</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            <span>{confession.engagement.uniqueViewers.toLocaleString()} readers</span>
                          </div>
                        </div>
                        <div className="text-xs text-gray-500">
                          {confession.ageRange} • {confession.location}
                        </div>
                      </div>
                      
                      {/* Interaction Buttons */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleReaction(confession.id, 'like')}
                            className={`${userReactions[confession.id] === 'like' ? 'bg-red-50 text-red-600' : 'text-gray-600'}`}
                          >
                            <Heart className={`w-4 h-4 mr-1 ${userReactions[confession.id] === 'like' ? 'fill-current' : ''}`} />
                            {confession.likes}
                          </Button>
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedConfession(confession)}
                            className="text-gray-600"
                          >
                            <MessageCircle className="w-4 h-4 mr-1" />
                            {confession.comments}
                          </Button>
                          
                          <Button variant="ghost" size="sm" className="text-gray-600">
                            <Share2 className="w-4 h-4 mr-1" />
                            {confession.shares}
                          </Button>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleReaction(confession.id, 'dislike')}
                            className={`${userReactions[confession.id] === 'dislike' ? 'bg-gray-100 text-gray-700' : 'text-gray-400'}`}
                          >
                            <ThumbsDown className={`w-3 h-3 ${userReactions[confession.id] === 'dislike' ? 'fill-current' : ''}`} />
                            {confession.dislikes}
                          </Button>
                          
                          <Button variant="ghost" size="sm" className="text-gray-400">
                            <Flag className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                {filteredConfessions.length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-gray-400 mb-4">
                      <Search className="w-12 h-12 mx-auto mb-4" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-600 mb-2">No confessions found</h3>
                    <p className="text-gray-500">Try adjusting your search or filters</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="trending">
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-black">Trending This Week</h2>
                  <Badge className="bg-orange-100 text-orange-700">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Hot Topic
                  </Badge>
                </div>
                
                {filteredConfessions
                  .sort((a, b) => (b.likes + b.comments + b.shares) - (a.likes + a.comments + a.shares))
                  .slice(0, 2)
                  .map((confession) => (
                    <Card key={confession.id} className="border-2 border-black bg-white">
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <Badge className="bg-red-100 text-red-700">
                            🔥 Trending #{filteredConfessions.indexOf(confession) + 1}
                          </Badge>
                          <div className="text-xs text-gray-500">{formatTimeAgo(confession.timestamp)}</div>
                        </div>
                        <CardTitle className="text-xl text-black">{confession.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700 mb-4 leading-relaxed">
                          {confession.confession.substring(0, 200)}...
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm">
                            <span className="flex items-center gap-1 text-red-600">
                              <Heart className="w-4 h-4" />
                              {confession.likes}
                            </span>
                            <span className="flex items-center gap-1 text-blue-600">
                              <MessageCircle className="w-4 h-4" />
                              {confession.comments}
                            </span>
                            <span className="flex items-center gap-1 text-green-600">
                              <Share2 className="w-4 h-4" />
                              {confession.shares}
                            </span>
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="border-black text-black"
                            onClick={() => setSelectedConfession(confession)}
                          >
                            Read Full Story
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="support">
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-black mb-4">Support & Resources</h2>
                  <p className="text-gray-600">Professional help and community support for fashion-related concerns</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {mockSupportResources.map((resource) => (
                    <Card key={resource.id} className="border-black bg-white">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg text-black mb-2">{resource.title}</CardTitle>
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className="text-xs border-black text-black">
                                {resource.type}
                              </Badge>
                              <div className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-yellow-500 fill-current" />
                                <span className="text-xs text-gray-600">{resource.rating}</span>
                              </div>
                            </div>
                          </div>
                          {resource.price && (
                            <Badge className="bg-green-100 text-green-700">{resource.price}</Badge>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700 mb-4">{resource.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">{resource.availability}</span>
                          <Button className="bg-black text-white">
                            {resource.type === 'therapist' ? 'Book Session' : 
                             resource.type === 'support-group' ? 'Join Group' : 'Read More'}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                {/* Crisis Support */}
                <Card className="border-2 border-red-200 bg-red-50">
                  <CardHeader>
                    <CardTitle className="text-red-800 flex items-center gap-2">
                      <HelpCircle className="w-5 h-5" />
                      Crisis Support
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-red-700 mb-4">
                      If you're experiencing thoughts of self-harm or having a mental health crisis, please reach out immediately.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <Button className="bg-red-600 text-white">
                        Crisis Hotline: 988
                      </Button>
                      <Button variant="outline" className="border-red-600 text-red-600">
                        Emergency Chat
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="saved">
              <div className="space-y-6">
                {bookmarkedConfessions.length > 0 ? (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold text-black">Your Saved Confessions</h2>
                      <Badge variant="outline" className="border-black text-black">
                        {bookmarkedConfessions.length} saved
                      </Badge>
                    </div>
                    
                    {filteredConfessions
                      .filter(confession => bookmarkedConfessions.includes(confession.id))
                      .map((confession) => (
                        <Card key={confession.id} className="border-black bg-white">
                          <CardHeader>
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <CardTitle className="text-lg text-black mb-2">{confession.title}</CardTitle>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="text-xs border-black text-black">
                                    {confession.category.replace('-', ' ')}
                                  </Badge>
                                  <span className="text-xs text-gray-500">
                                    Saved • {formatTimeAgo(confession.timestamp)}
                                  </span>
                                </div>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleBookmark(confession.id)}
                                className="text-yellow-500"
                              >
                                <Bookmark className="w-4 h-4 fill-current" />
                              </Button>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="text-gray-700 mb-4">
                              {confession.confession.substring(0, 150)}...
                            </p>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="border-black text-black"
                              onClick={() => setSelectedConfession(confession)}
                            >
                              Read Full Confession
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                  </>
                ) : (
                  <div className="text-center py-12">
                    <Bookmark className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-medium text-gray-600 mb-2">No saved confessions yet</h3>
                    <p className="text-gray-500 mb-4">
                      Start saving confessions that resonate with you by clicking the bookmark icon
                    </p>
                    <Button 
                      variant="outline" 
                      className="border-black text-black"
                      onClick={() => setActiveTab('latest')}
                    >
                      Browse Confessions
                    </Button>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>

          {/* Enhanced Filter Dialog */}
          <Dialog open={showFilters} onOpenChange={setShowFilters}>
            <DialogContent className="max-w-2xl bg-white border-black">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Advanced Filters
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <Label className="text-black font-medium mb-2 block">Category</Label>
                    <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                      <SelectTrigger className="border-black text-black">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-black">
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="fashion-mistake">Fashion Mistakes</SelectItem>
                        <SelectItem value="guilty-pleasure">Guilty Pleasures</SelectItem>
                        <SelectItem value="secret-obsession">Secret Obsessions</SelectItem>
                        <SelectItem value="shopping-addiction">Shopping Addiction</SelectItem>
                        <SelectItem value="style-regret">Style Regrets</SelectItem>
                        <SelectItem value="crush-confession">Crush Confessions</SelectItem>
                        <SelectItem value="trend-prediction">Trend Predictions</SelectItem>
                        <SelectItem value="brand-experience">Brand Experiences</SelectItem>
                        <SelectItem value="fashion-fail">Fashion Fails</SelectItem>
                        <SelectItem value="style-discovery">Style Discoveries</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label className="text-black font-medium mb-2 block">Mood</Label>
                    <Select value={moodFilter} onValueChange={setMoodFilter}>
                      <SelectTrigger className="border-black text-black">
                        <SelectValue placeholder="All Moods" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-black">
                        <SelectItem value="all">All Moods</SelectItem>
                        <SelectItem value="embarrassed">Embarrassed</SelectItem>
                        <SelectItem value="proud">Proud</SelectItem>
                        <SelectItem value="regretful">Regretful</SelectItem>
                        <SelectItem value="shameless">Shameless</SelectItem>
                        <SelectItem value="confused">Confused</SelectItem>
                        <SelectItem value="excited">Excited</SelectItem>
                        <SelectItem value="angry">Angry</SelectItem>
                        <SelectItem value="hopeful">Hopeful</SelectItem>
                        <SelectItem value="nostalgic">Nostalgic</SelectItem>
                        <SelectItem value="guilty">Guilty</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowFilters(false)}
                    className="border-black text-black"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={() => {
                      setShowFilters(false);
                      toast({
                        title: "Filters applied",
                        description: "Confessions filtered successfully"
                      });
                    }}
                    className="bg-black text-white"
                  >
                    Apply Filters
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Settings Dialog */}
          <Dialog open={showSettings} onOpenChange={setShowSettings}>
            <DialogContent className="max-w-md bg-white border-black">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Privacy Settings
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-black font-medium">Anonymous Mode</Label>
                    <p className="text-xs text-gray-600">Hide your identity when viewing</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-black font-medium">Email Notifications</Label>
                    <p className="text-xs text-gray-600">Get notified of responses</p>
                  </div>
                  <Switch />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-black font-medium">Content Filter</Label>
                    <p className="text-xs text-gray-600">Hide sensitive content</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between pt-4">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowSettings(false)}
                    className="border-black text-black"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={() => {
                      setShowSettings(false);
                      toast({
                        title: "Settings saved",
                        description: "Your preferences have been updated"
                      });
                    }}
                    className="bg-black text-white"
                  >
                    Save Changes
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Detailed Confession Dialog */}
          {selectedConfession && (
            <Dialog open={!!selectedConfession} onOpenChange={() => setSelectedConfession(null)}>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white border-black">
                <DialogHeader>
                  <DialogTitle className="text-black text-xl">
                    {selectedConfession.title}
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    {selectedConfession.author && (
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8 border border-black">
                          <AvatarFallback className="bg-gray-100 text-black">
                            {selectedConfession.author.username.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="text-sm font-medium text-black">{selectedConfession.author.username}</div>
                          <div className="text-xs text-gray-500">{selectedConfession.author.level}</div>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="border-black text-black">
                        {selectedConfession.category.replace('-', ' ')}
                      </Badge>
                      <Badge variant="outline" className="border-gray-400 text-gray-600">
                        {selectedConfession.mood}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${getIntensityColor(selectedConfession.intensity)}`}></div>
                        <span className="text-xs text-gray-500">{getIntensityLabel(selectedConfession.intensity)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="prose max-w-none">
                    <p className="text-gray-800 leading-relaxed text-base">
                      {selectedConfession.confession}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {selectedConfession.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="border-gray-300 text-gray-600">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="text-center">
                      <div className="text-lg font-bold text-black">{selectedConfession.engagement.totalViews.toLocaleString()}</div>
                      <div className="text-xs text-gray-600">Total Views</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-black">{selectedConfession.engagement.uniqueViewers.toLocaleString()}</div>
                      <div className="text-xs text-gray-600">Unique Readers</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-black">{selectedConfession.engagement.avgReadTime}s</div>
                      <div className="text-xs text-gray-600">Avg Read Time</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-black">{selectedConfession.engagement.shareCount}</div>
                      <div className="text-xs text-gray-600">Shares</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-4">
                      <Button
                        variant="ghost"
                        onClick={() => handleReaction(selectedConfession.id, 'like')}
                        className={`${userReactions[selectedConfession.id] === 'like' ? 'bg-red-50 text-red-600' : 'text-gray-600'}`}
                      >
                        <Heart className={`w-4 h-4 mr-2 ${userReactions[selectedConfession.id] === 'like' ? 'fill-current' : ''}`} />
                        {selectedConfession.likes} Likes
                      </Button>
                      
                      <Button variant="ghost" className="text-gray-600">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        {selectedConfession.comments} Comments
                      </Button>
                      
                      <Button
                        variant="ghost"
                        onClick={() => handleBookmark(selectedConfession.id)}
                        className={`${bookmarkedConfessions.includes(selectedConfession.id) ? 'text-yellow-500' : 'text-gray-600'}`}
                      >
                        <Bookmark className={`w-4 h-4 mr-2 ${bookmarkedConfessions.includes(selectedConfession.id) ? 'fill-current' : ''}`} />
                        {bookmarkedConfessions.includes(selectedConfession.id) ? 'Saved' : 'Save'}
                      </Button>
                    </div>
                    
                    <Button
                      variant="outline"
                      onClick={() => setSelectedConfession(null)}
                      className="border-black text-black"
                    >
                      Close
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>
    </div>
  );
}