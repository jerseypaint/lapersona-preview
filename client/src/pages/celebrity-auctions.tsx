import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Search, 
  Heart, 
  Eye, 
  Clock, 
  Crown, 
  TrendingUp, 
  Bell, 
  Calendar, 
  Trophy,
  Gavel,
  Star,
  Sparkles,
  ShoppingBag,
  Gem,
  Watch,
  Shirt
} from 'lucide-react';

interface AuctionItem {
  id: string;
  title: string;
  celebrity: string;
  currentBid: number;
  reservePrice: number;
  timeRemaining: string;
  bidCount: number;
  watchers: number;
  imageUrl: string;
  category: string;
  description: string;
  isLive: boolean;
  isAuthenticated: boolean;
}

const mockAuctionItems: AuctionItem[] = [
  {
    id: '1',
    title: 'Vintage Chanel Suit',
    celebrity: 'Taylor Swift',
    currentBid: 15750,
    reservePrice: 12000,
    timeRemaining: '2h 34m',
    bidCount: 47,
    watchers: 234,
    imageUrl: '/placeholder.jpg',
    category: 'Designer Clothing',
    description: 'Iconic vintage Chanel suit worn during Grammy Awards red carpet.',
    isLive: true,
    isAuthenticated: true
  },
  {
    id: '2',
    title: 'Hermès Birkin Bag',
    celebrity: 'Kim Kardashian',
    currentBid: 28500,
    reservePrice: 25000,
    timeRemaining: '5h 12m',
    bidCount: 89,
    watchers: 567,
    imageUrl: '/placeholder.jpg',
    category: 'Handbags',
    description: 'Rare Hermès Birkin 35cm in Togo leather, pristine condition.',
    isLive: true,
    isAuthenticated: true
  },
  {
    id: '3',
    title: 'Custom Louboutin Heels',
    celebrity: 'Zendaya',
    currentBid: 8200,
    reservePrice: 6000,
    timeRemaining: '1d 4h',
    bidCount: 23,
    watchers: 156,
    imageUrl: '/placeholder.jpg',
    category: 'Shoes',
    description: 'Custom Christian Louboutin heels worn to Met Gala afterparty.',
    isLive: false,
    isAuthenticated: true
  }
];

const categories = [
  { id: 'all', label: 'All Categories', icon: Sparkles, count: 247 },
  { id: 'clothing', label: 'Designer Clothing', icon: Shirt, count: 89 },
  { id: 'handbags', label: 'Luxury Handbags', icon: ShoppingBag, count: 67 },
  { id: 'shoes', label: 'Designer Shoes', icon: Crown, count: 45 },
  { id: 'jewelry', label: 'Fine Jewelry', icon: Gem, count: 32 },
  { id: 'watches', label: 'Luxury Watches', icon: Watch, count: 14 }
];

