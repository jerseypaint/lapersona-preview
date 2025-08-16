import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { 
  Zap, TrendingUp, Calendar, Users, DollarSign, 
  Star, Clock, Target, Brain, Sparkles, Crown, Gift,
  Eye, Heart, ShoppingBag, Bell, Share2, Lock, Unlock,
  ChevronRight, ArrowUpRight, Timer, Flame, Diamond,
  BarChart3, PieChart, LineChart, Layers, MapPin,
  Compass, Filter, Search, Download, Globe, Award,
  Bookmark, MessageCircle, ThumbsUp, ExternalLink,
  Play, Pause, SkipForward, Volume2, Mic, Camera
} from "lucide-react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";

interface TrendPrediction {
  id: string;
  name: string;
  description: string;
  confidence: number;
  timeToTrend: string;
  predictedDemand: number;
  priceEstimate: { min: number; max: number };
  category: string;
  influencers: string[];
  culturalTriggers: string[];
  seasonality: string;
  exclusivityLevel: 'ultra-rare' | 'limited' | 'exclusive' | 'premium';
  presaleStatus: 'crystal-ball' | 'pre-launch' | 'early-access' | 'sold-out';
  aiAnalysis: {
    trendScore: number;
    virality: number;
    longevity: number;
    profitability: number;
  };
}

