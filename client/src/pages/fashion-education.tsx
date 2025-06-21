import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, 
  Play, 
  Award, 
  Users, 
  TrendingUp, 
  Scissors, 
  Palette, 
  DollarSign, 
  Camera, 
  Megaphone, 
  Target, 
  Sparkles,
  Clock,
  CheckCircle,
  Lock,
  Star,
  Trophy,
  Gamepad2,
  Video,
  PenTool,
  Ruler,
  Package,
  Shirt,
  Eye,
  Briefcase,
  Globe,
  BarChart3,
  Zap,
  Crown
} from "lucide-react";

export default function FashionEducation() {
  // Parse URL parameters to set initial category
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get('category') || 'brand-creation';
  const initialTab = urlParams.get('tab') || 'courses';
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [activeTab, setActiveTab] = useState(initialTab);
  const [userProgress, setUserProgress] = useState({
    'brand-creation': 85,
    'design-fundamentals': 60,
    'monetization': 40,
    'modeling': 20,
    'marketing': 75,
    'technical-skills': 30
  });

  const educationCategories = [
    {
      id: 'brand-creation',
      title: 'Brand Creation',
      icon: Crown,
      description: 'Learn to build a fashion brand from concept to launch',
      color: 'border-black',
      modules: 12,
      duration: '8 weeks'
    },
    {
      id: 'design-fundamentals',
      title: 'Design Fundamentals',
      icon: Palette,
      description: 'Master fashion design principles and sketching',
      color: 'border-black',
      modules: 15,
      duration: '10 weeks'
    },
    {
      id: 'monetization',
      title: 'Brand Monetization',
      icon: DollarSign,
      description: 'Strategies to generate revenue from your fashion brand',
      color: 'border-black',
      modules: 10,
      duration: '6 weeks'
    },
    {
      id: 'modeling',
      title: 'Modeling Career',
      icon: Camera,
      description: 'Build a successful modeling career step by step',
      color: 'border-black',
      modules: 8,
      duration: '4 weeks'
    },
    {
      id: 'marketing',
      title: 'Fashion Marketing',
      icon: Megaphone,
      description: 'Create hype and market your fashion brand effectively',
      color: 'border-black',
      modules: 14,
      duration: '7 weeks'
    },
    {
      id: 'technical-skills',
      title: 'Technical Skills',
      icon: Scissors,
      description: 'Pattern making, cutting, sewing, and production',
      color: 'border-black',
      modules: 20,
      duration: '12 weeks'
    }
  ];

  const brandCreationModules = [
    {
      id: 1,
      title: 'Brand Identity & Vision',
      description: 'Define your brand DNA, values, and target audience',
      type: 'interactive',
      duration: '45 min',
      completed: true,
      locked: false,
      icon: Eye,
      games: ['Brand Personality Quiz', 'Target Audience Simulator', 'Vision Board Creator']
    },
    {
      id: 2,
      title: 'Market Research Game',
      description: 'Interactive game to analyze competitors and market gaps',
      type: 'game',
      duration: '30 min',
      completed: true,
      locked: false,
      icon: Target,
      games: ['Competitor Analysis Challenge', 'Market Gap Detective', 'Trend Prediction Game']
    },
    {
      id: 3,
      title: 'Brand Naming Workshop',
      description: 'Create compelling brand names using proven techniques',
      type: 'workshop',
      duration: '60 min',
      completed: false,
      locked: false,
      icon: PenTool,
      games: ['Name Generator Pro', 'Trademark Checker Game', 'Brand Story Builder']
    },
    {
      id: 4,
      title: 'Logo Design Mastery',
      description: 'Design professional logos with interactive tools',
      type: 'interactive',
      duration: '90 min',
      completed: false,
      locked: false,
      icon: Sparkles,
      games: ['Logo Creation Studio', 'Color Psychology Quiz', 'Typography Matcher']
    },
    {
      id: 5,
      title: 'Business Plan Builder',
      description: 'Step-by-step business plan creation with templates',
      type: 'guided',
      duration: '120 min',
      completed: false,
      locked: false,
      icon: Briefcase,
      games: ['Financial Projection Game', 'SWOT Analysis Tool', 'Milestone Tracker']
    },
    {
      id: 6,
      title: 'Legal & Compliance',
      description: 'Navigate fashion industry regulations and trademarks',
      type: 'course',
      duration: '75 min',
      completed: false,
      locked: true,
      icon: CheckCircle,
      games: ['Legal Quiz Challenge', 'Trademark Simulator', 'Contract Builder']
    }
  ];

  const designFundamentalsModules = [
    {
      id: 1,
      title: 'Fashion Sketching Basics',
      description: 'Learn to sketch fashion figures and garments',
      type: 'interactive',
      duration: '60 min',
      completed: false,
      locked: false,
      icon: PenTool,
      games: ['Digital Sketch Pad', 'Proportion Practice', 'Style Challenge']
    },
    {
      id: 2,
      title: 'Color Theory in Fashion',
      description: 'Master color combinations and seasonal palettes',
      type: 'game',
      duration: '45 min',
      completed: false,
      locked: false,
      icon: Palette,
      games: ['Color Harmony Game', 'Seasonal Palette Quiz', 'Mood Board Creator']
    },
    {
      id: 3,
      title: 'Fabric Knowledge Game',
      description: 'Interactive fabric identification and properties',
      type: 'game',
      duration: '40 min',
      completed: false,
      locked: false,
      icon: Shirt,
      games: ['Fabric Detective', 'Texture Matching', 'Care Label Quiz']
    }
  ];

  const monetizationModules = [
    {
      id: 1,
      title: 'Revenue Streams Analysis',
      description: 'Identify and develop multiple income sources for your brand',
      type: 'interactive',
      duration: '50 min',
      completed: false,
      locked: false,
      icon: DollarSign,
      games: ['Revenue Calculator', 'Pricing Strategy Game', 'Profit Margin Optimizer']
    },
    {
      id: 2,
      title: 'E-commerce Mastery',
      description: 'Build and optimize online sales channels',
      type: 'workshop',
      duration: '75 min',
      completed: false,
      locked: false,
      icon: Globe,
      games: ['Store Builder Simulator', 'Conversion Rate Game', 'SEO Fashion Challenge']
    },
    {
      id: 3,
      title: 'Wholesale & B2B Sales',
      description: 'Master wholesale pricing and retailer relationships',
      type: 'course',
      duration: '65 min',
      completed: false,
      locked: false,
      icon: Briefcase,
      games: ['Wholesale Negotiation Sim', 'Volume Pricing Quiz', 'Retailer Matching Game']
    }
  ];

  const modelingModules = [
    {
      id: 1,
      title: 'Portfolio Development',
      description: 'Create a professional modeling portfolio and comp cards',
      type: 'interactive',
      duration: '60 min',
      completed: false,
      locked: false,
      icon: Camera,
      games: ['Photo Selection Tool', 'Comp Card Designer', 'Portfolio Analyzer']
    },
    {
      id: 2,
      title: 'Runway & Posing Techniques',
      description: 'Master runway walking and professional posing',
      type: 'video',
      duration: '45 min',
      completed: false,
      locked: false,
      icon: Play,
      games: ['Pose Practice Game', 'Runway Rhythm Challenge', 'Expression Trainer']
    },
    {
      id: 3,
      title: 'Agency & Casting Process',
      description: 'Navigate model agencies and casting calls successfully',
      type: 'course',
      duration: '55 min',
      completed: false,
      locked: false,
      icon: Users,
      games: ['Agency Finder Tool', 'Casting Call Simulator', 'Contract Analyzer']
    }
  ];

  const marketingModules = [
    {
      id: 1,
      title: 'Social Media Strategy',
      description: 'Build viral fashion content and grow your following',
      type: 'workshop',
      duration: '70 min',
      completed: false,
      locked: false,
      icon: Megaphone,
      games: ['Content Calendar Builder', 'Hashtag Strategy Game', 'Viral Content Creator']
    },
    {
      id: 2,
      title: 'Influencer Partnerships',
      description: 'Collaborate with influencers and create hype campaigns',
      type: 'interactive',
      duration: '55 min',
      completed: false,
      locked: false,
      icon: Users,
      games: ['Influencer Matcher', 'Campaign ROI Calculator', 'Collaboration Simulator']
    },
    {
      id: 3,
      title: 'PR & Media Relations',
      description: 'Get press coverage and manage brand reputation',
      type: 'course',
      duration: '65 min',
      completed: false,
      locked: false,
      icon: Sparkles,
      games: ['Press Kit Builder', 'Media Pitch Game', 'Crisis Management Sim']
    }
  ];

  const technicalSkillsModules = [
    {
      id: 1,
      title: 'Pattern Making Fundamentals',
      description: 'Create and modify patterns for various garment types',
      type: 'interactive',
      duration: '90 min',
      completed: false,
      locked: false,
      icon: Ruler,
      games: ['Pattern Drafting Tool', 'Size Grading Game', 'Fit Adjustment Simulator']
    },
    {
      id: 2,
      title: 'Cutting & Construction',
      description: 'Master fabric cutting and garment assembly techniques',
      type: 'video',
      duration: '85 min',
      completed: false,
      locked: false,
      icon: Scissors,
      games: ['Virtual Cutting Board', 'Seam Selection Quiz', 'Construction Sequence Game']
    },
    {
      id: 3,
      title: 'Fashion CAD Software',
      description: 'Use professional design software for technical drawings',
      type: 'interactive',
      duration: '80 min',
      completed: false,
      locked: false,
      icon: PenTool,
      games: ['CAD Drawing Challenge', 'Tech Pack Creator', '3D Visualization Tool']
    }
  ];

  const getCurrentModules = () => {
    switch (selectedCategory) {
      case 'brand-creation':
        return brandCreationModules;
      case 'design-fundamentals':
        return designFundamentalsModules;
      case 'monetization':
        return monetizationModules;
      case 'modeling':
        return modelingModules;
      case 'marketing':
        return marketingModules;
      case 'technical-skills':
        return technicalSkillsModules;
      default:
        return brandCreationModules.slice(0, 3);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'game': return Gamepad2;
      case 'interactive': return Play;
      case 'workshop': return Users;
      case 'course': return BookOpen;
      case 'guided': return CheckCircle;
      default: return BookOpen;
    }
  };

  const achievements = [
    { id: 1, title: 'Brand Visionary', description: 'Completed Brand Identity module', icon: Crown, earned: true },
    { id: 2, title: 'Market Researcher', description: 'Completed Market Research Game', icon: Target, earned: true },
    { id: 3, title: 'Design Apprentice', description: 'Completed 5 design modules', icon: Palette, earned: false },
    { id: 4, title: 'Business Builder', description: 'Created complete business plan', icon: Briefcase, earned: false }
  ];

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-black">Fashion Education Hub</h1>
              <p className="text-gray-600">Master every aspect of the fashion industry through interactive learning</p>
            </div>
          </div>

          <div className="flex items-center gap-6 mb-6">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-black" />
              <span className="font-semibold">Level 12 Fashion Entrepreneur</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-black" />
              <span>2,450 XP</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-black" />
              <span>8 Achievements</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Card className="border-black mb-6">
              <CardHeader>
                <CardTitle className="text-lg text-black">Learning Paths</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {educationCategories.map((category) => (
                  <div key={category.id}>
                    <Button
                      variant={selectedCategory === category.id ? "default" : "ghost"}
                      className={`w-full justify-start p-3 h-auto ${
                        selectedCategory === category.id 
                          ? 'bg-black text-white' 
                          : 'text-black hover:bg-gray-100'
                      }`}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setActiveTab('courses');
                      }}
                    >
                      <div className="flex items-start gap-3 w-full">
                        <category.icon className="h-5 w-5 flex-shrink-0 mt-0.5" />
                        <div className="text-left">
                          <div className="font-semibold text-sm">{category.title}</div>
                          <div className="text-xs opacity-80 mt-1">{category.modules} modules • {category.duration}</div>
                          <Progress 
                            value={userProgress[category.id as keyof typeof userProgress]} 
                            className="w-full mt-2 h-1"
                          />
                        </div>
                      </div>
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-black">
              <CardHeader>
                <CardTitle className="text-lg text-black">Recent Achievements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {achievements.slice(0, 3).map((achievement) => (
                  <div key={achievement.id} className={`flex items-center gap-3 p-2 rounded-lg ${achievement.earned ? 'bg-gray-100' : 'opacity-50'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${achievement.earned ? 'bg-black' : 'bg-gray-300'}`}>
                      <achievement.icon className={`h-4 w-4 ${achievement.earned ? 'text-white' : 'text-gray-500'}`} />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{achievement.title}</div>
                      <div className="text-xs text-gray-600">{achievement.description}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-3">
            {activeTab === 'games' ? (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-black">Educational Games</h2>
                <p className="text-gray-600">Master fashion skills through interactive gaming experiences</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      title: 'Brand Builder Tycoon',
                      description: 'Build a fashion empire from startup to global brand',
                      category: 'Brand Creation',
                      players: '4.2K',
                      rating: 4.9,
                      difficulty: 'Intermediate',
                      icon: Crown
                    },
                    {
                      title: 'Fashion Designer Studio',
                      description: 'Create collections and compete in fashion shows',
                      category: 'Design',
                      players: '3.8K',
                      rating: 4.8,
                      difficulty: 'Beginner',
                      icon: Palette
                    },
                    {
                      title: 'Runway Model Challenge',
                      description: 'Master poses, walks, and photoshoots',
                      category: 'Modeling',
                      players: '2.9K',
                      rating: 4.7,
                      difficulty: 'Beginner',
                      icon: Camera
                    },
                    {
                      title: 'Fashion Marketing Mastermind',
                      description: 'Launch viral campaigns and build brand awareness',
                      category: 'Marketing',
                      players: '3.5K',
                      rating: 4.8,
                      difficulty: 'Advanced',
                      icon: Megaphone
                    },
                    {
                      title: 'Pattern Maker Pro',
                      description: 'Master pattern drafting and technical skills',
                      category: 'Technical',
                      players: '1.8K',
                      rating: 4.6,
                      difficulty: 'Advanced',
                      icon: Ruler
                    },
                    {
                      title: 'Revenue Optimizer',
                      description: 'Maximize profits through pricing strategies',
                      category: 'Monetization',
                      players: '2.3K',
                      rating: 4.7,
                      difficulty: 'Intermediate',
                      icon: DollarSign
                    }
                  ].map((game, index) => (
                    <Card key={index} className="border-black hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                            <game.icon className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-black">{game.title}</h3>
                            <Badge variant="outline" className="border-black text-black text-xs">
                              {game.category}
                            </Badge>
                          </div>
                        </div>
                        
                        <p className="text-gray-700 text-sm mb-4">{game.description}</p>
                        
                        <div className="flex items-center justify-between text-xs text-gray-600 mb-4">
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            <span>{game.players} players</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            <span>{game.rating}</span>
                          </div>
                          <Badge variant="outline" className="border-black text-black text-xs">
                            {game.difficulty}
                          </Badge>
                        </div>
                        
                        <Button className="w-full bg-black text-white hover:bg-gray-800">
                          <Play className="h-4 w-4 mr-2" />
                          Play Now
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-black">
                      {educationCategories.find(cat => cat.id === selectedCategory)?.title}
                    </h2>
                    <p className="text-gray-600">
                      {educationCategories.find(cat => cat.id === selectedCategory)?.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-black">
                      {userProgress[selectedCategory as keyof typeof userProgress]}%
                    </div>
                    <div className="text-sm text-gray-600">Complete</div>
                  </div>
                </div>
                <Progress 
                  value={userProgress[selectedCategory as keyof typeof userProgress]} 
                  className="w-full h-2"
                />
              </div>
            )}

            {activeTab !== 'games' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {getCurrentModules().map((module) => {
                  const TypeIcon = getTypeIcon(module.type);
                  return (
                    <Card key={module.id} className={`border-black hover:shadow-lg transition-shadow ${module.locked ? 'opacity-50' : ''}`}>
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              module.completed ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                            }`}>
                              {module.completed ? <CheckCircle className="h-5 w-5" /> : <module.icon className="h-5 w-5" />}
                            </div>
                            <div>
                              <h3 className="font-semibold text-black">{module.title}</h3>
                              <div className="flex items-center gap-2 text-xs text-gray-600">
                                <TypeIcon className="h-3 w-3" />
                                <span className="capitalize">{module.type}</span>
                                <span>•</span>
                                <Clock className="h-3 w-3" />
                                <span>{module.duration}</span>
                              </div>
                            </div>
                          </div>
                          {module.locked && <Lock className="h-4 w-4 text-gray-400" />}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700 text-sm mb-4">{module.description}</p>
                        
                        <div className="space-y-2 mb-4">
                          <div className="text-xs font-semibold text-black">Interactive Games:</div>
                          <div className="flex flex-wrap gap-1">
                            {module.games.map((game, index) => (
                              <Badge key={index} variant="outline" className="border-black text-black text-xs">
                                <Gamepad2 className="h-3 w-3 mr-1" />
                                {game}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <Button 
                          className={`w-full ${
                            module.locked 
                              ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                              : module.completed 
                                ? 'bg-gray-800 text-white hover:bg-gray-700' 
                                : 'bg-black text-white hover:bg-gray-800'
                          }`}
                          disabled={module.locked}
                        >
                          {module.locked ? (
                            <>
                              <Lock className="h-4 w-4 mr-2" />
                              Locked
                            </>
                          ) : module.completed ? (
                            <>
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Review
                            </>
                          ) : (
                            <>
                              <Play className="h-4 w-4 mr-2" />
                              Start Learning
                            </>
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}

            <Card className="border-black mt-6">
              <CardHeader>
                <CardTitle className="text-lg text-black">Featured Learning Games</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      title: 'Brand Builder Simulator',
                      description: 'Build a virtual fashion brand from scratch',
                      icon: Crown,
                      players: '2.3K',
                      rating: 4.8
                    },
                    {
                      title: 'Fashion Runway Challenge',
                      description: 'Design collections and compete globally',
                      icon: Star,
                      players: '1.8K',
                      rating: 4.9
                    },
                    {
                      title: 'Trend Prediction Game',
                      description: 'Predict next season\'s biggest trends',
                      icon: TrendingUp,
                      players: '3.1K',
                      rating: 4.7
                    }
                  ].map((game, index) => (
                    <div key={index} className="border border-gray-300 rounded-lg p-4 hover:border-black transition-colors">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                          <game.icon className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <div className="font-semibold text-sm">{game.title}</div>
                          <div className="flex items-center gap-2 text-xs text-gray-600">
                            <Users className="h-3 w-3" />
                            <span>{game.players} players</span>
                            <Star className="h-3 w-3" />
                            <span>{game.rating}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-700 mb-3">{game.description}</p>
                      <Button size="sm" className="w-full bg-black text-white hover:bg-gray-800">
                        <Play className="h-3 w-3 mr-1" />
                        Play Now
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}