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
  Shirt,
  X
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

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
    currentBid: 45000,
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
  },
  {
    id: '4',
    title: 'Charity Auction: Gucci Gown',
    celebrity: 'Emma Stone',
    currentBid: 12500,
    reservePrice: 8000,
    timeRemaining: '6h 45m',
    bidCount: 34,
    watchers: 298,
    imageUrl: '/placeholder.jpg',
    category: 'Designer Clothing',
    description: 'Stunning Gucci gown worn to Oscars, proceeds benefit education charity.',
    isLive: true,
    isAuthenticated: true
  },
  {
    id: '5',
    title: 'Vintage Rolex Watch',
    celebrity: 'Leonardo DiCaprio',
    currentBid: 35000,
    reservePrice: 30000,
    timeRemaining: '3h 22m',
    bidCount: 67,
    watchers: 445,
    imageUrl: '/placeholder.jpg',
    category: 'Luxury Watches',
    description: 'Rare vintage Rolex Submariner, worn during film premieres.',
    isLive: true,
    isAuthenticated: true
  },
  {
    id: '6',
    title: 'Cartier Diamond Necklace',
    celebrity: 'Scarlett Johansson',
    currentBid: 89000,
    reservePrice: 75000,
    timeRemaining: '4h 18m',
    bidCount: 112,
    watchers: 789,
    imageUrl: '/placeholder.jpg',
    category: 'Fine Jewelry',
    description: 'Exquisite Cartier diamond necklace worn to Cannes Film Festival.',
    isLive: true,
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

function AuctionCard({ 
  item, 
  onPlaceBid, 
  onToggleWatchlist, 
  isWatched 
}: { 
  item: AuctionItem;
  onPlaceBid: (item: AuctionItem) => void;
  onToggleWatchlist: (itemId: string) => void;
  isWatched: boolean;
}) {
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
          {item.currentBid >= item.reservePrice && (
            <Badge className="bg-blue-100 text-blue-800 border-blue-200">
              Reserve Met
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
            <p className="text-gray-500 text-xs mt-1 line-clamp-2">{item.description}</p>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Current Bid</span>
              <span className="font-bold text-black text-lg">${item.currentBid.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Reserve</span>
              <span className={`text-sm ${item.currentBid >= item.reservePrice ? 'text-green-600' : 'text-orange-600'}`}>
                ${item.reservePrice.toLocaleString()}
              </span>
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
            <Button 
              size="sm" 
              className="flex-1 bg-black text-white"
              onClick={() => onPlaceBid(item)}
              disabled={!item.isLive}
            >
              {item.isLive ? 'Place Bid' : 'Bidding Closed'}
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              className={`border-gray-300 ${isWatched ? 'text-red-600 border-red-300' : 'text-black'}`}
              onClick={() => onToggleWatchlist(item.id)}
            >
              <Heart className={`h-4 w-4 ${isWatched ? 'fill-current' : ''}`} />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function CelebrityAuctions() {
  const { toast } = useToast();
  const [selectedTab, setSelectedTab] = useState('live');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [showBidModal, setShowBidModal] = useState(false);
  const [selectedAuction, setSelectedAuction] = useState<AuctionItem | null>(null);

  // Action handlers
  const handlePlaceBid = (item: AuctionItem) => {
    setSelectedAuction(item);
    setShowBidModal(true);
  };

  const toggleWatchlist = (itemId: string) => {
    setWatchlist(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handlePriceAlert = () => {
    toast({
      title: "Price Alert Set",
      description: "You'll be notified when auction prices reach your thresholds.",
    });
  };

  const handleViewWatchlist = () => {
    const watchedItems = filteredAuctions.filter(item => watchlist.includes(item.id));
    if (watchedItems.length === 0) {
      toast({
        title: "Watchlist Empty",
        description: "Click the heart icon on any auction to add it to your watchlist.",
      });
    } else {
      toast({
        title: "Your Watchlist",
        description: `You have ${watchedItems.length} items being tracked. View them in the Watchlist tab.`,
      });
    }
  };

  const handleUpcomingAuctions = () => {
    toast({
      title: "Upcoming Auctions",
      description: "Check back soon for future scheduled celebrity auctions.",
    });
  };

  // Filter handling functions
  const toggleFilter = (filter: string) => {
    setSelectedFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  // Filter auction items based on selected filters
  const getFilteredAuctions = () => {
    return mockAuctionItems.filter(item => {
      // Search term filter
      if (searchTerm && !item.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !item.celebrity.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'all') {
        const categoryMap: { [key: string]: string } = {
          'clothing': 'Designer Clothing',
          'handbags': 'Handbags', 
          'shoes': 'Shoes',
          'jewelry': 'Fine Jewelry',
          'watches': 'Luxury Watches'
        };
        if (item.category !== categoryMap[selectedCategory]) {
          return false;
        }
      }

      // Badge filters
      if (selectedFilters.length > 0) {
        const filterChecks = {
          'Live Now': item.isLive,
          'Ending Today': item.timeRemaining.includes('h') && !item.timeRemaining.includes('d'),
          'No Reserve': item.currentBid >= item.reservePrice,
          'Charity Auction': item.title.toLowerCase().includes('charity'),
          'Authenticated': item.isAuthenticated,
          'Buy Now': item.currentBid > item.reservePrice * 1.5
        };

        return selectedFilters.every(filter => filterChecks[filter as keyof typeof filterChecks]);
      }

      return true;
    });
  };

  const filteredAuctions = getFilteredAuctions();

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
                  {['Live Now', 'Ending Today', 'No Reserve', 'Charity Auction', 'Authenticated', 'Buy Now'].map((filter) => {
                    const isSelected = selectedFilters.includes(filter);
                    const filterDescriptions = {
                      'Live Now': 'Show only auctions currently accepting bids',
                      'Ending Today': 'Auctions ending within hours (no days remaining)',
                      'No Reserve': 'Current bid meets or exceeds reserve price',
                      'Charity Auction': 'Proceeds benefit charitable causes',
                      'Authenticated': 'Items verified by professional authenticators',
                      'Buy Now': 'Items with immediate purchase options (high bids)'
                    };

                    return (
                      <Badge 
                        key={filter} 
                        variant="outline" 
                        onClick={() => toggleFilter(filter)}
                        title={filterDescriptions[filter as keyof typeof filterDescriptions]}
                        className={`cursor-pointer px-4 py-2 rounded-lg font-medium transition-colors ${
                          isSelected 
                            ? 'bg-black text-white border-black' 
                            : 'border-gray-300 text-black hover:bg-gray-50'
                        }`}
                      >
                        {filter}
                        {isSelected && ' ✓'}
                      </Badge>
                    );
                  })}
                </div>

                {/* Show active filters summary */}
                {selectedFilters.length > 0 && (
                  <div className="flex items-center gap-3 pt-2 border-t border-gray-200">
                    <span className="text-sm text-gray-600">Active filters:</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedFilters.map((filter) => (
                        <div 
                          key={filter}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-black text-white text-sm rounded-full"
                        >
                          {filter}
                          <button 
                            onClick={() => toggleFilter(filter)}
                            className="ml-1 text-white hover:text-gray-300"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                      <button 
                        onClick={() => setSelectedFilters([])}
                        className="text-sm text-red-600 hover:text-red-800 underline"
                      >
                        Clear all
                      </button>
                    </div>
                  </div>
                )}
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
                    <div>
                      <h3 className="text-2xl font-bold text-black">Live Auctions</h3>
                      <p className="text-gray-600 text-sm mt-1">
                        {filteredAuctions.length} {filteredAuctions.length === 1 ? 'auction' : 'auctions'} found
                        {searchTerm && ` matching "${searchTerm}"`}
                        {selectedFilters.length > 0 && ` with ${selectedFilters.length} active filter${selectedFilters.length !== 1 ? 's' : ''}`}
                      </p>
                    </div>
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
                  
                  {filteredAuctions.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="text-gray-400 mb-4">
                        <Gavel className="h-16 w-16 mx-auto mb-4" />
                        <h4 className="text-xl font-bold text-black mb-2">No auctions found</h4>
                        <p className="text-gray-600">Try adjusting your search terms or filters to see more results.</p>
                      </div>
                      {(searchTerm || selectedFilters.length > 0) && (
                        <Button 
                          onClick={() => {
                            setSearchTerm('');
                            setSelectedFilters([]);
                            setSelectedCategory('all');
                          }}
                          variant="outline" 
                          className="mt-4 border-gray-300 text-black"
                        >
                          Clear all filters
                        </Button>
                      )}
                    </div>
                  ) : (
                    <div className={`grid gap-6 ${viewMode === 'grid' ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
                      {filteredAuctions.map((item) => (
                        <AuctionCard 
                          key={item.id} 
                          item={item} 
                          onPlaceBid={handlePlaceBid}
                          onToggleWatchlist={toggleWatchlist}
                          isWatched={watchlist.includes(item.id)}
                        />
                      ))}
                    </div>
                  )}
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
                    <Button 
                      className="w-full bg-black text-white py-3 rounded-lg"
                      onClick={handlePriceAlert}
                    >
                      <Bell className="h-4 w-4 mr-2" />
                      Set Price Alerts
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full border-gray-300 text-black py-3 rounded-lg"
                      onClick={handleViewWatchlist}
                    >
                      <Heart className="h-4 w-4 mr-2" />
                      View Watchlist ({watchlist.length})
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full border-gray-300 text-black py-3 rounded-lg"
                      onClick={handleUpcomingAuctions}
                    >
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

      {/* Bid Modal */}
      <Dialog open={showBidModal} onOpenChange={setShowBidModal}>
        <DialogContent className="max-w-md bg-white border border-gray-300">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-black flex items-center">
              <Gavel className="h-5 w-5 mr-2" />
              Place Bid
            </DialogTitle>
          </DialogHeader>
          
          {selectedAuction && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="font-bold text-black text-lg">{selectedAuction.title}</h3>
                <p className="text-gray-600">by {selectedAuction.celebrity}</p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Current Bid:</span>
                  <span className="font-bold text-black">${selectedAuction.currentBid.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Minimum Next Bid:</span>
                  <span className="font-bold text-green-600">${(selectedAuction.currentBid + 100).toLocaleString()}</span>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-black">Your Bid Amount:</label>
                  <Input
                    type="number"
                    placeholder={`${selectedAuction.currentBid + 100}`}
                    className="text-black border-gray-300"
                    min={selectedAuction.currentBid + 100}
                  />
                </div>

                <div className="text-xs text-gray-500 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  ⚠️ This is a demo. In a real auction platform, this would process your bid and update the auction in real-time with proper payment verification.
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 border-gray-300 text-black"
                  onClick={() => setShowBidModal(false)}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-black text-white"
                  onClick={() => {
                    toast({
                      title: "Bid Placed Successfully",
                      description: `Your bid on "${selectedAuction.title}" by ${selectedAuction.celebrity} has been submitted.`,
                    });
                    setShowBidModal(false);
                  }}
                >
                  Place Bid
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}