function AuctionCard({ item }: { item: AuctionItem }) {
  return (
    <Card className="border border-gray-200 bg-white rounded-lg overflow-hidden">
      <div className="aspect-square bg-gray-100 relative">
        <div className="absolute top-3 left-3 flex gap-2">
          {item.isLive && (
            <Badge className="bg-red-100 text-red-800 border-red-200">
              🔴 LIVE
            </Badge>
          )}
          {item.isAuthenticated && (
            <Badge className="bg-green-100 text-green-800 border-green-200">
              ✓ Authenticated
            </Badge>
          )}
        </div>
        <div className="absolute bottom-3 right-3">
          <Badge className="bg-black text-white">
            <Eye className="h-3 w-3 mr-1" />
            {item.watchers}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-6">
        <div className="space-y-4">
          <div>
            <h3 className="font-bold text-black text-lg">{item.title}</h3>
            <p className="text-gray-600 text-sm">by {item.celebrity}</p>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Current Bid</span>
              <span className="font-bold text-black text-lg">${item.currentBid.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Reserve</span>
              <span className="text-sm text-green-600">${item.reservePrice.toLocaleString()}</span>
            </div>
          </div>
          
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center text-gray-600">
              <Clock className="h-4 w-4 mr-1" />
              {item.timeRemaining}
            </div>
            <div className="flex items-center text-gray-600">
              <Gavel className="h-4 w-4 mr-1" />
              {item.bidCount} bids
            </div>
          </div>
          
          <div className="flex gap-3 pt-2">
            <Button size="sm" className="flex-1 bg-black text-white">
              Place Bid
            </Button>
            <Button size="sm" variant="outline" className="border-gray-300 text-black">
              <Heart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function CelebrityAuctions() {
  const [selectedTab, setSelectedTab] = useState('live');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 rounded-full text-red-800 text-sm font-medium mb-6">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              247 Live Auctions Active
            </div>
            
            <h1 className="text-5xl font-black text-black mb-4 tracking-tight">
              Celebrity Fashion Auctions
            </h1>
            
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Bid on authenticated fashion pieces from your favorite celebrities. 
              Every item verified with professional authentication.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-6 mt-12">
            <div className="text-center p-6 bg-white border border-gray-200 rounded-lg">
              <div className="text-3xl font-black text-black mb-1">247</div>
              <div className="text-sm text-gray-600">Live Auctions</div>
            </div>
            <div className="text-center p-6 bg-white border border-gray-200 rounded-lg">
              <div className="text-3xl font-black text-black mb-1">42.8K</div>
              <div className="text-sm text-gray-600">Active Bidders</div>
            </div>
            <div className="text-center p-6 bg-white border border-gray-200 rounded-lg">
              <div className="text-3xl font-black text-black mb-1">$2.4M</div>
              <div className="text-sm text-gray-600">Total Volume</div>
            </div>
            <div className="text-center p-6 bg-white border border-gray-200 rounded-lg">
              <div className="text-3xl font-black text-black mb-1">98.7%</div>
              <div className="text-sm text-gray-600">Authentication Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-white border border-gray-200 rounded-lg mb-8">
            <TabsTrigger 
              value="live" 
              className="text-black data-[state=active]:bg-black data-[state=active]:text-white font-bold py-3"
            >
              🔴 Live Auctions
            </TabsTrigger>
            <TabsTrigger 
              value="upcoming" 
              className="text-black data-[state=active]:bg-black data-[state=active]:text-white font-bold py-3"
            >
              📅 Upcoming
            </TabsTrigger>
            <TabsTrigger 
              value="completed" 
              className="text-black data-[state=active]:bg-black data-[state=active]:text-white font-bold py-3"
            >
              ✅ Completed
            </TabsTrigger>
            <TabsTrigger 
              value="featured" 
              className="text-black data-[state=active]:bg-black data-[state=active]:text-white font-bold py-3"
            >
              ⭐ Featured
            </TabsTrigger>
          </TabsList>

          <TabsContent value="live" className="space-y-8">
            {/* Search and Filters */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      placeholder="Search celebrity auctions..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-12 border border-gray-300 h-12 text-black text-lg rounded-lg"
                    />
                  </div>
                  <Select>
                    <SelectTrigger className="w-48 border border-gray-300 h-12 rounded-lg">
                      <SelectValue placeholder="Price Range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Prices</SelectItem>
                      <SelectItem value="under-1k">Under $1,000</SelectItem>
                      <SelectItem value="1k-10k">$1,000 - $10,000</SelectItem>
                      <SelectItem value="10k-50k">$10,000 - $50,000</SelectItem>
                      <SelectItem value="over-50k">Over $50,000</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-48 border border-gray-300 h-12 rounded-lg">
                      <SelectValue placeholder="Celebrity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Celebrities</SelectItem>
                      <SelectItem value="taylor-swift">Taylor Swift</SelectItem>
                      <SelectItem value="kim-kardashian">Kim Kardashian</SelectItem>
                      <SelectItem value="zendaya">Zendaya</SelectItem>
                      <SelectItem value="rihanna">Rihanna</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {['Live Now', 'Ending Today', 'No Reserve', 'Charity Auction', 'Authenticated', 'Buy Now'].map((filter) => (
                    <Badge 
                      key={filter} 
                      variant="outline" 
                      className="cursor-pointer border border-gray-300 text-black px-4 py-2 rounded-lg font-medium"
                    >
                      {filter}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-12 gap-8">
              {/* Left Sidebar - Categories */}
              <div className="col-span-3">
                <Card className="border border-gray-200 bg-white rounded-lg">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl font-bold text-black">Categories</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {categories.map((category) => {
                      const IconComponent = category.icon;
                      const isSelected = selectedCategory === category.id;
                      return (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.id)}
                          className={`w-full flex items-center justify-between p-4 rounded-lg border ${
                            isSelected
                              ? 'bg-black text-white border-black'
                              : 'bg-white text-black border-gray-200'
                          }`}
                        >
                          <div className="flex items-center">
                            <IconComponent className="h-5 w-5 mr-3" />
                            <span className="font-medium">{category.label}</span>
                          </div>
                          <Badge variant="outline" className={`${
                            isSelected ? 'border-white text-white' : 'border-black text-black'
                          }`}>
                            {category.count}
                          </Badge>
                        </button>
                      );
                    })}
                  </CardContent>
                </Card>
              </div>

              {/* Main Content - Auction Cards */}
              <div className="col-span-6">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-black">Live Auctions</h3>
                    <div className="flex items-center space-x-3">
                      <span className="text-gray-600">View:</span>
                      <Button 
                        variant={viewMode === 'grid' ? 'default' : 'outline'} 
                        size="sm"
                        onClick={() => setViewMode('grid')}
                        className={`${viewMode === 'grid' ? 'bg-black text-white' : 'border-gray-300 text-black'}`}
                      >
                        Grid
                      </Button>
                      <Button 
                        variant={viewMode === 'list' ? 'default' : 'outline'} 
                        size="sm"
                        onClick={() => setViewMode('list')}
                        className={`${viewMode === 'list' ? 'bg-black text-white' : 'border-gray-300 text-black'}`}
                      >
                        List
                      </Button>
                    </div>
                  </div>
                  
                  <div className={`grid gap-6 ${viewMode === 'grid' ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
                    {mockAuctionItems.map((item) => (
                      <AuctionCard key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Sidebar - Live Stats */}
              <div className="col-span-3 space-y-6">
                <Card className="border border-gray-200 bg-white rounded-lg">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl font-bold text-black flex items-center">
                      <Trophy className="h-5 w-5 mr-2 text-yellow-600" />
                      Top Bidders
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { username: 'FashionCollector', amount: 28500, rank: 1 },
                      { username: 'LuxuryHunter', amount: 15750, rank: 2 },
                      { username: 'StyleIcon', amount: 8200, rank: 3 },
                      { username: 'TrendSetter', amount: 6500, rank: 4 },
                      { username: 'VintageVibes', amount: 4200, rank: 5 }
                    ].map((bidder) => (
                      <div key={bidder.username} className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200">
                        <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold">
                          {bidder.rank}
                        </div>
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold">
                            {bidder.username.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-black text-sm">{bidder.username}</p>
                          <p className="text-gray-600 text-sm">${bidder.amount.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border border-gray-200 bg-white rounded-lg">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl font-bold text-black">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full bg-black text-white py-3 rounded-lg">
                      <Bell className="h-4 w-4 mr-2" />
                      Set Price Alerts
                    </Button>
                    <Button variant="outline" className="w-full border-gray-300 text-black py-3 rounded-lg">
                      <Heart className="h-4 w-4 mr-2" />
                      View Watchlist
                    </Button>
                    <Button variant="outline" className="w-full border-gray-300 text-black py-3 rounded-lg">
                      <Calendar className="h-4 w-4 mr-2" />
                      Upcoming Auctions
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="upcoming" className="text-center py-20">
            <div className="space-y-4">
              <Calendar className="h-16 w-16 text-gray-400 mx-auto" />
              <h3 className="text-2xl font-bold text-black">Upcoming Auctions</h3>
              <p className="text-gray-600">Check back soon for upcoming celebrity fashion auctions.</p>
            </div>
          </TabsContent>
          
          <TabsContent value="completed" className="text-center py-20">
            <div className="space-y-4">
              <Trophy className="h-16 w-16 text-gray-400 mx-auto" />
              <h3 className="text-2xl font-bold text-black">Completed Auctions</h3>
              <p className="text-gray-600">Browse past auction results and final sale prices.</p>
            </div>
          </TabsContent>
          
          <TabsContent value="featured" className="text-center py-20">
            <div className="space-y-4">
              <Star className="h-16 w-16 text-gray-400 mx-auto" />
              <h3 className="text-2xl font-bold text-black">Featured Collections</h3>
              <p className="text-gray-600">Discover exclusive celebrity fashion collections.</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}