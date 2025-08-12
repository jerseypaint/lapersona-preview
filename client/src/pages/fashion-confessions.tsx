import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, MessageCircle, Search, Filter, Settings } from "lucide-react";

interface FashionConfession {
  id: string;
  title: string;
  confession: string;
  category: string;
  timestamp: string;
  likes: number;
  comments: number;
  isAnonymous: boolean;
  mood: string;
  tags: string[];
}

const mockConfessions: FashionConfession[] = [
  {
    id: '1',
    title: 'My Secret Shopping Addiction',
    confession: 'I spent my entire paycheck on a designer bag that I never use. It sits in my closet collecting dust while I eat ramen for weeks.',
    category: 'shopping-addiction',
    timestamp: '2024-01-15T10:30:00Z',
    likes: 47,
    comments: 12,
    isAnonymous: true,
    mood: 'regretful',
    tags: ['designer', 'budgeting', 'regret']
  },
  {
    id: '2',
    title: 'Fashion Week Reality',
    confession: 'I wore the same outfit to three different fashion events and pretended it was different each time by changing accessories.',
    category: 'fashion-fail',
    timestamp: '2024-01-14T15:45:00Z',
    likes: 134,
    comments: 28,
    isAnonymous: true,
    mood: 'embarrassed',
    tags: ['events', 'styling', 'creativity']
  }
];

export default function FashionConfessions() {
  const [activeTab, setActiveTab] = useState('latest');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredConfessions] = useState(mockConfessions);

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Clean Header */}
          <div className="mb-8">
            <div className="text-center mb-6">
              <h1 className="text-4xl font-bold text-black mb-4 flex items-center justify-center gap-3">
                <span className="text-3xl">🤫</span>
                Anonymous Fashion Confessions
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                A safe space to share your deepest fashion truths and discoveries.
              </p>
            </div>
            
            {/* Simplified Controls */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
              <Button variant="outline" className="border-black text-black">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" className="border-black text-black">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>

            {/* Search Bar */}
            <div className="max-w-md mx-auto mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search confessions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-black text-black placeholder-gray-500"
                />
              </div>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mb-8">
              <div className="text-center p-3 border border-black rounded">
                <div className="text-2xl font-bold text-black">1.2K</div>
                <div className="text-sm text-gray-600">Total</div>
              </div>
              <div className="text-center p-3 border border-black rounded">
                <div className="text-2xl font-bold text-black">89</div>
                <div className="text-sm text-gray-600">Today</div>
              </div>
              <div className="text-center p-3 border border-black rounded">
                <div className="text-2xl font-bold text-black">4.8</div>
                <div className="text-sm text-gray-600">Rating</div>
              </div>
            </div>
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
                  <Card key={confession.id} className="border-black bg-white">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg text-black mb-2">
                            {confession.title}
                          </CardTitle>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs border-black text-black">
                              {confession.category}
                            </Badge>
                            <Badge variant="outline" className="text-xs border-black text-black">
                              {confession.mood}
                            </Badge>
                            {confession.isAnonymous && (
                              <Badge className="bg-green-100 text-green-700 text-xs">
                                Anonymous
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 mb-4 leading-relaxed">
                        {confession.confession}
                      </p>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <Button variant="ghost" size="sm" className="text-black">
                          <Heart className="w-4 h-4 mr-1" />
                          {confession.likes}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-black">
                          <MessageCircle className="w-4 h-4 mr-1" />
                          {confession.comments}
                        </Button>
                        <span className="text-xs">
                          {new Date(confession.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="trending">
              <div className="text-center py-12">
                <p className="text-gray-600">Trending confessions will appear here</p>
              </div>
            </TabsContent>

            <TabsContent value="support">
              <div className="text-center py-12">
                <Card className="border-black bg-white max-w-md mx-auto">
                  <CardHeader>
                    <CardTitle className="text-black">Quick Support</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Need help or someone to talk to?
                    </p>
                    <Button className="bg-black text-white w-full">
                      Get Support
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="saved">
              <div className="text-center py-12">
                <p className="text-gray-600">Your saved confessions will appear here</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}