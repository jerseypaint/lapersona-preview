import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { 
  Trophy, 
  Ticket, 
  Clock, 
  Users, 
  Star, 
  CheckCircle,
  Shield,
  Lock,
  Eye,
  Heart,
  Share2,
  MessageCircle,
  Sparkles,
  Zap,
  Crown,
  Gift,
  Timer,
  Award,
  TrendingUp,
  Verified,
  Hash,
  Video,
  Globe,
  Instagram,
  Youtube
} from "lucide-react";
import { FaTiktok } from "react-icons/fa";

interface RaffleItem {
  id: number;
  celebrityName: string;
  celebrityImage: string;
  celebrityFollowers: string;
  isVerified: boolean;
  itemName: string;
  itemDescription: string;
  itemImages: string[];
  retailValue: string;
  totalEntries: number;
  maxEntries: number;
  endTime: Date;
  entryMethods: {
    follow: { platform: string; points: number; handle: string }[];
    share: { points: number; required: boolean }[];
    comment: { points: number; minWords: number }[];
    purchase: { points: number; minAmount: string }[];
    premium: { points: number; tier: string }[];
  };
  winners: number;
  drawMethod: string;
  blockchain: {
    transactionHash: string;
    blockNumber: number;
    timestamp: Date;
  };
  userEntries?: number;
  status: 'active' | 'ended' | 'drawing' | 'upcoming';
}

