import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { 
  Trophy, Users, Clock, Star, Heart, Camera, 
  Share2, ThumbsUp, MessageCircle, Crown, Fire,
  Target, Zap, Gift, Award, TrendingUp, Sparkles,
  Play, Pause, Upload, Eye, ChevronRight, Timer,
  Calendar, MapPin, ShoppingBag, Coins, Gamepad2
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function SocialFashionChallenges() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [uploadedContent, setUploadedContent] = useState([]);
  const [currentFilter, setCurrentFilter] = useState("trending");
  const [timeRemaining, setTimeRemaining] = useState({ days: 0, hours: 0, minutes: 0 });

  // Live countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      // Mock countdown for active challenges
      setTimeRemaining(prev => ({
        days: 2,
        hours: 14,
        minutes: Math.max(0, prev.minutes - 1)
      }));
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // Social Fashion Challenges Data
  const challengesData = {
    featuredChallenge: {
      id: "viral_style_2024",
      title: "Viral Style Challenge",
      description: "Create the most shareable outfit that defines 2024 fashion",
      prize: "$50,000",
      participants: 127845,
      submissions: 45670,
      deadline: "2024-01-15T23:59:59Z",
      status: "active",
      category: "Style Innovation",
      difficulty: "Expert",
      hashtag: "#ViralStyle2024",
      sponsors: ["Gucci", "Nike", "Zara"],
      judges: ["Anna Wintour", "Virgil Abloh", "Rihanna"],
      totalViews: 12470000,
      engagement: 89.7,
      trending: true
    },
    activeChallenges: [
      {
        id: "sustainable_luxe",
        title: "Sustainable Luxury Week",
        description: "Showcase high-end fashion using only sustainable materials",
        prize: "$25,000",
        participants: 34560,
        submissions: 12890,
        deadline: "2024-01-20T23:59:59Z",
        category: "Sustainability",
        difficulty: "Advanced",
        hashtag: "#SustainableLuxe",
        engagement: 92.4,
        trending: true,
        timeLeft: "5 days",
        featuredSubmission: {
          user: "@eco_fashionista",
          likes: 45670,
          image: "/api/placeholder/300/400"
        }
      },
      {
        id: "ai_generated_fashion",
        title: "AI x Human Collab",
        description: "Partner with AI to create revolutionary fashion designs",
        prize: "$15,000",
        participants: 28940,
        submissions: 8750,
        deadline: "2024-01-25T23:59:59Z",
        category: "Technology",
        difficulty: "Intermediate",
        hashtag: "#AIFashion",
        engagement: 87.2,
        trending: false,
        timeLeft: "10 days",
        featuredSubmission: {
          user: "@tech_stylist",
          likes: 32180,
          image: "/api/placeholder/300/400"
        }
      },
      {
        id: "vintage_remix",
        title: "Vintage Remix Revolution",
        description: "Transform vintage pieces into modern masterpieces",
        prize: "$20,000",
        participants: 41230,
        submissions: 15670,
        deadline: "2024-01-18T23:59:59Z",
        category: "Upcycling",
        difficulty: "Beginner",
        hashtag: "#VintageRemix",
        engagement: 94.8,
        trending: true,
        timeLeft: "3 days",
        featuredSubmission: {
          user: "@vintage_queen",
          likes: 67890,
          image: "/api/placeholder/300/400"
        }
      }
    ],
    leaderboard: {
      global: [
        {
          rank: 1,
          user: "@fashion_phoenix",
          points: 2847650,
          wins: 47,
          submissions: 234,
          followers: 1200000,
          verified: true,
          avatar: "/api/placeholder/50/50",
          specialty: "Avant-garde",
          country: "🇺🇸",
          streak: 23
        },
        {
          rank: 2,
          user: "@style_savant",
          points: 2456780,
          wins: 39,
          submissions: 189,
          followers: 890000,
          verified: true,
          avatar: "/api/placeholder/50/50",
          specialty: "Minimalist",
          country: "🇫🇷",
          streak: 18
        },
        {
          rank: 3,
          user: "@tokyo_trendsetter",
          points: 2234560,
          wins: 34,
          submissions: 156,
          followers: 750000,
          verified: true,
          avatar: "/api/placeholder/50/50",
          specialty: "Streetwear",
          country: "🇯🇵",
          streak: 15
        },
        {
          rank: 4,
          user: "@eco_empress",
          points: 1987650,
          wins: 31,
          submissions: 198,
          followers: 650000,
          verified: false,
          avatar: "/api/placeholder/50/50",
          specialty: "Sustainable",
          country: "🇸🇪",
          streak: 12
        },
        {
          rank: 5,
          user: "@vintage_vibe",
          points: 1756430,
          wins: 28,
          submissions: 167,
          followers: 520000,
          verified: true,
          avatar: "/api/placeholder/50/50",
          specialty: "Vintage",
          country: "🇬🇧",
          streak: 9
        }
      ],
      weekly: [
        { rank: 1, user: "@rising_star", points: 145670, change: "+12" },
        { rank: 2, user: "@new_wave", points: 128940, change: "+8" },
        { rank: 3, user: "@fresh_face", points: 112560, change: "+15" }
      ]
    },
    rewards: {
      achievements: [
        {
          id: "first_win",
          name: "First Victory",
          description: "Win your first fashion challenge",
          icon: "🏆",
          rarity: "Common",
          rewards: ["100 Fashion Coins", "Verified Badge"],
          progress: 1,
          total: 1,
          unlocked: true
        },
        {
          id: "viral_sensation",
          name: "Viral Sensation",
          description: "Get 100K likes on a single submission",
          icon: "🔥",
          rarity: "Epic",
          rewards: ["5,000 Fashion Coins", "Viral Badge", "Featured Profile"],
          progress: 67890,
          total: 100000,
          unlocked: false
        },
        {
          id: "style_icon",
          name: "Style Icon",
          description: "Win 10 challenges in different categories",
          icon: "👑",
          rarity: "Legendary",
          rewards: ["25,000 Fashion Coins", "Style Icon Badge", "Personal Stylist"],
          progress: 7,
          total: 10,
          unlocked: false
        },
        {
          id: "trendsetter",
          name: "Trendsetter",
          description: "Start a fashion trend that gets 1M impressions",
          icon: "⚡",
          rarity: "Mythic",
          rewards: ["100,000 Fashion Coins", "Trendsetter Crown", "Brand Partnership"],
          progress: 234567,
          total: 1000000,
          unlocked: false
        }
      ],
      fashionCoins: 47830,
      totalEarnings: 125670,
      nextReward: "Premium Styling Tools",
      streakBonus: 2.5
    },
    realTimeFeatures: {
      liveVoting: {
        active: true,
        currentPoll: {
          question: "Which outfit best represents 'Future Fashion'?",
          options: [
            { id: "A", user: "@tech_fashion", votes: 12847, image: "/api/placeholder/200/300" },
            { id: "B", user: "@cyber_style", votes: 15670, image: "/api/placeholder/200/300" },
            { id: "C", user: "@neo_trends", votes: 9890, image: "/api/placeholder/200/300" }
          ],
          timeLeft: "2h 34m",
          totalVotes: 38407
        }
      },
      battleMode: {
        active: true,
        currentBattle: {
          title: "Street Style Showdown",
          participants: ["@urban_legend", "@street_queen"],
          category: "Streetwear",
          viewers: 23456,
          timeLeft: "47m",
          votes: { participant1: 11240, participant2: 12216 }
        }
      },
      trendingNow: [
        { hashtag: "#Y2KRevival", posts: 234567, growth: "+45%" },
        { hashtag: "#SustainableStyle", posts: 189340, growth: "+67%" },
        { hashtag: "#AIFashion", posts: 156780, growth: "+89%" },
        { hashtag: "#VintageVibes", posts: 145620, growth: "+23%" }
      ]
    }
  };

  // Join challenge mutation
  const joinChallengeMutation = useMutation({
    mutationFn: async (challengeData: any) => {
      return apiRequest("POST", "/api/challenges/join", challengeData);
    },
    onSuccess: () => {
      toast({
        title: "Challenge Joined!",
        description: "You're now participating in this fashion challenge",
      });
      queryClient.invalidateQueries(["/api/challenges"]);
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please log in",
          description: "You need to be logged in to join challenges",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({
        title: "Failed to join",
        description: "Unable to join challenge. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Submit entry mutation
  const submitEntryMutation = useMutation({
    mutationFn: async (entryData: any) => {
      return apiRequest("POST", "/api/challenges/submit", entryData);
    },
    onSuccess: () => {
      toast({
        title: "Entry Submitted!",
        description: "Your fashion entry has been submitted to the challenge",
      });
    },
  });

  // Vote mutation
  const voteMutation = useMutation({
    mutationFn: async (voteData: any) => {
      return apiRequest("POST", "/api/challenges/vote", voteData);
    },
    onSuccess: () => {
      toast({
        title: "Vote Recorded!",
        description: "Your vote has been counted",
      });
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full flex items-center justify-center mr-4">
                <Trophy className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">Fashion Challenges</h1>
                <p className="text-xl text-gray-600">Compete, create, and win in real-time fashion battles</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-6">
              <Badge className="bg-pink-100 text-pink-800 px-4 py-2">
                <Fire className="h-4 w-4 mr-2" />
                {challengesData.featuredChallenge.participants.toLocaleString()} Active Players
              </Badge>
              <Badge className="bg-purple-100 text-purple-800 px-4 py-2">
                <Coins className="h-4 w-4 mr-2" />
                {challengesData.rewards.fashionCoins.toLocaleString()} Fashion Coins
              </Badge>
              <Badge className="bg-green-100 text-green-800 px-4 py-2">
                <Award className="h-4 w-4 mr-2" />
                Streak: {challengesData.leaderboard.global[0].streak}x
              </Badge>
            </div>
          </div>

          <Tabs defaultValue="challenges" className="space-y-8">
            <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-5">
              <TabsTrigger value="challenges">Active Challenges</TabsTrigger>
              <TabsTrigger value="live">Live Battles</TabsTrigger>
              <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
              <TabsTrigger value="rewards">Rewards</TabsTrigger>
              <TabsTrigger value="trends">Trending</TabsTrigger>
            </TabsList>

            <TabsContent value="challenges" className="space-y-8">
              {/* Featured Challenge */}
              <Card className="relative overflow-hidden border-2 border-purple-300 shadow-xl">
                <div className="absolute top-0 right-0 bg-gradient-to-l from-purple-600 to-pink-600 text-white px-4 py-2 rounded-bl-lg">
                  <div className="flex items-center space-x-2">
                    <Crown className="h-4 w-4" />
                    <span className="font-bold">FEATURED</span>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-3xl mb-2">{challengesData.featuredChallenge.title}</CardTitle>
                      <p className="text-gray-600 text-lg">{challengesData.featuredChallenge.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold text-green-600">{challengesData.featuredChallenge.prize}</div>
                      <div className="text-sm text-gray-600">Prize Pool</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-4 gap-6 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{challengesData.featuredChallenge.participants.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Participants</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{challengesData.featuredChallenge.submissions.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Submissions</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-600">{(challengesData.featuredChallenge.totalViews / 1000000).toFixed(1)}M</div>
                      <div className="text-sm text-gray-600">Views</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-600">{challengesData.featuredChallenge.engagement}%</div>
                      <div className="text-sm text-gray-600">Engagement</div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Time Remaining</span>
                      <span className="font-bold text-red-600">
                        {timeRemaining.days}d {timeRemaining.hours}h {timeRemaining.minutes}m
                      </span>
                    </div>
                    <Progress value={75} className="h-3" />
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <div>
                      <div className="text-sm text-gray-600 mb-2">Sponsors</div>
                      <div className="flex space-x-2">
                        {challengesData.featuredChallenge.sponsors.map((sponsor, i) => (
                          <Badge key={i} variant="outline">{sponsor}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 mb-2">Judges</div>
                      <div className="flex space-x-2">
                        {challengesData.featuredChallenge.judges.map((judge, i) => (
                          <Badge key={i} variant="outline" className="bg-gold-50">{judge}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 mb-2">Hashtag</div>
                      <Badge className="bg-blue-100 text-blue-800">{challengesData.featuredChallenge.hashtag}</Badge>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <Button 
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-lg py-3"
                      onClick={() => joinChallengeMutation.mutate({ challengeId: challengesData.featuredChallenge.id })}
                    >
                      <Trophy className="h-5 w-5 mr-2" />
                      Join Challenge
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Eye className="h-4 w-4 mr-2" />
                      View Submissions
                    </Button>
                    <Button variant="outline">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Active Challenges Grid */}
              <div className="grid md:grid-cols-3 gap-6">
                {challengesData.activeChallenges.map((challenge, index) => (
                  <Card key={challenge.id} className="relative overflow-hidden hover:shadow-lg transition-shadow">
                    {challenge.trending && (
                      <div className="absolute top-0 right-0 bg-orange-500 text-white px-3 py-1 text-xs font-bold rounded-bl-lg">
                        <Fire className="h-3 w-3 inline mr-1" />
                        TRENDING
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">{challenge.category}</Badge>
                        <Badge className={`${
                          challenge.difficulty === "Beginner" ? "bg-green-100 text-green-800" :
                          challenge.difficulty === "Intermediate" ? "bg-yellow-100 text-yellow-800" :
                          "bg-red-100 text-red-800"
                        }`}>
                          {challenge.difficulty}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl">{challenge.title}</CardTitle>
                      <p className="text-gray-600 text-sm">{challenge.description}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-2xl text-green-600">{challenge.prize}</span>
                          <span className="text-sm text-gray-600">{challenge.timeLeft} left</span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-center">
                          <div>
                            <div className="font-bold">{challenge.participants.toLocaleString()}</div>
                            <div className="text-xs text-gray-600">Participants</div>
                          </div>
                          <div>
                            <div className="font-bold">{challenge.submissions.toLocaleString()}</div>
                            <div className="text-xs text-gray-600">Submissions</div>
                          </div>
                        </div>
                        
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <div className="text-sm text-gray-600 mb-2">Featured Submission</div>
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                              {challenge.featuredSubmission.user.charAt(1).toUpperCase()}
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-sm">{challenge.featuredSubmission.user}</div>
                              <div className="text-xs text-gray-600">{challenge.featuredSubmission.likes.toLocaleString()} likes</div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button 
                            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600"
                            onClick={() => joinChallengeMutation.mutate({ challengeId: challenge.id })}
                          >
                            <Trophy className="h-4 w-4 mr-2" />
                            Join
                          </Button>
                          <Button variant="outline" className="flex-1">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="live" className="space-y-8">
              {/* Live Voting */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                      <Play className="h-5 w-5 text-red-500" />
                      <span>Live Voting</span>
                    </CardTitle>
                    <Badge className="bg-red-100 text-red-800">
                      <Timer className="h-3 w-3 mr-1" />
                      {challengesData.realTimeFeatures.liveVoting.currentPoll.timeLeft}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <h3 className="text-lg font-bold mb-4">{challengesData.realTimeFeatures.liveVoting.currentPoll.question}</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    {challengesData.realTimeFeatures.liveVoting.currentPoll.options.map((option, index) => (
                      <div key={option.id} className="relative">
                        <div className="aspect-[3/4] bg-gray-200 rounded-lg mb-3 overflow-hidden">
                          <div className="w-full h-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold text-4xl">
                            {option.id}
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{option.user}</div>
                          <div className="text-sm text-gray-600 mb-2">{option.votes.toLocaleString()} votes</div>
                          <Progress value={(option.votes / challengesData.realTimeFeatures.liveVoting.currentPoll.totalVotes) * 100} className="mb-2" />
                          <Button 
                            className="w-full bg-gradient-to-r from-purple-600 to-pink-600"
                            onClick={() => voteMutation.mutate({ optionId: option.id })}
                          >
                            <ThumbsUp className="h-4 w-4 mr-2" />
                            Vote
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-center mt-4">
                    <span className="text-lg font-bold">{challengesData.realTimeFeatures.liveVoting.currentPoll.totalVotes.toLocaleString()}</span>
                    <span className="text-gray-600 ml-2">total votes</span>
                  </div>
                </CardContent>
              </Card>

              {/* Battle Mode */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                      <Gamepad2 className="h-5 w-5 text-purple-500" />
                      <span>Battle Mode</span>
                    </CardTitle>
                    <Badge className="bg-purple-100 text-purple-800">
                      <Eye className="h-3 w-3 mr-1" />
                      {challengesData.realTimeFeatures.battleMode.currentBattle.viewers.toLocaleString()} watching
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2">{challengesData.realTimeFeatures.battleMode.currentBattle.title}</h3>
                    <Badge className="bg-orange-100 text-orange-800">{challengesData.realTimeFeatures.battleMode.currentBattle.category}</Badge>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-8">
                    {challengesData.realTimeFeatures.battleMode.currentBattle.participants.map((participant, index) => (
                      <div key={index} className="text-center">
                        <div className="aspect-[3/4] bg-gray-200 rounded-lg mb-4 overflow-hidden">
                          <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white font-bold text-2xl">
                            {participant}
                          </div>
                        </div>
                        <h4 className="text-xl font-bold mb-2">{participant}</h4>
                        <div className="text-3xl font-bold text-purple-600 mb-2">
                          {Object.values(challengesData.realTimeFeatures.battleMode.currentBattle.votes)[index].toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600 mb-4">votes</div>
                        <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600">
                          <Crown className="h-4 w-4 mr-2" />
                          Vote for {participant.split('_')[1]}
                        </Button>
                      </div>
                    ))}
                  </div>
                  
                  <div className="text-center mt-6">
                    <div className="text-lg font-bold text-red-600">{challengesData.realTimeFeatures.battleMode.currentBattle.timeLeft} remaining</div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="leaderboard" className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Global Leaderboard */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Trophy className="h-5 w-5 text-gold-500" />
                      <span>Global Champions</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {challengesData.leaderboard.global.map((player, index) => (
                        <div key={index} className={`flex items-center space-x-4 p-3 rounded-lg ${
                          index === 0 ? "bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300" :
                          index === 1 ? "bg-gradient-to-r from-gray-50 to-blue-50 border border-gray-300" :
                          index === 2 ? "bg-gradient-to-r from-orange-50 to-red-50 border border-orange-300" :
                          "bg-gray-50"
                        }`}>
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                            index === 0 ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-white" :
                            index === 1 ? "bg-gradient-to-r from-gray-400 to-gray-500 text-white" :
                            index === 2 ? "bg-gradient-to-r from-orange-400 to-red-500 text-white" :
                            "bg-gray-300 text-gray-700"
                          }`}>
                            {index === 0 ? "👑" : index === 1 ? "🥈" : index === 2 ? "🥉" : player.rank}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-bold">{player.user}</span>
                              {player.verified && <Badge className="bg-blue-100 text-blue-800 text-xs">✓</Badge>}
                              <span>{player.country}</span>
                            </div>
                            <div className="text-sm text-gray-600">{player.specialty} • {player.followers.toLocaleString()} followers</div>
                            <div className="flex items-center space-x-4 text-xs text-gray-500">
                              <span>{player.wins} wins</span>
                              <span>{player.submissions} submissions</span>
                              <span>{player.streak}x streak</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-purple-600">{player.points.toLocaleString()}</div>
                            <div className="text-xs text-gray-500">points</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Weekly Leaderboard */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                      <span>Weekly Rising Stars</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {challengesData.leaderboard.weekly.map((player, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                              {player.rank}
                            </div>
                            <div>
                              <div className="font-medium">{player.user}</div>
                              <div className="text-sm text-gray-600">{player.points.toLocaleString()} points</div>
                            </div>
                          </div>
                          <Badge className="bg-green-100 text-green-800">
                            {player.change}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="rewards" className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Current Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Coins className="h-5 w-5 text-yellow-500" />
                      <span>Your Rewards</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-yellow-600 mb-2">{challengesData.rewards.fashionCoins.toLocaleString()}</div>
                        <div className="text-gray-600">Fashion Coins</div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-green-600">${challengesData.rewards.totalEarnings.toLocaleString()}</div>
                          <div className="text-sm text-gray-600">Total Earnings</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-purple-600">{challengesData.rewards.streakBonus}x</div>
                          <div className="text-sm text-gray-600">Streak Bonus</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                        <div className="text-sm text-gray-600 mb-2">Next Reward</div>
                        <div className="font-bold text-lg">{challengesData.rewards.nextReward}</div>
                        <Progress value={75} className="mt-2" />
                        <div className="text-xs text-gray-500 mt-1">75% complete</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Achievements */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Award className="h-5 w-5 text-purple-500" />
                      <span>Achievements</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {challengesData.rewards.achievements.map((achievement, index) => (
                        <div key={achievement.id} className={`p-4 rounded-lg border-2 ${
                          achievement.unlocked ? "bg-green-50 border-green-300" : "bg-gray-50 border-gray-200"
                        }`}>
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-3">
                              <span className="text-2xl">{achievement.icon}</span>
                              <div>
                                <div className="font-bold">{achievement.name}</div>
                                <div className="text-sm text-gray-600">{achievement.description}</div>
                              </div>
                            </div>
                            <Badge className={`${
                              achievement.rarity === "Common" ? "bg-gray-100 text-gray-800" :
                              achievement.rarity === "Epic" ? "bg-purple-100 text-purple-800" :
                              achievement.rarity === "Legendary" ? "bg-yellow-100 text-yellow-800" :
                              "bg-red-100 text-red-800"
                            }`}>
                              {achievement.rarity}
                            </Badge>
                          </div>
                          
                          {!achievement.unlocked && (
                            <div className="space-y-2">
                              <Progress value={(achievement.progress / achievement.total) * 100} />
                              <div className="text-xs text-gray-500">
                                {achievement.progress.toLocaleString()} / {achievement.total.toLocaleString()}
                              </div>
                            </div>
                          )}
                          
                          <div className="mt-3">
                            <div className="text-sm text-gray-600 mb-1">Rewards:</div>
                            <div className="flex flex-wrap gap-1">
                              {achievement.rewards.map((reward, i) => (
                                <Badge key={i} variant="outline" className="text-xs">{reward}</Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="trends" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-orange-500" />
                    <span>Trending Now</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {challengesData.realTimeFeatures.trendingNow.map((trend, index) => (
                      <div key={index} className="text-center p-4 border rounded-lg hover:shadow-md transition-shadow">
                        <div className="text-2xl font-bold text-blue-600 mb-2">{trend.hashtag}</div>
                        <div className="text-lg font-bold">{trend.posts.toLocaleString()}</div>
                        <div className="text-sm text-gray-600 mb-2">posts</div>
                        <Badge className="bg-green-100 text-green-800">
                          {trend.growth}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}