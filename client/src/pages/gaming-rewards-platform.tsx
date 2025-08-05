import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Gamepad2, Trophy, Coins, Gift, Users, Target, Flame, Star, Crown, Award, Medal, Sparkles, Zap, Timer, Calendar, TrendingUp, BarChart3, ShoppingBag, Heart, Share2, MessageSquare, Play, Pause, RotateCcw, Volume2, Download, Upload, ChevronRight, Lock, Unlock, Check, X } from 'lucide-react';

// Mock data for gaming challenges and rewards
const mockChallenges = [
  {
    id: 1,
    title: "Style Master Challenge",
    description: "Create 5 outfits using items from different decades",
    type: "styling",
    difficulty: "medium",
    reward: 500,
    participants: 2340,
    timeLeft: "3 days",
    completed: false,
    progress: 60,
    requirements: ["Vintage pieces", "Modern accessories", "Color coordination"],
    icon: "👗",
    category: "Creative"
  },
  {
    id: 2,
    title: "Trend Spotter",
    description: "Identify 10 emerging fashion trends before they go mainstream",
    type: "discovery",
    difficulty: "hard",
    reward: 1200,
    participants: 890,
    timeLeft: "1 week",
    completed: false,
    progress: 30,
    requirements: ["Social media analysis", "Street style observation", "Brand research"],
    icon: "🔍",
    category: "Analysis"
  },
  {
    id: 3,
    title: "Eco Fashion Champion",
    description: "Build a complete sustainable wardrobe under $200",
    type: "shopping",
    difficulty: "medium",
    reward: 800,
    participants: 1567,
    timeLeft: "5 days",
    completed: true,
    progress: 100,
    requirements: ["Sustainable brands", "Budget management", "Style diversity"],
    icon: "🌱",
    category: "Sustainability"
  }
];

const mockAchievements = [
  {
    id: 1,
    title: "Fashion Pioneer",
    description: "Complete 50 styling challenges",
    progress: 42,
    total: 50,
    reward: 2000,
    icon: "🏆",
    rarity: "epic",
    unlocked: false
  },
  {
    id: 2,
    title: "Trend Oracle",
    description: "Predict 25 trends correctly",
    progress: 25,
    total: 25,
    reward: 1500,
    icon: "🔮",
    rarity: "legendary",
    unlocked: true
  },
  {
    id: 3,
    title: "Community Leader",
    description: "Help 100 users with style advice",
    progress: 78,
    total: 100,
    reward: 1000,
    icon: "👥",
    rarity: "rare",
    unlocked: false
  }
];

const mockLeaderboard = [
  { rank: 1, username: "StyleMaven", points: 15420, level: 47, badge: "Diamond" },
  { rank: 2, username: "FashionGuru", points: 14890, level: 45, badge: "Diamond" },
  { rank: 3, username: "TrendSetter", points: 13250, level: 42, badge: "Platinum" },
  { rank: 4, username: "StyleWizard", points: 12100, level: 39, badge: "Platinum" },
  { rank: 5, username: "FashionNinja", points: 11800, level: 38, badge: "Gold" }
];

const mockRewards = [
  {
    id: 1,
    name: "Designer Consultation",
    cost: 2000,
    type: "service",
    description: "1-hour personal styling session with a professional designer",
    available: true,
    category: "Professional Services"
  },
  {
    id: 2,
    name: "Luxury Brand Discount",
    cost: 1500,
    type: "discount",
    description: "20% off next purchase at partner luxury brands",
    available: true,
    category: "Shopping"
  },
  {
    id: 3,
    name: "Fashion Week Tickets",
    cost: 5000,
    type: "experience",
    description: "VIP access to New York Fashion Week shows",
    available: false,
    category: "Experiences"
  }
];

