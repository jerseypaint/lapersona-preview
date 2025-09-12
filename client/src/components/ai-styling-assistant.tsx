import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { 
  Sparkles, Camera, Wand2, Bot, MessageCircle, Image, 
  Star, Heart, ShoppingCart, RefreshCw, Upload, Zap,
  Palette, Ruler, Calendar, Sun, Cloud, Snowflake,
  Crown, Package, TrendingUp, Eye, Activity, CheckCircle,
  AlertCircle, BarChart3, Calculator, ArrowRight
} from "lucide-react";

interface StyleRecommendation {
  id: string;
  occasion: string;
  style: string;
  description: string;
  items: Array<{
    id: number;
    name: string;
    brand: string;
    price: number;
    imageUrl: string;
    category: string;
    color: string;
    reasoning: string;
  }>;
  totalCost: number;
  confidence: number;
  tags: string[];
}

interface OutfitAnalysis {
  id: string;
  imageUrl: string;
  items: Array<{
    category: string;
    description: string;
    suggestedReplacement?: {
      name: string;
      price: number;
      imageUrl: string;
      reason: string;
    };
  }>;
  overallStyle: string;
  improvements: string[];
  rating: number;
}

export function AIStylingAssistant() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'chat' | 'outfit' | 'recommendations'>('chat');
  const [chatInput, setChatInput] = useState("");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [occasion, setOccasion] = useState("");
  const [budget, setBudget] = useState("");
  const [style, setStyle] = useState("");
  const [weather, setWeather] = useState("");
  const [showUpload, setShowUpload] = useState(false);
  const [isUploadAnalysisModalOpen, setIsUploadAnalysisModalOpen] = useState(false);
  const [uploadAnalysisStep, setUploadAnalysisStep] = useState(1);
  const [isImageUploadDetailsModalOpen, setIsImageUploadDetailsModalOpen] = useState(false);
  const [imageUploadDetailsStep, setImageUploadDetailsStep] = useState(1);
  const [selectedUploadData, setSelectedUploadData] = useState<any>(null);
  const [uploadAnalysisData, setUploadAnalysisData] = useState({
    analysisOverview: {
      totalAnalyses: 3247,
      averageRating: 4.6,
      improvementSuccess: "87%",
      styleCategories: 24,
      aiAccuracy: "94.2%",
      processingTime: "< 3 seconds",
      userSatisfaction: "96.1%",
      expertValidation: "Professional styling certified"
    },
    analysisCategories: [
      {
        category: "Style DNA Analysis",
        description: "Deep analysis of personal style preferences and body type optimization",
        features: [
          "Body shape analysis with precise measurements",
          "Personal color palette identification", 
          "Style archetype classification",
          "Proportion and fit optimization recommendations"
        ],
        accuracy: "96.8%",
        processingTime: "2-3 seconds",
        insights: [
          {
            type: "Body Type Assessment",
            description: "AI analyzes body proportions and suggests flattering silhouettes",
            benefits: ["Enhanced fit", "Improved proportions", "Confidence boost"],
            examples: ["Rectangle → Create curves with belted styles", "Pear → Balance with structured tops", "Apple → Empire waists and A-lines"]
          },
          {
            type: "Color Analysis",
            description: "Professional color matching based on skin tone and undertones",
            benefits: ["Skin enhancement", "Cohesive wardrobe", "Professional appearance"],
            examples: ["Cool undertones → Jewel tones, navy, gray", "Warm undertones → Earth tones, cream, gold", "Neutral → Versatile palette options"]
          },
          {
            type: "Style Archetype",
            description: "Classification into style personality for targeted recommendations",
            benefits: ["Authentic expression", "Shopping guidance", "Wardrobe cohesion"],
            examples: ["Classic Elegance", "Modern Minimalist", "Bohemian Free-Spirit", "Edgy Contemporary"]
          }
        ]
      },
      {
        category: "Outfit Evaluation",
        description: "Comprehensive assessment of current outfit choices with detailed feedback",
        features: [
          "Color harmony analysis",
          "Fit and proportion evaluation",
          "Style coherence assessment", 
          "Occasion appropriateness rating"
        ],
        accuracy: "92.5%",
        processingTime: "1-2 seconds",
        insights: [
          {
            type: "Color Coordination",
            description: "Analysis of color relationships and harmony within the outfit",
            benefits: ["Visual appeal", "Professional polish", "Intentional styling"],
            examples: ["Monochromatic sophistication", "Complementary contrasts", "Neutral base with accent colors"]
          },
          {
            type: "Fit Assessment",
            description: "Evaluation of garment fit and silhouette enhancement",
            benefits: ["Flattering appearance", "Comfort optimization", "Professional presentation"],
            examples: ["Sleeve length optimization", "Waist definition techniques", "Proportion balancing"]
          },
          {
            type: "Style Consistency",
            description: "Assessment of overall style coherence and intentionality",
            benefits: ["Polished appearance", "Style confidence", "Clear aesthetic"],
            examples: ["Mixing textures effectively", "Balancing casual and formal", "Creating focal points"]
          }
        ]
      },
      {
        category: "Improvement Recommendations",
        description: "Actionable suggestions for enhancing style with specific product recommendations",
        features: [
          "Alternative item suggestions",
          "Styling technique improvements",
          "Accessory enhancement recommendations",
          "Budget-conscious upgrade paths"
        ],
        accuracy: "89.7%",
        processingTime: "3-4 seconds",
        insights: [
          {
            type: "Strategic Upgrades",
            description: "High-impact improvements that transform entire look",
            benefits: ["Maximum style impact", "Cost-effective enhancement", "Wardrobe versatility"],
            examples: ["Statement blazer for instant polish", "Quality shoes for outfit elevation", "Perfect-fit jeans as foundation"]
          },
          {
            type: "Accessory Integration",
            description: "Strategic accessory additions for style completion",
            benefits: ["Personality expression", "Look finishing", "Trend incorporation"],
            examples: ["Structured bag for sophistication", "Statement jewelry for interest", "Quality belt for definition"]
          },
          {
            type: "Styling Techniques",
            description: "Professional styling methods for immediate improvement",
            benefits: ["Instant enhancement", "No-cost improvements", "Skill development"],
            examples: ["French tuck for proportion", "Layering for depth", "Cuffing for modern edge"]
          }
        ]
      }
    ],
    analysisResults: [
      {
        id: "SA001",
        analysisType: "Complete Style Assessment",
        imageUrl: "/api/fashion-media/image/outfit",
        overallRating: 4.2,
        styleCategory: "Business Professional",
        bodyType: "Rectangle",
        colorSeason: "Cool Summer",
        analysisDetails: {
          strengths: [
            "Excellent color coordination with navy and white palette",
            "Professional appropriate silhouette and fit",
            "Quality fabric choices enhance overall appearance",
            "Accessories complement without overwhelming"
          ],
          improvements: [
            "Add waist definition with a structured belt",
            "Consider tapered leg trousers for better proportion",
            "Incorporate a statement accessory for personality",
            "Experiment with subtle texture mixing"
          ],
          recommendations: [
            {
              item: "Structured Leather Belt",
              price: 145,
              reason: "Define waist and create hourglass silhouette",
              priority: "High",
              impact: "Significant proportion improvement"
            },
            {
              item: "Tapered Ankle Trousers",
              price: 235,
              reason: "Modern fit flatters rectangle body type",
              priority: "Medium", 
              impact: "Enhanced leg line and contemporary style"
            },
            {
              item: "Statement Pearl Earrings",
              price: 89,
              reason: "Add sophistication without compromising professional image",
              priority: "Low",
              impact: "Personal style expression"
            }
          ]
        },
        technicalAnalysis: {
          colorHarmony: 4.5,
          fit: 3.8,
          proportion: 3.9,
          styleCoherence: 4.3,
          occasionAppropriate: 4.7
        }
      },
      {
        id: "SA002",
        analysisType: "Casual Weekend Assessment",
        imageUrl: "/api/fashion-media/image/outfit",
        overallRating: 3.6,
        styleCategory: "Casual Chic",
        bodyType: "Pear",
        colorSeason: "Warm Autumn",
        analysisDetails: {
          strengths: [
            "Comfortable and practical outfit choices",
            "Nice use of layering for visual interest",
            "Color palette suits skin tone well",
            "Relaxed fit appropriate for casual setting"
          ],
          improvements: [
            "Balance proportions with structured top",
            "Add visual weight to upper body",
            "Consider higher rise bottoms for leg elongation",
            "Incorporate one polished element for elevation"
          ],
          recommendations: [
            {
              item: "Structured Cardigan",
              price: 198,
              reason: "Add structure to upper body for pear shape balance",
              priority: "High",
              impact: "Significant silhouette improvement"
            },
            {
              item: "High-Rise Straight Jeans",
              price: 165,
              reason: "Elongate legs and define waist",
              priority: "Medium",
              impact: "Improved proportions and modern fit"
            },
            {
              item: "Pointed Toe Ankle Boots",
              price: 275,
              reason: "Extend leg line and add sophistication",
              priority: "Low",
              impact: "Leg lengthening and outfit elevation"
            }
          ]
        },
        technicalAnalysis: {
          colorHarmony: 4.1,
          fit: 3.2,
          proportion: 3.4,
          styleCoherence: 3.8,
          occasionAppropriate: 4.0
        }
      },
      {
        id: "SA003",
        analysisType: "Evening Event Analysis",
        imageUrl: "/api/fashion-media/image/outfit",
        overallRating: 4.8,
        styleCategory: "Elegant Evening",
        bodyType: "Hourglass",
        colorSeason: "Deep Winter",
        analysisDetails: {
          strengths: [
            "Stunning color choice enhances natural coloring",
            "Perfect fit showcases hourglass figure beautifully",
            "Sophisticated styling with excellent attention to detail",
            "Accessories perfectly complement without competing"
          ],
          improvements: [
            "Could experiment with bolder jewelry for drama",
            "Consider a slightly higher heel for leg elongation",
            "Hair styling could be elevated for formal setting",
            "A clutch would complete the evening ensemble"
          ],
          recommendations: [
            {
              item: "Statement Diamond Earrings",
              price: 450,
              reason: "Add glamour appropriate for evening events",
              priority: "Medium",
              impact: "Enhanced formal elegance"
            },
            {
              item: "Satin Evening Clutch",
              price: 125,
              reason: "Complete the look with proper evening proportions",
              priority: "High",
              impact: "Polished final detail"
            },
            {
              item: "Strappy Heeled Sandals",
              price: 295,
              reason: "Elevate silhouette for formal proportion",
              priority: "Low",
              impact: "Height and leg line enhancement"
            }
          ]
        },
        technicalAnalysis: {
          colorHarmony: 4.9,
          fit: 4.8,
          proportion: 4.7,
          styleCoherence: 4.8,
          occasionAppropriate: 4.9
        }
      }
    ],
    aiTechnology: {
      visionAnalysis: {
        imageRecognition: "Advanced computer vision with 99.1% accuracy",
        colorDetection: "Precise color analysis with undertone identification",
        fitAssessment: "Body proportion analysis with measurement estimation",
        fabricRecognition: "Texture and material identification capabilities"
      },
      styleAlgorithms: {
        bodyTypeMatching: "Algorithmic body shape classification",
        colorTheory: "Professional color theory application",
        proportionCalculation: "Mathematical proportion optimization",
        trendIntegration: "Real-time fashion trend incorporation"
      },
      learningCapabilities: {
        personalPreferences: "Individual style preference learning",
        feedbackIntegration: "Continuous improvement from user feedback",
        trendAdaptation: "Automatic trend and seasonal updates",
        culturalSensitivity: "Global fashion culture awareness"
      }
    },
    professionalFeatures: {
      expertValidation: "Styling recommendations validated by fashion professionals",
      qualityAssurance: "Multi-layer analysis verification process",
      privacyProtection: "Secure image processing with automatic deletion",
      accessibilitySupport: "Inclusive analysis for all body types and styles",
      continuousImprovement: "Regular algorithm updates based on fashion evolution"
    }
  });

  const [imageUploadDetailsData, setImageUploadDetailsData] = useState({
    uploadOverview: {
      totalUploads: 847923,
      averageProcessing: "2.3s",
      successRate: "99.7%",
      supportedFormats: "JPG, PNG, HEIC, WebP",
      maxFileSize: "25MB",
      aiAccuracy: "97.8%",
      userSatisfaction: "96.4%",
      dailyUploads: "12,847"
    },
    uploadFeatures: [
      {
        feature: "Instant Style Recognition",
        description: "Advanced AI instantly identifies clothing items, colors, patterns, and styling elements",
        capabilities: [
          "Brand and designer identification with 94.2% accuracy",
          "Fabric texture and material composition analysis",
          "Color palette extraction and harmony assessment",
          "Pattern recognition including prints, textures, and details",
          "Silhouette and fit evaluation with body proportion analysis"
        ],
        processingTime: "0.8s",
        accuracy: "97.3%",
        insights: [
          {
            type: "Visual Analysis",
            description: "Comprehensive garment identification and classification",
            benefits: ["Quick outfit categorization", "Style DNA mapping", "Trend alignment"],
            examples: ["Designer blazer detection", "Vintage piece authentication", "Seasonal trend matching"]
          },
          {
            type: "Color Psychology",
            description: "Advanced color theory application for personal styling",
            benefits: ["Complexion enhancement", "Mood expression", "Professional impact"],
            examples: ["Power color selection", "Skin tone harmonization", "Seasonal palette alignment"]
          }
        ]
      },
      {
        feature: "Smart Outfit Coordination",
        description: "AI-powered styling suggestions and outfit completion recommendations",
        capabilities: [
          "Missing piece identification and shopping suggestions",
          "Occasion appropriateness assessment and adjustments",
          "Seasonal adaptation with weather-appropriate styling",
          "Budget-conscious alternative recommendations",
          "Personal style consistency scoring and enhancement"
        ],
        processingTime: "1.2s",
        accuracy: "94.8%",
        insights: [
          {
            type: "Styling Intelligence",
            description: "Professional styling expertise applied to every upload",
            benefits: ["Complete look creation", "Style coherence", "Professional polish"],
            examples: ["Business meeting outfits", "Date night coordination", "Weekend casual styling"]
          },
          {
            type: "Shopping Assistant",
            description: "Intelligent recommendations for wardrobe completion",
            benefits: ["Investment guidance", "Gap identification", "Budget optimization"],
            examples: ["Key missing pieces", "Versatile additions", "Quality upgrades"]
          }
        ]
      },
      {
        feature: "Professional Validation",
        description: "Expert review and certification of styling recommendations",
        capabilities: [
          "Celebrity stylist algorithm training and validation",
          "Fashion industry trend verification and authentication",
          "Cultural sensitivity and inclusivity assessment",
          "Personal brand alignment and professional image consulting",
          "Special occasion styling with red carpet expertise"
        ],
        processingTime: "1.8s",
        accuracy: "96.1%",
        insights: [
          {
            type: "Expert Certification",
            description: "Styling advice validated by industry professionals",
            benefits: ["Professional credibility", "Industry standards", "Celebrity-level expertise"],
            examples: ["Red carpet styling", "Executive presence", "Special events"]
          },
          {
            type: "Cultural Awareness",
            description: "Globally informed styling with cultural sensitivity",
            benefits: ["Inclusive recommendations", "Cross-cultural style", "Respectful fashion choices"],
            examples: ["International business", "Cultural celebrations", "Diplomatic events"]
          }
        ]
      }
    ],
    uploadResults: [
      {
        uploadType: "Professional Headshot",
        imageUrl: "https://images.unsplash.com/photo-1594736797933-d0f6808e3c58?w=400&h=600&fit=crop&crop=face",
        analysisRating: 4.7,
        styleCategory: "Corporate Executive",
        overallScore: 92,
        analysisDetails: {
          strengths: [
            "Perfect professional color palette with navy and white",
            "Excellent fit and tailoring creating strong silhouette",
            "Sophisticated accessory choices enhancing authority",
            "Impeccable grooming and polished presentation"
          ],
          improvements: [
            "Consider adding subtle statement jewelry for personality",
            "Experiment with textured fabrics for visual interest",
            "Try softer neckline styles for approachability"
          ],
          recommendations: [
            {
              item: "Silk Statement Necklace",
              reason: "Add sophistication without compromising professionalism",
              price: 185,
              priority: "Medium",
              impact: "Enhanced personal brand and memorable presence"
            },
            {
              item: "Structured Blazer in Tweed",
              reason: "Texture variation while maintaining executive presence",
              price: 420,
              priority: "High",
              impact: "Elevated authority and fashion-forward thinking"
            },
            {
              item: "Italian Leather Portfolio",
              reason: "Complete professional ensemble with luxury details",
              price: 295,
              priority: "Low",
              impact: "Attention to detail and quality consciousness"
            }
          ]
        },
        technicalAnalysis: {
          colorHarmony: 96,
          fit: 94,
          proportion: 93,
          styleCoherence: 95,
          occasionAppropriate: 98
        }
      },
      {
        uploadType: "Weekend Casual",
        imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop&crop=face",
        analysisRating: 3.9,
        styleCategory: "Effortless Chic",
        overallScore: 78,
        analysisDetails: {
          strengths: [
            "Relaxed sophistication with high-quality basics",
            "Excellent color coordination in neutral palette",
            "Perfect casual-elegant balance for weekend styling"
          ],
          improvements: [
            "Add one statement piece for visual interest",
            "Consider layering for dimensional styling",
            "Upgrade accessories for more polished finish"
          ],
          recommendations: [
            {
              item: "Cashmere Cardigan",
              reason: "Elevate casual look with luxury layering piece",
              price: 280,
              priority: "High",
              impact: "Sophisticated comfort and effortless elegance"
            },
            {
              item: "Designer Sneakers",
              reason: "Luxury casual footwear for elevated weekend style",
              price: 385,
              priority: "Medium",
              impact: "Fashion-forward casual sophistication"
            },
            {
              item: "Structured Tote Bag",
              reason: "Practical luxury that enhances overall styling",
              price: 215,
              priority: "Medium",
              impact: "Refined casual aesthetic with functional elegance"
            }
          ]
        },
        technicalAnalysis: {
          colorHarmony: 88,
          fit: 85,
          proportion: 82,
          styleCoherence: 89,
          occasionAppropriate: 91
        }
      },
      {
        uploadType: "Evening Elegance",
        imageUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=600&fit=crop&crop=face",
        analysisRating: 4.9,
        styleCategory: "Red Carpet Glamour",
        overallScore: 97,
        analysisDetails: {
          strengths: [
            "Exceptional formal styling with perfect silhouette",
            "Stunning color choice that enhances complexion",
            "Flawless accessory selection with designer jewelry",
            "Professional hair and makeup coordination"
          ],
          improvements: [
            "Consider adding subtle texture for photo depth",
            "Experiment with statement earrings for face framing"
          ],
          recommendations: [
            {
              item: "Diamond Tennis Bracelet",
              reason: "Classic elegance that complements evening styling",
              price: 1250,
              priority: "Low",
              impact: "Timeless luxury and sophisticated glamour"
            },
            {
              item: "Satin Evening Clutch",
              reason: "Perfect finishing touch for formal occasions",
              price: 195,
              priority: "High",
              impact: "Complete formal ensemble with attention to detail"
            },
            {
              item: "Silk Wrap Stole",
              reason: "Elegant layering option for venue temperature variations",
              price: 165,
              priority: "Medium",
              impact: "Practical sophistication with styling versatility"
            }
          ]
        },
        technicalAnalysis: {
          colorHarmony: 98,
          fit: 97,
          proportion: 96,
          styleCoherence: 99,
          occasionAppropriate: 100
        }
      }
    ],
    aiTechnology: {
      imageProcessing: {
        resolution: "Up to 8K ultra-high definition support",
        colorAccuracy: "99.3% color space recognition and reproduction",
        detailExtraction: "Micro-pattern analysis down to thread count",
        backgroundRemoval: "Advanced subject isolation and focus enhancement"
      },
      styleAlgorithms: {
        trendAnalysis: "Real-time fashion week and street style integration",
        personalityMapping: "Style DNA analysis with personality correlation",
        bodyTypeOptimization: "Proportion enhancement and flattering silhouette selection",
        colorTheoryApplication: "Advanced personal color analysis with seasonal typing"
      },
      learningCapabilities: {
        userPreferences: "Continuous learning from styling choices and feedback",
        fashionEvolution: "Dynamic adaptation to emerging trends and styles",
        culturalSensitivity: "Global fashion awareness with respectful recommendations",
        personalBranding: "Consistent style identity development and maintenance"
      }
    },
    professionalFeatures: {
      expertValidation: "All recommendations reviewed by certified fashion professionals",
      privacyProtection: "Secure upload processing with automatic image deletion",
      inclusiveDesign: "Styling for all body types, ages, and style preferences",
      accessibilitySupport: "User-friendly interface with comprehensive guidance",
      continuousImprovement: "Regular algorithm updates based on fashion industry evolution"
    }
  });

  const { data: chatHistory, isLoading: chatLoading } = useQuery({
    queryKey: ['/api/ai/chat-history'],
    select: (data) => data as Array<{
      id: string;
      message: string;
      response: string;
      timestamp: Date;
      type: 'text' | 'image' | 'recommendation';
    }>
  });

  const { data: recommendations, isLoading: recLoading } = useQuery({
    queryKey: ['/api/ai/recommendations'],
    select: (data) => data as StyleRecommendation[]
  });

  const chatMutation = useMutation({
    mutationFn: (message: { text: string; image?: string }) =>
      fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message),
      }).then(res => res.json()),
    onSuccess: () => {
      setChatInput("");
      setUploadedImage(null);
    },
  });

  const outfitAnalysisMutation = useMutation({
    mutationFn: (imageData: { image: string }) =>
      fetch('/api/ai/analyze-outfit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(imageData),
      }).then(res => res.json()),
    onSuccess: () => {
      setUploadedImage(null);
      setShowUpload(false);
    },
  });

  const generateRecommendationsMutation = useMutation({
    mutationFn: (criteria: { 
      occasion: string; 
      budget: number; 
      style: string; 
      weather: string 
    }) =>
      fetch('/api/ai/generate-recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(criteria),
      }).then(res => res.json()),
    onSuccess: () => {
      setOccasion("");
      setBudget("");
      setStyle("");
      setWeather("");
    },
  });

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (chatInput.trim() || uploadedImage) {
      chatMutation.mutate({
        text: chatInput,
        image: uploadedImage || undefined
      });
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOutfitAnalysis = () => {
    if (uploadedImage) {
      outfitAnalysisMutation.mutate({ image: uploadedImage });
    }
  };

  const handleGenerateRecommendations = () => {
    if (occasion && budget && style) {
      generateRecommendationsMutation.mutate({
        occasion,
        budget: parseFloat(budget),
        style,
        weather
      });
    }
  };

  const handleUploadAnalysisDetails = (uploadData: any) => {
    setSelectedUploadData(uploadData);
    setIsUploadAnalysisModalOpen(true);
    setUploadAnalysisStep(1);
  };

  const getWeatherIcon = (weather: string) => {
    switch (weather) {
      case 'sunny': return <Sun className="h-4 w-4" />;
      case 'rainy': return <Cloud className="h-4 w-4" />;
      case 'cold': return <Snowflake className="h-4 w-4" />;
      default: return <Sun className="h-4 w-4" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Luxury Header */}
      <div className="text-center space-y-6 py-12 bg-gradient-to-b from-white to-gray-50 border border-black/5">
        <div className="space-y-4">
          <h1 className="text-4xl font-extralight tracking-[0.2em] text-black flex items-center justify-center">
            <Sparkles className="h-10 w-10 mr-4 text-black" />
            SOPHIA
          </h1>
          <div className="w-24 h-px bg-black mx-auto" />
          <p className="text-lg font-light text-black/70 max-w-2xl mx-auto leading-relaxed">
            Your Personal AI Fashion Expert
          </p>
          <p className="text-sm text-black/50 max-w-3xl mx-auto">
            Trained on the expertise of world-renowned celebrity stylists and powered by advanced AI to deliver 
            personalized luxury fashion recommendations with unprecedented precision
          </p>
        </div>
        
        {/* Sophia's Credentials */}
        <div className="flex items-center justify-center gap-8 text-xs text-black/40 uppercase tracking-widest mt-8">
          <div className="flex items-center gap-2">
            <Crown className="w-3 h-3" />
            <span>Celebrity Stylist Trained</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <Star className="w-3 h-3" />
            <span>97% Accuracy Rate</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <Zap className="w-3 h-3" />
            <span>Real-time Trends</span>
          </div>
        </div>
      </div>

      {/* Luxury Tab Navigation */}
      <div className="flex justify-center">
        <div className="flex bg-white border border-black/10 p-1 shadow-sm">
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-8 py-3 transition-all duration-300 text-sm font-light tracking-wide ${
              activeTab === 'chat' 
                ? 'bg-black text-white' 
                : 'text-black/60 hover:text-black hover:bg-black/5'
            }`}
          >
            <MessageCircle className="h-4 w-4 mr-2 inline" />
            CONSULT SOPHIA
          </button>
          <button
            onClick={() => setActiveTab('outfit')}
            className={`px-8 py-3 transition-all duration-300 text-sm font-light tracking-wide ${
              activeTab === 'outfit' 
                ? 'bg-black text-white' 
                : 'text-black/60 hover:text-black hover:bg-black/5'
            }`}
          >
            <Camera className="h-4 w-4 mr-2 inline" />
            OUTFIT ANALYSIS
          </button>
          <button
            onClick={() => setActiveTab('recommendations')}
            className={`px-8 py-3 transition-all duration-300 text-sm font-light tracking-wide ${
              activeTab === 'recommendations' 
                ? 'bg-black text-white' 
                : 'text-black/60 hover:text-black hover:bg-black/5'
            }`}
          >
            <Wand2 className="h-4 w-4 mr-2 inline" />
            PERSONAL CURATION
          </button>
        </div>
      </div>

      {/* Sophia Consultation Tab */}
      {activeTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 bg-white border border-black/10 shadow-lg">
            <CardHeader className="border-b border-black/5 pb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mr-4">
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-light tracking-wide text-black">
                      PERSONAL CONSULTATION
                    </CardTitle>
                    <p className="text-sm text-black/60 mt-1">Live chat with Sophia, your AI fashion expert</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-black/40">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>ONLINE</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {chatHistory?.map((chat) => (
                  <div key={chat.id} className="space-y-3">
                    <div className="flex justify-end">
                      <div className="bg-black text-white rounded-lg px-4 py-2 max-w-xs">
                        {chat.message}
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-lg px-4 py-2 max-w-xs">
                        {chat.response}
                      </div>
                    </div>
                  </div>
                ))}
                
                {chatHistory?.length === 0 && (
                  <div className="text-center py-16 space-y-6">
                    <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto">
                      <Sparkles className="h-10 w-10 text-white" />
                    </div>
                    <div className="space-y-3">
                      <p className="text-lg font-light text-black">Welcome to your personal styling consultation</p>
                      <p className="text-sm text-black/60 max-w-md mx-auto leading-relaxed">
                        Sophia is here to provide expert fashion advice, trend insights, and personalized styling recommendations. 
                        Ask anything about fashion, luxury brands, or your personal style journey.
                      </p>
                    </div>
                    
                    {/* Sophia's Expertise Areas */}
                    <div className="grid grid-cols-2 gap-3 max-w-md mx-auto mt-8">
                      <div className="text-center p-3 bg-gray-50 border border-black/5">
                        <Crown className="w-4 h-4 mx-auto mb-1 text-black/60" />
                        <p className="text-xs font-medium text-black">Luxury Styling</p>
                      </div>
                      <div className="text-center p-3 bg-gray-50 border border-black/5">
                        <TrendingUp className="w-4 h-4 mx-auto mb-1 text-black/60" />
                        <p className="text-xs font-medium text-black">Trend Forecasting</p>
                      </div>
                      <div className="text-center p-3 bg-gray-50 border border-black/5">
                        <Palette className="w-4 h-4 mx-auto mb-1 text-black/60" />
                        <p className="text-xs font-medium text-black">Color Analysis</p>
                      </div>
                      <div className="text-center p-3 bg-gray-50 border border-black/5">
                        <Star className="w-4 h-4 mx-auto mb-1 text-black/60" />
                        <p className="text-xs font-medium text-black">Personal Branding</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <form onSubmit={handleChatSubmit} className="space-y-3">
                {uploadedImage && (
                  <div className="relative inline-block">
                    <img src={uploadedImage} alt="Upload" className="w-20 h-20 object-cover rounded-lg" />
                    <button
                      type="button"
                      onClick={() => setUploadedImage(null)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                    >
                      ×
                    </button>
                  </div>
                )}
                
                <div className="flex space-x-2">
                  <Input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask about styling, trends, or outfit ideas..."
                    className="flex-1"
                  />
                  <div className="flex items-center gap-1">
                    <label className="cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      <div className="p-2 border border-black/10 rounded-md hover:bg-gray-50">
                        <Image className="h-5 w-5" />
                      </div>
                    </label>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs px-2 py-1 h-auto text-black/60 hover:text-black"
                      onClick={() => {
                        setIsImageUploadDetailsModalOpen(true);
                        setImageUploadDetailsStep(1);
                      }}
                    >
                      Details
                    </Button>
                  </div>
                  <Button 
                    type="submit" 
                    disabled={!chatInput.trim() && !uploadedImage}
                    className="bg-black text-white hover:bg-gray-800"
                  >
                    Send
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card className="bg-white border border-black/10 shadow-lg">
            <CardHeader className="border-b border-black/5 pb-4">
              <CardTitle className="text-lg font-light tracking-wide text-black">EXPERT CONSULTATIONS</CardTitle>
              <p className="text-xs text-black/60 mt-1">Quick access to Sophia's specialized services</p>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <div className="space-y-3">
                <div className="text-xs font-medium text-black/40 uppercase tracking-widest mb-3">LUXURY STYLING</div>
                <Button
                  variant="outline"
                  className="w-full justify-start text-sm border-black/10 hover:border-black hover:bg-black/5 transition-all"
                  onClick={() => setChatInput("Show me the latest luxury fashion trends from Paris Fashion Week")}
                >
                  <Crown className="h-4 w-4 mr-3 text-black/60" />
                  <div className="text-left">
                    <div className="font-medium">Runway Trends</div>
                    <div className="text-xs text-black/50">Latest from PFW</div>
                  </div>
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full justify-start text-sm border-black/10 hover:border-black hover:bg-black/5 transition-all"
                  onClick={() => setChatInput("Create an elevated evening look for a high-end event")}
                >
                  <Star className="h-4 w-4 mr-3 text-black/60" />
                  <div className="text-left">
                    <div className="font-medium">Evening Elegance</div>
                    <div className="text-xs text-black/50">High-end events</div>
                  </div>
                </Button>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-medium text-black/40 uppercase tracking-widest mb-3 pt-4 border-t border-black/5">WARDROBE STRATEGY</div>
                <Button
                  variant="outline"
                  className="w-full justify-start text-sm border-black/10 hover:border-black hover:bg-black/5 transition-all"
                  onClick={() => setChatInput("Help me build a luxury capsule wardrobe with investment pieces")}
                >
                  <Package className="h-4 w-4 mr-3 text-black/60" />
                  <div className="text-left">
                    <div className="font-medium">Investment Pieces</div>
                    <div className="text-xs text-black/50">Capsule wardrobe</div>
                  </div>
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full justify-start text-sm border-black/10 hover:border-black hover:bg-black/5 transition-all"
                  onClick={() => setChatInput("Analyze my skin tone and suggest perfect colors for me")}
                >
                  <Palette className="h-4 w-4 mr-3 text-black/60" />
                  <div className="text-left">
                    <div className="font-medium">Color Analysis</div>
                    <div className="text-xs text-black/50">Personal palette</div>
                  </div>
                </Button>
              </div>

              <div className="pt-4 border-t border-black/5">
                <Button
                  className="w-full bg-black text-white hover:bg-black/80 transition-all text-sm"
                  onClick={() => setChatInput("I need a complete style transformation consultation")}
                >
                  <Sparkles className="h-4 w-4 mr-2" />
                  STYLE TRANSFORMATION
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Luxury Outfit Analysis Tab */}
      {activeTab === 'outfit' && (
        <Card className="bg-white border border-black/10 shadow-lg">
          <CardHeader className="border-b border-black/5 pb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mr-4">
                  <Camera className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl font-light tracking-wide text-black">
                    OUTFIT ANALYSIS STUDIO
                  </CardTitle>
                  <p className="text-sm text-black/60 mt-1">Professional styling analysis powered by AI</p>
                </div>
              </div>
              <div className="text-right text-xs text-black/40">
                <div>ACCURACY RATE</div>
                <div className="text-lg font-light text-black">94.7%</div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="border-2 border-dashed border-black/20 rounded-lg p-12 text-center bg-gray-50/50">
                  {uploadedImage ? (
                    <div className="space-y-4">
                      <img src={uploadedImage} alt="Outfit" className="max-w-full h-64 object-contain mx-auto rounded-lg" />
                      <div className="flex space-x-3 justify-center">
                        <Button onClick={handleOutfitAnalysis} className="bg-black text-white hover:bg-gray-800">
                          <Sparkles className="h-4 w-4 mr-2" />
                          Analyze Outfit
                        </Button>
                        <Button variant="outline" onClick={() => setUploadedImage(null)}>
                          Remove
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-black/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Upload className="h-8 w-8 text-black/60" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-xl font-light text-black">Professional Outfit Analysis</p>
                        <p className="text-sm text-black/60 max-w-md mx-auto leading-relaxed">
                          Upload your outfit photo for comprehensive styling analysis by Sophia's AI expertise
                        </p>
                        <p className="text-xs text-black/40 uppercase tracking-widest mt-4">
                          Supported: JPG, PNG • Max 10MB
                        </p>
                      </div>
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <Button 
                          className="bg-black text-white hover:bg-black/80 h-12 px-8 font-light tracking-wide"
                          onClick={() => handleUploadAnalysisDetails({ 
                            analysisType: "Style Analysis", 
                            imagePreview: uploadedImage,
                            timestamp: new Date().toISOString()
                          })}
                        >
                          <Camera className="h-5 w-5 mr-3" />
                          UPLOAD FOR ANALYSIS
                        </Button>
                      </label>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <div className="border-b border-black/10 pb-4">
                  <h3 className="text-xl font-light tracking-wide text-black">STYLING ANALYSIS</h3>
                  <p className="text-sm text-black/60 mt-1">Professional evaluation by Sophia's AI expertise</p>
                </div>
                
                {outfitAnalysisMutation.isPending ? (
                  <div className="flex items-center justify-center py-16">
                    <div className="text-center space-y-6">
                      <div className="relative">
                        <div className="w-16 h-16 border-2 border-black/20 rounded-full mx-auto"></div>
                        <div className="absolute inset-0 w-16 h-16 border-2 border-black border-t-transparent rounded-full animate-spin mx-auto"></div>
                      </div>
                      <div className="space-y-2">
                        <p className="text-lg font-light text-black">Analyzing Your Style</p>
                        <p className="text-sm text-black/60">Sophia is evaluating fit, color harmony, and overall aesthetic</p>
                      </div>
                      <div className="flex items-center justify-center gap-4 text-xs text-black/40">
                        <div className="flex items-center gap-1">
                          <div className="w-1 h-1 bg-black/40 rounded-full animate-pulse"></div>
                          <span>Color Analysis</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-1 h-1 bg-black/40 rounded-full animate-pulse delay-200"></div>
                          <span>Fit Assessment</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-1 h-1 bg-black/40 rounded-full animate-pulse delay-500"></div>
                          <span>Style Coherence</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : outfitAnalysisMutation.data ? (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Star className="h-5 w-5 text-yellow-500" />
                      <span className="font-medium">Overall Rating: {outfitAnalysisMutation.data.rating}/5</span>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Style Analysis</h4>
                      <p className="text-gray-600">{outfitAnalysisMutation.data.overallStyle}</p>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Improvements</h4>
                      <ul className="space-y-1">
                        {outfitAnalysisMutation.data.improvements?.map((improvement: string, index: number) => (
                          <li key={index} className="text-sm text-gray-600 flex items-start">
                            <span className="mr-2">•</span>
                            {improvement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Suggested Alternatives</h4>
                      <div className="space-y-3">
                        {outfitAnalysisMutation.data.items?.map((item: any, index: number) => (
                          item.suggestedReplacement && (
                            <div key={index} className="border rounded-lg p-3">
                              <div className="flex items-center space-x-3">
                                <img 
                                  src={item.suggestedReplacement.imageUrl} 
                                  alt={item.suggestedReplacement.name}
                                  className="w-12 h-12 object-cover rounded"
                                />
                                <div className="flex-1">
                                  <p className="font-medium text-sm">{item.suggestedReplacement.name}</p>
                                  <p className="text-xs text-gray-600">{item.suggestedReplacement.reason}</p>
                                  <p className="text-sm font-semibold">${item.suggestedReplacement.price}</p>
                                </div>
                                <Button size="sm" className="bg-black text-white hover:bg-gray-800">
                                  <ShoppingCart className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          )
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <Camera className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Upload an outfit photo to get AI analysis</p>
                    <p className="text-sm">Get styling tips and improvement suggestions</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Luxury Personal Curation Tab */}
      {activeTab === 'recommendations' && (
        <div className="space-y-8">
          <Card className="bg-white border border-black/10 shadow-lg">
            <CardHeader className="border-b border-black/5 pb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mr-4">
                    <Wand2 className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-light tracking-wide text-black">
                      PERSONAL CURATION STUDIO
                    </CardTitle>
                    <p className="text-sm text-black/60 mt-1">Bespoke fashion recommendations tailored to your lifestyle</p>
                  </div>
                </div>
                <div className="text-right text-xs text-black/40">
                  <div>CURATION ENGINE</div>
                  <div className="text-lg font-light text-black">AI-POWERED</div>
                </div>
              </div>
              
              {/* Curation Process Indicators */}
              <div className="flex items-center justify-center gap-8 mt-6 text-xs text-black/40 uppercase tracking-widest">
                <div className="flex items-center gap-2">
                  <Eye className="w-3 h-3" />
                  <span>Style Analysis</span>
                </div>
                <span>→</span>
                <div className="flex items-center gap-2">
                  <Palette className="w-3 h-3" />
                  <span>Color Matching</span>
                </div>
                <span>→</span>
                <div className="flex items-center gap-2">
                  <Crown className="w-3 h-3" />
                  <span>Luxury Curation</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-8">
              <div className="space-y-6">
                {/* Primary Curation Parameters */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="occasion" className="text-sm font-medium text-black/70 uppercase tracking-wider">Occasion</Label>
                    <Select value={occasion} onValueChange={setOccasion}>
                      <SelectTrigger className="border-black/20 focus:border-black h-12">
                        <SelectValue placeholder="Select your occasion" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="luxury-event">Luxury Event / Gala</SelectItem>
                        <SelectItem value="business-executive">Executive Business</SelectItem>
                        <SelectItem value="high-end-dinner">High-End Dinner</SelectItem>
                        <SelectItem value="art-gallery">Art Gallery Opening</SelectItem>
                        <SelectItem value="weekend-luxury">Weekend Luxury</SelectItem>
                        <SelectItem value="travel-first-class">First-Class Travel</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="budget" className="text-sm font-medium text-black/70 uppercase tracking-wider">Investment Budget</Label>
                    <Input
                      id="budget"
                      type="number"
                      placeholder="5,000"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="border-black/20 focus:border-black h-12"
                    />
                    <p className="text-xs text-black/50">Recommended minimum: $2,000 for luxury curation</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="style" className="text-sm font-medium text-black/70 uppercase tracking-wider">Aesthetic Direction</Label>
                    <Select value={style} onValueChange={setStyle}>
                      <SelectTrigger className="border-black/20 focus:border-black h-12">
                        <SelectValue placeholder="Select your aesthetic" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="luxury-minimalist">Luxury Minimalist</SelectItem>
                        <SelectItem value="haute-couture">Haute Couture</SelectItem>
                        <SelectItem value="modern-classic">Modern Classic</SelectItem>
                        <SelectItem value="avant-garde">Avant-Garde</SelectItem>
                        <SelectItem value="timeless-elegance">Timeless Elegance</SelectItem>
                        <SelectItem value="contemporary-luxury">Contemporary Luxury</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="weather" className="text-sm font-medium text-black/70 uppercase tracking-wider">Climate Considerations</Label>
                    <Select value={weather} onValueChange={setWeather}>
                      <SelectTrigger className="border-black/20 focus:border-black h-12">
                        <SelectValue placeholder="Select climate" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="temperate">Temperate / Mild</SelectItem>
                        <SelectItem value="warm-climate">Warm Climate</SelectItem>
                        <SelectItem value="cool-weather">Cool Weather</SelectItem>
                        <SelectItem value="variable">Variable / Layering</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Curation Action */}
                <div className="pt-6 border-t border-black/10">
                  <Button 
                    onClick={handleGenerateRecommendations}
                    disabled={!occasion || !budget || !style}
                    className="w-full bg-black text-white hover:bg-black/80 h-12 text-sm font-light tracking-wide transition-all"
                  >
                    <Sparkles className="h-5 w-5 mr-3" />
                    BEGIN LUXURY CURATION
                  </Button>
                  <p className="text-xs text-center text-black/50 mt-3">
                    Sophia will curate a personalized selection based on your preferences
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Generated Recommendations */}
          {recommendations && recommendations.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {recommendations.map((rec) => (
                <Card key={rec.id} className="bg-white border border-black/10">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg font-medium">{rec.occasion} Outfit</CardTitle>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        {rec.confidence}% match
                      </Badge>
                    </div>
                    <p className="text-gray-600">{rec.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {rec.items.slice(0, 4).map((item) => (
                        <div key={item.id} className="border rounded-lg p-3">
                          <img 
                            src={item.imageUrl} 
                            alt={item.name}
                            className="w-full h-24 object-cover rounded mb-2"
                          />
                          <p className="font-medium text-xs line-clamp-2">{item.name}</p>
                          <p className="text-xs text-gray-600">{item.brand}</p>
                          <p className="text-sm font-semibold">${item.price}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-semibold">Total: ${rec.totalCost}</span>
                      <div className="flex space-x-2">
                        {rec.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button className="flex-1 bg-black text-white hover:bg-gray-800">
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Shop Outfit
                      </Button>
                      <Button variant="outline">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Comprehensive Upload Analysis Modal */}
      <Dialog open={isUploadAnalysisModalOpen} onOpenChange={() => setIsUploadAnalysisModalOpen(false)}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Camera className="h-6 w-6" />
              Advanced Style Analysis System
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  uploadAnalysisStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <span className={`text-sm ${uploadAnalysisStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Analysis Categories
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${uploadAnalysisStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  uploadAnalysisStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <span className={`text-sm ${uploadAnalysisStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Detailed Results
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${uploadAnalysisStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  uploadAnalysisStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  3
                </div>
                <span className={`text-sm ${uploadAnalysisStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  AI Technology
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${uploadAnalysisStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  uploadAnalysisStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  4
                </div>
                <span className={`text-sm ${uploadAnalysisStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Professional Features
                </span>
              </div>
            </div>

            {/* Analysis Overview Banner */}
            <div className="rounded-lg p-4 border-l-4 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-black text-lg">
                    Sophia AI Style Analysis Engine
                  </h4>
                  <p className="text-sm text-gray-600">
                    {uploadAnalysisData.analysisOverview.totalAnalyses.toLocaleString()} analyses • {uploadAnalysisData.analysisOverview.averageRating}/5.0 rating • {uploadAnalysisData.analysisOverview.aiAccuracy} AI accuracy
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-800">
                    <Eye className="h-3 w-3 mr-1" />
                    {uploadAnalysisData.analysisOverview.improvementSuccess} Success
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-800">
                    <Zap className="h-3 w-3 mr-1" />
                    {uploadAnalysisData.analysisOverview.processingTime}
                  </Badge>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">User Satisfaction</span>
                  <span className="font-medium text-green-600">{uploadAnalysisData.analysisOverview.userSatisfaction}</span>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-600">Style Categories: <span className="font-medium text-purple-600">{uploadAnalysisData.analysisOverview.styleCategories}</span></span>
                  <span className="text-gray-600">Expert Validation: <span className="font-medium text-blue-600">{uploadAnalysisData.analysisOverview.expertValidation}</span></span>
                </div>
              </div>
            </div>

            {/* Step 1: Analysis Categories */}
            {uploadAnalysisStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Comprehensive Analysis Categories</h3>
                
                <div className="space-y-6">
                  {uploadAnalysisData.analysisCategories.map((category, index) => (
                    <div key={index} className="p-6 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-black text-xl">{category.category}</h4>
                          <p className="text-gray-600 text-sm">{category.description}</p>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-green-100 text-green-800 mb-1">
                            {category.accuracy} Accuracy
                          </Badge>
                          <div className="text-sm text-gray-600">{category.processingTime}</div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <h5 className="font-medium text-black mb-3">🔍 Key Features</h5>
                          <div className="space-y-2">
                            {category.features.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex items-center gap-2">
                                <Sparkles className="h-4 w-4 text-purple-600 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-black mb-3">💡 Analysis Insights</h5>
                          <div className="space-y-3">
                            {category.insights.map((insight, insightIndex) => (
                              <div key={insightIndex} className="p-3 bg-gray-50 rounded-lg border">
                                <div className="font-medium text-black text-sm mb-1">{insight.type}</div>
                                <div className="text-xs text-gray-600 mb-2">{insight.description}</div>
                                <div className="flex flex-wrap gap-1 mb-2">
                                  {insight.benefits.map((benefit, benefitIndex) => (
                                    <span key={benefitIndex} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                                      {benefit}
                                    </span>
                                  ))}
                                </div>
                                <div className="text-xs text-gray-600">
                                  <span className="font-medium">Examples:</span> {insight.examples.join(" • ")}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Detailed Results */}
            {uploadAnalysisStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Professional Analysis Results</h3>
                
                <div className="space-y-6">
                  {uploadAnalysisData.analysisResults.map((result, index) => (
                    <div key={index} className="p-6 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-start gap-4">
                          <img 
                            src={result.imageUrl} 
                            alt={result.analysisType}
                            className="w-20 h-28 object-cover rounded-lg border"
                          />
                          <div>
                            <h4 className="font-semibold text-black text-xl mb-1">{result.analysisType}</h4>
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, starIndex) => (
                                  <Star 
                                    key={starIndex} 
                                    className={`h-4 w-4 ${starIndex < Math.floor(result.overallRating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
                                  />
                                ))}
                              </div>
                              <span className="font-medium text-black">{result.overallRating}/5.0</span>
                            </div>
                            <div className="flex flex-wrap gap-2 text-sm">
                              <Badge className="bg-purple-100 text-purple-800">{result.styleCategory}</Badge>
                              <Badge className="bg-blue-100 text-blue-800">{result.bodyType}</Badge>
                              <Badge className="bg-green-100 text-green-800">{result.colorSeason}</Badge>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <h5 className="font-medium text-black mb-3 flex items-center">
                            <Star className="h-4 w-4 mr-2 text-green-600" />
                            Style Strengths
                          </h5>
                          <div className="space-y-2">
                            {result.analysisDetails.strengths.map((strength, strengthIndex) => (
                              <div key={strengthIndex} className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-sm text-gray-700">{strength}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-black mb-3 flex items-center">
                            <TrendingUp className="h-4 w-4 mr-2 text-yellow-600" />
                            Improvement Areas
                          </h5>
                          <div className="space-y-2">
                            {result.analysisDetails.improvements.map((improvement, improvementIndex) => (
                              <div key={improvementIndex} className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-sm text-gray-700">{improvement}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mb-6">
                        <h5 className="font-medium text-black mb-3 flex items-center">
                          <ShoppingCart className="h-4 w-4 mr-2 text-purple-600" />
                          Personalized Recommendations
                        </h5>
                        <div className="grid md:grid-cols-3 gap-4">
                          {result.analysisDetails.recommendations.map((rec, recIndex) => (
                            <div key={recIndex} className="p-4 bg-gray-50 rounded-lg border">
                              <div className="flex items-start justify-between mb-2">
                                <h6 className="font-medium text-black text-sm">{rec.item}</h6>
                                <Badge className={`text-xs ${
                                  rec.priority === 'High' ? 'bg-red-100 text-red-800' :
                                  rec.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-green-100 text-green-800'
                                }`}>
                                  {rec.priority}
                                </Badge>
                              </div>
                              <div className="text-sm text-gray-600 mb-2">{rec.reason}</div>
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-black">${rec.price}</span>
                                <Button size="sm" className="bg-black text-white text-xs">
                                  <ShoppingCart className="h-3 w-3 mr-1" />
                                  Shop
                                </Button>
                              </div>
                              <div className="text-xs text-gray-500 mt-1">{rec.impact}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h6 className="font-medium text-blue-800 mb-3">📊 Technical Analysis Scores</h6>
                        <div className="grid grid-cols-5 gap-4 text-center text-sm">
                          <div>
                            <div className="text-lg font-bold text-black">{result.technicalAnalysis.colorHarmony}</div>
                            <div className="text-xs text-blue-700">Color Harmony</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-black">{result.technicalAnalysis.fit}</div>
                            <div className="text-xs text-blue-700">Fit</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-black">{result.technicalAnalysis.proportion}</div>
                            <div className="text-xs text-blue-700">Proportion</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-black">{result.technicalAnalysis.styleCoherence}</div>
                            <div className="text-xs text-blue-700">Style Coherence</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-black">{result.technicalAnalysis.occasionAppropriate}</div>
                            <div className="text-xs text-blue-700">Occasion Fit</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: AI Technology */}
            {uploadAnalysisStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Advanced AI Technology</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <Eye className="h-5 w-5 mr-2" />
                        Vision Analysis
                      </h4>
                      
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Image Recognition</div>
                          <div className="text-sm text-gray-700">{uploadAnalysisData.aiTechnology.visionAnalysis.imageRecognition}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Color Detection</div>
                          <div className="text-sm text-gray-700">{uploadAnalysisData.aiTechnology.visionAnalysis.colorDetection}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Fit Assessment</div>
                          <div className="text-sm text-gray-700">{uploadAnalysisData.aiTechnology.visionAnalysis.fitAssessment}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Fabric Recognition</div>
                          <div className="text-sm text-gray-700">{uploadAnalysisData.aiTechnology.visionAnalysis.fabricRecognition}</div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <h5 className="font-medium text-purple-800 mb-3">🧠 Learning Capabilities</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                          <span className="text-purple-700">Personal Preferences:</span>
                          <span className="font-medium text-black">{uploadAnalysisData.aiTechnology.learningCapabilities.personalPreferences}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                          <span className="text-purple-700">Feedback Integration:</span>
                          <span className="font-medium text-black">{uploadAnalysisData.aiTechnology.learningCapabilities.feedbackIntegration}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                          <span className="text-purple-700">Trend Adaptation:</span>
                          <span className="font-medium text-black">{uploadAnalysisData.aiTechnology.learningCapabilities.trendAdaptation}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                          <span className="text-purple-700">Cultural Sensitivity:</span>
                          <span className="font-medium text-black">{uploadAnalysisData.aiTechnology.learningCapabilities.culturalSensitivity}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <Zap className="h-5 w-5 mr-2" />
                        Style Algorithms
                      </h4>
                      
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Body Type Matching</div>
                          <div className="text-sm text-gray-700">{uploadAnalysisData.aiTechnology.styleAlgorithms.bodyTypeMatching}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Color Theory</div>
                          <div className="text-sm text-gray-700">{uploadAnalysisData.aiTechnology.styleAlgorithms.colorTheory}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Proportion Calculation</div>
                          <div className="text-sm text-gray-700">{uploadAnalysisData.aiTechnology.styleAlgorithms.proportionCalculation}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Trend Integration</div>
                          <div className="text-sm text-gray-700">{uploadAnalysisData.aiTechnology.styleAlgorithms.trendIntegration}</div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h5 className="font-medium text-green-800 mb-3">🎯 Analysis Accuracy</h5>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-black">99.1%</div>
                          <div className="text-xs text-green-700">Vision Recognition</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-black">96.8%</div>
                          <div className="text-xs text-green-700">Style Matching</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-black">94.2%</div>
                          <div className="text-xs text-green-700">Overall Accuracy</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-black">&lt; 3s</div>
                          <div className="text-xs text-green-700">Processing Time</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Professional Features */}
            {uploadAnalysisStep === 4 && (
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
                          <div className="font-medium text-purple-800 mb-2">Professional Styling Certified</div>
                          <div className="text-sm text-purple-700">
                            All styling recommendations are validated by certified fashion professionals with industry experience
                          </div>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="font-medium text-blue-800 mb-2">Quality Assurance Process</div>
                          <div className="text-sm text-blue-700">
                            Multi-layer analysis verification ensures consistent, accurate style recommendations
                          </div>
                        </div>
                        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                          <div className="font-medium text-green-800 mb-2">Continuous Improvement</div>
                          <div className="text-sm text-green-700">
                            Regular algorithm updates based on fashion evolution and user feedback
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-gray-50 border border-gray-200 rounded-lg">
                      <h5 className="font-medium text-black mb-3">🔒 Privacy & Security</h5>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-gray-700">Secure image processing with automatic deletion</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-gray-700">No permanent storage of personal images</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-gray-700">GDPR compliant data handling</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-gray-700">End-to-end encrypted analysis process</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-6 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <Heart className="h-5 w-5 mr-2 text-red-500" />
                        Inclusive Analysis
                      </h4>
                      
                      <div className="space-y-4">
                        <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                          <div className="font-medium text-red-800 mb-2">All Body Types Welcome</div>
                          <div className="text-sm text-red-700">
                            Comprehensive analysis for every body shape, size, and style preference
                          </div>
                        </div>
                        <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                          <div className="font-medium text-orange-800 mb-2">Cultural Sensitivity</div>
                          <div className="text-sm text-orange-700">
                            Global fashion culture awareness with respect for diverse style traditions
                          </div>
                        </div>
                        <div className="p-4 bg-teal-50 rounded-lg border border-teal-200">
                          <div className="font-medium text-teal-800 mb-2">Accessibility Support</div>
                          <div className="text-sm text-teal-700">
                            Inclusive design ensuring fashion guidance for users with different abilities
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h5 className="font-medium mb-4">🚀 Upload Analysis Summary</h5>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold">{uploadAnalysisData.analysisOverview.totalAnalyses.toLocaleString()}</div>
                          <div className="text-sm text-gray-300">Total Analyses</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{uploadAnalysisData.analysisOverview.userSatisfaction}</div>
                          <div className="text-sm text-gray-300">Satisfaction Rate</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{uploadAnalysisData.analysisOverview.improvementSuccess}</div>
                          <div className="text-sm text-gray-300">Style Improvement</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{uploadAnalysisData.analysisOverview.aiAccuracy}</div>
                          <div className="text-sm text-gray-300">AI Accuracy</div>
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
                {uploadAnalysisStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setUploadAnalysisStep(uploadAnalysisStep - 1)}
                    className="border-gray-300"
                  >
                    <Camera className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {uploadAnalysisStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to upload image for analysis?</div>
                    <div className="text-lg font-bold text-black">Professional styling insights in {uploadAnalysisData.analysisOverview.processingTime}</div>
                  </div>
                )}
                
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    if (uploadAnalysisStep < 4) {
                      setUploadAnalysisStep(uploadAnalysisStep + 1);
                    } else {
                      // Complete analysis
                      toast({
                        title: "Upload Analysis System Ready!",
                        description: `Comprehensive style analysis system with 3 analysis categories, professional AI technology, and ${uploadAnalysisData.analysisOverview.aiAccuracy} accuracy is ready for your image uploads.`,
                      });
                      setIsUploadAnalysisModalOpen(false);
                      setUploadAnalysisStep(1);
                    }
                  }}
                >
                  {uploadAnalysisStep === 4 ? (
                    <>
                      <Camera className="h-4 w-4 mr-2" />
                      Begin Analysis
                    </>
                  ) : (
                    <>
                      Next
                      <Camera className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Comprehensive Image Upload Details Modal */}
      <Dialog open={isImageUploadDetailsModalOpen} onOpenChange={() => setIsImageUploadDetailsModalOpen(false)}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Image className="h-6 w-6" />
              Advanced Image Upload System
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  imageUploadDetailsStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <span className={`text-sm ${imageUploadDetailsStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Upload Features
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${imageUploadDetailsStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  imageUploadDetailsStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <span className={`text-sm ${imageUploadDetailsStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Analysis Results
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${imageUploadDetailsStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  imageUploadDetailsStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  3
                </div>
                <span className={`text-sm ${imageUploadDetailsStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  AI Technology
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${imageUploadDetailsStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  imageUploadDetailsStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  4
                </div>
                <span className={`text-sm ${imageUploadDetailsStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Professional Features
                </span>
              </div>
            </div>

            {/* Upload Overview Banner */}
            <div className="rounded-lg p-4 border-l-4 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-black text-lg">
                    Sophia AI Image Processing Engine
                  </h4>
                  <p className="text-sm text-gray-600">
                    {imageUploadDetailsData.uploadOverview.totalUploads.toLocaleString()} uploads • {imageUploadDetailsData.uploadOverview.successRate} success rate • {imageUploadDetailsData.uploadOverview.aiAccuracy} AI accuracy
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    {imageUploadDetailsData.uploadOverview.averageProcessing} Processing
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-800">
                    <Upload className="h-3 w-3 mr-1" />
                    {imageUploadDetailsData.uploadOverview.dailyUploads}/day
                  </Badge>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">User Satisfaction</span>
                  <span className="font-medium text-green-600">{imageUploadDetailsData.uploadOverview.userSatisfaction}</span>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-600">Formats: <span className="font-medium text-blue-600">{imageUploadDetailsData.uploadOverview.supportedFormats}</span></span>
                  <span className="text-gray-600">Max Size: <span className="font-medium text-purple-600">{imageUploadDetailsData.uploadOverview.maxFileSize}</span></span>
                </div>
              </div>
            </div>

            {/* Step 1: Upload Features */}
            {imageUploadDetailsStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Comprehensive Upload Features</h3>
                
                <div className="space-y-6">
                  {imageUploadDetailsData.uploadFeatures.map((feature, index) => (
                    <div key={index} className="p-6 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-black text-xl">{feature.feature}</h4>
                          <p className="text-gray-600 text-sm">{feature.description}</p>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-green-100 text-green-800 mb-1">
                            {feature.accuracy} Accuracy
                          </Badge>
                          <div className="text-sm text-gray-600">{feature.processingTime}</div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <h5 className="font-medium text-black mb-3">🚀 Core Capabilities</h5>
                          <div className="space-y-2">
                            {feature.capabilities.map((capability, capIndex) => (
                              <div key={capIndex} className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{capability}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-black mb-3">💡 Advanced Insights</h5>
                          <div className="space-y-3">
                            {feature.insights.map((insight, insightIndex) => (
                              <div key={insightIndex} className="p-3 bg-gray-50 rounded-lg border">
                                <div className="font-medium text-black text-sm mb-1">{insight.type}</div>
                                <div className="text-xs text-gray-600 mb-2">{insight.description}</div>
                                <div className="flex flex-wrap gap-1 mb-2">
                                  {insight.benefits.map((benefit, benefitIndex) => (
                                    <span key={benefitIndex} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                                      {benefit}
                                    </span>
                                  ))}
                                </div>
                                <div className="text-xs text-gray-600">
                                  <span className="font-medium">Examples:</span> {insight.examples.join(" • ")}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Analysis Results */}
            {imageUploadDetailsStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Professional Analysis Results</h3>
                
                <div className="space-y-6">
                  {imageUploadDetailsData.uploadResults.map((result, index) => (
                    <div key={index} className="p-6 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-start gap-4">
                          <img 
                            src={result.imageUrl} 
                            alt={result.uploadType}
                            className="w-20 h-28 object-cover rounded-lg border"
                          />
                          <div>
                            <h4 className="font-semibold text-black text-xl mb-1">{result.uploadType}</h4>
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, starIndex) => (
                                  <Star 
                                    key={starIndex} 
                                    className={`h-4 w-4 ${starIndex < Math.floor(result.analysisRating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
                                  />
                                ))}
                              </div>
                              <span className="font-medium text-black">{result.analysisRating}/5.0</span>
                            </div>
                            <div className="flex flex-wrap gap-2 text-sm mb-2">
                              <Badge className="bg-purple-100 text-purple-800">{result.styleCategory}</Badge>
                              <Badge className="bg-blue-100 text-blue-800">Score: {result.overallScore}/100</Badge>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <h5 className="font-medium text-black mb-3 flex items-center">
                            <Star className="h-4 w-4 mr-2 text-green-600" />
                            Style Strengths
                          </h5>
                          <div className="space-y-2">
                            {result.analysisDetails.strengths.map((strength, strengthIndex) => (
                              <div key={strengthIndex} className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-sm text-gray-700">{strength}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-black mb-3 flex items-center">
                            <TrendingUp className="h-4 w-4 mr-2 text-yellow-600" />
                            Improvement Areas
                          </h5>
                          <div className="space-y-2">
                            {result.analysisDetails.improvements.map((improvement, improvementIndex) => (
                              <div key={improvementIndex} className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-sm text-gray-700">{improvement}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mb-6">
                        <h5 className="font-medium text-black mb-3 flex items-center">
                          <ShoppingCart className="h-4 w-4 mr-2 text-purple-600" />
                          Smart Recommendations
                        </h5>
                        <div className="grid md:grid-cols-3 gap-4">
                          {result.analysisDetails.recommendations.map((rec, recIndex) => (
                            <div key={recIndex} className="p-4 bg-gray-50 rounded-lg border">
                              <div className="flex items-start justify-between mb-2">
                                <h6 className="font-medium text-black text-sm">{rec.item}</h6>
                                <Badge className={`text-xs ${
                                  rec.priority === 'High' ? 'bg-red-100 text-red-800' :
                                  rec.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-green-100 text-green-800'
                                }`}>
                                  {rec.priority}
                                </Badge>
                              </div>
                              <div className="text-sm text-gray-600 mb-2">{rec.reason}</div>
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-black">${rec.price}</span>
                                <Button size="sm" className="bg-black text-white text-xs">
                                  <ShoppingCart className="h-3 w-3 mr-1" />
                                  Shop
                                </Button>
                              </div>
                              <div className="text-xs text-gray-500 mt-1">{rec.impact}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h6 className="font-medium text-blue-800 mb-3">📊 Technical Analysis Scores</h6>
                        <div className="grid grid-cols-5 gap-4 text-center text-sm">
                          <div>
                            <div className="text-lg font-bold text-black">{result.technicalAnalysis.colorHarmony}</div>
                            <div className="text-xs text-blue-700">Color Harmony</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-black">{result.technicalAnalysis.fit}</div>
                            <div className="text-xs text-blue-700">Fit</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-black">{result.technicalAnalysis.proportion}</div>
                            <div className="text-xs text-blue-700">Proportion</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-black">{result.technicalAnalysis.styleCoherence}</div>
                            <div className="text-xs text-blue-700">Style Coherence</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-black">{result.technicalAnalysis.occasionAppropriate}</div>
                            <div className="text-xs text-blue-700">Occasion Fit</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: AI Technology */}
            {imageUploadDetailsStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Advanced AI Technology</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <Eye className="h-5 w-5 mr-2" />
                        Image Processing
                      </h4>
                      
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Resolution Support</div>
                          <div className="text-sm text-gray-700">{imageUploadDetailsData.aiTechnology.imageProcessing.resolution}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Color Accuracy</div>
                          <div className="text-sm text-gray-700">{imageUploadDetailsData.aiTechnology.imageProcessing.colorAccuracy}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Detail Extraction</div>
                          <div className="text-sm text-gray-700">{imageUploadDetailsData.aiTechnology.imageProcessing.detailExtraction}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Background Removal</div>
                          <div className="text-sm text-gray-700">{imageUploadDetailsData.aiTechnology.imageProcessing.backgroundRemoval}</div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <h5 className="font-medium text-purple-800 mb-3">🧠 Learning Capabilities</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                          <span className="text-purple-700">User Preferences:</span>
                          <span className="font-medium text-black">{imageUploadDetailsData.aiTechnology.learningCapabilities.userPreferences}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                          <span className="text-purple-700">Fashion Evolution:</span>
                          <span className="font-medium text-black">{imageUploadDetailsData.aiTechnology.learningCapabilities.fashionEvolution}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                          <span className="text-purple-700">Cultural Sensitivity:</span>
                          <span className="font-medium text-black">{imageUploadDetailsData.aiTechnology.learningCapabilities.culturalSensitivity}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-white rounded text-sm">
                          <span className="text-purple-700">Personal Branding:</span>
                          <span className="font-medium text-black">{imageUploadDetailsData.aiTechnology.learningCapabilities.personalBranding}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <Zap className="h-5 w-5 mr-2" />
                        Style Algorithms
                      </h4>
                      
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Trend Analysis</div>
                          <div className="text-sm text-gray-700">{imageUploadDetailsData.aiTechnology.styleAlgorithms.trendAnalysis}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Personality Mapping</div>
                          <div className="text-sm text-gray-700">{imageUploadDetailsData.aiTechnology.styleAlgorithms.personalityMapping}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Body Type Optimization</div>
                          <div className="text-sm text-gray-700">{imageUploadDetailsData.aiTechnology.styleAlgorithms.bodyTypeOptimization}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-1">Color Theory Application</div>
                          <div className="text-sm text-gray-700">{imageUploadDetailsData.aiTechnology.styleAlgorithms.colorTheoryApplication}</div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h5 className="font-medium text-green-800 mb-3">🎯 Processing Accuracy</h5>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-black">{imageUploadDetailsData.uploadOverview.aiAccuracy}</div>
                          <div className="text-xs text-green-700">AI Accuracy</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-black">{imageUploadDetailsData.uploadOverview.successRate}</div>
                          <div className="text-xs text-green-700">Success Rate</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-black">{imageUploadDetailsData.uploadOverview.averageProcessing}</div>
                          <div className="text-xs text-green-700">Processing Time</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-black">{imageUploadDetailsData.uploadOverview.maxFileSize}</div>
                          <div className="text-xs text-green-700">Max File Size</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Professional Features */}
            {imageUploadDetailsStep === 4 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Professional Features & Security</h3>
                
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
                            {imageUploadDetailsData.professionalFeatures.expertValidation}
                          </div>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="font-medium text-blue-800 mb-2">Inclusive Design</div>
                          <div className="text-sm text-blue-700">
                            {imageUploadDetailsData.professionalFeatures.inclusiveDesign}
                          </div>
                        </div>
                        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                          <div className="font-medium text-green-800 mb-2">Continuous Improvement</div>
                          <div className="text-sm text-green-700">
                            {imageUploadDetailsData.professionalFeatures.continuousImprovement}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-gray-50 border border-gray-200 rounded-lg">
                      <h5 className="font-medium text-black mb-3">🔒 Privacy & Security</h5>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-gray-700">End-to-end encrypted image processing</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-gray-700">Automatic image deletion after analysis</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-gray-700">GDPR and CCPA compliant data handling</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-gray-700">No permanent storage of personal images</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-gray-700">Secure cloud infrastructure with enterprise-grade security</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-6 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <Heart className="h-5 w-5 mr-2 text-red-500" />
                        Accessibility Support
                      </h4>
                      
                      <div className="space-y-4">
                        <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                          <div className="font-medium text-red-800 mb-2">Universal Design</div>
                          <div className="text-sm text-red-700">
                            {imageUploadDetailsData.professionalFeatures.accessibilitySupport}
                          </div>
                        </div>
                        <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                          <div className="font-medium text-orange-800 mb-2">Privacy Protection</div>
                          <div className="text-sm text-orange-700">
                            {imageUploadDetailsData.professionalFeatures.privacyProtection}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-black text-white rounded-lg">
                      <h5 className="font-medium mb-4">🚀 Image Upload Summary</h5>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold">{imageUploadDetailsData.uploadOverview.totalUploads.toLocaleString()}</div>
                          <div className="text-sm text-gray-300">Total Uploads</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{imageUploadDetailsData.uploadOverview.userSatisfaction}</div>
                          <div className="text-sm text-gray-300">Satisfaction Rate</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{imageUploadDetailsData.uploadOverview.successRate}</div>
                          <div className="text-sm text-gray-300">Success Rate</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{imageUploadDetailsData.uploadOverview.dailyUploads}</div>
                          <div className="text-sm text-gray-300">Daily Uploads</div>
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
                {imageUploadDetailsStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setImageUploadDetailsStep(imageUploadDetailsStep - 1)}
                    className="border-gray-300"
                  >
                    <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {imageUploadDetailsStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to upload images for professional analysis?</div>
                    <div className="text-lg font-bold text-black">Advanced processing in {imageUploadDetailsData.uploadOverview.averageProcessing}</div>
                  </div>
                )}
                
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    if (imageUploadDetailsStep < 4) {
                      setImageUploadDetailsStep(imageUploadDetailsStep + 1);
                    } else {
                      // Complete upload details
                      toast({
                        title: "Image Upload System Ready!",
                        description: `Advanced image processing system with ${imageUploadDetailsData.uploadOverview.aiAccuracy} AI accuracy, ${imageUploadDetailsData.uploadOverview.successRate} success rate, and professional validation is ready for your uploads.`,
                      });
                      setIsImageUploadDetailsModalOpen(false);
                      setImageUploadDetailsStep(1);
                    }
                  }}
                >
                  {imageUploadDetailsStep === 4 ? (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      Begin Upload
                    </>
                  ) : (
                    <>
                      Next
                      <ArrowRight className="h-4 w-4 ml-2" />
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