export default function CelebrityRaffles() {
  const [selectedTab, setSelectedTab] = useState("active");
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [selectedRaffle, setSelectedRaffle] = useState<RaffleItem | null>(null);
  const [myTickets, setMyTickets] = useState(125);
  const { toast } = useToast();

  const activeRaffles: RaffleItem[] = [
    {
      id: 1,
      celebrityName: "Bella Hadid",
      celebrityImage: "👩",
      celebrityFollowers: "61.2M",
      isVerified: true,
      itemName: "Vintage Versace Dress - Met Gala 2022",
      itemDescription: "The iconic black Versace dress worn at the 2022 Met Gala, authenticated and signed",
      itemImages: ["👗"],
      retailValue: "$45,000",
      totalEntries: 892341,
      maxEntries: 1000000,
      endTime: new Date(Date.now() + 48 * 60 * 60 * 1000),
      entryMethods: {
        follow: [
          { platform: "instagram", points: 10, handle: "@bellahadid" },
          { platform: "tiktok", points: 15, handle: "@babybella777" }
        ],
        share: [{ points: 20, required: true }],
        comment: [{ points: 25, minWords: 10 }],
        purchase: [{ points: 100, minAmount: "$50" }],
        premium: [{ points: 50, tier: "VIP" }]
      },
      winners: 1,
      drawMethod: "Blockchain Verified Random",
      blockchain: {
        transactionHash: "0x7d3f...8a9c",
        blockNumber: 18293847,
        timestamp: new Date()
      },
      userEntries: 45,
      status: 'active'
    },
    {
      id: 2,
      celebrityName: "A$AP Rocky",
      celebrityImage: "🧑",
      celebrityFollowers: "18.7M",
      isVerified: true,
      itemName: "Custom AWGE x Needles Track Suit",
      itemDescription: "One-of-a-kind collaboration piece from personal collection",
      itemImages: ["🧥"],
      retailValue: "$12,000",
      totalEntries: 456782,
      maxEntries: 500000,
      endTime: new Date(Date.now() + 72 * 60 * 60 * 1000),
      entryMethods: {
        follow: [
          { platform: "instagram", points: 10, handle: "@asaprocky" },
          { platform: "youtube", points: 20, handle: "@ASAPROCKY" }
        ],
        share: [{ points: 15, required: false }],
        comment: [{ points: 20, minWords: 5 }],
        purchase: [{ points: 75, minAmount: "$25" }],
        premium: [{ points: 40, tier: "Pro" }]
      },
      winners: 2,
      drawMethod: "Smart Contract Lottery",
      blockchain: {
        transactionHash: "0x9f2a...3b7e",
        blockNumber: 18293901,
        timestamp: new Date()
      },
      userEntries: 20,
      status: 'active'
    },
    {
      id: 3,
      celebrityName: "Zendaya",
      celebrityImage: "👩",
      celebrityFollowers: "184M",
      isVerified: true,
      itemName: "Euphoria Set Wardrobe Collection",
      itemDescription: "5 iconic outfits from Euphoria Season 2, with certificate of authenticity",
      itemImages: ["✨", "👚", "👖"],
      retailValue: "$25,000",
      totalEntries: 1234567,
      maxEntries: 2000000,
      endTime: new Date(Date.now() + 96 * 60 * 60 * 1000),
      entryMethods: {
        follow: [
          { platform: "instagram", points: 5, handle: "@zendaya" },
          { platform: "tiktok", points: 10, handle: "@zendaya" }
        ],
        share: [{ points: 15, required: true }],
        comment: [{ points: 20, minWords: 15 }],
        purchase: [{ points: 150, minAmount: "$100" }],
        premium: [{ points: 75, tier: "Elite" }]
      },
      winners: 5,
      drawMethod: "Verifiable Random Function",
      blockchain: {
        transactionHash: "0x4e8c...2d1f",
        blockNumber: 18294012,
        timestamp: new Date()
      },
      userEntries: 85,
      status: 'active'
    }
  ];

  const pastRaffles = [
    {
      id: 4,
      celebrityName: "Rihanna",
      celebrityImage: "👩",
      celebrityFollowers: "152M",
      isVerified: true,
      itemName: "Fenty x Savage Limited Edition Set",
      itemDescription: "Complete unreleased collection personally curated by Rihanna",
      itemImages: ["💎"],
      retailValue: "$35,000",
      totalEntries: 3456789,
      maxEntries: 3456789,
      endTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
      winners: 3,
      drawMethod: "Chainlink VRF",
      status: 'ended' as const,
      winnerDetails: {
        names: ["@fashionlover23", "@styleguru99", "@trendsetter_x"],
        verificationHash: "0xa3f2...9b8e",
        drawVideo: "https://youtube.com/watch?v=..."
      }
    }
  ];

  const getTimeRemaining = (endTime: Date) => {
    const now = new Date();
    const diff = endTime.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const handleEnterRaffle = (raffle: RaffleItem) => {
    setSelectedRaffle(raffle);
  };

  const completeEntry = (method: string, points: number) => {
    toast({
      title: "Entry Method Completed!",
      description: `You earned ${points} entries for ${method}`,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-black text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Trophy className="h-12 w-12 text-yellow-500" />
              <h1 className="text-5xl font-bold tracking-tight">Celebrity Fashion Raffles</h1>
            </div>
            <p className="text-xl text-gray-300 mb-6">
              Win authentic fashion items from your favorite celebrities - 100% transparent & blockchain verified
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Badge className="bg-green-600 text-white px-4 py-2 text-sm">
                <Shield className="h-4 w-4 mr-2" />
                Blockchain Verified
              </Badge>
              <Badge className="bg-blue-600 text-white px-4 py-2 text-sm">
                <Eye className="h-4 w-4 mr-2" />
                100% Transparent
              </Badge>
              <Badge className="bg-purple-600 text-white px-4 py-2 text-sm">
                <Verified className="h-4 w-4 mr-2" />
                Celebrity Authenticated
              </Badge>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-12">
            <Card className="bg-white/10 backdrop-blur border-white/20">
              <CardContent className="p-6 text-center">
                <Trophy className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                <div className="text-3xl font-bold">$2.8M</div>
                <p className="text-sm text-gray-300">Total Value Raffled</p>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur border-white/20">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                <div className="text-3xl font-bold">487K</div>
                <p className="text-sm text-gray-300">Happy Winners</p>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur border-white/20">
              <CardContent className="p-6 text-center">
                <Star className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <div className="text-3xl font-bold">234</div>
                <p className="text-sm text-gray-300">Celebrity Partners</p>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur border-white/20">
              <CardContent className="p-6 text-center">
                <Shield className="h-8 w-8 mx-auto mb-2 text-green-500" />
                <div className="text-3xl font-bold">100%</div>
                <p className="text-sm text-gray-300">Verified Authentic</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Button 
              onClick={() => setShowHowItWorks(true)}
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-black"
            >
              <Eye className="h-4 w-4 mr-2" />
              How It Works
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* My Tickets Banner */}
        <Card className="mb-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Ticket className="h-8 w-8" />
                <div>
                  <p className="text-sm opacity-90">Your Available Entries</p>
                  <p className="text-3xl font-bold">{myTickets.toLocaleString()}</p>
                </div>
              </div>
              <Button variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100">
                <Zap className="h-4 w-4 mr-2" />
                Get More Entries
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="mb-8">
          <TabsList className="w-full justify-start mb-6">
            <TabsTrigger value="active">Active Raffles</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="ended">Past Winners</TabsTrigger>
            <TabsTrigger value="my-entries">My Entries</TabsTrigger>
          </TabsList>

          {/* Active Raffles */}
          <TabsContent value="active">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeRaffles.map((raffle) => (
                <Card key={raffle.id} className="hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="text-4xl">{raffle.celebrityImage}</div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold">{raffle.celebrityName}</h3>
                            {raffle.isVerified && (
                              <CheckCircle className="h-4 w-4 text-blue-600" />
                            )}
                          </div>
                          <p className="text-sm text-gray-500">{raffle.celebrityFollowers} followers</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">LIVE</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <div className="flex justify-center text-6xl mb-4">{raffle.itemImages[0]}</div>
                      <h4 className="font-bold text-lg mb-2">{raffle.itemName}</h4>
                      <p className="text-sm text-gray-600 mb-4">{raffle.itemDescription}</p>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Retail Value</span>
                        <span className="font-bold text-lg">{raffle.retailValue}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Time Remaining</span>
                        <span className="font-medium flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {getTimeRemaining(raffle.endTime)}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-500">Entries</span>
                          <span>{raffle.totalEntries.toLocaleString()} / {raffle.maxEntries.toLocaleString()}</span>
                        </div>
                        <Progress value={(raffle.totalEntries / raffle.maxEntries) * 100} className="h-2" />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="outline" className="text-xs">
                        <Trophy className="h-3 w-3 mr-1" />
                        {raffle.winners} Winner{raffle.winners > 1 ? 's' : ''}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Shield className="h-3 w-3 mr-1" />
                        {raffle.drawMethod}
                      </Badge>
                    </div>

                    {raffle.userEntries && (
                      <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg mb-4">
                        <p className="text-sm font-medium text-purple-700 dark:text-purple-300">
                          Your Entries: {raffle.userEntries}
                        </p>
                      </div>
                    )}

                    <Button 
                      className="w-full bg-black hover:bg-gray-800"
                      onClick={() => handleEnterRaffle(raffle)}
                    >
                      Enter Raffle
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Upcoming Raffles */}
          <TabsContent value="upcoming">
            <div className="text-center py-12">
              <Timer className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Upcoming Raffles</h3>
              <p className="text-gray-500 mb-4">Get ready for these exclusive drops</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                <Card className="p-4">
                  <div className="text-3xl mb-2">👗</div>
                  <p className="font-medium">Taylor Swift</p>
                  <p className="text-sm text-gray-500">Eras Tour Outfits</p>
                  <p className="text-xs text-purple-600 mt-2">Starts in 3 days</p>
                </Card>
                <Card className="p-4">
                  <div className="text-3xl mb-2">👟</div>
                  <p className="font-medium">Travis Scott</p>
                  <p className="text-sm text-gray-500">Cactus Jack Collection</p>
                  <p className="text-xs text-purple-600 mt-2">Starts in 5 days</p>
                </Card>
                <Card className="p-4">
                  <div className="text-3xl mb-2">👜</div>
                  <p className="font-medium">Kylie Jenner</p>
                  <p className="text-sm text-gray-500">Birkin Bag Collection</p>
                  <p className="text-xs text-purple-600 mt-2">Starts in 1 week</p>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Past Winners */}
          <TabsContent value="ended">
            <div className="space-y-6">
              {pastRaffles.map((raffle) => (
                <Card key={raffle.id} className="overflow-hidden">
                  <CardHeader className="bg-gray-100 dark:bg-gray-800">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-4xl">{raffle.celebrityImage}</div>
                        <div>
                          <h3 className="font-bold text-lg">{raffle.itemName}</h3>
                          <p className="text-sm text-gray-500">by {raffle.celebrityName}</p>
                        </div>
                      </div>
                      <Badge className="bg-gray-500">ENDED</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Trophy className="h-5 w-5 text-yellow-500" />
                          Winners
                        </h4>
                        <div className="space-y-2">
                          {raffle.winnerDetails?.names.map((winner, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <Badge className="bg-yellow-100 text-yellow-700">{idx + 1}</Badge>
                              <span className="font-medium">{winner}</span>
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Shield className="h-5 w-5 text-green-500" />
                          Verification
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <Hash className="h-4 w-4 text-gray-400" />
                            <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                              {raffle.winnerDetails?.verificationHash}
                            </code>
                          </div>
                          <div className="flex items-center gap-2">
                            <Video className="h-4 w-4 text-gray-400" />
                            <a href="#" className="text-blue-600 hover:underline">
                              Watch Live Draw Recording
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <p className="text-sm text-green-700 dark:text-green-300">
                        ✓ Winners verified and items shipped • Total entries: {raffle.totalEntries.toLocaleString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* My Entries */}
          <TabsContent value="my-entries">
            <Card>
              <CardHeader>
                <CardTitle>Your Active Entries</CardTitle>
                <CardDescription>Track all your raffle participations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeRaffles.filter(r => r.userEntries).map((raffle) => (
                    <div key={raffle.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="text-3xl">{raffle.itemImages[0]}</div>
                        <div>
                          <h4 className="font-medium">{raffle.itemName}</h4>
                          <p className="text-sm text-gray-500">by {raffle.celebrityName}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{raffle.userEntries} entries</p>
                        <p className="text-sm text-gray-500">
                          {((raffle.userEntries! / raffle.totalEntries) * 100).toFixed(2)}% chance
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Entry Modal */}
      {selectedRaffle && (
        <Dialog open={!!selectedRaffle} onOpenChange={() => setSelectedRaffle(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Enter Raffle: {selectedRaffle.itemName}</DialogTitle>
              <DialogDescription>
                Complete actions to earn entries. More entries = higher chance to win!
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* Entry Methods */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Earn Entries</h3>
                
                {/* Follow Actions */}
                {selectedRaffle.entryMethods.follow.map((method, idx) => (
                  <Card key={idx} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {method.platform === 'instagram' && <Instagram className="h-5 w-5" />}
                        {method.platform === 'tiktok' && <FaTiktok className="h-5 w-5" />}
                        {method.platform === 'youtube' && <Youtube className="h-5 w-5" />}
                        <div>
                          <p className="font-medium">Follow on {method.platform}</p>
                          <p className="text-sm text-gray-500">{method.handle}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-purple-100 text-purple-700">
                          +{method.points} entries
                        </Badge>
                        <Button 
                          size="sm"
                          onClick={() => completeEntry(`Follow on ${method.platform}`, method.points)}
                        >
                          Complete
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}

                {/* Share Actions */}
                {selectedRaffle.entryMethods.share.map((method, idx) => (
                  <Card key={idx} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Share2 className="h-5 w-5" />
                        <div>
                          <p className="font-medium">Share this raffle</p>
                          <p className="text-sm text-gray-500">
                            {method.required ? 'Required' : 'Optional'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-blue-100 text-blue-700">
                          +{method.points} entries
                        </Badge>
                        <Button 
                          size="sm"
                          onClick={() => completeEntry('Share', method.points)}
                        >
                          Share
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}

                {/* Comment Actions */}
                {selectedRaffle.entryMethods.comment.map((method, idx) => (
                  <Card key={idx} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <MessageCircle className="h-5 w-5" />
                        <div>
                          <p className="font-medium">Leave a comment</p>
                          <p className="text-sm text-gray-500">
                            Minimum {method.minWords} words
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-100 text-green-700">
                          +{method.points} entries
                        </Badge>
                        <Button 
                          size="sm"
                          onClick={() => completeEntry('Comment', method.points)}
                        >
                          Comment
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}

                {/* Purchase Actions */}
                {selectedRaffle.entryMethods.purchase.map((method, idx) => (
                  <Card key={idx} className="p-4 border-purple-200 bg-purple-50 dark:bg-purple-900/20">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Sparkles className="h-5 w-5 text-purple-600" />
                        <div>
                          <p className="font-medium">Make a purchase</p>
                          <p className="text-sm text-gray-500">
                            Minimum {method.minAmount} on PERSONA
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-purple-600 text-white">
                          +{method.points} entries
                        </Badge>
                        <Button 
                          size="sm"
                          className="bg-purple-600 hover:bg-purple-700"
                          onClick={() => completeEntry('Purchase', method.points)}
                        >
                          Shop Now
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Transparency Info */}
              <Card className="bg-gray-50 dark:bg-gray-800">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Transparency & Fairness
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <span>Winner selection via {selectedRaffle.drawMethod}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <span>Live streamed drawing with celebrity present</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <span>Blockchain verification: {selectedRaffle.blockchain.transactionHash}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <span>Authenticated by PERSONA verification team</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* How It Works Modal */}
      <Dialog open={showHowItWorks} onOpenChange={setShowHowItWorks}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>How Celebrity Fashion Raffles Work</DialogTitle>
            <DialogDescription>
              The most transparent and fair raffle system in fashion
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 mt-6">
            <div>
              <h3 className="font-semibold mb-4">For Participants</h3>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-purple-700">1</span>
                  </div>
                  <div>
                    <p className="font-medium">Browse Active Raffles</p>
                    <p className="text-sm text-gray-600">
                      Explore authentic fashion items from verified celebrities
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-purple-700">2</span>
                  </div>
                  <div>
                    <p className="font-medium">Earn Entry Tickets</p>
                    <p className="text-sm text-gray-600">
                      Complete actions like following, sharing, or purchasing to earn entries
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-purple-700">3</span>
                  </div>
                  <div>
                    <p className="font-medium">Watch Live Drawing</p>
                    <p className="text-sm text-gray-600">
                      Celebrity hosts live stream the winner selection process
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-purple-700">4</span>
                  </div>
                  <div>
                    <p className="font-medium">Blockchain Verification</p>
                    <p className="text-sm text-gray-600">
                      Every draw is recorded on blockchain for permanent transparency
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-4">Our Transparency Promise</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-4">
                  <Lock className="h-6 w-6 text-green-600 mb-2" />
                  <h4 className="font-medium mb-1">Provably Fair</h4>
                  <p className="text-sm text-gray-600">
                    Using Chainlink VRF for verifiable randomness
                  </p>
                </Card>
                <Card className="p-4">
                  <Eye className="h-6 w-6 text-blue-600 mb-2" />
                  <h4 className="font-medium mb-1">Public Drawing</h4>
                  <p className="text-sm text-gray-600">
                    Every winner selection is live streamed
                  </p>
                </Card>
                <Card className="p-4">
                  <Shield className="h-6 w-6 text-purple-600 mb-2" />
                  <h4 className="font-medium mb-1">Authentication</h4>
                  <p className="text-sm text-gray-600">
                    Items verified by celebrity & authentication service
                  </p>
                </Card>
                <Card className="p-4">
                  <Hash className="h-6 w-6 text-orange-600 mb-2" />
                  <h4 className="font-medium mb-1">On-Chain Records</h4>
                  <p className="text-sm text-gray-600">
                    Permanent blockchain record of every raffle
                  </p>
                </Card>
              </div>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
              <p className="text-sm text-purple-700 dark:text-purple-300">
                <strong>Note:</strong> PERSONA takes 0% commission on raffles. 100% of proceeds go to the celebrity's chosen charity or directly to them.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}