export default function GamingRewardsPlatform() {
  const [activeTab, setActiveTab] = useState('challenges');
  const [userPoints, setUserPoints] = useState(8750);
  const [userLevel, setUserLevel] = useState(28);
  const [selectedChallenge, setSelectedChallenge] = useState<any>(null);

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-r from-black to-gray-800 p-3 rounded-xl">
              <Gamepad2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-black to-gray-800 bg-clip-text text-transparent">
                Gaming & Rewards
              </h1>
              <p className="text-gray-600 text-lg">Earn points, complete challenges, and unlock exclusive fashion rewards</p>
            </div>
          </div>

          {/* User Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Coins className="w-5 h-5 text-black" />
                  <div>
                    <p className="text-sm text-gray-600">Points</p>
                    <p className="text-xl font-bold text-black">{userPoints.toLocaleString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-black" />
                  <div>
                    <p className="text-sm text-gray-600">Level</p>
                    <p className="text-xl font-bold text-black">{userLevel}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-black" />
                  <div>
                    <p className="text-sm text-gray-600">Rank</p>
                    <p className="text-xl font-bold text-black">#247</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-black" />
                  <div>
                    <p className="text-sm text-gray-600">Streak</p>
                    <p className="text-xl font-bold text-black">12 days</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-gray-100 p-1 rounded-xl grid grid-cols-6 w-full">
            <TabsTrigger value="challenges" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Target className="w-4 h-4 mr-2" />
              Challenges
            </TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Award className="w-4 h-4 mr-2" />
              Achievements
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Crown className="w-4 h-4 mr-2" />
              Leaderboard
            </TabsTrigger>
            <TabsTrigger value="rewards" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Gift className="w-4 h-4 mr-2" />
              Rewards
            </TabsTrigger>
            <TabsTrigger value="missions" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Zap className="w-4 h-4 mr-2" />
              Daily Missions
            </TabsTrigger>
            <TabsTrigger value="profile" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Users className="w-4 h-4 mr-2" />
              Profile
            </TabsTrigger>
          </TabsList>

          {/* Challenges Tab */}
          <TabsContent value="challenges" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Active Challenges</h2>
              <Select defaultValue="all">
                <SelectTrigger className="w-48 bg-gray-900 border-gray-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-700">
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="styling">Styling</SelectItem>
                  <SelectItem value="discovery">Discovery</SelectItem>
                  <SelectItem value="shopping">Shopping</SelectItem>
                  <SelectItem value="social">Social</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-6">
              {mockChallenges.map((challenge) => (
                <Card key={challenge.id} className={`bg-white border-gray-200 hover:border-black transition-colors ${challenge.completed ? 'border-green-500' : ''} shadow-sm`}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-2xl">{challenge.icon}</span>
                          <div>
                            <h3 className="text-xl font-bold text-black">{challenge.title}</h3>
                            <div className="flex items-center gap-2">
                              <Badge variant="secondary" className="bg-black text-white">
                                {challenge.category}
                              </Badge>
                              <Badge variant="outline" className={`${
                                challenge.difficulty === 'easy' ? 'border-green-500 text-green-600' :
                                challenge.difficulty === 'medium' ? 'border-yellow-500 text-yellow-600' :
                                'border-red-500 text-red-600'
                              }`}>
                                {challenge.difficulty}
                              </Badge>
                              {challenge.completed && (
                                <Badge className="bg-green-600">
                                  <Check className="w-3 h-3 mr-1" />
                                  Completed
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-600 mb-4">{challenge.description}</p>
                        
                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div className="flex items-center gap-2">
                            <Coins className="w-4 h-4 text-black" />
                            <span className="text-sm text-gray-600">Reward: {challenge.reward} points</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-black" />
                            <span className="text-sm text-gray-600">{challenge.participants} participating</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Timer className="w-4 h-4 text-black" />
                            <span className="text-sm text-gray-600">{challenge.timeLeft} left</span>
                          </div>
                        </div>

                        <div className="mb-4">
                          <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>Progress</span>
                            <span>{challenge.progress}%</span>
                          </div>
                          <Progress value={challenge.progress} className="h-2" />
                        </div>

                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-black mb-2">Requirements:</h4>
                          <div className="flex gap-2">
                            {challenge.requirements.map((req, index) => (
                              <Badge key={index} variant="outline" className="text-xs border-gray-300 text-gray-700">
                                {req}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              className={`${challenge.completed ? 'bg-green-600 hover:bg-green-700' : 'bg-black hover:bg-gray-800'}`}
                              disabled={challenge.completed}
                              onClick={() => setSelectedChallenge(challenge)}
                            >
                              {challenge.completed ? 'Completed' : 'Join Challenge'}
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="bg-gray-900 border-gray-800 max-w-2xl">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                <span className="text-2xl">{challenge.icon}</span>
                                {challenge.title}
                              </DialogTitle>
                            </DialogHeader>
                            
                            <div className="space-y-6">
                              <div className="bg-gray-800 p-4 rounded-lg">
                                <h4 className="font-semibold mb-2">Challenge Details</h4>
                                <p className="text-gray-300">{challenge.description}</p>
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-800 p-3 rounded-lg text-center">
                                  <div className="text-sm text-gray-400">Reward</div>
                                  <div className="text-lg font-bold text-yellow-400">{challenge.reward} points</div>
                                </div>
                                <div className="bg-gray-800 p-3 rounded-lg text-center">
                                  <div className="text-sm text-gray-400">Participants</div>
                                  <div className="text-lg font-bold">{challenge.participants}</div>
                                </div>
                              </div>

                              <div className="space-y-3">
                                <h4 className="font-semibold">Challenge Requirements:</h4>
                                {challenge.requirements.map((req, index) => (
                                  <div key={index} className="flex items-center gap-2 p-2 bg-gray-800 rounded">
                                    <div className="w-5 h-5 bg-emerald-600 rounded-full flex items-center justify-center">
                                      <Check className="w-3 h-3" />
                                    </div>
                                    <span>{req}</span>
                                  </div>
                                ))}
                              </div>

                              <Button 
                                className="w-full bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700"
                                disabled={challenge.completed}
                              >
                                {challenge.completed ? 'Challenge Completed!' : 'Start Challenge'}
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Achievements</h2>
              <div className="text-sm text-gray-400">
                {mockAchievements.filter(a => a.unlocked).length} of {mockAchievements.length} unlocked
              </div>
            </div>

            <div className="grid gap-4">
              {mockAchievements.map((achievement) => (
                <Card key={achievement.id} className={`bg-white border-gray-200 ${achievement.unlocked ? 'border-green-500' : 'opacity-75'} shadow-sm`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`text-3xl ${achievement.unlocked ? '' : 'grayscale'}`}>
                          {achievement.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg font-bold text-black">{achievement.title}</h3>
                            <Badge className={`${
                              achievement.rarity === 'legendary' ? 'bg-purple-600' :
                              achievement.rarity === 'epic' ? 'bg-orange-600' :
                              achievement.rarity === 'rare' ? 'bg-blue-600' :
                              'bg-gray-600'
                            }`}>
                              {achievement.rarity}
                            </Badge>
                            {achievement.unlocked && <Crown className="w-4 h-4 text-yellow-500" />}
                          </div>
                          <p className="text-gray-600">{achievement.description}</p>
                          <div className="mt-2">
                            <div className="flex justify-between text-sm mb-1 text-black">
                              <span>Progress: {achievement.progress}/{achievement.total}</span>
                              <span>{Math.round((achievement.progress / achievement.total) * 100)}%</span>
                            </div>
                            <Progress value={(achievement.progress / achievement.total) * 100} className="h-2" />
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-black">
                          {achievement.reward} points
                        </div>
                        {achievement.unlocked ? (
                          <Badge className="bg-green-600">
                            <Check className="w-3 h-3 mr-1" />
                            Unlocked
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="border-gray-300 text-gray-700">
                            <Lock className="w-3 h-3 mr-1" />
                            Locked
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard" className="space-y-6">
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-black">
                  <Trophy className="w-5 h-5 text-black" />
                  Global Leaderboard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockLeaderboard.map((player) => (
                    <div key={player.rank} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-center gap-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          player.rank === 1 ? 'bg-yellow-400 text-black' :
                          player.rank === 2 ? 'bg-gray-400 text-black' :
                          player.rank === 3 ? 'bg-orange-400 text-black' :
                          'bg-gray-600 text-white'
                        }`}>
                          {player.rank}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-black">{player.username}</span>
                            <Badge className={
                              player.badge === 'Diamond' ? 'bg-cyan-600' :
                              player.badge === 'Platinum' ? 'bg-gray-400' :
                              player.badge === 'Gold' ? 'bg-yellow-600' :
                              'bg-orange-600'
                            }>
                              {player.badge}
                            </Badge>
                          </div>
                          <div className="text-sm text-gray-600">Level {player.level}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-black">
                          {player.points.toLocaleString()} pts
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Rewards Tab */}
          <TabsContent value="rewards" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-black">Reward Store</h2>
              <div className="text-lg font-semibold text-black">
                Your Points: {userPoints.toLocaleString()}
              </div>
            </div>

            <div className="grid gap-6">
              {mockRewards.map((reward) => (
                <Card key={reward.id} className={`bg-white border-gray-200 ${!reward.available ? 'opacity-50' : 'hover:border-black'} shadow-sm`}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-black">{reward.name}</h3>
                          <Badge variant="secondary" className="bg-black text-white">
                            {reward.category}
                          </Badge>
                          {!reward.available && (
                            <Badge variant="destructive">
                              <X className="w-3 h-3 mr-1" />
                              Sold Out
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-600 mb-4">{reward.description}</p>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-2xl font-bold text-black mb-2">
                          {reward.cost.toLocaleString()} pts
                        </div>
                        <Button 
                          className="bg-black hover:bg-gray-800"
                          disabled={!reward.available || userPoints < reward.cost}
                        >
                          {userPoints < reward.cost ? 'Insufficient Points' : 'Redeem'}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Daily Missions Tab */}
          <TabsContent value="missions" className="space-y-6">
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-black">
                  <Zap className="w-5 h-5 text-black" />
                  Daily Missions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 text-black" />
                    <div>
                      <div className="font-semibold text-black">Like 10 fashion posts</div>
                      <div className="text-sm text-gray-600">Progress: 7/10</div>
                    </div>
                  </div>
                  <div className="text-black font-bold">+50 pts</div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-3">
                    <Share2 className="w-5 h-5 text-black" />
                    <div>
                      <div className="font-semibold text-black">Share 3 outfit ideas</div>
                      <div className="text-sm text-gray-600">Progress: 2/3</div>
                    </div>
                  </div>
                  <div className="text-black font-bold">+75 pts</div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-5 h-5 text-black" />
                    <div>
                      <div className="font-semibold text-black">Comment on 5 posts</div>
                      <div className="text-sm text-gray-600">Progress: 5/5</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <div className="text-green-600 font-bold">+100 pts</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-black">Gaming Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-black">Total Points Earned</span>
                    <span className="font-bold text-black">24,750</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-black">Challenges Completed</span>
                    <span className="font-bold text-black">47</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-black">Current Streak</span>
                    <span className="font-bold text-black">12 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-black">Achievements Unlocked</span>
                    <span className="font-bold text-black">8/15</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-black">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <div className="font-semibold text-black">Completed "Eco Fashion Champion"</div>
                    <div className="text-gray-600">+800 points • 2 hours ago</div>
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold text-black">Unlocked "Trend Oracle" achievement</div>
                    <div className="text-gray-600">+1500 points • 1 day ago</div>
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold text-black">Joined "Style Master Challenge"</div>
                    <div className="text-gray-600">3 days ago</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}