import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Heart, MessageCircle, Share2, Flag, Eye, EyeOff, Plus, Search, Filter, Clock, TrendingUp } from "lucide-react";

interface FashionConfession {
  id: string;
  title: string;
  confession: string;
  category: 'fashion-mistake' | 'guilty-pleasure' | 'secret-obsession' | 'shopping-addiction' | 'style-regret' | 'crush-confession';
  timestamp: string;
  likes: number;
  comments: number;
  isAnonymous: boolean;
  mood: 'embarrassed' | 'proud' | 'regretful' | 'shameless' | 'confused';
  tags: string[];
  ageRange: string;
  location: string;
}

const mockConfessions: FashionConfession[] = [
  {
    id: '1',
    title: 'I spent $800 on a designer belt I never wear',
    confession: 'I bought this Gucci belt because everyone had one on Instagram. It\'s been sitting in my closet for 8 months. I was trying so hard to fit in but now I realize it doesn\'t even match my style. The worst part? I used my rent money.',
    category: 'shopping-addiction',
    timestamp: '2024-12-15T10:30:00Z',
    likes: 342,
    comments: 67,
    isAnonymous: true,
    mood: 'regretful',
    tags: ['Designer', 'Instagram', 'Impulse Buy'],
    ageRange: '18-25',
    location: 'New York'
  },
  {
    id: '2',
    title: 'I secretly love wearing socks with sandals',
    confession: 'I know it\'s a fashion sin but I genuinely think socks with sandals look good on me. I do it when I\'m home alone and feel so comfortable. Sometimes I even wear it to the grocery store and pretend it was an accident.',
    category: 'guilty-pleasure',
    timestamp: '2024-12-14T15:45:00Z',
    likes: 189,
    comments: 23,
    isAnonymous: true,
    mood: 'shameless',
    tags: ['Comfort', 'Fashion Rules', 'Secret Style'],
    ageRange: '26-35',
    location: 'California'
  },
  {
    id: '3',
    title: 'I wore the same outfit to three different parties',
    confession: 'I found this perfect little black dress that made me feel amazing. So I wore it to three different parties in the same month, hoping no one would notice. Plot twist: someone did notice and called me out on social media.',
    category: 'fashion-mistake',
    timestamp: '2024-12-13T20:15:00Z',
    likes: 456,
    comments: 89,
    isAnonymous: true,
    mood: 'embarrassed',
    tags: ['Party Dress', 'Social Media', 'Awkward'],
    ageRange: '18-25',
    location: 'Texas'
  },
  {
    id: '4',
    title: 'I\'m obsessed with children\'s graphic tees',
    confession: 'I\'m a 28-year-old professional who secretly buys children\'s XL graphic tees with cartoon characters. They\'re cheaper, softer, and honestly more fun than adult clothes. My closet is full of Pokemon and Disney shirts.',
    category: 'secret-obsession',
    timestamp: '2024-12-12T11:20:00Z',
    likes: 278,
    comments: 45,
    isAnonymous: true,
    mood: 'proud',
    tags: ['Cartoon Characters', 'Comfort', 'Age Gap'],
    ageRange: '26-35',
    location: 'Illinois'
  },
  {
    id: '5',
    title: 'I have a crush on my stylist',
    confession: 'My personal stylist has incredible taste and always makes me look amazing. I think I\'m developing feelings that go beyond fashion. The way they explain color theory makes my heart race. Is this normal?',
    category: 'crush-confession',
    timestamp: '2024-12-11T14:30:00Z',
    likes: 167,
    comments: 34,
    isAnonymous: true,
    mood: 'confused',
    tags: ['Personal Stylist', 'Romance', 'Professional'],
    ageRange: '26-35',
    location: 'Anonymous'
  }
];