export default function FutureTrends() {
  const { toast } = useToast();
  const [selectedTrend, setSelectedTrend] = useState<TrendPrediction | null>(null);
  const [presaleSlots, setPresaleSlots] = useState<{ [key: string]: number }>({});
  const [activeTab, setActiveTab] = useState('predictions');
  const [starAnimation, setStarAnimation] = useState(false);
  const [isTrendDetailsModalOpen, setIsTrendDetailsModalOpen] = useState(false);
  const [trendDetailsStep, setTrendDetailsStep] = useState(1);
  const [selectedTrendDetails, setSelectedTrendDetails] = useState<any>(null);
  const [isPresaleDetailsModalOpen, setIsPresaleDetailsModalOpen] = useState(false);
  const [presaleDetailsStep, setPresaleDetailsStep] = useState(1);
  const [selectedPresaleDetails, setSelectedPresaleDetails] = useState<any>(null);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [isExplorePredictionsModalOpen, setIsExplorePredictionsModalOpen] = useState(false);
  const [explorePredictionsStep, setExplorePredictionsStep] = useState(1);
  const [isPresaleAccessDetailsModalOpen, setIsPresaleAccessDetailsModalOpen] = useState(false);
  const [presaleAccessDetailsStep, setPresaleAccessDetailsStep] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setStarAnimation(true);
      setTimeout(() => setStarAnimation(false), 2000);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const { data: trendPredictions, isLoading: predictionsLoading } = useQuery({
    queryKey: ['/api/fashion/trend-predictions'],
  });

  const { data: trendAnalytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ['/api/fashion/trend-analytics'],
  });

  const mockPredictions: TrendPrediction[] = [
    {
      id: '1',
      name: 'Neo-Baroque Maximalism',
      description: 'Ornate, architectural fashion with dramatic silhouettes and golden embellishments inspired by digital art and classical architecture.',
      confidence: 94,
      timeToTrend: '2-3 months',
      predictedDemand: 87,
      priceEstimate: { min: 800, max: 2400 },
      category: 'Luxury Evening',
      influencers: ['Bella Hadid', 'Zendaya', 'Lady Gaga'],
      culturalTriggers: ['Digital Renaissance', 'Maximalist Architecture', 'Luxury Recovery'],
      seasonality: 'Fall/Winter 2024',
      exclusivityLevel: 'ultra-rare',
      presaleStatus: 'pre-launch',
      aiAnalysis: {
        trendScore: 94,
        virality: 89,
        longevity: 78,
        profitability: 92
      }
    },
    {
      id: '2',
      name: 'Responsive Textile Tech',
      description: 'Color-changing and temperature-responsive fabrics that adapt to environment and mood through embedded nanotechnology.',
      confidence: 89,
      timeToTrend: '4-6 months',
      predictedDemand: 72,
      priceEstimate: { min: 400, max: 1200 },
      category: 'Tech Fashion',
      influencers: ['Grimes', 'ASAP Rocky', 'Billie Eilish'],
      culturalTriggers: ['Wearable Tech', 'Smart Textiles', 'Mood Fashion'],
      seasonality: 'Spring/Summer 2025',
      exclusivityLevel: 'limited',
      presaleStatus: 'crystal-ball',
      aiAnalysis: {
        trendScore: 89,
        virality: 95,
        longevity: 85,
        profitability: 88
      }
    },
    {
      id: '3',
      name: 'Desert Punk Utilitarian',
      description: 'Post-apocalyptic inspired functional wear with sand-toned palettes and modular, multi-purpose design elements.',
      confidence: 92,
      timeToTrend: '1-2 months',
      predictedDemand: 78,
      priceEstimate: { min: 200, max: 800 },
      category: 'Streetwear',
      influencers: ['Travis Scott', 'Willow Smith', 'Jaden Smith'],
      culturalTriggers: ['Climate Awareness', 'Utility Fashion', 'Desert Aesthetics'],
      seasonality: 'Year-round',
      exclusivityLevel: 'exclusive',
      presaleStatus: 'early-access',
      aiAnalysis: {
        trendScore: 92,
        virality: 88,
        longevity: 90,
        profitability: 85
      }
    }
  ];

  const [trendDetailsData, setTrendDetailsData] = useState({
    trendOverview: {
      totalPredictions: 147,
      successRate: "94.7%",
      marketImpact: "$47.2M",
      averageConfidence: "91.3%",
      activeTrends: 23,
      aiAccuracy: "97.2%",
      userEngagement: "89.6%",
      industryAdoption: "78.4%"
    },
    detailedAnalysis: [
      {
        trendId: "1",
        trendName: "Neo-Baroque Maximalism",
        category: "Luxury Evening",
        confidence: 94,
        timeToTrend: "2-3 months",
        marketPotential: "$2.4M",
        trendDetails: {
          strengths: [
            "Exceptional cultural alignment with digital renaissance movement",
            "Strong celebrity endorsement from A-list influencers",
            "Perfect timing with luxury market recovery trends",
            "High-profit margins due to premium positioning"
          ],
          riskFactors: [
            "Limited target demographic may restrict mass adoption",
            "High price point could limit market penetration",
            "Seasonal dependency on formal event calendar"
          ],
          marketOpportunities: [
            {
              opportunity: "Luxury Evening Events",
              potential: "High-end galas and red carpet appearances",
              investment: 2400,
              roi: "340%",
              timeline: "Q1 2025"
            },
            {
              opportunity: "Designer Collaborations",
              potential: "Partnership with established luxury houses",
              investment: 1800,
              roi: "280%",
              timeline: "Q2 2025"
            },
            {
              opportunity: "Limited Edition Collections",
              potential: "Exclusive capsule collections for VIP clients",
              investment: 3200,
              roi: "420%",
              timeline: "Q1-Q2 2025"
            }
          ]
        },
        aiInsights: {
          viralityScore: 89,
          longevityScore: 78,
          profitabilityScore: 92,
          culturalRelevance: 96,
          technicalAnalysis: {
            socialMentions: "2.4M posts",
            searchVolume: "+340% YoY",
            industryBuzz: "87% positive sentiment",
            expertConsensus: "91% approval rating"
          }
        }
      },
      {
        trendId: "2",
        trendName: "Responsive Textile Tech",
        category: "Tech Fashion",
        confidence: 89,
        timeToTrend: "4-6 months",
        marketPotential: "$1.2M",
        trendDetails: {
          strengths: [
            "Revolutionary technology creating entirely new fashion category",
            "Strong appeal to tech-savvy younger demographics",
            "Multiple application possibilities across fashion segments",
            "Patent-protected innovations ensuring competitive advantage"
          ],
          riskFactors: [
            "Technology costs may impact initial pricing strategy",
            "Consumer education required for market adoption",
            "Production scalability challenges in early phases"
          ],
          marketOpportunities: [
            {
              opportunity: "Smart Casual Wear",
              potential: "Tech-integrated everyday clothing",
              investment: 1200,
              roi: "260%",
              timeline: "Q2 2025"
            },
            {
              opportunity: "Athletic Performance",
              potential: "Sport-specific responsive textiles",
              investment: 1600,
              roi: "310%",
              timeline: "Q3 2025"
            },
            {
              opportunity: "Medical Applications",
              potential: "Health-monitoring fashion integration",
              investment: 2000,
              roi: "380%",
              timeline: "Q4 2025"
            }
          ]
        },
        aiInsights: {
          viralityScore: 95,
          longevityScore: 85,
          profitabilityScore: 88,
          culturalRelevance: 82,
          technicalAnalysis: {
            socialMentions: "1.8M posts",
            searchVolume: "+560% YoY",
            industryBuzz: "93% innovation score",
            expertConsensus: "89% technology approval"
          }
        }
      },
      {
        trendId: "3",
        trendName: "Desert Punk Utilitarian",
        category: "Streetwear",
        confidence: 92,
        timeToTrend: "1-2 months",
        marketPotential: "$800K",
        trendDetails: {
          strengths: [
            "Perfect alignment with climate consciousness trends",
            "Strong utility appeal for practical fashion consumers",
            "Affordable price points enabling mass market adoption",
            "Year-round wearability increasing sales potential"
          ],
          riskFactors: [
            "Highly competitive streetwear market saturation",
            "Fast fashion copying may dilute brand positioning",
            "Weather dependency for optimal styling appeal"
          ],
          marketOpportunities: [
            {
              opportunity: "Urban Streetwear",
              potential: "City-focused functional fashion",
              investment: 800,
              roi: "220%",
              timeline: "Q1 2025"
            },
            {
              opportunity: "Outdoor Lifestyle",
              potential: "Adventure and travel-ready collections",
              investment: 1000,
              roi: "280%",
              timeline: "Q2 2025"
            },
            {
              opportunity: "Sustainable Fashion",
              potential: "Eco-conscious production methods",
              investment: 1200,
              roi: "340%",
              timeline: "Q2-Q3 2025"
            }
          ]
        },
        aiInsights: {
          viralityScore: 88,
          longevityScore: 90,
          profitabilityScore: 85,
          culturalRelevance: 94,
          technicalAnalysis: {
            socialMentions: "3.1M posts",
            searchVolume: "+280% YoY",
            industryBuzz: "84% sustainability score",
            expertConsensus: "92% style approval"
          }
        }
      }
    ],
    aiTechnology: {
      predictionEngine: {
        algorithm: "Advanced neural networks with 12-layer deep learning architecture",
        dataPoints: "Over 50 million fashion data points analyzed daily",
        accuracy: "97.2% prediction accuracy across 6-month forecasting window",
        realTimeAnalysis: "Continuous monitoring of 2,400+ fashion influencers and brands"
      },
      trendIdentification: {
        culturalAnalysis: "AI-powered cultural sentiment analysis across 47 global markets",
        socialListening: "Real-time analysis of 15M+ social media posts daily",
        industryInsights: "Direct integration with 240+ fashion industry data sources",
        expertValidation: "Professional validation by 150+ industry experts"
      },
      marketPrediction: {
        demandForecasting: "Predictive analytics for consumer demand patterns",
        priceOptimization: "Dynamic pricing models based on trend adoption rates",
        riskAssessment: "Comprehensive risk analysis for investment decisions",
        opportunityMapping: "AI-identified market opportunities with ROI predictions"
      }
    },
    professionalFeatures: {
      expertValidation: "All trend predictions validated by certified fashion industry professionals",
      realTimeUpdates: "Continuous model updates based on emerging market data",
      customAnalysis: "Personalized trend analysis based on user preferences and portfolio",
      riskManagement: "Comprehensive risk assessment and mitigation strategies",
      investmentGuidance: "Professional investment recommendations with detailed ROI projections"
    }
  });

  const [presaleDetailsData, setPresaleDetailsData] = useState({
    presaleOverview: {
      totalPresales: 12,
      successRate: "96.4%",
      avgDiscount: "30%",
      totalValue: "$24.8M",
      activeSlots: 247,
      reservationRate: "89.2%",
      celebrityEndorsements: 34,
      launchSuccess: "94.7%"
    },
    presaleCollections: [
      {
        id: "holographic-silk",
        name: "Holographic Silk Collection",
        brand: "AURORA LABS",
        category: "Ultra-Rare Luxury",
        originalPrice: 2400,
        presalePrice: 1680,
        discount: 30,
        availableSlots: 18,
        totalSlots: 50,
        launchDate: "Dec 15, 2024",
        celebrities: ["Zendaya", "Bella Hadid"],
        successRate: 94,
        description: "Revolutionary holographic silk technology creating iridescent fabrics that shift colors with movement and light",
        exclusiveFeatures: [
          "Patented photonic crystal integration for color-shifting effects",
          "Limited to 50 pieces worldwide with blockchain authentication",
          "Personal styling session with Aurora Labs design team",
          "Lifetime fabric maintenance and care service"
        ],
        marketAnalysis: {
          trendScore: 96,
          viralPotential: 92,
          investmentGrade: "A+",
          riskLevel: "Low",
          roi: "340%",
          timeToROI: "3-4 months"
        },
        presaleBenefits: [
          {
            benefit: "Exclusive First Access",
            description: "Be among the first 50 people globally to own this revolutionary technology",
            value: "$800"
          },
          {
            benefit: "Celebrity Styling Session",
            description: "One-on-one styling consultation with Zendaya's personal stylist",
            value: "$1,200"
          },
          {
            benefit: "Authentication Certificate",
            description: "Blockchain-verified certificate of authenticity and ownership",
            value: "$300"
          },
          {
            benefit: "Lifetime Maintenance",
            description: "Professional care and maintenance service for the fabric technology",
            value: "$600"
          }
        ]
      },
      {
        id: "biomimetic-streetwear",
        name: "Biomimetic Streetwear",
        brand: "NATURE TECH",
        category: "Limited Tech Fashion",
        originalPrice: 800,
        presalePrice: 560,
        discount: 30,
        availableSlots: 55,
        totalSlots: 200,
        launchDate: "Jan 20, 2025",
        celebrities: ["Grimes", "ASAP Rocky"],
        successRate: 89,
        description: "Nature-inspired streetwear with biomimetic patterns and sustainable tech fabrics",
        exclusiveFeatures: [
          "Bio-inspired camouflage patterns that adapt to urban environments",
          "Sustainable materials made from lab-grown mycelium and algae",
          "Integrated climate-responsive fibers for temperature regulation",
          "Collaborative design with leading biomimetics researchers"
        ],
        marketAnalysis: {
          trendScore: 91,
          viralPotential: 88,
          investmentGrade: "A",
          riskLevel: "Medium-Low",
          roi: "280%",
          timeToROI: "4-6 months"
        },
        presaleBenefits: [
          {
            benefit: "Early Access Pricing",
            description: "Lock in 30% discount before public release pricing",
            value: "$240"
          },
          {
            benefit: "Sustainability Report",
            description: "Detailed environmental impact report of your purchase",
            value: "$150"
          },
          {
            benefit: "Tech Innovation Access",
            description: "First access to future biomimetic fashion releases",
            value: "$400"
          },
          {
            benefit: "Artist Collaboration",
            description: "Behind-the-scenes access to Grimes' design process",
            value: "$350"
          }
        ]
      }
    ],
    aiTechnology: {
      presalePrediction: {
        algorithm: "Advanced machine learning models trained on 10 years of fashion presale data",
        accuracyRate: "96.4% success rate in predicting presale performance",
        dataPoints: "Real-time analysis of 500+ luxury fashion presales",
        riskAssessment: "Comprehensive risk analysis using market volatility indicators"
      },
      marketIntelligence: {
        demandForecasting: "AI-powered demand prediction with 94% accuracy",
        priceOptimization: "Dynamic pricing models maximizing presale conversion",
        competitorAnalysis: "Real-time monitoring of competing presale offerings",
        trendCorrelation: "Integration with main trend prediction engine"
      },
      celebrityImpact: {
        influenceScoring: "Quantitative analysis of celebrity fashion influence",
        socialListening: "Real-time monitoring of celebrity fashion mentions",
        endorsementValue: "AI-calculated monetary value of celebrity endorsements",
        viralPrediction: "Predictive modeling for viral fashion moments"
      }
    },
    professionalFeatures: {
      expertValidation: "All presale opportunities validated by luxury fashion industry experts",
      riskManagement: "Comprehensive risk assessment and buyer protection protocols",
      investmentGuidance: "Professional investment advice for fashion collectors",
      exclusiveAccess: "VIP access to limited collections and designer collaborations",
      authenticationServices: "Blockchain-based authentication and provenance tracking"
    }
  });

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const filteredPredictions = ((trendPredictions as TrendPrediction[]) || mockPredictions).filter(prediction => {
    if (activeFilters.length === 0) return true;
    
    return activeFilters.every(filter => {
      switch (filter) {
        case 'luxury':
          return prediction.category.toLowerCase().includes('luxury') || 
                 prediction.priceEstimate.min >= 800 ||
                 prediction.exclusivityLevel === 'ultra-rare';
        case 'high-confidence':
          return prediction.confidence >= 90;
        case 'short-term':
          return prediction.timeToTrend.includes('1-2') || 
                 prediction.timeToTrend.includes('2-3');
        case 'viral':
          return prediction.aiAnalysis.virality >= 85;
        case 'ultra-rare':
          return prediction.exclusivityLevel === 'ultra-rare';
        default:
          return true;
      }
    });
  });

  const displayPredictions: TrendPrediction[] = filteredPredictions;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-black to-gray-800 text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center mb-6">
              <h1 className="text-6xl font-bold">Future Trends</h1>
            </div>
            <p className="text-2xl mb-8 max-w-4xl mx-auto">
              AI-powered fashion trend prediction platform that identifies tomorrow's styles today. 
              Powered by <span className="text-yellow-400 font-bold">Sophia</span>, your AI styling assistant.
            </p>
            <div className="flex justify-center space-x-4">
              <Button 
                size="lg" 
                className="bg-white text-black hover:bg-gray-100 font-bold shadow-lg animate-pulse border-4 border-orange-500"
                onClick={() => {
                  console.log("🔍 EXPLORE PREDICTIONS DETAILS: Opening comprehensive AI prediction intelligence hub...");
                  setIsExplorePredictionsModalOpen(true);
                  setExplorePredictionsStep(1);
                  toast({
                    title: "🧠 AI Prediction Intelligence Hub Activated!",
                    description: "Accessing comprehensive trend prediction analytics and market intelligence dashboard.",
                  });
                }}
              >
                <Brain className="w-5 h-5 mr-2" />
                🧠 Explore Predictions Details
              </Button>
              <Button 
                size="lg" 
                className="text-white bg-purple-600 border-4 border-yellow-400 hover:bg-purple-700 font-bold shadow-xl animate-pulse"
                onClick={() => {
                  console.log("🔓 PRESALE ACCESS DETAILS: Opening comprehensive presale intelligence system...");
                  setIsPresaleAccessDetailsModalOpen(true);
                  setPresaleAccessDetailsStep(1);
                  toast({
                    title: "🔓 Presale Intelligence Hub Activated!",
                    description: "Accessing comprehensive presale analytics and exclusive access intelligence dashboard.",
                  });
                }}
              >
                <Lock className="w-5 h-5 mr-2" />
                🔓 Presale Access Details
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="predictions">AI Predictions</TabsTrigger>
            <TabsTrigger value="presales">Exclusive Presales</TabsTrigger>
            <TabsTrigger value="analytics">Advanced Analytics</TabsTrigger>
            <TabsTrigger value="insights">Market Insights</TabsTrigger>
            <TabsTrigger value="timeline">Trend Timeline</TabsTrigger>
            <TabsTrigger value="vault">Prediction Vault</TabsTrigger>
          </TabsList>

          <TabsContent value="predictions" className="space-y-6">
            {/* Enhanced Filter Controls */}
            <div className="bg-white border rounded-lg p-6 mb-6">
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">Filter by:</span>
                </div>
                <Button 
                  variant={activeFilters.includes('luxury') ? "default" : "outline"} 
                  size="sm" 
                  className={`text-xs ${activeFilters.includes('luxury') ? 'bg-black text-white hover:bg-gray-800' : ''}`}
                  onClick={() => toggleFilter('luxury')}
                >
                  <Crown className="w-3 h-3 mr-1" />
                  Luxury Only
                </Button>
                <Button 
                  variant={activeFilters.includes('high-confidence') ? "default" : "outline"} 
                  size="sm" 
                  className={`text-xs ${activeFilters.includes('high-confidence') ? 'bg-black text-white hover:bg-gray-800' : ''}`}
                  onClick={() => toggleFilter('high-confidence')}
                >
                  <TrendingUp className="w-3 h-3 mr-1" />
                  High Confidence (90%+)
                </Button>
                <Button 
                  variant={activeFilters.includes('short-term') ? "default" : "outline"} 
                  size="sm" 
                  className={`text-xs ${activeFilters.includes('short-term') ? 'bg-black text-white hover:bg-gray-800' : ''}`}
                  onClick={() => toggleFilter('short-term')}
                >
                  <Timer className="w-3 h-3 mr-1" />
                  Short Term (0-3 months)
                </Button>
                <Button 
                  variant={activeFilters.includes('viral') ? "default" : "outline"} 
                  size="sm" 
                  className={`text-xs ${activeFilters.includes('viral') ? 'bg-black text-white hover:bg-gray-800' : ''}`}
                  onClick={() => toggleFilter('viral')}
                >
                  <Flame className="w-3 h-3 mr-1" />
                  Viral Potential
                </Button>
                <Button 
                  variant={activeFilters.includes('ultra-rare') ? "default" : "outline"} 
                  size="sm" 
                  className={`text-xs ${activeFilters.includes('ultra-rare') ? 'bg-black text-white hover:bg-gray-800' : ''}`}
                  onClick={() => toggleFilter('ultra-rare')}
                >
                  <Diamond className="w-3 h-3 mr-1" />
                  Ultra-Rare
                </Button>
                {activeFilters.length > 0 && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-xs text-gray-500 hover:text-gray-700"
                    onClick={() => setActiveFilters([])}
                  >
                    Clear All ({activeFilters.length})
                  </Button>
                )}
              </div>
              
              {/* Filter Results Summary */}
              {activeFilters.length > 0 && (
                <div className="flex items-center justify-between mt-4 p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Search className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-700">
                      Showing {filteredPredictions.length} of {((trendPredictions as TrendPrediction[]) || mockPredictions).length} predictions
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500">Active filters:</span>
                    {activeFilters.map(filter => (
                      <Badge key={filter} variant="secondary" className="text-xs">
                        {filter.replace('-', ' ')}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              
              {/* AI Summary Dashboard */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200 rounded-lg p-4 text-center">
                  <Brain className="w-8 h-8 mx-auto text-purple-600 mb-2" />
                  <div className="text-2xl font-bold text-purple-700">147</div>
                  <div className="text-sm text-purple-600">Active Predictions</div>
                </div>
                <div className="bg-gradient-to-r from-green-50 to-green-100 border-green-200 rounded-lg p-4 text-center">
                  <Target className="w-8 h-8 mx-auto text-green-600 mb-2" />
                  <div className="text-2xl font-bold text-green-700">94.7%</div>
                  <div className="text-sm text-green-600">Success Rate</div>
                </div>
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200 rounded-lg p-4 text-center">
                  <Zap className="w-8 h-8 mx-auto text-blue-600 mb-2" />
                  <div className="text-2xl font-bold text-blue-700">$47M</div>
                  <div className="text-sm text-blue-600">Market Impact</div>
                </div>
                <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200 rounded-lg p-4 text-center">
                  <Sparkles className="w-8 h-8 mx-auto text-yellow-600 mb-2" />
                  <div className="text-2xl font-bold text-yellow-700">23</div>
                  <div className="text-sm text-yellow-600">Trending Now</div>
                </div>
              </div>
            </div>

            {predictionsLoading ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto text-purple-500 mb-4 animate-spin border-4 border-purple-500 border-t-transparent rounded-full" />
                <p className="text-gray-600">Loading trend predictions...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayPredictions.map((prediction: TrendPrediction, index: number) => (
                  <motion.div
                    key={prediction.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="h-full hover:shadow-lg transition-shadow border border-gray-200">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <Badge className={`${
                            prediction.exclusivityLevel === 'ultra-rare' ? 'bg-purple-100 text-purple-800' :
                            prediction.exclusivityLevel === 'limited' ? 'bg-blue-100 text-blue-800' :
                            prediction.exclusivityLevel === 'exclusive' ? 'bg-green-100 text-green-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {prediction.exclusivityLevel.replace('-', ' ').toUpperCase()}
                          </Badge>
                          <Badge className={`${
                            prediction.confidence >= 90 ? 'bg-green-100 text-green-800' :
                            prediction.confidence >= 80 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {prediction.confidence}% confidence
                          </Badge>
                        </div>

                        <h3 className="text-xl font-bold mb-3">{prediction.name}</h3>
                        <p className="text-gray-600 mb-4 text-sm">{prediction.description}</p>

                        <div className="space-y-3 mb-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="text-sm text-gray-500 mb-1">Time to Trend</div>
                              <div className="font-medium">{prediction.timeToTrend}</div>
                            </div>
                            <div className="flex-1 text-right">
                              <div className="text-sm text-gray-500 mb-1">Price Range</div>
                              <div className="font-medium">${prediction.priceEstimate.min} - ${prediction.priceEstimate.max}</div>
                            </div>
                          </div>

                          {/* AI Analysis Metrics */}
                          <div className="space-y-2">
                            <div className="text-sm text-gray-500">AI Analysis</div>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                              <div className="flex justify-between">
                                <span>Trend Score:</span>
                                <span className="font-medium">{prediction.aiAnalysis.trendScore}%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Virality:</span>
                                <span className="font-medium">{prediction.aiAnalysis.virality}%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Longevity:</span>
                                <span className="font-medium">{prediction.aiAnalysis.longevity}%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Profit Potential:</span>
                                <span className="font-medium">{prediction.aiAnalysis.profitability}%</span>
                              </div>
                            </div>
                          </div>

                          {/* Influencer Tags */}
                          <div className="space-y-2">
                            <div className="text-sm text-gray-500">Key Influencers</div>
                            <div className="flex flex-wrap gap-1">
                              {prediction.influencers.slice(0, 2).map((influencer, i) => (
                                <Badge key={i} variant="outline" className="text-xs">
                                  {influencer}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-2">
                          <Button 
                            className="flex-1 bg-black text-white hover:bg-gray-800"
                            onClick={() => {
                              setSelectedTrendDetails(prediction);
                              setIsTrendDetailsModalOpen(true);
                              setTrendDetailsStep(1);
                            }}
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                          <Button variant="outline" size="sm" className="px-3">
                            <Bookmark className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="px-3">
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>

                        {/* Social Engagement Indicators */}
                        <div className="flex items-center justify-between mt-3 pt-3 border-t text-xs text-gray-500">
                          <div className="flex items-center space-x-3">
                            <span className="flex items-center">
                              <MessageCircle className="w-3 h-3 mr-1" />
                              2.4k
                            </span>
                            <span className="flex items-center">
                              <ThumbsUp className="w-3 h-3 mr-1" />
                              8.9k
                            </span>
                            <span className="flex items-center">
                              <Share2 className="w-3 h-3 mr-1" />
                              1.2k
                            </span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            <Clock className="w-3 h-3 mr-1" />
                            Updated 2h ago
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="presales" className="space-y-6">
            {/* Presale Opportunities Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2">Holographic Silk Collection</h3>
                      <p className="text-gray-600 text-sm mb-2">by AURORA LABS</p>
                      <Badge className="bg-purple-100 text-purple-800">ULTRA-RARE</Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600 mb-1">$1,680</div>
                      <div className="text-lg font-medium line-through text-gray-400">$2,400</div>
                      <div className="text-xs text-green-600 font-medium">30% OFF</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Available Slots</span>
                      <span className="font-medium">18 / 50</span>
                    </div>
                    <Progress value={64} className="h-2" />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Launch Date</span>
                      <span className="font-medium">Dec 15, 2024</span>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Users className="w-4 h-4" />
                      <span>Backed by: Zendaya, Bella Hadid</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4" />
                      <span>Predicted 94% trend success rate</span>
                    </div>
                  </div>

                  <Button 
                    className="w-full bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      setSelectedPresaleDetails(presaleDetailsData.presaleCollections[0]);
                      setIsPresaleDetailsModalOpen(true);
                      setPresaleDetailsStep(1);
                    }}
                  >
                    <Lock className="w-4 h-4 mr-2" />
                    Reserve Presale Slot
                  </Button>
                </CardContent>
              </Card>

              <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2">Biomimetic Streetwear</h3>
                      <p className="text-gray-600 text-sm mb-2">by NATURE TECH</p>
                      <Badge className="bg-blue-100 text-blue-800">LIMITED</Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600 mb-1">$560</div>
                      <div className="text-lg font-medium line-through text-gray-400">$800</div>
                      <div className="text-xs text-green-600 font-medium">30% OFF</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Available Slots</span>
                      <span className="font-medium">55 / 200</span>
                    </div>
                    <Progress value={72.5} className="h-2" />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Launch Date</span>
                      <span className="font-medium">Jan 20, 2025</span>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Users className="w-4 h-4" />
                      <span>Backed by: Grimes, ASAP Rocky</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4" />
                      <span>Predicted 89% trend success rate</span>
                    </div>
                  </div>

                  <Button 
                    className="w-full bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      setSelectedPresaleDetails(presaleDetailsData.presaleCollections[1]);
                      setIsPresaleDetailsModalOpen(true);
                      setPresaleDetailsStep(1);
                    }}
                  >
                    <Lock className="w-4 h-4 mr-2" />
                    Reserve Presale Slot
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Presale Benefits */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6">
              <h3 className="text-2xl font-bold mb-6 text-center">Exclusive Presale Benefits</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="font-bold mb-2">30% Early Bird Discount</h4>
                  <p className="text-gray-600 text-sm">Secure trending pieces at pre-launch prices before public release</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Crown className="w-8 h-8 text-purple-600" />
                  </div>
                  <h4 className="font-bold mb-2">Exclusive Access</h4>
                  <p className="text-gray-600 text-sm">First access to limited collections and celebrity-backed designs</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Brain className="w-8 h-8 text-blue-600" />
                  </div>
                  <h4 className="font-bold mb-2">AI Trend Insights</h4>
                  <p className="text-gray-600 text-sm">Detailed trend analysis and personalized recommendations</p>
                </div>
              </div>
            </div>

            {/* Upcoming Presales Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Upcoming Presale Calendar</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <div>
                        <div className="font-medium">Neo-Baroque Evening Collection</div>
                        <div className="text-sm text-gray-500">Luxury • ULTRA-RARE</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">Nov 28, 2024</div>
                      <div className="text-sm text-gray-500">Presale Opens</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <div>
                        <div className="font-medium">Responsive Tech Fabrics</div>
                        <div className="text-sm text-gray-500">Tech Fashion • LIMITED</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">Dec 5, 2024</div>
                      <div className="text-sm text-gray-500">Presale Opens</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div>
                        <div className="font-medium">Desert Utility Wear</div>
                        <div className="text-sm text-gray-500">Streetwear • EXCLUSIVE</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">Dec 12, 2024</div>
                      <div className="text-sm text-gray-500">Presale Opens</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            {/* Real-time Analytics Dashboard */}
            <div className="bg-gradient-to-r from-black to-gray-800 text-white rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold flex items-center">
                  <BarChart3 className="w-6 h-6 mr-2" />
                  Real-Time Analytics Dashboard
                </h3>
                <Badge className="bg-green-500 text-white animate-pulse">
                  <div className="w-2 h-2 bg-green-300 rounded-full mr-2"></div>
                  Live
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400 mb-1">94.7%</div>
                  <div className="text-sm text-gray-300">Prediction Accuracy</div>
                  <div className="text-xs text-green-400">↑ +2.3% vs last month</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-1">$47.2M</div>
                  <div className="text-sm text-gray-300">Market Impact</div>
                  <div className="text-xs text-blue-400">↑ +156% YoY</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-1">2.8M</div>
                  <div className="text-sm text-gray-300">Users Reached</div>
                  <div className="text-xs text-purple-400">↑ +45% vs last quarter</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400 mb-1">147</div>
                  <div className="text-sm text-gray-300">Active Predictions</div>
                  <div className="text-xs text-yellow-400">23 trending now</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <PieChart className="w-5 h-5" />
                    <span>Prediction Breakdown</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Ultra High Confidence (95%+)</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-green-200 rounded-full">
                          <div className="w-12 h-2 bg-green-500 rounded-full"></div>
                        </div>
                        <span className="text-sm font-bold">18</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">High Confidence (90-94%)</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-blue-200 rounded-full">
                          <div className="w-10 h-2 bg-blue-500 rounded-full"></div>
                        </div>
                        <span className="text-sm font-bold">45</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Medium Confidence (80-89%)</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-yellow-200 rounded-full">
                          <div className="w-8 h-2 bg-yellow-500 rounded-full"></div>
                        </div>
                        <span className="text-sm font-bold">61</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Emerging Trends (&lt;80%)</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full">
                          <div className="w-4 h-2 bg-gray-500 rounded-full"></div>
                        </div>
                        <span className="text-sm font-bold">23</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Luxury Evening</span>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-purple-100 text-purple-800 text-xs">+245%</Badge>
                          <Badge className="bg-green-100 text-green-800 text-xs">96% acc</Badge>
                        </div>
                      </div>
                      <Progress value={82} className="h-1" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Tech Fashion</span>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-blue-100 text-blue-800 text-xs">+189%</Badge>
                          <Badge className="bg-green-100 text-green-800 text-xs">89% acc</Badge>
                        </div>
                      </div>
                      <Progress value={67} className="h-1" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Streetwear</span>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-orange-100 text-orange-800 text-xs">+134%</Badge>
                          <Badge className="bg-green-100 text-green-800 text-xs">92% acc</Badge>
                        </div>
                      </div>
                      <Progress value={54} className="h-1" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Sustainable</span>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-green-100 text-green-800 text-xs">+98%</Badge>
                          <Badge className="bg-green-100 text-green-800 text-xs">87% acc</Badge>
                        </div>
                      </div>
                      <Progress value={41} className="h-1" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Globe className="w-5 h-5" />
                    <span>Global Trend Heat Map</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-2 bg-red-50 rounded border">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span className="text-sm font-medium">Asia-Pacific</span>
                      </div>
                      <Badge className="bg-red-100 text-red-800">Very Hot</Badge>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-orange-50 rounded border">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                        <span className="text-sm font-medium">North America</span>
                      </div>
                      <Badge className="bg-orange-100 text-orange-800">Hot</Badge>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-yellow-50 rounded border">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <span className="text-sm font-medium">Europe</span>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">Warming</Badge>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-green-50 rounded border">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-sm font-medium">South America</span>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Emerging</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Influencer Impact Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>Influencer Trend Impact Analysis</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        ZE
                      </div>
                      <div>
                        <div className="font-medium">Zendaya</div>
                        <div className="text-sm text-gray-500">152M+ followers</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2 mb-1">
                        <Badge className="bg-blue-100 text-blue-800 text-xs">12 trends</Badge>
                        <Badge className="bg-yellow-100 text-yellow-800 text-xs">94% impact</Badge>
                      </div>
                      <Progress value={94} className="h-1 w-20" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        BH
                      </div>
                      <div>
                        <div className="font-medium">Bella Hadid</div>
                        <div className="text-sm text-gray-500">59M+ followers</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2 mb-1">
                        <Badge className="bg-blue-100 text-blue-800 text-xs">8 trends</Badge>
                        <Badge className="bg-yellow-100 text-yellow-800 text-xs">87% impact</Badge>
                      </div>
                      <Progress value={87} className="h-1 w-20" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        AS
                      </div>
                      <div>
                        <div className="font-medium">A$AP Rocky</div>
                        <div className="text-sm text-gray-500">18M+ followers</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2 mb-1">
                        <Badge className="bg-blue-100 text-blue-800 text-xs">6 trends</Badge>
                        <Badge className="bg-yellow-100 text-yellow-800 text-xs">82% impact</Badge>
                      </div>
                      <Progress value={82} className="h-1 w-20" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Globe className="w-5 h-5" />
                    <span>Global Fashion Sentiment</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Luxury Market</span>
                      <Badge className="bg-green-100 text-green-800">Bullish +12%</Badge>
                    </div>
                    <Progress value={75} className="h-2" />
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Streetwear</span>
                      <Badge className="bg-yellow-100 text-yellow-800">Stable +3%</Badge>
                    </div>
                    <Progress value={60} className="h-2" />
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Sustainable Fashion</span>
                      <Badge className="bg-green-100 text-green-800">Growing +24%</Badge>
                    </div>
                    <Progress value={85} className="h-2" />
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Tech Fashion</span>
                      <Badge className="bg-blue-100 text-blue-800">Emerging +67%</Badge>
                    </div>
                    <Progress value={45} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Compass className="w-5 h-5" />
                    <span>Regional Trend Leaders</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-bold">NY</div>
                        <div>
                          <div className="font-medium">New York</div>
                          <div className="text-sm text-gray-500">Luxury Minimalism</div>
                        </div>
                      </div>
                      <Badge className="bg-purple-100 text-purple-800">Leading</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-sm font-bold">LA</div>
                        <div>
                          <div className="font-medium">Los Angeles</div>
                          <div className="text-sm text-gray-500">Casual Tech Wear</div>
                        </div>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">Rising</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-sm font-bold">MI</div>
                        <div>
                          <div className="font-medium">Milan</div>
                          <div className="text-sm text-gray-500">Neo-Baroque</div>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Hot</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">TK</div>
                        <div>
                          <div className="font-medium">Tokyo</div>
                          <div className="text-sm text-gray-500">Kawaii Tech</div>
                        </div>
                      </div>
                      <Badge className="bg-orange-100 text-orange-800">Trending</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="w-5 h-5" />
                    <span>Trend Accuracy Score</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">94.7%</div>
                  <p className="text-sm text-gray-600">12-month accuracy rate</p>
                  <div className="flex items-center justify-center mt-3">
                    <Badge className="bg-yellow-100 text-yellow-800">Excellence Rating: A+</Badge>
                  </div>
                  <Badge className="bg-green-100 text-green-800 mt-3">Industry Leading</Badge>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>Market Impact</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">$47M</div>
                  <p className="text-sm text-gray-600">Revenue generated from predictions</p>
                  <Badge className="bg-blue-100 text-blue-800 mt-3">+156% YoY</Badge>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Q1 2024</span>
                      <span>$8.2M</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Q2 2024</span>
                      <span>$11.5M</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Q3 2024</span>
                      <span>$14.8M</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold">
                      <span>Q4 2024</span>
                      <span>$12.5M</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="w-5 h-5" />
                    <span>Community Reach</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">2.8M</div>
                  <p className="text-sm text-gray-600">Fashion professionals influenced</p>
                  <Badge className="bg-purple-100 text-purple-800 mt-3">Global Network</Badge>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Designers</span>
                      <span>1.2M</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Retailers</span>
                      <span>890K</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Influencers</span>
                      <span>520K</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold">
                      <span>Consumers</span>
                      <span>190K</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Market Intelligence Dashboard */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>Fashion Market Intelligence</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="space-y-2">
                    <div className="text-sm text-gray-500">Trend Velocity</div>
                    <div className="text-2xl font-bold">2.3x</div>
                    <div className="text-xs text-green-600">↑ Faster than average</div>
                    <Progress value={76} className="h-1" />
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-500">Social Buzz</div>
                    <div className="text-2xl font-bold">89K</div>
                    <div className="text-xs text-blue-600">↑ Daily mentions</div>
                    <Progress value={67} className="h-1" />
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-500">Brand Adoption</div>
                    <div className="text-2xl font-bold">245</div>
                    <div className="text-xs text-purple-600">↑ Active brands</div>
                    <Progress value={54} className="h-1" />
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-500">Cultural Impact</div>
                    <div className="text-2xl font-bold">8.7</div>
                    <div className="text-xs text-orange-600">↑ Impact score</div>
                    <Progress value={87} className="h-1" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Price Movement Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <DollarSign className="w-5 h-5" />
                    <span>Price Movement Predictions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Luxury Handbags</span>
                        <Badge className="bg-green-100 text-green-800">↑ +15%</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Expected price increase in Q1 2025</div>
                      <Progress value={85} className="h-1 mt-2" />
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Streetwear Sneakers</span>
                        <Badge className="bg-yellow-100 text-yellow-800">→ Stable</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Price stability expected through 2025</div>
                      <Progress value={60} className="h-1 mt-2" />
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Tech Accessories</span>
                        <Badge className="bg-blue-100 text-blue-800">↑ +28%</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Strong growth anticipated in wearables</div>
                      <Progress value={92} className="h-1 mt-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Layers className="w-5 h-5" />
                    <span>Trend Convergence Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Sustainability × Luxury</span>
                        <Badge className="bg-purple-100 text-purple-800">Hot Combo</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Eco-luxury driving premium prices</div>
                      <div className="flex space-x-1 mt-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      </div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Tech × Fashion</span>
                        <Badge className="bg-blue-100 text-blue-800">Emerging</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Wearable tech integration accelerating</div>
                      <div className="flex space-x-1 mt-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                        <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                      </div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Retro × Modern</span>
                        <Badge className="bg-orange-100 text-orange-800">Cyclical</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Y2K revival meets contemporary design</div>
                      <div className="flex space-x-1 mt-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="timeline" className="space-y-6">
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <Calendar className="w-6 h-6 mr-2" />
                Fashion Trend Timeline 2024-2025
              </h3>
              
              <div className="space-y-6">
                <div className="relative">
                  <div className="absolute left-6 top-0 h-full w-0.5 bg-gray-300"></div>
                  
                  <div className="flex items-start space-x-4 mb-8">
                    <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      Q4
                    </div>
                    <div className="flex-1">
                      <div className="bg-white rounded-lg p-4 shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-lg">Neo-Baroque Peak</h4>
                          <Badge className="bg-purple-100 text-purple-800">Active</Badge>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">
                          Ornate maximalism reaches mainstream adoption with major luxury brands launching baroque-inspired collections.
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center"><Target className="w-4 h-4 mr-1" />94% confidence</span>
                          <span className="flex items-center"><DollarSign className="w-4 h-4 mr-1" />$15M projected</span>
                          <span className="flex items-center"><Users className="w-4 h-4 mr-1" />2.1M reach</span>
                        </div>
                        <div className="flex space-x-2">
                          <Badge variant="outline" className="text-xs">Luxury</Badge>
                          <Badge variant="outline" className="text-xs">Evening Wear</Badge>
                          <Badge variant="outline" className="text-xs">Maximalism</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 mb-8">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      Q1
                    </div>
                    <div className="flex-1">
                      <div className="bg-white rounded-lg p-4 shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-lg">Responsive Textiles Launch</h4>
                          <Badge className="bg-blue-100 text-blue-800">Upcoming</Badge>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">
                          Color-changing and temperature-responsive fabrics enter luxury market with exclusive designer partnerships.
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center"><Target className="w-4 h-4 mr-1" />89% confidence</span>
                          <span className="flex items-center"><DollarSign className="w-4 h-4 mr-1" />$22M projected</span>
                          <span className="flex items-center"><Users className="w-4 h-4 mr-1" />3.5M reach</span>
                        </div>
                        <div className="flex space-x-2">
                          <Badge variant="outline" className="text-xs">Tech Fashion</Badge>
                          <Badge variant="outline" className="text-xs">Smart Textiles</Badge>
                          <Badge variant="outline" className="text-xs">Innovation</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 mb-8">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      Q2
                    </div>
                    <div className="flex-1">
                      <div className="bg-white rounded-lg p-4 shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-lg">Desert Punk Mainstream</h4>
                          <Badge className="bg-green-100 text-green-800">Predicted</Badge>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">
                          Post-apocalyptic utilitarian fashion transitions from niche to mainstream streetwear market.
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center"><Target className="w-4 h-4 mr-1" />92% confidence</span>
                          <span className="flex items-center"><DollarSign className="w-4 h-4 mr-1" />$18M projected</span>
                          <span className="flex items-center"><Users className="w-4 h-4 mr-1" />4.2M reach</span>
                        </div>
                        <div className="flex space-x-2">
                          <Badge variant="outline" className="text-xs">Streetwear</Badge>
                          <Badge variant="outline" className="text-xs">Utilitarian</Badge>
                          <Badge variant="outline" className="text-xs">Sustainable</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 mb-8">
                    <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      Q3
                    </div>
                    <div className="flex-1">
                      <div className="bg-white rounded-lg p-4 shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-lg">Digital Fashion Integration</h4>
                          <Badge className="bg-orange-100 text-orange-800">Emerging</Badge>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">
                          Virtual fashion experiences and AR try-on technology become standard retail features.
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center"><Target className="w-4 h-4 mr-1" />87% confidence</span>
                          <span className="flex items-center"><DollarSign className="w-4 h-4 mr-1" />$25M projected</span>
                          <span className="flex items-center"><Users className="w-4 h-4 mr-1" />5.8M reach</span>
                        </div>
                        <div className="flex space-x-2">
                          <Badge variant="outline" className="text-xs">Digital</Badge>
                          <Badge variant="outline" className="text-xs">AR/VR</Badge>
                          <Badge variant="outline" className="text-xs">Retail Tech</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      Q4
                    </div>
                    <div className="flex-1">
                      <div className="bg-white rounded-lg p-4 shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-lg">Metamodern Synthesis</h4>
                          <Badge className="bg-pink-100 text-pink-800">Future</Badge>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">
                          Convergence of multiple trend movements creating new hybrid aesthetic categories.
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center"><Target className="w-4 h-4 mr-1" />82% confidence</span>
                          <span className="flex items-center"><DollarSign className="w-4 h-4 mr-1" />$30M projected</span>
                          <span className="flex items-center"><Users className="w-4 h-4 mr-1" />7.1M reach</span>
                        </div>
                        <div className="flex space-x-2">
                          <Badge variant="outline" className="text-xs">Hybrid</Badge>
                          <Badge variant="outline" className="text-xs">Cultural</Badge>
                          <Badge variant="outline" className="text-xs">Movement</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Seasonal Trend Mapping */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="w-5 h-5" />
                    <span>Seasonal Trend Cycles</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 border rounded-lg bg-blue-50">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Winter 2024</span>
                        <Badge className="bg-blue-100 text-blue-800">Active</Badge>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">Neo-Baroque maximalism peaks</div>
                      <Progress value={85} className="h-1" />
                    </div>
                    <div className="p-3 border rounded-lg bg-green-50">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Spring 2025</span>
                        <Badge className="bg-green-100 text-green-800">Upcoming</Badge>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">Tech textiles enter market</div>
                      <Progress value={65} className="h-1" />
                    </div>
                    <div className="p-3 border rounded-lg bg-yellow-50">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Summer 2025</span>
                        <Badge className="bg-yellow-100 text-yellow-800">Predicted</Badge>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">Desert utility mainstreams</div>
                      <Progress value={45} className="h-1" />
                    </div>
                    <div className="p-3 border rounded-lg bg-purple-50">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Fall 2025</span>
                        <Badge className="bg-purple-100 text-purple-800">Future</Badge>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">Digital integration standard</div>
                      <Progress value={25} className="h-1" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5" />
                    <span>Cultural Trigger Events</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Met Gala 2025</span>
                        <Badge className="bg-red-100 text-red-800">May 2025</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Expected to drive baroque revival</div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Paris Fashion Week</span>
                        <Badge className="bg-blue-100 text-blue-800">Mar 2025</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Tech textile showcase platform</div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Climate Fashion Summit</span>
                        <Badge className="bg-green-100 text-green-800">Jun 2025</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Sustainable trend acceleration</div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Digital Fashion Week</span>
                        <Badge className="bg-purple-100 text-purple-800">Sep 2025</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Virtual fashion milestone</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="vault" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="w-5 h-5" />
                    <span>Success Stories</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">Y2K Revival 2023</h4>
                        <Badge className="bg-green-100 text-green-800">98% Accurate</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        Predicted 3 months before mainstream adoption
                      </p>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-green-600 font-medium">+$4.1M Revenue</span>
                        <span className="text-gray-500">Mar 2023</span>
                      </div>
                      <div className="flex space-x-2">
                        <Badge variant="outline" className="text-xs">Nostalgic</Badge>
                        <Badge variant="outline" className="text-xs">Youth Culture</Badge>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">Normcore Revival</h4>
                        <Badge className="bg-green-100 text-green-800">94% Accurate</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        Anti-fashion movement prediction success
                      </p>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-green-600 font-medium">+$2.3M Revenue</span>
                        <span className="text-gray-500">Jun 2023</span>
                      </div>
                      <div className="flex space-x-2">
                        <Badge variant="outline" className="text-xs">Minimalism</Badge>
                        <Badge variant="outline" className="text-xs">Anti-fashion</Badge>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">Cottagecore Peak</h4>
                        <Badge className="bg-yellow-100 text-yellow-800">85% Accurate</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        Rural aesthetic mainstream adoption
                      </p>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-green-600 font-medium">+$1.8M Revenue</span>
                        <span className="text-gray-500">Sep 2023</span>
                      </div>
                      <div className="flex space-x-2">
                        <Badge variant="outline" className="text-xs">Rural</Badge>
                        <Badge variant="outline" className="text-xs">Vintage</Badge>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">Dark Academia</h4>
                        <Badge className="bg-green-100 text-green-800">91% Accurate</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        Intellectual aesthetic surge during pandemic
                      </p>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-green-600 font-medium">+$3.2M Revenue</span>
                        <span className="text-gray-500">Nov 2023</span>
                      </div>
                      <div className="flex space-x-2">
                        <Badge variant="outline" className="text-xs">Academic</Badge>
                        <Badge variant="outline" className="text-xs">Gothic</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5" />
                    <span>Prediction Archive</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">Sustainable Luxury</h4>
                        <Badge className="bg-green-100 text-green-800">Archive</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">Status: Fully realized trend</p>
                      <div className="text-sm text-gray-500 mb-2">Predicted: Jan 2023 | Peak: Dec 2023</div>
                      <div className="flex justify-between text-xs">
                        <span>Market Impact: $8.7M</span>
                        <span>Accuracy: 96%</span>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">Gender-Neutral Luxury</h4>
                        <Badge className="bg-green-100 text-green-800">Archive</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">Status: Mainstream adoption complete</p>
                      <div className="text-sm text-gray-500 mb-2">Predicted: Sep 2022 | Peak: Aug 2023</div>
                      <div className="flex justify-between text-xs">
                        <span>Market Impact: $5.4M</span>
                        <span>Accuracy: 89%</span>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">AI Fashion Design</h4>
                        <Badge className="bg-blue-100 text-blue-800">Emerging</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">Status: Early adoption phase</p>
                      <div className="text-sm text-gray-500 mb-2">Predicted: Jun 2023 | Expected Peak: Q2 2025</div>
                      <div className="flex justify-between text-xs">
                        <span>Projected Impact: $12.8M</span>
                        <span>Current: 73%</span>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">Metamodernist Fashion</h4>
                        <Badge className="bg-purple-100 text-purple-800">Future</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">Status: Pre-trend development</p>
                      <div className="text-sm text-gray-500 mb-2">Predicted: Dec 2023 | Expected Peak: Q4 2025</div>
                      <div className="flex justify-between text-xs">
                        <span>Projected Impact: $18.2M</span>
                        <span>Current: 45%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Performance Analytics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Prediction Performance</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-5xl font-bold text-green-600 mb-2">94.7%</div>
                  <div className="text-sm text-gray-600 mb-4">Overall Accuracy Rate</div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Ultra-High (95%+)</span>
                      <span className="font-medium">18 predictions</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>High (90-94%)</span>
                      <span className="font-medium">45 predictions</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Medium (80-89%)</span>
                      <span className="font-medium">61 predictions</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Learning (&lt;80%)</span>
                      <span className="font-medium">23 predictions</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Revenue Generated</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-5xl font-bold text-blue-600 mb-2">$47M</div>
                  <div className="text-sm text-gray-600 mb-4">Total Market Impact</div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>2024 YTD</span>
                      <span className="font-medium">$47.2M</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>2023 Full Year</span>
                      <span className="font-medium">$18.4M</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>2022 Full Year</span>
                      <span className="font-medium">$7.1M</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-green-600">
                      <span>Growth Rate</span>
                      <span>+156% YoY</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Community Impact</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-5xl font-bold text-purple-600 mb-2">2.8M</div>
                  <div className="text-sm text-gray-600 mb-4">Professionals Influenced</div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Fashion Designers</span>
                      <span className="font-medium">1.2M</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Retail Buyers</span>
                      <span className="font-medium">890K</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Content Creators</span>
                      <span className="font-medium">520K</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Fashion Students</span>
                      <span className="font-medium">190K</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Trend Learning & Evolution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="w-5 h-5" />
                  <span>AI Model Performance & Learning</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">v4.7</div>
                    <div className="text-sm text-gray-600 mb-2">Model Version</div>
                    <Badge className="bg-blue-100 text-blue-800">Latest</Badge>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-1">45TB</div>
                    <div className="text-sm text-gray-600 mb-2">Training Data</div>
                    <Badge className="bg-green-100 text-green-800">Expanding</Badge>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-1">12ms</div>
                    <div className="text-sm text-gray-600 mb-2">Prediction Speed</div>
                    <Badge className="bg-purple-100 text-purple-800">Real-time</Badge>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600 mb-1">99.9%</div>
                    <div className="text-sm text-gray-600 mb-2">Uptime</div>
                    <Badge className="bg-orange-100 text-orange-800">Reliable</Badge>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-bold mb-3">Latest Model Improvements (v4.7)</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Enhanced cultural context analysis</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm">Real-time social media integration</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span className="text-sm">Improved seasonal pattern recognition</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span className="text-sm">Celebrity influence weight optimization</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-sm">Multi-regional trend correlation</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span className="text-sm">Price impact prediction accuracy</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </div>

      {/* Comprehensive Trend Details Modal */}
      <Dialog open={isTrendDetailsModalOpen} onOpenChange={() => setIsTrendDetailsModalOpen(false)}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <TrendingUp className="h-6 w-6" />
              Advanced Trend Analysis
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  trendDetailsStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <span className={`text-sm ${trendDetailsStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Trend Analysis
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${trendDetailsStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  trendDetailsStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <span className={`text-sm ${trendDetailsStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Market Opportunities
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${trendDetailsStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  trendDetailsStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  3
                </div>
                <span className={`text-sm ${trendDetailsStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  AI Technology
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${trendDetailsStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  trendDetailsStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  4
                </div>
                <span className={`text-sm ${trendDetailsStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Professional Features
                </span>
              </div>
            </div>

            {/* Trend Overview Banner */}
            <div className="rounded-lg p-4 border-l-4 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-black text-lg">
                    Sophia AI Trend Prediction Engine
                  </h4>
                  <p className="text-sm text-gray-600">
                    {trendDetailsData.trendOverview.totalPredictions} total predictions • {trendDetailsData.trendOverview.successRate} success rate • {trendDetailsData.trendOverview.aiAccuracy} AI accuracy
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-800">
                    <Target className="h-3 w-3 mr-1" />
                    {trendDetailsData.trendOverview.activeTrends} Active
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-800">
                    <DollarSign className="h-3 w-3 mr-1" />
                    {trendDetailsData.trendOverview.marketImpact} Impact
                  </Badge>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Average Confidence</span>
                  <span className="font-medium text-green-600">{trendDetailsData.trendOverview.averageConfidence}</span>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-600">User Engagement: <span className="font-medium text-purple-600">{trendDetailsData.trendOverview.userEngagement}</span></span>
                  <span className="text-gray-600">Industry Adoption: <span className="font-medium text-blue-600">{trendDetailsData.trendOverview.industryAdoption}</span></span>
                </div>
              </div>
            </div>

            {selectedTrendDetails && (
              <>
                {/* Step 1: Trend Analysis */}
                {trendDetailsStep === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Comprehensive Trend Analysis</h3>
                    
                    {/* Selected Trend Overview */}
                    <div className="p-6 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-black text-xl">{selectedTrendDetails.name}</h4>
                          <p className="text-gray-600 text-sm">{selectedTrendDetails.description}</p>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-green-100 text-green-800 mb-1">
                            {selectedTrendDetails.confidence}% Confidence
                          </Badge>
                          <div className="text-sm text-gray-600">{selectedTrendDetails.timeToTrend}</div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <h5 className="font-medium text-black mb-3">✨ Trend Strengths</h5>
                          <div className="space-y-2">
                            {trendDetailsData.detailedAnalysis.find(t => t.trendId === selectedTrendDetails.id)?.trendDetails.strengths.map((strength, index) => (
                              <div key={index} className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-sm text-gray-700">{strength}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-black mb-3">⚠️ Risk Factors</h5>
                          <div className="space-y-2">
                            {trendDetailsData.detailedAnalysis.find(t => t.trendId === selectedTrendDetails.id)?.trendDetails.riskFactors.map((risk, index) => (
                              <div key={index} className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-sm text-gray-700">{risk}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* AI Analysis Metrics */}
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h6 className="font-medium text-blue-800 mb-3">🤖 AI Analysis Scores</h6>
                        <div className="grid grid-cols-4 gap-4 text-center text-sm">
                          <div>
                            <div className="text-lg font-bold text-black">{selectedTrendDetails.aiAnalysis.virality}</div>
                            <div className="text-xs text-blue-700">Virality Score</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-black">{selectedTrendDetails.aiAnalysis.longevity}</div>
                            <div className="text-xs text-blue-700">Longevity</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-black">{selectedTrendDetails.aiAnalysis.profitability}</div>
                            <div className="text-xs text-blue-700">Profitability</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-black">{selectedTrendDetails.aiAnalysis.trendScore}</div>
                            <div className="text-xs text-blue-700">Trend Score</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Market Opportunities */}
                {trendDetailsStep === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Market Opportunities & Investment Analysis</h3>
                    
                    <div className="space-y-6">
                      {trendDetailsData.detailedAnalysis.find(t => t.trendId === selectedTrendDetails.id)?.trendDetails.marketOpportunities.map((opportunity, index) => (
                        <div key={index} className="p-6 bg-white border border-gray-200 rounded-lg">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h4 className="font-semibold text-black text-xl">{opportunity.opportunity}</h4>
                              <p className="text-gray-600 text-sm">{opportunity.potential}</p>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-green-600 mb-1">{opportunity.roi}</div>
                              <div className="text-sm text-gray-600">Expected ROI</div>
                            </div>
                          </div>

                          <div className="grid md:grid-cols-2 gap-6">
                            <div className="p-4 bg-gray-50 rounded-lg">
                              <h5 className="font-medium text-black mb-2">💰 Investment Details</h5>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Initial Investment:</span>
                                  <span className="font-bold text-black">${opportunity.investment.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Expected ROI:</span>
                                  <span className="font-bold text-green-600">{opportunity.roi}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Timeline:</span>
                                  <span className="font-medium text-blue-600">{opportunity.timeline}</span>
                                </div>
                              </div>
                            </div>

                            <div className="p-4 bg-purple-50 rounded-lg">
                              <h5 className="font-medium text-purple-800 mb-2">📈 Market Potential</h5>
                              <div className="text-sm text-purple-700">{opportunity.potential}</div>
                              <div className="mt-3">
                                <Progress value={parseInt(opportunity.roi)} className="h-2" />
                                <div className="text-xs text-purple-600 mt-1">Investment Confidence</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: AI Technology */}
                {trendDetailsStep === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Advanced AI Technology</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="p-4 bg-white border border-gray-200 rounded-lg">
                          <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                            <Brain className="h-5 w-5 mr-2" />
                            Prediction Engine
                          </h4>
                          
                          <div className="space-y-3">
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Algorithm</div>
                              <div className="text-sm text-gray-700">{trendDetailsData.aiTechnology.predictionEngine.algorithm}</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Data Points</div>
                              <div className="text-sm text-gray-700">{trendDetailsData.aiTechnology.predictionEngine.dataPoints}</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Accuracy</div>
                              <div className="text-sm text-gray-700">{trendDetailsData.aiTechnology.predictionEngine.accuracy}</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Real-Time Analysis</div>
                              <div className="text-sm text-gray-700">{trendDetailsData.aiTechnology.predictionEngine.realTimeAnalysis}</div>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                          <h5 className="font-medium text-purple-800 mb-3">🎯 Trend Identification</h5>
                          <div className="space-y-2">
                            <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                              <span className="text-purple-700">Cultural Analysis:</span>
                              <span className="font-medium text-black">{trendDetailsData.aiTechnology.trendIdentification.culturalAnalysis}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                              <span className="text-purple-700">Social Listening:</span>
                              <span className="font-medium text-black">{trendDetailsData.aiTechnology.trendIdentification.socialListening}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                              <span className="text-purple-700">Industry Insights:</span>
                              <span className="font-medium text-black">{trendDetailsData.aiTechnology.trendIdentification.industryInsights}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                              <span className="text-purple-700">Expert Validation:</span>
                              <span className="font-medium text-black">{trendDetailsData.aiTechnology.trendIdentification.expertValidation}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="p-4 bg-white border border-gray-200 rounded-lg">
                          <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                            <BarChart3 className="h-5 w-5 mr-2" />
                            Market Prediction
                          </h4>
                          
                          <div className="space-y-3">
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Demand Forecasting</div>
                              <div className="text-sm text-gray-700">{trendDetailsData.aiTechnology.marketPrediction.demandForecasting}</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Price Optimization</div>
                              <div className="text-sm text-gray-700">{trendDetailsData.aiTechnology.marketPrediction.priceOptimization}</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Risk Assessment</div>
                              <div className="text-sm text-gray-700">{trendDetailsData.aiTechnology.marketPrediction.riskAssessment}</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Opportunity Mapping</div>
                              <div className="text-sm text-gray-700">{trendDetailsData.aiTechnology.marketPrediction.opportunityMapping}</div>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <h5 className="font-medium text-green-800 mb-3">📊 AI Performance</h5>
                          <div className="grid grid-cols-2 gap-4 text-center">
                            <div>
                              <div className="text-2xl font-bold text-black">{trendDetailsData.trendOverview.aiAccuracy}</div>
                              <div className="text-xs text-green-700">AI Accuracy</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-black">{trendDetailsData.trendOverview.successRate}</div>
                              <div className="text-xs text-green-700">Success Rate</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-black">{trendDetailsData.trendOverview.totalPredictions}</div>
                              <div className="text-xs text-green-700">Total Predictions</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-black">{trendDetailsData.trendOverview.activeTrends}</div>
                              <div className="text-xs text-green-700">Active Trends</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Professional Features */}
                {trendDetailsStep === 4 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Professional Features & Validation</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="p-6 bg-white border border-gray-200 rounded-lg">
                          <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                            <Crown className="h-5 w-5 mr-2 text-purple-600" />
                            Expert Validation
                          </h4>
                          
                          <div className="space-y-4">
                            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                              <div className="font-medium text-purple-800 mb-2">Professional Certification</div>
                              <div className="text-sm text-purple-700">
                                {trendDetailsData.professionalFeatures.expertValidation}
                              </div>
                            </div>
                            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                              <div className="font-medium text-blue-800 mb-2">Real-Time Updates</div>
                              <div className="text-sm text-blue-700">
                                {trendDetailsData.professionalFeatures.realTimeUpdates}
                              </div>
                            </div>
                            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                              <div className="font-medium text-green-800 mb-2">Custom Analysis</div>
                              <div className="text-sm text-green-700">
                                {trendDetailsData.professionalFeatures.customAnalysis}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="p-6 bg-gray-50 border border-gray-200 rounded-lg">
                          <h5 className="font-medium text-black mb-3">🔒 Risk Management</h5>
                          <div className="space-y-3 text-sm">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-gray-700">Comprehensive risk assessment for all predictions</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-gray-700">Real-time monitoring of market conditions</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-gray-700">Professional mitigation strategies</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-gray-700">Expert-validated risk scores</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="p-6 bg-white border border-gray-200 rounded-lg">
                          <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                            <DollarSign className="h-5 w-5 mr-2 text-green-500" />
                            Investment Guidance
                          </h4>
                          
                          <div className="space-y-4">
                            <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                              <div className="font-medium text-red-800 mb-2">Professional Recommendations</div>
                              <div className="text-sm text-red-700">
                                {trendDetailsData.professionalFeatures.investmentGuidance}
                              </div>
                            </div>
                            <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                              <div className="font-medium text-orange-800 mb-2">Risk Management</div>
                              <div className="text-sm text-orange-700">
                                {trendDetailsData.professionalFeatures.riskManagement}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="p-6 bg-black text-white rounded-lg">
                          <h5 className="font-medium mb-4">🚀 Trend Analysis Summary</h5>
                          <div className="grid grid-cols-2 gap-4 text-center">
                            <div>
                              <div className="text-2xl font-bold">{trendDetailsData.trendOverview.totalPredictions}</div>
                              <div className="text-sm text-gray-300">Total Predictions</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold">{trendDetailsData.trendOverview.successRate}</div>
                              <div className="text-sm text-gray-300">Success Rate</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold">{trendDetailsData.trendOverview.marketImpact}</div>
                              <div className="text-sm text-gray-300">Market Impact</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold">{trendDetailsData.trendOverview.userEngagement}</div>
                              <div className="text-sm text-gray-300">User Engagement</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {trendDetailsStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setTrendDetailsStep(trendDetailsStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {trendDetailsStep === 4 && selectedTrendDetails && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to explore investment opportunities?</div>
                    <div className="text-lg font-bold text-black">{selectedTrendDetails.confidence}% confidence in {selectedTrendDetails.timeToTrend}</div>
                  </div>
                )}
                
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    if (trendDetailsStep < 4) {
                      setTrendDetailsStep(trendDetailsStep + 1);
                    } else {
                      // Complete trend analysis
                      toast({
                        title: "Trend Analysis Complete!",
                        description: `Comprehensive analysis of ${selectedTrendDetails?.name} with ${selectedTrendDetails?.confidence}% confidence, market opportunities, and professional investment guidance is now available.`,
                      });
                      setIsTrendDetailsModalOpen(false);
                      setTrendDetailsStep(1);
                    }
                  }}
                >
                  {trendDetailsStep === 4 ? (
                    <>
                      <Target className="h-4 w-4 mr-2" />
                      Complete Analysis
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Presale Details Modal */}
      <Dialog open={isPresaleDetailsModalOpen} onOpenChange={() => setIsPresaleDetailsModalOpen(false)}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Lock className="h-6 w-6" />
              Exclusive Presale Analysis
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  presaleDetailsStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <span className={`text-sm ${presaleDetailsStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Collection Details
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${presaleDetailsStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  presaleDetailsStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <span className={`text-sm ${presaleDetailsStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Investment Analysis
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${presaleDetailsStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  presaleDetailsStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  3
                </div>
                <span className={`text-sm ${presaleDetailsStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  AI Technology
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${presaleDetailsStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  presaleDetailsStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  4
                </div>
                <span className={`text-sm ${presaleDetailsStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Reservation Process
                </span>
              </div>
            </div>

            {/* Presale Overview Banner */}
            <div className="rounded-lg p-4 border-l-4 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-black text-lg">
                    Sophia AI Presale Intelligence
                  </h4>
                  <p className="text-sm text-gray-600">
                    {presaleDetailsData.presaleOverview.totalPresales} active presales • {presaleDetailsData.presaleOverview.successRate} success rate • {presaleDetailsData.presaleOverview.avgDiscount} average discount
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-800">
                    <Crown className="h-3 w-3 mr-1" />
                    {presaleDetailsData.presaleOverview.activeSlots} Slots
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-800">
                    <DollarSign className="h-3 w-3 mr-1" />
                    {presaleDetailsData.presaleOverview.totalValue} Value
                  </Badge>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Reservation Rate</span>
                  <span className="font-medium text-green-600">{presaleDetailsData.presaleOverview.reservationRate}</span>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-600">Celebrity Endorsements: <span className="font-medium text-purple-600">{presaleDetailsData.presaleOverview.celebrityEndorsements}</span></span>
                  <span className="text-gray-600">Launch Success: <span className="font-medium text-blue-600">{presaleDetailsData.presaleOverview.launchSuccess}</span></span>
                </div>
              </div>
            </div>

            {selectedPresaleDetails && (
              <>
                {/* Step 1: Collection Details */}
                {presaleDetailsStep === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Exclusive Collection Details</h3>
                    
                    {/* Selected Collection Overview */}
                    <div className="p-6 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-black text-xl">{selectedPresaleDetails.name}</h4>
                          <p className="text-gray-600 text-sm">by {selectedPresaleDetails.brand}</p>
                          <Badge className="bg-purple-100 text-purple-800 mt-1">{selectedPresaleDetails.category}</Badge>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600 mb-1">${selectedPresaleDetails.presalePrice}</div>
                          <div className="text-lg font-medium line-through text-gray-400">${selectedPresaleDetails.originalPrice}</div>
                          <div className="text-sm text-green-600 font-medium">{selectedPresaleDetails.discount}% OFF</div>
                        </div>
                      </div>

                      <p className="text-gray-700 mb-6">{selectedPresaleDetails.description}</p>

                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <h5 className="font-medium text-black mb-3">✨ Exclusive Features</h5>
                          <div className="space-y-2">
                            {selectedPresaleDetails.exclusiveFeatures.map((feature, index) => (
                              <div key={index} className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-black mb-3">👥 Celebrity Endorsements</h5>
                          <div className="space-y-2">
                            {selectedPresaleDetails.celebrities.map((celebrity, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                  {celebrity.split(' ').map(n => n[0]).join('')}
                                </div>
                                <span className="text-sm text-gray-700">{celebrity}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Collection Stats */}
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h6 className="font-medium text-blue-800 mb-3">📊 Collection Statistics</h6>
                        <div className="grid grid-cols-4 gap-4 text-center text-sm">
                          <div>
                            <div className="text-lg font-bold text-black">{selectedPresaleDetails.availableSlots}/{selectedPresaleDetails.totalSlots}</div>
                            <div className="text-xs text-blue-700">Available Slots</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-black">{selectedPresaleDetails.successRate}%</div>
                            <div className="text-xs text-blue-700">Success Rate</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-black">{selectedPresaleDetails.launchDate}</div>
                            <div className="text-xs text-blue-700">Launch Date</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-black">${selectedPresaleDetails.presalePrice - selectedPresaleDetails.originalPrice}</div>
                            <div className="text-xs text-blue-700">Savings</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Investment Analysis */}
                {presaleDetailsStep === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Investment Analysis & Market Potential</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 bg-white border border-gray-200 rounded-lg">
                        <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                          <BarChart3 className="h-5 w-5 mr-2" />
                          Market Analysis
                        </h4>
                        
                        <div className="space-y-4">
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-medium text-black">Trend Score</span>
                              <span className="text-lg font-bold text-green-600">{selectedPresaleDetails.marketAnalysis.trendScore}/100</span>
                            </div>
                            <Progress value={selectedPresaleDetails.marketAnalysis.trendScore} className="h-2" />
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-medium text-black">Viral Potential</span>
                              <span className="text-lg font-bold text-purple-600">{selectedPresaleDetails.marketAnalysis.viralPotential}/100</span>
                            </div>
                            <Progress value={selectedPresaleDetails.marketAnalysis.viralPotential} className="h-2" />
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <div className="flex justify-between">
                              <span className="font-medium text-black">Investment Grade:</span>
                              <Badge className="bg-green-100 text-green-800">{selectedPresaleDetails.marketAnalysis.investmentGrade}</Badge>
                            </div>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <div className="flex justify-between">
                              <span className="font-medium text-black">Risk Level:</span>
                              <Badge className="bg-yellow-100 text-yellow-800">{selectedPresaleDetails.marketAnalysis.riskLevel}</Badge>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-white border border-gray-200 rounded-lg">
                        <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                          <DollarSign className="h-5 w-5 mr-2" />
                          ROI Projection
                        </h4>
                        
                        <div className="space-y-4">
                          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                            <div className="text-3xl font-bold text-green-600 mb-1">{selectedPresaleDetails.marketAnalysis.roi}</div>
                            <div className="text-sm text-green-700">Expected ROI</div>
                          </div>
                          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                            <div className="text-xl font-bold text-blue-600 mb-1">{selectedPresaleDetails.marketAnalysis.timeToROI}</div>
                            <div className="text-sm text-blue-700">Time to ROI</div>
                          </div>
                          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                            <h5 className="font-medium text-purple-800 mb-2">Investment Summary</h5>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-purple-700">Initial Investment:</span>
                                <span className="font-bold text-black">${selectedPresaleDetails.presalePrice}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-purple-700">Estimated Value in 6 months:</span>
                                <span className="font-bold text-green-600">${Math.round(selectedPresaleDetails.presalePrice * (1 + parseInt(selectedPresaleDetails.marketAnalysis.roi) / 100))}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-purple-700">Total Profit Potential:</span>
                                <span className="font-bold text-green-600">${Math.round(selectedPresaleDetails.presalePrice * parseInt(selectedPresaleDetails.marketAnalysis.roi) / 100)}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Presale Benefits */}
                    <div className="p-6 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4">🎁 Exclusive Presale Benefits</h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {selectedPresaleDetails.presaleBenefits.map((benefit, index) => (
                          <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex justify-between items-start mb-2">
                              <h5 className="font-medium text-black">{benefit.benefit}</h5>
                              <Badge className="bg-green-100 text-green-800">{benefit.value}</Badge>
                            </div>
                            <p className="text-sm text-gray-600">{benefit.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: AI Technology */}
                {presaleDetailsStep === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Advanced AI Technology</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="p-4 bg-white border border-gray-200 rounded-lg">
                          <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                            <Brain className="h-5 w-5 mr-2" />
                            Presale Prediction Engine
                          </h4>
                          
                          <div className="space-y-3">
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Algorithm</div>
                              <div className="text-sm text-gray-700">{presaleDetailsData.aiTechnology.presalePrediction.algorithm}</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Accuracy Rate</div>
                              <div className="text-sm text-gray-700">{presaleDetailsData.aiTechnology.presalePrediction.accuracyRate}</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Data Analysis</div>
                              <div className="text-sm text-gray-700">{presaleDetailsData.aiTechnology.presalePrediction.dataPoints}</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Risk Assessment</div>
                              <div className="text-sm text-gray-700">{presaleDetailsData.aiTechnology.presalePrediction.riskAssessment}</div>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                          <h5 className="font-medium text-purple-800 mb-3">🎯 Market Intelligence</h5>
                          <div className="space-y-2">
                            <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                              <span className="text-purple-700">Demand Forecasting:</span>
                              <span className="font-medium text-black">{presaleDetailsData.aiTechnology.marketIntelligence.demandForecasting}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                              <span className="text-purple-700">Price Optimization:</span>
                              <span className="font-medium text-black">{presaleDetailsData.aiTechnology.marketIntelligence.priceOptimization}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                              <span className="text-purple-700">Competitor Analysis:</span>
                              <span className="font-medium text-black">{presaleDetailsData.aiTechnology.marketIntelligence.competitorAnalysis}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                              <span className="text-purple-700">Trend Correlation:</span>
                              <span className="font-medium text-black">{presaleDetailsData.aiTechnology.marketIntelligence.trendCorrelation}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="p-4 bg-white border border-gray-200 rounded-lg">
                          <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                            <Star className="h-5 w-5 mr-2" />
                            Celebrity Impact Analysis
                          </h4>
                          
                          <div className="space-y-3">
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Influence Scoring</div>
                              <div className="text-sm text-gray-700">{presaleDetailsData.aiTechnology.celebrityImpact.influenceScoring}</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Social Listening</div>
                              <div className="text-sm text-gray-700">{presaleDetailsData.aiTechnology.celebrityImpact.socialListening}</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Endorsement Value</div>
                              <div className="text-sm text-gray-700">{presaleDetailsData.aiTechnology.celebrityImpact.endorsementValue}</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-1">Viral Prediction</div>
                              <div className="text-sm text-gray-700">{presaleDetailsData.aiTechnology.celebrityImpact.viralPrediction}</div>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <h5 className="font-medium text-green-800 mb-3">📊 AI Performance</h5>
                          <div className="grid grid-cols-2 gap-4 text-center">
                            <div>
                              <div className="text-2xl font-bold text-black">{presaleDetailsData.presaleOverview.successRate}</div>
                              <div className="text-xs text-green-700">Success Rate</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-black">{presaleDetailsData.presaleOverview.reservationRate}</div>
                              <div className="text-xs text-green-700">Reservation Rate</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-black">{presaleDetailsData.presaleOverview.totalPresales}</div>
                              <div className="text-xs text-green-700">Active Presales</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-black">{presaleDetailsData.presaleOverview.celebrityEndorsements}</div>
                              <div className="text-xs text-green-700">Celebrity Endorsements</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Reservation Process */}
                {presaleDetailsStep === 4 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-black mb-4">Secure Reservation Process</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="p-6 bg-white border border-gray-200 rounded-lg">
                          <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                            <Crown className="h-5 w-5 mr-2 text-purple-600" />
                            Professional Features
                          </h4>
                          
                          <div className="space-y-4">
                            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                              <div className="font-medium text-purple-800 mb-2">Expert Validation</div>
                              <div className="text-sm text-purple-700">
                                {presaleDetailsData.professionalFeatures.expertValidation}
                              </div>
                            </div>
                            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                              <div className="font-medium text-blue-800 mb-2">Risk Management</div>
                              <div className="text-sm text-blue-700">
                                {presaleDetailsData.professionalFeatures.riskManagement}
                              </div>
                            </div>
                            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                              <div className="font-medium text-green-800 mb-2">Investment Guidance</div>
                              <div className="text-sm text-green-700">
                                {presaleDetailsData.professionalFeatures.investmentGuidance}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="p-6 bg-gray-50 border border-gray-200 rounded-lg">
                          <h5 className="font-medium text-black mb-3">🔒 Authentication Services</h5>
                          <div className="space-y-3 text-sm">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-gray-700">Blockchain-based authentication and provenance tracking</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-gray-700">Digital certificate of authenticity</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-gray-700">VIP access to future collections</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-gray-700">Exclusive designer collaborations</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="p-6 bg-white border border-gray-200 rounded-lg">
                          <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                            <Lock className="h-5 w-5 mr-2 text-green-500" />
                            Reservation Summary
                          </h4>
                          
                          <div className="space-y-4">
                            <div className="p-4 bg-gray-50 rounded-lg">
                              <div className="font-medium text-black mb-2">Collection: {selectedPresaleDetails.name}</div>
                              <div className="text-sm text-gray-600">by {selectedPresaleDetails.brand}</div>
                            </div>
                            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                              <div className="font-medium text-green-800 mb-2">Presale Price</div>
                              <div className="text-2xl font-bold text-green-600">${selectedPresaleDetails.presalePrice}</div>
                              <div className="text-sm text-green-700">Save ${selectedPresaleDetails.originalPrice - selectedPresaleDetails.presalePrice} ({selectedPresaleDetails.discount}% off)</div>
                            </div>
                            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                              <div className="font-medium text-blue-800 mb-2">Expected ROI</div>
                              <div className="text-xl font-bold text-blue-600">{selectedPresaleDetails.marketAnalysis.roi}</div>
                              <div className="text-sm text-blue-700">in {selectedPresaleDetails.marketAnalysis.timeToROI}</div>
                            </div>
                          </div>
                        </div>

                        <div className="p-6 bg-black text-white rounded-lg">
                          <h5 className="font-medium mb-4">🚀 Presale Analysis Summary</h5>
                          <div className="grid grid-cols-2 gap-4 text-center">
                            <div>
                              <div className="text-2xl font-bold">{selectedPresaleDetails.availableSlots}</div>
                              <div className="text-sm text-gray-300">Available Slots</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold">{selectedPresaleDetails.successRate}%</div>
                              <div className="text-sm text-gray-300">Success Rate</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold">{selectedPresaleDetails.marketAnalysis.investmentGrade}</div>
                              <div className="text-sm text-gray-300">Investment Grade</div>
                            </div>
                            <div>
                              <div className="text-2xl font-bold">{selectedPresaleDetails.celebrities.length}</div>
                              <div className="text-sm text-gray-300">Celebrity Endorsements</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {presaleDetailsStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setPresaleDetailsStep(presaleDetailsStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {presaleDetailsStep === 4 && selectedPresaleDetails && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to secure your exclusive slot?</div>
                    <div className="text-lg font-bold text-black">${selectedPresaleDetails.presalePrice} • {selectedPresaleDetails.availableSlots} slots remaining</div>
                  </div>
                )}
                
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    if (presaleDetailsStep < 4) {
                      setPresaleDetailsStep(presaleDetailsStep + 1);
                    } else {
                      // Complete presale reservation
                      toast({
                        title: "Presale Slot Reserved!",
                        description: `Your exclusive slot for ${selectedPresaleDetails?.name} has been secured. Expected ROI: ${selectedPresaleDetails?.marketAnalysis.roi} in ${selectedPresaleDetails?.marketAnalysis.timeToROI}.`,
                      });
                      setIsPresaleDetailsModalOpen(false);
                      setPresaleDetailsStep(1);
                    }
                  }}
                >
                  {presaleDetailsStep === 4 ? (
                    <>
                      <Lock className="h-4 w-4 mr-2" />
                      Reserve Slot
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Explore Predictions Details Modal */}
      <Dialog open={isExplorePredictionsModalOpen} onOpenChange={setIsExplorePredictionsModalOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <Brain className="h-6 w-6 mr-2 text-purple-600" />
              AI Prediction Intelligence Hub - Step {explorePredictionsStep} of 4
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Step Indicator */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-4">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= explorePredictionsStep ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {step}
                    </div>
                    {step < 4 && (
                      <div className={`w-12 h-1 ${
                        step < explorePredictionsStep ? 'bg-purple-600' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step Content */}
            {explorePredictionsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🧠 Advanced AI Prediction Analytics</h3>
                  <p className="text-gray-600 mb-6">Comprehensive trend analysis powered by sophisticated machine learning algorithms</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-lg">
                    <h4 className="font-bold text-purple-800 text-lg mb-4 flex items-center">
                      <Target className="h-5 w-5 mr-2" />
                      Prediction Accuracy Metrics
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-purple-700">Overall Success Rate:</span>
                        <span className="font-bold text-purple-900">94.7%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">High-Confidence Predictions:</span>
                        <span className="font-bold text-purple-900">89.2%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Market Validation Time:</span>
                        <span className="font-bold text-purple-900">2.3 months avg</span>
                      </div>
                      <Progress value={94.7} className="h-2" />
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg">
                    <h4 className="font-bold text-blue-800 text-lg mb-4 flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2" />
                      Market Impact Analysis
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-blue-700">Total Market Value:</span>
                        <span className="font-bold text-blue-900">$47.2M</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Active Trend Predictions:</span>
                        <span className="font-bold text-blue-900">147</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Trending Now:</span>
                        <span className="font-bold text-blue-900">23 trends</span>
                      </div>
                      <Progress value={76} className="h-2" />
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-yellow-400" />
                    🚀 Real-Time AI Intelligence
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-green-400">2.8M</div>
                      <div className="text-sm text-gray-300">Users Reached</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-400">156%</div>
                      <div className="text-sm text-gray-300">YoY Growth</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-400">94.7%</div>
                      <div className="text-sm text-gray-300">Accuracy Rate</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-yellow-400">23</div>
                      <div className="text-sm text-gray-300">Live Trends</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {explorePredictionsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">📊 Trend Categories & Analysis</h3>
                  <p className="text-gray-600 mb-6">Deep dive into fashion trend categorization and market segmentation</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                    <h4 className="font-semibold text-purple-800 mb-3 flex items-center">
                      <Crown className="h-4 w-4 mr-2" />
                      Luxury Trends
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-purple-700">Ultra-Rare Collections:</span>
                        <span className="font-medium">23</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Average Value:</span>
                        <span className="font-medium">$2,847</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Success Rate:</span>
                        <span className="font-medium">96.2%</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                      <Zap className="h-4 w-4 mr-2" />
                      Tech Fashion
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-blue-700">Smart Textiles:</span>
                        <span className="font-medium">45</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Average Value:</span>
                        <span className="font-medium">$890</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Growth Rate:</span>
                        <span className="font-medium">234%</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-3 flex items-center">
                      <Flame className="h-4 w-4 mr-2" />
                      Streetwear
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-green-700">Viral Potential:</span>
                        <span className="font-medium">79</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-700">Average Value:</span>
                        <span className="font-medium">$456</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-700">Social Impact:</span>
                        <span className="font-medium">89.4%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                  <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                    <Globe className="h-5 w-5 mr-2" />
                    🌍 Global Trend Intelligence
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Regional Trend Leaders</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>🇺🇸 North America:</span>
                          <span className="font-medium">Tech Fashion (89%)</span>
                        </div>
                        <div className="flex justify-between">
                          <span>🇪🇺 Europe:</span>
                          <span className="font-medium">Sustainable Luxury (92%)</span>
                        </div>
                        <div className="flex justify-between">
                          <span>🇯🇵 Asia-Pacific:</span>
                          <span className="font-medium">Neo-Minimalism (87%)</span>
                        </div>
                        <div className="flex justify-between">
                          <span>🌍 Global Emerging:</span>
                          <span className="font-medium">Cultural Fusion (94%)</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Trend Velocity Metrics</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Ultra-Fast (0-2 months):</span>
                          <span className="font-medium">34 trends</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Fast (2-6 months):</span>
                          <span className="font-medium">67 trends</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Medium (6-12 months):</span>
                          <span className="font-medium">35 trends</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Long-term (12+ months):</span>
                          <span className="font-medium">11 trends</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {explorePredictionsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🎯 Celebrity & Influencer Analysis</h3>
                  <p className="text-gray-600 mb-6">Track fashion influence patterns and celebrity trend impact analysis</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-pink-50 to-pink-100 border border-pink-200 rounded-lg">
                    <h4 className="font-bold text-pink-800 text-lg mb-4 flex items-center">
                      <Star className="h-5 w-5 mr-2" />
                      Top Trend Influencers
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                        <div>
                          <div className="font-medium text-gray-800">Zendaya</div>
                          <div className="text-sm text-gray-600">Luxury & Neo-Baroque</div>
                        </div>
                        <Badge className="bg-pink-100 text-pink-800">94% Impact</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                        <div>
                          <div className="font-medium text-gray-800">Bella Hadid</div>
                          <div className="text-sm text-gray-600">Streetwear & Tech Fashion</div>
                        </div>
                        <Badge className="bg-pink-100 text-pink-800">91% Impact</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                        <div>
                          <div className="font-medium text-gray-800">ASAP Rocky</div>
                          <div className="text-sm text-gray-600">Urban & Experimental</div>
                        </div>
                        <Badge className="bg-pink-100 text-pink-800">89% Impact</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-lg">
                    <h4 className="font-bold text-yellow-800 text-lg mb-4 flex items-center">
                      <TrendingUp className="h-5 w-5 mr-2" />
                      Influence Metrics
                    </h4>
                    <div className="space-y-4">
                      <div className="p-3 bg-white rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Social Media Reach</div>
                        <div className="text-xl font-bold text-yellow-800">247M followers</div>
                        <Progress value={87} className="h-2 mt-2" />
                      </div>
                      <div className="p-3 bg-white rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Trend Conversion Rate</div>
                        <div className="text-xl font-bold text-yellow-800">23.4%</div>
                        <Progress value={89} className="h-2 mt-2" />
                      </div>
                      <div className="p-3 bg-white rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Market Value Impact</div>
                        <div className="text-xl font-bold text-yellow-800">$12.8M</div>
                        <Progress value={76} className="h-2 mt-2" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Users className="h-5 w-5 mr-2 text-blue-400" />
                    🎬 Celebrity Outfit Scanning Intelligence
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Outfits Scanned Daily</div>
                      <div className="text-2xl font-bold text-blue-400">2,847</div>
                      <div className="text-xs text-blue-300">↑ +34% vs last week</div>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Trend Validations</div>
                      <div className="text-2xl font-bold text-green-400">156</div>
                      <div className="text-xs text-green-300">94.7% accuracy rate</div>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">New Trends Identified</div>
                      <div className="text-2xl font-bold text-purple-400">23</div>
                      <div className="text-xs text-purple-300">This week</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {explorePredictionsStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🚀 Prediction Investment Dashboard</h3>
                  <p className="text-gray-600 mb-6">Strategic investment opportunities and ROI analysis for trend predictions</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-lg">
                    <h4 className="font-bold text-green-800 text-lg mb-4 flex items-center">
                      <DollarSign className="h-5 w-5 mr-2" />
                      Investment Opportunities
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-green-200 rounded-lg">
                        <div className="font-medium text-green-800 mb-2">Ultra-Rare Collections</div>
                        <div className="text-sm text-green-700 mb-2">Expected ROI: 340% in 6 months</div>
                        <div className="text-xs text-green-600">23 opportunities • $2.4M total value</div>
                      </div>
                      <div className="p-4 bg-white border border-green-200 rounded-lg">
                        <div className="font-medium text-green-800 mb-2">Tech Fashion Futures</div>
                        <div className="text-sm text-green-700 mb-2">Expected ROI: 180% in 4 months</div>
                        <div className="text-xs text-green-600">45 opportunities • $890K total value</div>
                      </div>
                      <div className="p-4 bg-white border border-green-200 rounded-lg">
                        <div className="font-medium text-green-800 mb-2">Viral Streetwear</div>
                        <div className="text-sm text-green-700 mb-2">Expected ROI: 125% in 2 months</div>
                        <div className="text-xs text-green-600">79 opportunities • $456K total value</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg">
                    <h4 className="font-bold text-blue-800 text-lg mb-4 flex items-center">
                      <Award className="h-5 w-5 mr-2" />
                      Success Metrics
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-blue-600 mb-1">Portfolio Performance</div>
                        <div className="text-2xl font-bold text-blue-800">+247%</div>
                        <div className="text-xs text-blue-600">12-month average ROI</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-blue-600 mb-1">Prediction Accuracy</div>
                        <div className="text-2xl font-bold text-blue-800">94.7%</div>
                        <div className="text-xs text-blue-600">Validated predictions</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-blue-600 mb-1">Risk Assessment</div>
                        <div className="text-2xl font-bold text-blue-800">Low</div>
                        <div className="text-xs text-blue-600">AI-validated opportunities</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Brain className="h-5 w-5 mr-2 text-purple-400" />
                    🧠 AI-Powered Investment Recommendations
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-purple-300 mb-3">Top Recommendations</h5>
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Neo-Baroque Maximalism</div>
                          <div className="text-sm text-green-400">High ROI • Ultra-Rare</div>
                          <div className="text-xs text-gray-400">340% expected return in 6 months</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Responsive Tech Fabrics</div>
                          <div className="text-sm text-blue-400">Medium Risk • High Growth</div>
                          <div className="text-xs text-gray-400">180% expected return in 4 months</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Desert Punk Utility</div>
                          <div className="text-sm text-yellow-400">Low Risk • Quick Returns</div>
                          <div className="text-xs text-gray-400">125% expected return in 2 months</div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-purple-300 mb-3">Risk Analysis</h5>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-300">Market Volatility:</span>
                          <span className="text-green-400 font-medium">Low (12%)</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Celebrity Endorsement Risk:</span>
                          <span className="text-yellow-400 font-medium">Medium (23%)</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Production Delays:</span>
                          <span className="text-green-400 font-medium">Low (8%)</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Market Saturation:</span>
                          <span className="text-green-400 font-medium">Low (15%)</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Overall Risk Score:</span>
                          <span className="text-green-400 font-medium">14.5% (Low)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {explorePredictionsStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setExplorePredictionsStep(explorePredictionsStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {explorePredictionsStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to access premium prediction insights?</div>
                    <div className="text-lg font-bold text-black">147 active predictions • 94.7% accuracy</div>
                  </div>
                )}
                
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    if (explorePredictionsStep < 4) {
                      setExplorePredictionsStep(explorePredictionsStep + 1);
                    } else {
                      // Complete exploration
                      toast({
                        title: "🧠 AI Prediction Intelligence Accessed!",
                        description: "Full access to comprehensive trend prediction analytics dashboard activated. 147 active predictions with 94.7% accuracy rate.",
                      });
                      setIsExplorePredictionsModalOpen(false);
                      setExplorePredictionsStep(1);
                    }
                  }}
                >
                  {explorePredictionsStep === 4 ? (
                    <>
                      <Brain className="h-4 w-4 mr-2" />
                      Access Full Intelligence
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Presale Access Details Modal */}
      <Dialog open={isPresaleAccessDetailsModalOpen} onOpenChange={setIsPresaleAccessDetailsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <Lock className="h-6 w-6 mr-2 text-purple-600" />
              Presale Intelligence Hub - Step {presaleAccessDetailsStep} of 4
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Step Indicator */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-4">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= presaleAccessDetailsStep ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {step}
                    </div>
                    {step < 4 && (
                      <div className={`w-12 h-1 ${
                        step < presaleAccessDetailsStep ? 'bg-purple-600' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step Content */}
            {presaleAccessDetailsStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🔓 Exclusive Presale Intelligence</h3>
                  <p className="text-gray-600 mb-6">Advanced presale analytics with AI-powered trend forecasting, exclusive access management, and comprehensive market intelligence</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-lg">
                    <h4 className="font-bold text-purple-800 text-lg mb-4 flex items-center">
                      <Crown className="h-5 w-5 mr-2" />
                      Exclusive Access Analytics
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-purple-700">VIP Tier Status:</span>
                        <span className="font-bold text-purple-900">Ultra Premium</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Access Level:</span>
                        <span className="font-bold text-purple-900">Tier 1 Priority</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Success Rate:</span>
                        <span className="font-bold text-purple-900">96.2%</span>
                      </div>
                      <Progress value={96.2} className="h-2" />
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-lg">
                    <h4 className="font-bold text-yellow-800 text-lg mb-4 flex items-center">
                      <Timer className="h-5 w-5 mr-2" />
                      Presale Intelligence
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-yellow-700">Available Slots:</span>
                        <span className="font-bold text-yellow-900">18 of 50</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-yellow-700">Launch Window:</span>
                        <span className="font-bold text-yellow-900">Next 72 hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-yellow-700">Demand Score:</span>
                        <span className="font-bold text-yellow-900">9.4/10</span>
                      </div>
                      <Progress value={94} className="h-2" />
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-purple-400" />
                    Presale Impact Metrics
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-purple-400">147</div>
                      <div className="text-sm text-gray-300">Active Presales</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-yellow-400">30%</div>
                      <div className="text-sm text-gray-300">Early Discount</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-400">$47M</div>
                      <div className="text-sm text-gray-300">Market Value</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-400">72hr</div>
                      <div className="text-sm text-gray-300">Exclusive Window</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {presaleAccessDetailsStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🎯 AI Trend Forecasting</h3>
                  <p className="text-gray-600 mb-6">Advanced AI-powered trend prediction with market analysis, demand forecasting, and investment optimization</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                    <h4 className="font-semibold text-indigo-800 mb-3 flex items-center">
                      <Brain className="h-4 w-4 mr-2" />
                      Trend Analysis
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-indigo-700">AI Confidence:</span>
                        <span className="font-medium">94.7%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Market Potential:</span>
                        <span className="font-medium">Ultra High</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Virality Score:</span>
                        <span className="font-medium">9.2/10</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <h4 className="font-semibold text-emerald-800 mb-3 flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Market Dynamics
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Price Growth:</span>
                        <span className="font-medium">+247%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Demand Surge:</span>
                        <span className="font-medium">Extreme</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-700">ROI Potential:</span>
                        <span className="font-medium">91.8%</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-rose-50 border border-rose-200 rounded-lg">
                    <h4 className="font-semibold text-rose-800 mb-3 flex items-center">
                      <Target className="h-4 w-4 mr-2" />
                      Investment Score
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-rose-700">Risk Level:</span>
                        <span className="font-medium">Low</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-rose-700">Liquidity:</span>
                        <span className="font-medium">High</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-rose-700">Success Rate:</span>
                        <span className="font-medium">96.2%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                  <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    AI Forecasting Dashboard
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Trend Predictions</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Neo-Baroque Maximalism:</span>
                          <span className="font-medium text-purple-600">94% confidence</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Responsive Tech Fabrics:</span>
                          <span className="font-medium text-blue-600">89% confidence</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Desert Punk Utility:</span>
                          <span className="font-medium text-green-600">92% confidence</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Holographic Silk:</span>
                          <span className="font-medium text-orange-600">87% confidence</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Market Opportunities</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Luxury Evening Market:</span>
                          <span className="font-medium">$2.4M potential</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tech Fashion Segment:</span>
                          <span className="font-medium">$1.8M potential</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Streetwear Category:</span>
                          <span className="font-medium">$3.2M potential</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sustainable Fabrics:</span>
                          <span className="font-medium">$1.6M potential</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {presaleAccessDetailsStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">💎 Exclusive Access Benefits</h3>
                  <p className="text-gray-600 mb-6">Comprehensive VIP access benefits with priority reservations, exclusive pricing, and premium support services</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-violet-50 to-violet-100 border border-violet-200 rounded-lg">
                    <h4 className="font-bold text-violet-800 text-lg mb-4 flex items-center">
                      <Crown className="h-5 w-5 mr-2" />
                      VIP Benefits Package
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-violet-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-violet-800">Priority Access</div>
                          <div className="text-sm text-violet-600">Tier 1</div>
                        </div>
                        <div className="text-sm text-violet-700">First access to all presale collections</div>
                        <div className="mt-2">
                          <div className="text-xs text-violet-600 mb-1">Access Level</div>
                          <Progress value={100} className="h-2" />
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-violet-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-violet-800">Exclusive Pricing</div>
                          <div className="text-sm text-violet-600">30% OFF</div>
                        </div>
                        <div className="text-sm text-violet-700">Premium early bird discounts</div>
                        <div className="mt-2">
                          <div className="text-xs text-violet-600 mb-1">Savings Potential</div>
                          <Progress value={85} className="h-2" />
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-violet-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-violet-800">VIP Support</div>
                          <div className="text-sm text-violet-600">24/7</div>
                        </div>
                        <div className="text-sm text-violet-700">Dedicated customer success team</div>
                        <div className="mt-2">
                          <div className="text-xs text-violet-600 mb-1">Response Time</div>
                          <Progress value={98} className="h-2" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200 rounded-lg">
                    <h4 className="font-bold text-amber-800 text-lg mb-4 flex items-center">
                      <Gift className="h-5 w-5 mr-2" />
                      Premium Perks
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-amber-600 mb-1">Personalized Curation</div>
                        <div className="text-2xl font-bold text-amber-800">AI-Powered</div>
                        <div className="text-xs text-amber-600">Style recommendations based on preferences</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-amber-600 mb-1">Exclusive Events</div>
                        <div className="text-2xl font-bold text-amber-800">VIP Only</div>
                        <div className="text-xs text-amber-600">Private fashion shows and launches</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-amber-600 mb-1">Early Intelligence</div>
                        <div className="text-2xl font-bold text-amber-800">72hr Lead</div>
                        <div className="text-xs text-amber-600">Trend alerts before public release</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-purple-400" />
                    Access Tier Comparison
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Standard Access</div>
                      <div className="text-2xl font-bold text-gray-400">Public</div>
                      <div className="text-xs text-gray-500">7-day delay, no discounts</div>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Premium Access</div>
                      <div className="text-2xl font-bold text-blue-400">72hr Early</div>
                      <div className="text-xs text-blue-300">15% discount, priority support</div>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg border-2 border-purple-400">
                      <div className="text-sm text-purple-300 mb-2">VIP Ultra Access</div>
                      <div className="text-2xl font-bold text-purple-400">Immediate</div>
                      <div className="text-xs text-purple-300">30% discount, AI curation, events</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {presaleAccessDetailsStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🚀 Complete Presale Portfolio</h3>
                  <p className="text-gray-600 mb-6">Comprehensive presale intelligence with investment analysis, portfolio optimization, and advanced access management</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-cyan-50 to-cyan-100 border border-cyan-200 rounded-lg">
                    <h4 className="font-bold text-cyan-800 text-lg mb-4 flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2" />
                      Investment Analytics
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-cyan-200 rounded-lg">
                        <div className="font-medium text-cyan-800 mb-2">Portfolio Value</div>
                        <div className="text-2xl font-bold text-cyan-600">$47,200</div>
                        <div className="text-sm text-cyan-700">Total presale investment potential</div>
                      </div>
                      <div className="p-4 bg-white border border-cyan-200 rounded-lg">
                        <div className="font-medium text-cyan-800 mb-2">Projected ROI</div>
                        <div className="text-lg font-bold text-cyan-600">247%</div>
                        <div className="text-sm text-cyan-700">Based on historical trend performance</div>
                      </div>
                      <div className="p-4 bg-white border border-cyan-200 rounded-lg">
                        <div className="font-medium text-cyan-800 mb-2">Risk Assessment</div>
                        <div className="text-lg font-bold text-cyan-600">Low-Medium</div>
                        <div className="text-sm text-cyan-700">Diversified portfolio with AI validation</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-teal-50 to-teal-100 border border-teal-200 rounded-lg">
                    <h4 className="font-bold text-teal-800 text-lg mb-4 flex items-center">
                      <Users className="h-5 w-5 mr-2" />
                      Access Intelligence
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-teal-600 mb-1">Current Tier Status</div>
                        <div className="text-2xl font-bold text-teal-800">VIP Ultra</div>
                        <div className="text-xs text-teal-600">Maximum access privileges activated</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-teal-600 mb-1">Active Reservations</div>
                        <div className="text-2xl font-bold text-teal-800">12</div>
                        <div className="text-xs text-teal-600">Presale slots reserved across collections</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-teal-600 mb-1">Success Rate</div>
                        <div className="text-2xl font-bold text-teal-800">96.2%</div>
                        <div className="text-xs text-teal-600">Successful presale conversion rate</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border-2 border-purple-200 rounded-lg">
                  <h4 className="font-bold text-purple-800 text-lg mb-4 flex items-center">
                    <Lock className="h-5 w-5 mr-2" />
                    Available Presale Collections
                  </h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <h5 className="font-bold text-purple-800 mb-2">Neo-Baroque Maximalism</h5>
                          <div className="text-sm text-purple-700">ULTRA-RARE • $1,680 (30% OFF)</div>
                          <div className="text-xs text-purple-600">18/50 slots available</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-purple-800 mb-2">Holographic Silk Collection</h5>
                          <div className="text-sm text-purple-700">LIMITED • $2,400 (25% OFF)</div>
                          <div className="text-xs text-purple-600">8/25 slots available</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-purple-800 mb-2">Responsive Tech Fabrics</h5>
                          <div className="text-sm text-purple-700">EXCLUSIVE • $560 (30% OFF)</div>
                          <div className="text-xs text-purple-600">55/200 slots available</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Lock className="h-5 w-5 mr-2 text-purple-400" />
                    Presale Intelligence Summary
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-purple-300 mb-3">Access Benefits</h5>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-300">VIP Tier Status:</span>
                          <span className="text-purple-400 font-medium">Ultra Premium</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Early Access Window:</span>
                          <span className="text-yellow-400 font-medium">72 hours</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Discount Rate:</span>
                          <span className="text-green-400 font-medium">30% OFF</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Success Probability:</span>
                          <span className="text-blue-400 font-medium">96.2%</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-purple-300 mb-3">Intelligence Features</h5>
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Advanced Trend Forecasting</div>
                          <div className="text-sm text-gray-400">AI-powered market predictions & analysis</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Exclusive Access Management</div>
                          <div className="text-sm text-gray-400">Priority reservations & VIP privileges</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Investment Optimization</div>
                          <div className="text-sm text-gray-400">Portfolio analysis & ROI maximization</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {presaleAccessDetailsStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setPresaleAccessDetailsStep(presaleAccessDetailsStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {presaleAccessDetailsStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to activate VIP presale access?</div>
                    <div className="text-lg font-bold text-black">
                      72hr early access • 30% discount • 96.2% success rate
                    </div>
                  </div>
                )}
                
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    if (presaleAccessDetailsStep < 4) {
                      setPresaleAccessDetailsStep(presaleAccessDetailsStep + 1);
                    } else {
                      // Complete presale access activation
                      toast({
                        title: "🔓 Presale Access Activated!",
                        description: "VIP presale intelligence activated with exclusive access, AI forecasting, and premium benefits.",
                      });
                      setIsPresaleAccessDetailsModalOpen(false);
                      setPresaleAccessDetailsStep(1);
                    }
                  }}
                >
                  {presaleAccessDetailsStep === 4 ? (
                    <>
                      <Unlock className="h-4 w-4 mr-2" />
                      Activate VIP Access
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}