export default function FashionConfessions() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMood, setSelectedMood] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [newConfession, setNewConfession] = useState({
    title: '',
    confession: '',
    category: '',
    mood: '',
    isAnonymous: true,
    ageRange: '',
    location: 'Anonymous',
    tags: ''
  });

  const filteredConfessions = mockConfessions.filter(confession => {
    const matchesSearch = confession.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         confession.confession.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         confession.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || confession.category === selectedCategory;
    const matchesMood = selectedMood === 'all' || confession.mood === selectedMood;
    
    return matchesSearch && matchesCategory && matchesMood;
  });

  const sortedConfessions = [...filteredConfessions].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      case 'oldest':
        return new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
      case 'most-liked':
        return b.likes - a.likes;
      case 'most-commented':
        return b.comments - a.comments;
      default:
        return 0;
    }
  });

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'fashion-mistake': 'bg-red-500',
      'guilty-pleasure': 'bg-purple-500',
      'secret-obsession': 'bg-pink-500',
      'shopping-addiction': 'bg-orange-500',
      'style-regret': 'bg-gray-500',
      'crush-confession': 'bg-rose-500'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-500';
  };

  const getMoodEmoji = (mood: string) => {
    const emojis = {
      'embarrassed': '😳',
      'proud': '😎',
      'regretful': '😔',
      'shameless': '🤷‍♀️',
      'confused': '🤔'
    };
    return emojis[mood as keyof typeof emojis] || '😐';
  };

  const handleCreateConfession = () => {
    console.log('Creating confession:', newConfession);
    setShowCreateModal(false);
    setNewConfession({
      title: '',
      confession: '',
      category: '',
      mood: '',
      isAnonymous: true,
      ageRange: '',
      location: 'Anonymous',
      tags: ''
    });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900 via-black to-pink-900 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
                <span className="text-2xl">🤫</span>
                Anonymous Fashion Confessions
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl">
                A safe space to share your deepest fashion mistakes, guilty pleasures, and secret obsessions. 
                No judgment, just honest fashion truths.
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateModal(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Confess
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search confessions, tags, or feelings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2 border-gray-700 text-gray-300">
              <Filter className="h-4 w-4" />
              Advanced
            </Button>
          </div>

          <div className="flex flex-wrap gap-4">
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-700 rounded-lg bg-gray-800 text-white focus:border-purple-500 outline-none transition-colors"
              >
                <option value="all">All Categories</option>
                <option value="fashion-mistake">Fashion Mistakes</option>
                <option value="guilty-pleasure">Guilty Pleasures</option>
                <option value="secret-obsession">Secret Obsessions</option>
                <option value="shopping-addiction">Shopping Addiction</option>
                <option value="style-regret">Style Regrets</option>
                <option value="crush-confession">Crush Confessions</option>
              </select>
            </div>

            <div>
              <select
                value={selectedMood}
                onChange={(e) => setSelectedMood(e.target.value)}
                className="px-3 py-2 border border-gray-700 rounded-lg bg-gray-800 text-white focus:border-purple-500 outline-none transition-colors"
              >
                <option value="all">All Moods</option>
                <option value="embarrassed">😳 Embarrassed</option>
                <option value="proud">😎 Proud</option>
                <option value="regretful">😔 Regretful</option>
                <option value="shameless">🤷‍♀️ Shameless</option>
                <option value="confused">🤔 Confused</option>
              </select>
            </div>

            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-700 rounded-lg bg-gray-800 text-white focus:border-purple-500 outline-none transition-colors"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="most-liked">Most Liked</option>
                <option value="most-commented">Most Discussed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-purple-400">{mockConfessions.length}</div>
              <div className="text-sm text-gray-400">Total Confessions</div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-pink-400">
                {mockConfessions.reduce((sum, c) => sum + c.likes, 0)}
              </div>
              <div className="text-sm text-gray-400">Hearts Given</div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-blue-400">
                {mockConfessions.reduce((sum, c) => sum + c.comments, 0)}
              </div>
              <div className="text-sm text-gray-400">Support Comments</div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-green-400">100%</div>
              <div className="text-sm text-gray-400">Anonymous Safety</div>
            </CardContent>
          </Card>
        </div>

        {/* Confessions Feed */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Recent Confessions</h2>
            <span className="text-sm text-gray-400">
              {sortedConfessions.length} confessions found
            </span>
          </div>

          {sortedConfessions.map((confession) => (
            <Card key={confession.id} className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-all duration-300">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={`${getCategoryColor(confession.category)} text-white`}>
                        {confession.category.replace('-', ' ').toUpperCase()}
                      </Badge>
                      <span className="text-lg">{getMoodEmoji(confession.mood)}</span>
                      <Badge variant="outline" className="border-gray-600 text-gray-300">
                        {confession.ageRange}
                      </Badge>
                      <Badge variant="outline" className="border-gray-600 text-gray-300">
                        {confession.location}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl mb-2 text-white">
                      {confession.title}
                    </CardTitle>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Clock className="h-4 w-4" />
                    <span>{formatTimestamp(confession.timestamp)}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {confession.confession}
                </p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {confession.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs border-gray-600 text-gray-400">
                      #{tag.toLowerCase().replace(' ', '')}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-pink-400">
                      <Heart className="h-4 w-4 mr-1" />
                      {confession.likes}
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-blue-400">
                      <MessageCircle className="h-4 w-4 mr-1" />
                      {confession.comments}
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-green-400">
                      <Share2 className="h-4 w-4 mr-1" />
                      Share
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <EyeOff className="h-3 w-3" />
                      Anonymous
                    </div>
                    <Button variant="ghost" size="sm" className="text-gray-500 hover:text-red-400">
                      <Flag className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Safety Notice */}
        <Card className="mt-12 bg-gradient-to-r from-purple-900/50 to-pink-900/50 border-purple-700">
          <CardContent className="p-6 text-center">
            <h3 className="text-lg font-bold mb-2">🛡️ Your Privacy is Sacred</h3>
            <p className="text-gray-300 mb-4">
              All confessions are completely anonymous. No personal information is stored or tracked. 
              This is a judgment-free zone for honest fashion conversations.
            </p>
            <div className="flex justify-center gap-4 text-sm text-gray-400">
              <span>• No Account Required</span>
              <span>• No Data Collection</span>
              <span>• Moderated for Safety</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Create Confession Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Share Your Fashion Confession</CardTitle>
              <p className="text-gray-400">This is completely anonymous and safe.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title" className="text-gray-300">Confession Title</Label>
                <Input
                  id="title"
                  value={newConfession.title}
                  onChange={(e) => setNewConfession({ ...newConfession, title: e.target.value })}
                  placeholder="Give your confession a catchy title..."
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
              </div>

              <div>
                <Label htmlFor="confession" className="text-gray-300">Your Confession</Label>
                <Textarea
                  id="confession"
                  value={newConfession.confession}
                  onChange={(e) => setNewConfession({ ...newConfession, confession: e.target.value })}
                  placeholder="Share your fashion story honestly and openly..."
                  rows={5}
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category" className="text-gray-300">Category</Label>
                  <select
                    id="category"
                    value={newConfession.category}
                    onChange={(e) => setNewConfession({ ...newConfession, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-700 text-white focus:border-purple-500 outline-none transition-colors"
                  >
                    <option value="">Select category</option>
                    <option value="fashion-mistake">Fashion Mistake</option>
                    <option value="guilty-pleasure">Guilty Pleasure</option>
                    <option value="secret-obsession">Secret Obsession</option>
                    <option value="shopping-addiction">Shopping Addiction</option>
                    <option value="style-regret">Style Regret</option>
                    <option value="crush-confession">Crush Confession</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="mood" className="text-gray-300">Your Mood</Label>
                  <select
                    id="mood"
                    value={newConfession.mood}
                    onChange={(e) => setNewConfession({ ...newConfession, mood: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-700 text-white focus:border-purple-500 outline-none transition-colors"
                  >
                    <option value="">Select mood</option>
                    <option value="embarrassed">😳 Embarrassed</option>
                    <option value="proud">😎 Proud</option>
                    <option value="regretful">😔 Regretful</option>
                    <option value="shameless">🤷‍♀️ Shameless</option>
                    <option value="confused">🤔 Confused</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="ageRange" className="text-gray-300">Age Range (Optional)</Label>
                  <select
                    id="ageRange"
                    value={newConfession.ageRange}
                    onChange={(e) => setNewConfession({ ...newConfession, ageRange: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-700 text-white focus:border-purple-500 outline-none transition-colors"
                  >
                    <option value="">Prefer not to say</option>
                    <option value="18-25">18-25</option>
                    <option value="26-35">26-35</option>
                    <option value="36-45">36-45</option>
                    <option value="46+">46+</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="location" className="text-gray-300">Location (Optional)</Label>
                  <Input
                    id="location"
                    value={newConfession.location}
                    onChange={(e) => setNewConfession({ ...newConfession, location: e.target.value })}
                    placeholder="City or just 'Anonymous'"
                    className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="tags" className="text-gray-300">Tags (comma-separated)</Label>
                <Input
                  id="tags"
                  value={newConfession.tags}
                  onChange={(e) => setNewConfession({ ...newConfession, tags: e.target.value })}
                  placeholder="designer, impulse, embarrassing, comfort..."
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
              </div>

              <div className="flex items-center gap-2 p-4 bg-purple-900/20 rounded-lg">
                <EyeOff className="h-4 w-4 text-purple-400" />
                <span className="text-sm text-gray-300">
                  This confession will be completely anonymous and cannot be traced back to you.
                </span>
              </div>

              <div className="flex gap-4 pt-4">
                <Button onClick={handleCreateConfession} className="flex-1 bg-purple-600 hover:bg-purple-700">
                  Share Anonymously
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700"
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}