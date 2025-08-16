import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { 
  Send, Users, MessageCircle, Hash, Crown, Heart, 
  Settings, Mic, MicOff, Video, VideoOff, Phone,
  MoreVertical, Pin, Reply, Smile, Image, Gift, X,
  Search, Star, TrendingUp, Zap, Calendar, MapPin,
  Volume2, Headphones, Radio, Signal, CheckCircle,
  AlertCircle, Eye, Target, Brain, Sparkles, 
  ChevronRight, ArrowUpRight, Globe, Award, BarChart3,
  Upload, Share, Folder, Handshake, ShoppingBag,
  MessageSquare, Building
} from "lucide-react";

interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  avatar?: string;
  message: string;
  timestamp: Date;
  type: 'text' | 'image' | 'system' | 'gift';
  reactions?: Array<{
    emoji: string;
    count: number;
    users: string[];
  }>;
  replyTo?: string;
  isPinned?: boolean;
}

interface ChatRoom {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  isPrivate: boolean;
  category: 'general' | 'styling' | 'brands' | 'marketplace' | 'events';
  moderators: string[];
  onlineMembers: Array<{
    id: string;
    username: string;
    avatar?: string;
    status: 'online' | 'away' | 'busy';
    role: 'member' | 'moderator' | 'admin';
  }>;
}

const CHAT_ROOMS: ChatRoom[] = [
  {
    id: 'general',
    name: 'General Fashion',
    description: 'General fashion discussions and trends',
    memberCount: 2847,
    isPrivate: false,
    category: 'general',
    moderators: ['mod1', 'mod2'],
    onlineMembers: [
      { id: '1', username: 'StyleGuru', status: 'online', role: 'moderator' },
      { id: '2', username: 'FashionLover', status: 'online', role: 'member' },
      { id: '3', username: 'TrendSetter', status: 'away', role: 'member' },
      { id: '4', username: 'DesignerDream', status: 'online', role: 'member' },
    ]
  },
  {
    id: 'styling',
    name: 'Styling Tips & Advice',
    description: 'Get and share styling advice',
    memberCount: 1523,
    isPrivate: false,
    category: 'styling',
    moderators: ['mod3'],
    onlineMembers: [
      { id: '5', username: 'StyleCoach', status: 'online', role: 'moderator' },
      { id: '6', username: 'FashionNewbie', status: 'online', role: 'member' },
    ]
  },
  {
    id: 'luxury',
    name: 'Luxury Brands',
    description: 'Discuss high-end fashion and luxury items',
    memberCount: 892,
    isPrivate: false,
    category: 'brands',
    moderators: ['mod4'],
    onlineMembers: [
      { id: '7', username: 'LuxuryLover', status: 'online', role: 'member' },
      { id: '8', username: 'DesignerDeals', status: 'busy', role: 'member' },
    ]
  },
  {
    id: 'marketplace',
    name: 'Buy & Sell',
    description: 'Fashion marketplace discussions',
    memberCount: 3421,
    isPrivate: false,
    category: 'marketplace',
    moderators: ['mod5', 'mod6'],
    onlineMembers: [
      { id: '9', username: 'SellerPro', status: 'online', role: 'member' },
      { id: '10', username: 'BargainHunter', status: 'online', role: 'member' },
    ]
  },
  {
    id: 'events',
    name: 'Fashion Events',
    description: 'NYC fashion events and meetups',
    memberCount: 756,
    isPrivate: false,
    category: 'events',
    moderators: ['mod7'],
    onlineMembers: [
      { id: '11', username: 'EventHost', status: 'online', role: 'moderator' },
      { id: '12', username: 'PartyGoer', status: 'online', role: 'member' },
    ]
  }
];

export function ChatRoom() {
  const [selectedRoom, setSelectedRoom] = useState<string>('general');
  const [message, setMessage] = useState('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [isVoiceConnected, setIsVoiceConnected] = useState(false);
  const [isVideoConnected, setIsVideoConnected] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isVoiceChatDetailsModalOpen, setIsVoiceChatDetailsModalOpen] = useState(false);
  const [voiceChatDetailsStep, setVoiceChatDetailsStep] = useState(1);
  const [isVideoCallDetailsModalOpen, setIsVideoCallDetailsModalOpen] = useState(false);
  const [videoCallDetailsStep, setVideoCallDetailsStep] = useState(1);
  const [isDirectCallDetailsModalOpen, setIsDirectCallDetailsModalOpen] = useState(false);
  const [directCallDetailsStep, setDirectCallDetailsStep] = useState(1);
  const [isImageSharingDetailsModalOpen, setIsImageSharingDetailsModalOpen] = useState(false);
  const [imageSharingDetailsStep, setImageSharingDetailsStep] = useState(1);
  const [isEmojiDetailsModalOpen, setIsEmojiDetailsModalOpen] = useState(false);
  const [emojiDetailsStep, setEmojiDetailsStep] = useState(1);
  const [isGiftDetailsModalOpen, setIsGiftDetailsModalOpen] = useState(false);
  const [giftDetailsStep, setGiftDetailsStep] = useState(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  // Comprehensive Voice Chat Details Data
  const [voiceChatDetailsData] = useState({
    voiceChatOverview: {
      activeUsers: 47,
      totalRooms: 12,
      audioQuality: "Ultra HD",
      latency: "12ms",
      uptime: "99.8%",
      dailyMinutes: "24,847",
      peakConcurrent: 156,
      audioFeatures: "3D Spatial Audio"
    },
    voiceChatFeatures: [
      {
        id: "spatial-audio",
        name: "3D Spatial Audio Technology",
        category: "Advanced Audio Processing",
        description: "Revolutionary 3D spatial audio technology that creates immersive voice experiences with directional sound positioning",
        technicalSpecs: {
          sampleRate: "192kHz",
          bitDepth: "32-bit",
          latency: "12ms",
          quality: "Lossless"
        },
        features: [
          "Real-time 3D audio positioning for natural conversation flow",
          "Advanced noise cancellation powered by AI algorithms", 
          "Crystal-clear voice enhancement with professional studio quality",
          "Dynamic range compression for consistent volume levels"
        ],
        analytics: {
          qualityScore: 98,
          userSatisfaction: 96,
          adoptionRate: 94,
          performanceRating: 97
        }
      },
      {
        id: "ai-moderation",
        name: "AI-Powered Voice Moderation",
        category: "Smart Moderation System",
        description: "Advanced AI system that monitors voice conversations for community guidelines and provides real-time safety features",
        technicalSpecs: {
          responseTime: "100ms",
          accuracy: "97.4%",
          languages: "45 languages",
          processingPower: "Cloud-based AI"
        },
        features: [
          "Real-time voice analysis for inappropriate content detection",
          "Automatic language translation for global communication",
          "Smart volume leveling and echo cancellation technology",
          "Professional voice recording and playback capabilities"
        ],
        analytics: {
          qualityScore: 94,
          userSatisfaction: 92,
          adoptionRate: 87,
          performanceRating: 95
        }
      }
    ],
    technicalInfrastructure: {
      serverNetwork: {
        globalServers: "150+ worldwide locations",
        redundancy: "Triple redundancy with automatic failover",
        bandwidth: "100Gbps dedicated voice infrastructure", 
        uptime: "99.97% guaranteed service level agreement"
      },
      audioProcessing: {
        codecSupport: "Opus, AAC, MP3, FLAC support for maximum compatibility",
        compression: "Advanced lossless compression reducing bandwidth by 60%",
        enhancement: "AI-powered voice enhancement and background noise removal",
        monitoring: "Real-time audio quality monitoring and optimization"
      },
      securityFeatures: {
        encryption: "End-to-end AES-256 encryption for all voice communications",
        privacy: "Zero-knowledge architecture with no conversation storage",
        authentication: "Multi-factor authentication and verified user system",
        compliance: "GDPR and CCPA compliant with full data protection"
      }
    },
    professionalFeatures: {
      roomManagement: "Advanced room creation and moderation tools for community leaders",
      audioRecording: "Professional recording capabilities with export options",
      analytics: "Detailed voice chat analytics and engagement metrics",
      integration: "Seamless integration with fashion shows and live events",
      accessibility: "Full accessibility support with hearing assistance features"
    }
  });

  // Comprehensive Video Call Details Data
  const [videoCallDetailsData] = useState({
    videoCallOverview: {
      activeUsers: 23,
      totalRooms: 8,
      videoQuality: "4K Ultra HD",
      frameRate: "60fps",
      uptime: "99.9%",
      dailyMinutes: "18,742",
      peakConcurrent: 89,
      screenSharing: "Available"
    },
    videoCallFeatures: [
      {
        id: "hd-streaming",
        name: "4K Ultra HD Video Streaming",
        category: "Advanced Video Processing",
        description: "Professional-grade 4K Ultra HD video streaming with advanced compression and real-time optimization for fashion discussions",
        technicalSpecs: {
          resolution: "3840×2160",
          frameRate: "60fps",
          bitRate: "15Mbps",
          encoding: "H.265/HEVC"
        },
        features: [
          "Real-time 4K video streaming with crystal-clear fashion detail visibility",
          "Advanced background blur and virtual backgrounds for professional appearance",
          "Smart auto-framing that follows speaker movement during fashion presentations",
          "Professional lighting adjustment and color correction for optimal video quality"
        ],
        analytics: {
          qualityScore: 96,
          userSatisfaction: 94,
          adoptionRate: 91,
          performanceRating: 95
        }
      },
      {
        id: "ar-fashion-overlay",
        name: "AR Fashion Overlay System",
        category: "Augmented Reality Integration",
        description: "Revolutionary AR technology that overlays fashion information, styling tips, and product details directly onto video calls",
        technicalSpecs: {
          trackingAccuracy: "99.2%",
          renderingLatency: "16ms",
          supportedDevices: "iOS/Android",
          arFramework: "ARCore/ARKit"
        },
        features: [
          "Real-time outfit analysis and styling suggestions during video calls",
          "Virtual try-on capabilities allowing users to preview fashion items",
          "Product information overlay when discussing specific fashion pieces",
          "Interactive fashion mood boards and style sharing in video conversations"
        ],
        analytics: {
          qualityScore: 93,
          userSatisfaction: 89,
          adoptionRate: 76,
          performanceRating: 91
        }
      }
    ],
    technicalInfrastructure: {
      videoProcessing: {
        codecs: "H.265, H.264, VP9 support for maximum compatibility and quality",
        compression: "Advanced AI-powered compression reducing bandwidth by 50%",
        optimization: "Real-time quality adaptation based on network conditions",
        rendering: "Hardware-accelerated video processing with GPU optimization"
      },
      networkInfrastructure: {
        globalCDN: "200+ edge servers worldwide for optimal video delivery",
        bandwidth: "Adaptive bitrate streaming from 500kbps to 50Mbps",
        latency: "Ultra-low latency under 150ms globally",
        reliability: "99.9% uptime with automatic failover systems"
      },
      securityFeatures: {
        encryption: "End-to-end AES-256 encryption for all video communications",
        privacy: "No video recording or storage without explicit consent",
        authentication: "Verified user system with multi-factor authentication",
        moderation: "AI-powered content moderation for community safety"
      }
    },
    professionalFeatures: {
      screenSharing: "High-resolution screen sharing for fashion presentations and portfolio reviews",
      recording: "Professional video recording with cloud storage and export options",
      multiCamera: "Multi-camera support for comprehensive fashion showcase presentations",
      integration: "Seamless integration with fashion shows, virtual runways, and styling sessions",
      accessibility: "Full accessibility features including closed captions and sign language support"
    }
  });

  // Comprehensive Direct Call Details Data
  const [directCallDetailsData] = useState({
    directCallOverview: {
      activeUsers: 45,
      totalConnections: 156,
      callQuality: "Premium HD",
      avgCallDuration: "12m 34s",
      uptime: "99.98%",
      dailyMinutes: "28,945",
      peakConcurrent: 124,
      successRate: "99.7%"
    },
    directCallFeatures: [
      {
        id: "instant-connection",
        name: "Instant P2P Connection Technology",
        category: "Direct Communication System",
        description: "Revolutionary peer-to-peer connection system that establishes direct fashion consultation calls within 2 seconds",
        technicalSpecs: {
          connectionTime: "< 2 seconds",
          callQuality: "HD Voice & Video",
          encryption: "End-to-end AES-256",
          compatibility: "All devices"
        },
        features: [
          "Instant direct connection to fashion experts and stylists worldwide",
          "One-click calling system with automatic quality optimization",
          "Smart contact matching based on fashion preferences and expertise",
          "Emergency styling consultation with 24/7 availability"
        ],
        analytics: {
          qualityScore: 98,
          userSatisfaction: 96,
          adoptionRate: 88,
          performanceRating: 97
        }
      },
      {
        id: "fashion-expert-network",
        name: "Global Fashion Expert Network",
        category: "Professional Consultation System",
        description: "Connect directly with certified fashion experts, stylists, and industry professionals for personalized consultations",
        technicalSpecs: {
          expertNetwork: "2,847 professionals",
          responseTime: "< 30 seconds",
          availability: "24/7 global coverage",
          specializations: "127 fashion categories"
        },
        features: [
          "Direct access to verified fashion experts and celebrity stylists",
          "Specialized consultations for runway, red carpet, and everyday styling",
          "Real-time wardrobe analysis and personalized recommendations",
          "Professional portfolio reviews and career guidance sessions"
        ],
        analytics: {
          qualityScore: 94,
          userSatisfaction: 92,
          adoptionRate: 79,
          performanceRating: 95
        }
      }
    ],
    technicalInfrastructure: {
      connectionTechnology: {
        protocol: "WebRTC peer-to-peer with fallback to secure relay servers",
        quality: "Adaptive bitrate with automatic quality adjustment based on network",
        security: "Military-grade end-to-end encryption for all direct communications",
        reliability: "99.98% uptime with instant failover and redundant routing"
      },
      globalInfrastructure: {
        datacenters: "45+ global edge locations for optimal call routing and quality",
        bandwidth: "Unlimited bandwidth with priority routing for fashion professionals",
        latency: "Ultra-low latency under 100ms for real-time fashion consultations",
        scalability: "Auto-scaling infrastructure supporting 10,000+ concurrent calls"
      },
      privacyFeatures: {
        anonymity: "Optional anonymous calling for sensitive fashion consultations",
        recording: "Secure call recording with user consent and automatic deletion",
        verification: "Expert verification system with background checks and certifications",
        reporting: "Advanced reporting system for quality control and safety"
      }
    },
    professionalFeatures: {
      expertMatching: "AI-powered matching system connecting users with perfect fashion experts based on style, budget, and preferences",
      schedulingSystem: "Advanced scheduling with calendar integration and automatic reminders for fashion consultations",
      paymentIntegration: "Secure payment processing for professional consultations with transparent pricing and invoicing",
      portfolioSharing: "Real-time portfolio and mood board sharing during direct calls for visual fashion guidance",
      followUpTools: "Comprehensive follow-up system with styling notes, recommendations, and progress tracking"
    }
  });

  // Comprehensive Image Sharing Details Data
  const [imageSharingDetailsData] = useState({
    imageSharingOverview: {
      dailyUploads: 12847,
      totalStorage: "2.4TB",
      processingSpeed: "< 0.5s",
      avgFileSize: "2.8MB",
      supportedFormats: 15,
      compressionRate: "85%",
      securityScanning: "100%",
      userSatisfaction: "98.2%"
    },
    imageSharingFeatures: [
      {
        id: "instant-fashion-analysis",
        name: "Instant Fashion Image Analysis",
        category: "AI-Powered Visual Recognition",
        description: "Advanced computer vision technology that instantly analyzes fashion images to identify brands, styles, colors, and trends with 99.4% accuracy",
        technicalSpecs: {
          processingTime: "< 0.5 seconds",
          accuracy: "99.4%",
          supportedFormats: "JPEG, PNG, WebP, HEIC, RAW",
          maxFileSize: "50MB per image"
        },
        features: [
          "Instant brand identification from clothing labels and design patterns",
          "Color palette extraction and matching with fashion trend databases",
          "Style classification including vintage, modern, streetwear, luxury categories",
          "Real-time outfit composition analysis and styling suggestions"
        ],
        analytics: {
          qualityScore: 99,
          userSatisfaction: 97,
          adoptionRate: 94,
          performanceRating: 98
        }
      },
      {
        id: "smart-outfit-sharing",
        name: "Smart Outfit Sharing & Coordination",
        category: "Social Fashion Platform",
        description: "Intelligent outfit sharing system with automatic styling suggestions, mix-and-match recommendations, and social engagement features",
        technicalSpecs: {
          imageResolution: "Up to 8K resolution",
          processingFormats: "All major image formats",
          socialIntegration: "Instagram, TikTok, Pinterest",
          storageCapacity: "Unlimited cloud storage"
        },
        features: [
          "Smart outfit coordination with wardrobe analysis and suggestions",
          "Social sharing with automatic hashtag generation and trend tagging",
          "Virtual styling room with mix-and-match outfit combinations",
          "Community voting and rating system for outfit inspiration"
        ],
        analytics: {
          qualityScore: 96,
          userSatisfaction: 95,
          adoptionRate: 91,
          performanceRating: 97
        }
      }
    ],
    technicalInfrastructure: {
      imageProcessing: {
        aiVision: "Advanced computer vision with 99.4% fashion item recognition accuracy",
        cloudStorage: "Unlimited secure cloud storage with 99.99% uptime guarantee",
        compression: "Smart compression maintaining visual quality while reducing file size by 85%",
        security: "End-to-end encryption with automatic content moderation and privacy protection"
      },
      socialFeatures: {
        sharing: "Seamless integration with major social platforms and fashion communities",
        collaboration: "Real-time collaborative mood boards and outfit planning sessions",
        discovery: "AI-powered image discovery based on style preferences and fashion trends",
        engagement: "Advanced social features including likes, comments, shares, and outfit collections"
      },
      qualityAssurance: {
        moderation: "AI-powered content moderation ensuring appropriate fashion content only",
        enhancement: "Automatic image enhancement including lighting, color correction, and clarity",
        backup: "Multi-region backup system with instant recovery and version history",
        analytics: "Comprehensive analytics tracking engagement, trends, and user preferences"
      }
    },
    professionalFeatures: {
      portfolioManagement: "Professional portfolio creation tools for fashion influencers and stylists with comprehensive analytics",
      brandCollaboration: "Direct brand collaboration features enabling sponsored content and partnership opportunities",
      trendAnalysis: "Real-time fashion trend analysis from shared images with market insights and predictions",
      commerceIntegration: "Shopping integration allowing users to purchase items directly from shared outfit images",
      expertFeedback: "Professional stylist feedback system with verified fashion expert reviews and recommendations"
    }
  });

  // Comprehensive Emoji Details Data
  const [emojiDetailsData] = useState({
    emojiOverview: {
      totalEmojis: 4847,
      dailyUsage: 28954,
      uniqueReactions: 156,
      popularCategories: 12,
      customEmojis: 892,
      animatedEmojis: 234,
      fashionEmojis: 67,
      engagementIncrease: "142%"
    },
    emojiFeatures: [
      {
        id: "fashion-emoji-collection",
        name: "Fashion Emoji Collection",
        category: "Style & Fashion Expression",
        description: "Curated collection of fashion-specific emojis including designer brands, clothing items, accessories, and style expressions for authentic fashion communication",
        technicalSpecs: {
          totalFashionEmojis: "67 unique emojis",
          categories: "Clothing, Accessories, Brands, Style",
          resolution: "High-resolution vector graphics",
          compatibility: "All devices and platforms"
        },
        features: [
          "Designer brand logos and signature patterns for luxury fashion discussions",
          "Clothing category emojis including dresses, shoes, bags, and jewelry",
          "Style mood emojis for expressing fashion feelings and preferences",
          "Seasonal fashion emojis for trending styles and weather-appropriate looks"
        ],
        analytics: {
          qualityScore: 98,
          userSatisfaction: 96,
          adoptionRate: 89,
          performanceRating: 97
        }
      },
      {
        id: "ai-emoji-suggestions",
        name: "AI-Powered Emoji Suggestions",
        category: "Smart Communication Enhancement",
        description: "Intelligent emoji recommendation system that analyzes fashion conversations and suggests contextually relevant emojis for enhanced expression",
        technicalSpecs: {
          aiAccuracy: "94.6% contextual accuracy",
          responseTime: "< 0.2 seconds",
          languageSupport: "15 languages",
          learningModel: "Advanced NLP with fashion context"
        },
        features: [
          "Real-time emoji suggestions based on fashion conversation context",
          "Sentiment analysis for mood-appropriate emoji recommendations",
          "Trend-based emoji suggestions aligned with current fashion movements",
          "Personal style learning system adapting to individual emoji preferences"
        ],
        analytics: {
          qualityScore: 95,
          userSatisfaction: 93,
          adoptionRate: 87,
          performanceRating: 96
        }
      }
    ],
    technicalInfrastructure: {
      emojiSystem: {
        storage: "Cloud-based emoji library with instant synchronization across all devices",
        rendering: "High-performance emoji rendering with 60fps animations and smooth transitions",
        customization: "Full customization support including color variations and personal emoji creation",
        accessibility: "Screen reader compatibility with descriptive alt-text for all emoji expressions"
      },
      socialFeatures: {
        reactions: "Advanced reaction system supporting multiple emoji combinations and sequences",
        trending: "Real-time trending emoji analytics showing popular expressions in fashion community",
        collections: "Personal emoji collections and favorites with smart organization features",
        sharing: "Emoji sharing between users including custom fashion emoji creation and distribution"
      },
      performanceOptimization: {
        caching: "Smart emoji caching system reducing load times by 85% for frequently used expressions",
        compression: "Advanced emoji compression maintaining visual quality while minimizing bandwidth usage",
        loading: "Progressive emoji loading with priority system for most-used fashion expressions",
        analytics: "Comprehensive emoji usage analytics tracking engagement patterns and preferences"
      }
    },
    professionalFeatures: {
      brandEmojis: "Custom brand emoji creation service for fashion companies and influencers with professional design support",
      campaignIntegration: "Fashion campaign emoji sets with seasonal updates and trend-aligned expressions",
      analyticsInsights: "Professional emoji engagement analytics for fashion content creators and brands",
      communityManagement: "Advanced moderation tools for emoji usage in fashion communities with content guidelines",
      marketingTools: "Emoji marketing insights including engagement metrics and trending fashion expressions"
    }
  });

  // Comprehensive Gift Details Data
  const [giftDetailsData] = useState({
    giftOverview: {
      totalGifts: 3295,
      dailyGifting: 15642,
      uniqueRecipients: 892,
      giftCategories: 18,
      virtualGifts: 2847,
      premiumGifts: 448,
      fashionGifts: 156,
      totalValue: "$2.4M"
    },
    giftFeatures: [
      {
        id: "fashion-gift-collection",
        name: "Fashion Gift Collection",
        category: "Style & Luxury Gifting",
        description: "Curated collection of fashion-specific virtual gifts including designer items, luxury accessories, style vouchers, and exclusive fashion experiences for authentic community appreciation",
        technicalSpecs: {
          totalFashionGifts: "156 unique fashion gifts",
          categories: "Luxury, Accessories, Experiences, Vouchers",
          animations: "3D animated gift presentations",
          personalization: "Custom messages and wrapping options"
        },
        features: [
          "Designer virtual items including luxury bags, shoes, and jewelry for special recognition",
          "Fashion experience gifts like styling sessions, runway show tickets, and brand collaborations",
          "Personalized style vouchers and shopping credits for fashion platform purchases",
          "Limited edition seasonal gifts aligned with fashion weeks and trending styles"
        ],
        analytics: {
          qualityScore: 97,
          userSatisfaction: 94,
          adoptionRate: 88,
          performanceRating: 96
        }
      },
      {
        id: "ai-gift-recommendations",
        name: "AI-Powered Gift Suggestions",
        category: "Smart Gifting Enhancement",
        description: "Intelligent gift recommendation system that analyzes user preferences, fashion interests, and social interactions to suggest perfect gifts for community members",
        technicalSpecs: {
          aiAccuracy: "93.8% recommendation accuracy",
          responseTime: "< 0.3 seconds",
          personalization: "Individual style analysis",
          learningModel: "Advanced ML with fashion context"
        },
        features: [
          "Personalized gift suggestions based on recipient's fashion preferences and activity history",
          "Occasion-based gift recommendations for birthdays, achievements, and special fashion events",
          "Budget-smart gift options with value optimization and spending insights",
          "Group gifting coordination for collaborative community appreciation and special occasions"
        ],
        analytics: {
          qualityScore: 94,
          userSatisfaction: 91,
          adoptionRate: 85,
          performanceRating: 95
        }
      }
    ],
    technicalInfrastructure: {
      giftSystem: {
        delivery: "Instant gift delivery with animated presentations and notification systems across all devices",
        storage: "Secure gift inventory management with history tracking and redemption capabilities",
        personalization: "Advanced customization options including messages, wrapping, and presentation styles",
        integration: "Seamless integration with fashion platform rewards and loyalty programs"
      },
      socialFeatures: {
        sharing: "Public and private gifting options with community celebration and recognition features",
        collections: "Gift galleries and wishlists with collaborative gifting and group contributions",
        achievements: "Gifting milestones and badges with community leaderboards and recognition systems",
        events: "Special gifting events tied to fashion seasons, holidays, and platform celebrations"
      },
      economicSystem: {
        valueTracking: "Comprehensive gift value analytics with spending insights and impact measurements",
        marketplace: "Gift trading and exchange systems with authenticated luxury item verification",
        rewards: "Loyalty points and cashback systems integrated with fashion platform monetization",
        analytics: "Detailed gifting behavior analytics for personal insights and community trends"
      }
    },
    professionalFeatures: {
      brandPartnerships: "Custom brand gift partnerships enabling sponsored gifts and promotional campaigns with fashion companies",
      influencerPrograms: "Special gifting tools for fashion influencers including exclusive items and brand collaboration gifts",
      corporateGifting: "Business-to-community gifting solutions for brand engagement and customer appreciation programs",
      charityIntegration: "Charitable giving options converting virtual gifts to real-world fashion industry donations",
      premiumGifting: "Luxury tier gifting with exclusive designer collaborations and limited edition fashion experiences"
    }
  });

  const { data: messages, isLoading } = useQuery({
    queryKey: [`/api/chat-rooms/${selectedRoom}/messages`],
    select: (data) => data as ChatMessage[]
  });

  const sendMessageMutation = useMutation({
    mutationFn: (messageData: { roomId: string; message: string; replyTo?: string }) =>
      fetch(`/api/chat-rooms/${messageData.roomId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: messageData.message,
          replyTo: messageData.replyTo
        }),
      }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/chat-rooms/${selectedRoom}/messages`] });
      setMessage('');
      setReplyTo(null);
      scrollToBottom();
    },
  });

  const reactToMessageMutation = useMutation({
    mutationFn: ({ messageId, emoji }: { messageId: string; emoji: string }) =>
      fetch(`/api/chat-rooms/${selectedRoom}/messages/${messageId}/react`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emoji }),
      }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/chat-rooms/${selectedRoom}/messages`] });
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      sendMessageMutation.mutate({
        roomId: selectedRoom,
        message: message.trim(),
        replyTo: replyTo || undefined
      });
    }
  };

  const handleReaction = (messageId: string, emoji: string) => {
    reactToMessageMutation.mutate({ messageId, emoji });
  };

  const currentRoom = CHAT_ROOMS.find(room => room.id === selectedRoom);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'general': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'styling': return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'brands': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'marketplace': return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'events': return 'bg-red-500/20 text-red-300 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'busy': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const filteredRooms = CHAT_ROOMS.filter(room => 
    room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    room.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full h-screen flex flex-col bg-black text-white">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between p-8 border-b border-white/10 bg-gradient-to-r from-gray-900/50 to-black">
        <div>
          <h1 className="text-5xl font-light tracking-wide text-white mb-2">Ultra Fashion Community</h1>
          <p className="text-gray-400 text-xl">Connect with fashion enthusiasts worldwide</p>
          <div className="flex items-center space-x-6 mt-3">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-gray-300">2,847 members online</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-green-400" />
              <span className="text-gray-300">+124 today</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="lg"
              onClick={() => setIsVoiceConnected(!isVoiceConnected)}
              className={isVoiceConnected ? "bg-green-600 text-white hover:bg-green-700 border border-green-600" : "border border-white/20 text-white hover:bg-gray-800 hover:text-white"}
            >
              {isVoiceConnected ? <Mic className="h-5 w-5 mr-2" /> : <MicOff className="h-5 w-5 mr-2" />}
              Voice Chat
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsVoiceChatDetailsModalOpen(true);
                setVoiceChatDetailsStep(1);
              }}
              className="border border-white/20 text-white hover:bg-gray-800 hover:text-white"
            >
              <Eye className="h-4 w-4 mr-1" />
              Details
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="lg"
              onClick={() => setIsVideoConnected(!isVideoConnected)}
              className={isVideoConnected ? "bg-green-600 text-white hover:bg-green-700 border border-green-600" : "border border-white/20 text-white hover:bg-gray-800 hover:text-white"}
            >
              {isVideoConnected ? <Video className="h-5 w-5 mr-2" /> : <VideoOff className="h-5 w-5 mr-2" />}
              Video Call
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsVideoCallDetailsModalOpen(true);
                setVideoCallDetailsStep(1);
              }}
              className="border border-white/20 text-white hover:bg-gray-800 hover:text-white"
            >
              <Eye className="h-4 w-4 mr-1" />
              Details
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="lg"
              className="border border-white/20 text-white hover:bg-gray-800 hover:text-white"
            >
              <Phone className="h-5 w-5 mr-2" />
              Direct Call
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsDirectCallDetailsModalOpen(true);
                setDirectCallDetailsStep(1);
              }}
              className="border border-white/20 text-white hover:bg-gray-800 hover:text-white"
            >
              <Eye className="h-4 w-4 mr-1" />
              Details
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Enhanced Room List */}
        <div className="w-96 bg-gray-900/50 border-r border-white/10 flex flex-col">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-2xl font-medium flex items-center text-white mb-4">
              <Hash className="h-7 w-7 mr-3" />
              Fashion Rooms
            </h2>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search rooms..."
                className="pl-10 bg-gray-800/50 border-white/10 text-white placeholder:text-gray-400"
              />
            </div>
            <p className="text-gray-400">Join conversations about style, trends, and fashion</p>
          </div>
          
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {filteredRooms.map((room) => (
                <div
                  key={room.id}
                  className={`p-5 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                    selectedRoom === room.id 
                      ? 'bg-black border-2 border-white text-white shadow-2xl' 
                      : 'bg-gray-800/50 hover:bg-gray-700/50 text-white border border-white/10'
                  }`}
                  onClick={() => setSelectedRoom(room.id)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-lg">{room.name}</h4>
                    <Badge 
                      variant="outline" 
                      className={selectedRoom === room.id ? "border-white text-white" : getCategoryColor(room.category)}
                    >
                      {room.category}
                    </Badge>
                  </div>
                  <p className={`text-sm mb-4 ${selectedRoom === room.id ? 'text-gray-300' : 'text-gray-400'}`}>
                    {room.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium ${selectedRoom === room.id ? 'text-gray-200' : 'text-gray-300'}`}>
                      {room.memberCount.toLocaleString()} members
                    </span>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span className={`text-sm font-medium ${selectedRoom === room.id ? 'text-gray-200' : 'text-gray-300'}`}>
                        {room.onlineMembers.length} online
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Enhanced Main Chat Area */}
        <div className="flex-1 bg-gray-900/30 flex flex-col">
          <div className="p-6 border-b border-white/10 bg-gradient-to-r from-black to-gray-900/50">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-medium flex items-center text-white">
                  <Hash className="h-6 w-6 mr-3" />
                  {currentRoom?.name}
                  {currentRoom?.isPrivate && <Crown className="h-5 w-5 ml-2 text-yellow-500" />}
                </h3>
                <p className="text-gray-400 text-lg mt-1">{currentRoom?.description}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <Badge variant="outline" className="border-white/20 text-white">
                    <Users className="h-4 w-4 mr-2" />
                    {currentRoom?.memberCount.toLocaleString()} members
                  </Badge>
                  <Badge variant="outline" className="border-white/20 text-white">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    {messages?.length || 0} messages
                  </Badge>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="ghost" size="lg" className="border border-white/20 text-white hover:bg-gray-800 hover:text-white">
                  <Star className="h-5 w-5 mr-2" />
                  Favorite
                </Button>
                <Button variant="ghost" size="lg" className="border border-white/20 text-white hover:bg-gray-800 hover:text-white">
                  <Settings className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Enhanced Messages Area */}
          <div className="flex-1 flex">
            <div className="flex-1 flex flex-col">
              <ScrollArea className="flex-1 p-6">
                {isLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center space-y-4">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
                      <p className="text-gray-400 text-lg">Loading messages...</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {messages?.map((msg) => (
                      <div key={msg.id} className="group relative">
                        {msg.replyTo && (
                          <div className="ml-16 mb-2 text-sm text-gray-500 border-l-2 border-purple-500/50 pl-4">
                            <Reply className="h-3 w-3 inline mr-1" />
                            Replying to message
                          </div>
                        )}
                        
                        <div className="flex items-start space-x-4">
                          <Avatar className="w-12 h-12 border-2 border-white/10">
                            <AvatarImage src={msg.avatar} />
                            <AvatarFallback className="bg-black text-white border border-white/20">
                              {msg.username[0]}
                            </AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-3 mb-2">
                              <span className="font-semibold text-white text-lg">{msg.username}</span>
                              <span className="text-sm text-gray-400">
                                {new Date(msg.timestamp).toLocaleTimeString()}
                              </span>
                              {msg.isPinned && <Pin className="h-4 w-4 text-yellow-500" />}
                            </div>
                            
                            <p className="text-gray-300 text-base leading-relaxed break-words mb-3">{msg.message}</p>
                            
                            {msg.reactions && msg.reactions.length > 0 && (
                              <div className="flex items-center space-x-2 mb-2">
                                {msg.reactions.map((reaction, index) => (
                                  <Button
                                    key={index}
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 text-sm px-3 border border-white/20 text-white hover:bg-gray-800 hover:text-white"
                                    onClick={() => handleReaction(msg.id, reaction.emoji)}
                                  >
                                    {reaction.emoji} {reaction.count}
                                  </Button>
                                ))}
                              </div>
                            )}
                          </div>
                          
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="flex items-center space-x-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-white hover:bg-gray-800 hover:text-white"
                                onClick={() => handleReaction(msg.id, '❤️')}
                              >
                                <Heart className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-white hover:bg-gray-800 hover:text-white"
                                onClick={() => setReplyTo(msg.id)}
                              >
                                <Reply className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-white hover:bg-gray-800 hover:text-white">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                )}
              </ScrollArea>

              {/* Enhanced Message Input */}
              <div className="border-t border-white/10 p-6 bg-gradient-to-r from-black to-gray-900/50">
                {replyTo && (
                  <div className="mb-4 p-3 bg-gray-800/50 rounded-lg text-sm flex items-center justify-between">
                    <span className="text-gray-300">Replying to message</span>
                    <Button variant="ghost" size="sm" onClick={() => setReplyTo(null)} className="text-white">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                )}
                
                <form onSubmit={handleSendMessage} className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Button type="button" variant="ghost" size="lg" className="text-white hover:bg-gray-800 hover:text-white">
                      <Image className="h-5 w-5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setIsImageSharingDetailsModalOpen(true);
                        setImageSharingDetailsStep(1);
                      }}
                      className="text-white hover:bg-gray-800 hover:text-white text-xs px-2"
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      Details
                    </Button>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button type="button" variant="ghost" size="lg" className="text-white hover:bg-gray-800 hover:text-white">
                      <Smile className="h-5 w-5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setIsEmojiDetailsModalOpen(true);
                        setEmojiDetailsStep(1);
                      }}
                      className="text-white hover:bg-gray-800 hover:text-white text-xs px-2"
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      Details
                    </Button>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button type="button" variant="ghost" size="lg" className="text-white hover:bg-gray-800 hover:text-white">
                      <Gift className="h-5 w-5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setIsGiftDetailsModalOpen(true);
                        setGiftDetailsStep(1);
                      }}
                      className="text-white hover:bg-gray-800 hover:text-white text-xs px-2"
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      Details
                    </Button>
                  </div>
                  <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={`Message #${currentRoom?.name.toLowerCase()}`}
                    className="flex-1 h-12 text-lg bg-gray-800/50 border-white/10 text-white placeholder:text-gray-400"
                  />
                  <Button 
                    type="submit" 
                    disabled={!message.trim() || sendMessageMutation.isPending}
                    size="lg"
                    className="bg-white text-black hover:bg-gray-200 px-8"
                  >
                    <Send className="h-5 w-5 mr-2" />
                    Send
                  </Button>
                </form>
              </div>
            </div>

            {/* Enhanced Online Members Panel */}
            <div className="w-80 bg-gray-900/50 border-l border-white/10 flex flex-col">
              <div className="p-6 border-b border-white/10">
                <h3 className="text-xl font-medium text-white mb-2">Online Members</h3>
                <p className="text-gray-400">
                  {currentRoom?.onlineMembers.length} of {currentRoom?.memberCount.toLocaleString()} members
                </p>
              </div>
              
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-3">
                  {currentRoom?.onlineMembers.map((member) => (
                    <div key={member.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800/50 transition-colors">
                      <div className="relative">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback className="bg-black text-white border border-white/20">
                            {member.username[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusColor(member.status)} rounded-full border-2 border-black`}></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <span className="text-white font-medium truncate">{member.username}</span>
                          {member.role === 'moderator' && <Crown className="h-4 w-4 text-yellow-500" />}
                          {member.role === 'admin' && <Zap className="h-4 w-4 text-purple-500" />}
                        </div>
                        <span className="text-sm text-gray-400 capitalize">{member.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </div>
        </div>
      </div>

      {/* Comprehensive Voice Chat Details Modal */}
      <Dialog open={isVoiceChatDetailsModalOpen} onOpenChange={setIsVoiceChatDetailsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center text-black">
              <Volume2 className="w-6 h-6 mr-3 text-black" />
              Voice Chat Technology Details
              <Badge className="ml-3 bg-black text-white">{voiceChatDetailsStep} of 4</Badge>
            </DialogTitle>
          </DialogHeader>

          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    voiceChatDetailsStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {voiceChatDetailsStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && <div className={`w-12 h-1 ${voiceChatDetailsStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              Step {voiceChatDetailsStep}: {
                voiceChatDetailsStep === 1 ? 'Audio Technology' :
                voiceChatDetailsStep === 2 ? 'AI Features' :
                voiceChatDetailsStep === 3 ? 'Infrastructure' : 'Professional Tools'
              }
            </div>
          </div>

          {/* Step 1: Audio Technology Overview */}
          {voiceChatDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Headphones className="w-5 h-5 mr-2" />
                  Advanced Audio Technology
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Active Users</span>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1 text-green-500" />
                          <span className="font-bold text-green-600">{voiceChatDetailsData.voiceChatOverview.activeUsers}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">Currently in voice channels</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Audio Quality</span>
                        <span className="font-bold text-blue-600">{voiceChatDetailsData.voiceChatOverview.audioQuality}</span>
                      </div>
                      <div className="text-xs text-gray-500">Professional studio quality</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Latency</span>
                        <span className="font-bold text-green-600">{voiceChatDetailsData.voiceChatOverview.latency}</span>
                      </div>
                      <div className="text-xs text-gray-500">Ultra-low latency connection</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Daily Minutes</span>
                        <span className="font-bold text-purple-600">{voiceChatDetailsData.voiceChatOverview.dailyMinutes}</span>
                      </div>
                      <div className="text-xs text-gray-500">Voice chat usage today</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Uptime</span>
                        <span className="font-bold text-green-600">{voiceChatDetailsData.voiceChatOverview.uptime}</span>
                      </div>
                      <div className="text-xs text-gray-500">Service reliability</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Peak Concurrent</span>
                        <span className="font-bold text-orange-600">{voiceChatDetailsData.voiceChatOverview.peakConcurrent}</span>
                      </div>
                      <div className="text-xs text-gray-500">Maximum users today</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
                    {voiceChatDetailsData.voiceChatFeatures[0].name}
                  </h4>
                  <p className="text-gray-700 mb-3">{voiceChatDetailsData.voiceChatFeatures[0].description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-3 border">
                      <div className="text-xs text-gray-500 mb-1">Sample Rate</div>
                      <div className="font-bold text-blue-600">{voiceChatDetailsData.voiceChatFeatures[0].technicalSpecs.sampleRate}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border">
                      <div className="text-xs text-gray-500 mb-1">Quality</div>
                      <div className="font-bold text-green-600">{voiceChatDetailsData.voiceChatFeatures[0].technicalSpecs.quality}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {voiceChatDetailsData.voiceChatFeatures[0].features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setIsVoiceChatDetailsModalOpen(false)}>
                  Close
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setVoiceChatDetailsStep(2)}
                >
                  Next: AI Features
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: AI Features */}
          {voiceChatDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Brain className="w-5 h-5 mr-2" />
                  AI-Powered Voice Features
                </h3>
                
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200 mb-6">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Target className="w-4 h-4 mr-2 text-green-500" />
                    {voiceChatDetailsData.voiceChatFeatures[1].name}
                  </h4>
                  <p className="text-gray-700 mb-4">{voiceChatDetailsData.voiceChatFeatures[1].description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">Response Time</div>
                      <div className="font-bold text-green-600">{voiceChatDetailsData.voiceChatFeatures[1].technicalSpecs.responseTime}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">Accuracy</div>
                      <div className="font-bold text-blue-600">{voiceChatDetailsData.voiceChatFeatures[1].technicalSpecs.accuracy}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">Languages</div>
                      <div className="font-bold text-purple-600">{voiceChatDetailsData.voiceChatFeatures[1].technicalSpecs.languages}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">Processing</div>
                      <div className="font-bold text-orange-600">{voiceChatDetailsData.voiceChatFeatures[1].technicalSpecs.processingPower}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {voiceChatDetailsData.voiceChatFeatures[1].features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-4 border">
                    <h5 className="font-semibold text-black mb-3 flex items-center">
                      <Radio className="w-4 h-4 mr-2 text-blue-500" />
                      3D Spatial Audio Analytics
                    </h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Quality Score</span>
                        <span className="font-bold text-green-600">{voiceChatDetailsData.voiceChatFeatures[0].analytics.qualityScore}%</span>
                      </div>
                      <Progress value={voiceChatDetailsData.voiceChatFeatures[0].analytics.qualityScore} className="h-2" />
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">User Satisfaction</span>
                        <span className="font-bold text-blue-600">{voiceChatDetailsData.voiceChatFeatures[0].analytics.userSatisfaction}%</span>
                      </div>
                      <Progress value={voiceChatDetailsData.voiceChatFeatures[0].analytics.userSatisfaction} className="h-2" />
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 border">
                    <h5 className="font-semibold text-black mb-3 flex items-center">
                      <Signal className="w-4 h-4 mr-2 text-purple-500" />
                      AI Moderation Analytics
                    </h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Adoption Rate</span>
                        <span className="font-bold text-purple-600">{voiceChatDetailsData.voiceChatFeatures[1].analytics.adoptionRate}%</span>
                      </div>
                      <Progress value={voiceChatDetailsData.voiceChatFeatures[1].analytics.adoptionRate} className="h-2" />
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Performance</span>
                        <span className="font-bold text-green-600">{voiceChatDetailsData.voiceChatFeatures[1].analytics.performanceRating}%</span>
                      </div>
                      <Progress value={voiceChatDetailsData.voiceChatFeatures[1].analytics.performanceRating} className="h-2" />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setVoiceChatDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setVoiceChatDetailsStep(3)}
                >
                  Next: Infrastructure
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {voiceChatDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Globe className="w-5 h-5 mr-2" />
                  Technical Infrastructure
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                      Global Server Network
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{voiceChatDetailsData.technicalInfrastructure.serverNetwork.globalServers}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{voiceChatDetailsData.technicalInfrastructure.serverNetwork.redundancy}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{voiceChatDetailsData.technicalInfrastructure.serverNetwork.bandwidth}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{voiceChatDetailsData.technicalInfrastructure.serverNetwork.uptime}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Volume2 className="w-4 h-4 mr-2 text-purple-500" />
                      Audio Processing Engine
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{voiceChatDetailsData.technicalInfrastructure.audioProcessing.codecSupport}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{voiceChatDetailsData.technicalInfrastructure.audioProcessing.compression}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{voiceChatDetailsData.technicalInfrastructure.audioProcessing.enhancement}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{voiceChatDetailsData.technicalInfrastructure.audioProcessing.monitoring}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-2 text-green-500" />
                      Security Features
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{voiceChatDetailsData.technicalInfrastructure.securityFeatures.encryption}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{voiceChatDetailsData.technicalInfrastructure.securityFeatures.privacy}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{voiceChatDetailsData.technicalInfrastructure.securityFeatures.authentication}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{voiceChatDetailsData.technicalInfrastructure.securityFeatures.compliance}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setVoiceChatDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setVoiceChatDetailsStep(4)}
                >
                  Next: Professional Tools
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Professional Features */}
          {voiceChatDetailsStep === 4 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Award className="w-5 h-5 mr-2" />
                  Professional Voice Chat Tools
                </h3>
                
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-500" />
                    Advanced Professional Features
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Settings className="w-4 h-4 mr-2 text-blue-500" />
                          Room Management
                        </h5>
                        <p className="text-sm text-gray-700">{voiceChatDetailsData.professionalFeatures.roomManagement}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Mic className="w-4 h-4 mr-2 text-red-500" />
                          Audio Recording
                        </h5>
                        <p className="text-sm text-gray-700">{voiceChatDetailsData.professionalFeatures.audioRecording}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
                          Voice Analytics
                        </h5>
                        <p className="text-sm text-gray-700">{voiceChatDetailsData.professionalFeatures.analytics}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Zap className="w-4 h-4 mr-2 text-green-500" />
                          Event Integration
                        </h5>
                        <p className="text-sm text-gray-700">{voiceChatDetailsData.professionalFeatures.integration}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Heart className="w-4 h-4 mr-2 text-pink-500" />
                          Accessibility
                        </h5>
                        <p className="text-sm text-gray-700">{voiceChatDetailsData.professionalFeatures.accessibility}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Crown className="w-4 h-4 mr-2 text-yellow-500" />
                          Premium Support
                        </h5>
                        <p className="text-sm text-gray-700">24/7 dedicated support for voice chat technical issues and feature requests</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Experience Premium Voice Chat?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Join the most advanced fashion community voice chat platform with professional-grade audio technology, 
                    AI-powered features, and comprehensive moderation tools.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-green-600 text-white">
                        Ultra HD Audio
                      </Badge>
                      <Badge className="bg-blue-600 text-white">
                        AI-Powered
                      </Badge>
                      <Badge className="bg-purple-600 text-white">
                        Professional Tools
                      </Badge>
                    </div>
                    <Button 
                      className="bg-white text-black hover:bg-gray-100"
                      onClick={() => {
                        setIsVoiceConnected(true);
                        setIsVoiceChatDetailsModalOpen(false);
                      }}
                    >
                      <Volume2 className="w-4 h-4 mr-2" />
                      Start Voice Chat
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setVoiceChatDetailsStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setIsVoiceChatDetailsModalOpen(false)}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Comprehensive Video Call Details Modal */}
      <Dialog open={isVideoCallDetailsModalOpen} onOpenChange={setIsVideoCallDetailsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center text-black">
              <Video className="w-6 h-6 mr-3 text-black" />
              Video Call Technology Details
              <Badge className="ml-3 bg-black text-white">{videoCallDetailsStep} of 4</Badge>
            </DialogTitle>
          </DialogHeader>

          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    videoCallDetailsStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {videoCallDetailsStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && <div className={`w-12 h-1 ${videoCallDetailsStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              Step {videoCallDetailsStep}: {
                videoCallDetailsStep === 1 ? 'Video Technology' :
                videoCallDetailsStep === 2 ? 'AR Features' :
                videoCallDetailsStep === 3 ? 'Infrastructure' : 'Professional Tools'
              }
            </div>
          </div>

          {/* Step 1: Video Technology Overview */}
          {videoCallDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Video className="w-5 h-5 mr-2" />
                  4K Ultra HD Video Technology
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Active Users</span>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1 text-green-500" />
                          <span className="font-bold text-green-600">{videoCallDetailsData.videoCallOverview.activeUsers}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">Currently in video calls</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Video Quality</span>
                        <span className="font-bold text-blue-600">{videoCallDetailsData.videoCallOverview.videoQuality}</span>
                      </div>
                      <div className="text-xs text-gray-500">Professional fashion showcase quality</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Frame Rate</span>
                        <span className="font-bold text-green-600">{videoCallDetailsData.videoCallOverview.frameRate}</span>
                      </div>
                      <div className="text-xs text-gray-500">Smooth motion capture</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Daily Minutes</span>
                        <span className="font-bold text-purple-600">{videoCallDetailsData.videoCallOverview.dailyMinutes}</span>
                      </div>
                      <div className="text-xs text-gray-500">Video call usage today</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Uptime</span>
                        <span className="font-bold text-green-600">{videoCallDetailsData.videoCallOverview.uptime}</span>
                      </div>
                      <div className="text-xs text-gray-500">Service reliability</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Peak Concurrent</span>
                        <span className="font-bold text-orange-600">{videoCallDetailsData.videoCallOverview.peakConcurrent}</span>
                      </div>
                      <div className="text-xs text-gray-500">Maximum users today</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
                    {videoCallDetailsData.videoCallFeatures[0].name}
                  </h4>
                  <p className="text-gray-700 mb-3">{videoCallDetailsData.videoCallFeatures[0].description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-3 border">
                      <div className="text-xs text-gray-500 mb-1">Resolution</div>
                      <div className="font-bold text-blue-600">{videoCallDetailsData.videoCallFeatures[0].technicalSpecs.resolution}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border">
                      <div className="text-xs text-gray-500 mb-1">Frame Rate</div>
                      <div className="font-bold text-green-600">{videoCallDetailsData.videoCallFeatures[0].technicalSpecs.frameRate}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {videoCallDetailsData.videoCallFeatures[0].features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setIsVideoCallDetailsModalOpen(false)}>
                  Close
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setVideoCallDetailsStep(2)}
                >
                  Next: AR Features
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: AR Features */}
          {videoCallDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Sparkles className="w-5 h-5 mr-2" />
                  AR Fashion Overlay System
                </h3>
                
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200 mb-6">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Target className="w-4 h-4 mr-2 text-green-500" />
                    {videoCallDetailsData.videoCallFeatures[1].name}
                  </h4>
                  <p className="text-gray-700 mb-4">{videoCallDetailsData.videoCallFeatures[1].description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">Tracking Accuracy</div>
                      <div className="font-bold text-green-600">{videoCallDetailsData.videoCallFeatures[1].technicalSpecs.trackingAccuracy}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">Render Latency</div>
                      <div className="font-bold text-blue-600">{videoCallDetailsData.videoCallFeatures[1].technicalSpecs.renderingLatency}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">Device Support</div>
                      <div className="font-bold text-purple-600">{videoCallDetailsData.videoCallFeatures[1].technicalSpecs.supportedDevices}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">AR Framework</div>
                      <div className="font-bold text-orange-600">{videoCallDetailsData.videoCallFeatures[1].technicalSpecs.arFramework}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {videoCallDetailsData.videoCallFeatures[1].features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-4 border">
                    <h5 className="font-semibold text-black mb-3 flex items-center">
                      <Video className="w-4 h-4 mr-2 text-blue-500" />
                      4K HD Streaming Analytics
                    </h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Quality Score</span>
                        <span className="font-bold text-green-600">{videoCallDetailsData.videoCallFeatures[0].analytics.qualityScore}%</span>
                      </div>
                      <Progress value={videoCallDetailsData.videoCallFeatures[0].analytics.qualityScore} className="h-2" />
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">User Satisfaction</span>
                        <span className="font-bold text-blue-600">{videoCallDetailsData.videoCallFeatures[0].analytics.userSatisfaction}%</span>
                      </div>
                      <Progress value={videoCallDetailsData.videoCallFeatures[0].analytics.userSatisfaction} className="h-2" />
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 border">
                    <h5 className="font-semibold text-black mb-3 flex items-center">
                      <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
                      AR Fashion Analytics
                    </h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Adoption Rate</span>
                        <span className="font-bold text-purple-600">{videoCallDetailsData.videoCallFeatures[1].analytics.adoptionRate}%</span>
                      </div>
                      <Progress value={videoCallDetailsData.videoCallFeatures[1].analytics.adoptionRate} className="h-2" />
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Performance</span>
                        <span className="font-bold text-green-600">{videoCallDetailsData.videoCallFeatures[1].analytics.performanceRating}%</span>
                      </div>
                      <Progress value={videoCallDetailsData.videoCallFeatures[1].analytics.performanceRating} className="h-2" />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setVideoCallDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setVideoCallDetailsStep(3)}
                >
                  Next: Infrastructure
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {videoCallDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Globe className="w-5 h-5 mr-2" />
                  Video Infrastructure & Security
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Video className="w-4 h-4 mr-2 text-blue-500" />
                      Video Processing Engine
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{videoCallDetailsData.technicalInfrastructure.videoProcessing.codecs}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{videoCallDetailsData.technicalInfrastructure.videoProcessing.compression}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{videoCallDetailsData.technicalInfrastructure.videoProcessing.optimization}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{videoCallDetailsData.technicalInfrastructure.videoProcessing.rendering}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Globe className="w-4 h-4 mr-2 text-purple-500" />
                      Global Network Infrastructure
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{videoCallDetailsData.technicalInfrastructure.networkInfrastructure.globalCDN}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{videoCallDetailsData.technicalInfrastructure.networkInfrastructure.bandwidth}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{videoCallDetailsData.technicalInfrastructure.networkInfrastructure.latency}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{videoCallDetailsData.technicalInfrastructure.networkInfrastructure.reliability}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-2 text-green-500" />
                      Security & Privacy Features
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{videoCallDetailsData.technicalInfrastructure.securityFeatures.encryption}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{videoCallDetailsData.technicalInfrastructure.securityFeatures.privacy}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{videoCallDetailsData.technicalInfrastructure.securityFeatures.authentication}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{videoCallDetailsData.technicalInfrastructure.securityFeatures.moderation}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setVideoCallDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setVideoCallDetailsStep(4)}
                >
                  Next: Professional Tools
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Professional Features */}
          {videoCallDetailsStep === 4 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Award className="w-5 h-5 mr-2" />
                  Professional Video Call Tools
                </h3>
                
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-500" />
                    Advanced Professional Features
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Video className="w-4 h-4 mr-2 text-blue-500" />
                          Screen Sharing
                        </h5>
                        <p className="text-sm text-gray-700">{videoCallDetailsData.professionalFeatures.screenSharing}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Settings className="w-4 h-4 mr-2 text-red-500" />
                          Video Recording
                        </h5>
                        <p className="text-sm text-gray-700">{videoCallDetailsData.professionalFeatures.recording}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Eye className="w-4 h-4 mr-2 text-purple-500" />
                          Multi-Camera Support
                        </h5>
                        <p className="text-sm text-gray-700">{videoCallDetailsData.professionalFeatures.multiCamera}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Zap className="w-4 h-4 mr-2 text-green-500" />
                          Fashion Integration
                        </h5>
                        <p className="text-sm text-gray-700">{videoCallDetailsData.professionalFeatures.integration}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Heart className="w-4 h-4 mr-2 text-pink-500" />
                          Accessibility
                        </h5>
                        <p className="text-sm text-gray-700">{videoCallDetailsData.professionalFeatures.accessibility}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Crown className="w-4 h-4 mr-2 text-yellow-500" />
                          Premium Support
                        </h5>
                        <p className="text-sm text-gray-700">24/7 dedicated support for video call technical issues and AR fashion features</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Experience 4K Fashion Video Calls?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Join the most advanced fashion community video platform with 4K Ultra HD streaming, AR fashion overlays, 
                    professional recording capabilities, and comprehensive fashion integration tools.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-green-600 text-white">
                        4K Ultra HD
                      </Badge>
                      <Badge className="bg-blue-600 text-white">
                        AR Fashion
                      </Badge>
                      <Badge className="bg-purple-600 text-white">
                        Professional Tools
                      </Badge>
                    </div>
                    <Button 
                      className="bg-white text-black hover:bg-gray-100"
                      onClick={() => {
                        setIsVideoConnected(true);
                        setIsVideoCallDetailsModalOpen(false);
                      }}
                    >
                      <Video className="w-4 h-4 mr-2" />
                      Start Video Call
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setVideoCallDetailsStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setIsVideoCallDetailsModalOpen(false)}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Comprehensive Direct Call Details Modal */}
      <Dialog open={isDirectCallDetailsModalOpen} onOpenChange={setIsDirectCallDetailsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center text-black">
              <Phone className="w-6 h-6 mr-3 text-black" />
              Direct Call Technology Details
              <Badge className="ml-3 bg-black text-white">{directCallDetailsStep} of 4</Badge>
            </DialogTitle>
          </DialogHeader>

          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    directCallDetailsStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {directCallDetailsStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && <div className={`w-12 h-1 ${directCallDetailsStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              Step {directCallDetailsStep}: {
                directCallDetailsStep === 1 ? 'P2P Connection' :
                directCallDetailsStep === 2 ? 'Expert Network' :
                directCallDetailsStep === 3 ? 'Infrastructure' : 'Professional Tools'
              }
            </div>
          </div>

          {/* Step 1: P2P Connection Technology */}
          {directCallDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Phone className="w-5 h-5 mr-2" />
                  Instant P2P Connection Technology
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Active Users</span>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1 text-green-500" />
                          <span className="font-bold text-green-600">{directCallDetailsData.directCallOverview.activeUsers}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">Currently available for direct calls</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Call Quality</span>
                        <span className="font-bold text-blue-600">{directCallDetailsData.directCallOverview.callQuality}</span>
                      </div>
                      <div className="text-xs text-gray-500">Professional fashion consultation quality</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Avg Call Duration</span>
                        <span className="font-bold text-green-600">{directCallDetailsData.directCallOverview.avgCallDuration}</span>
                      </div>
                      <div className="text-xs text-gray-500">Average consultation time</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Daily Minutes</span>
                        <span className="font-bold text-purple-600">{directCallDetailsData.directCallOverview.dailyMinutes}</span>
                      </div>
                      <div className="text-xs text-gray-500">Direct call usage today</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Success Rate</span>
                        <span className="font-bold text-green-600">{directCallDetailsData.directCallOverview.successRate}</span>
                      </div>
                      <div className="text-xs text-gray-500">Connection success rate</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Peak Concurrent</span>
                        <span className="font-bold text-orange-600">{directCallDetailsData.directCallOverview.peakConcurrent}</span>
                      </div>
                      <div className="text-xs text-gray-500">Maximum calls today</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
                    {directCallDetailsData.directCallFeatures[0].name}
                  </h4>
                  <p className="text-gray-700 mb-3">{directCallDetailsData.directCallFeatures[0].description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-3 border">
                      <div className="text-xs text-gray-500 mb-1">Connection Time</div>
                      <div className="font-bold text-blue-600">{directCallDetailsData.directCallFeatures[0].technicalSpecs.connectionTime}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border">
                      <div className="text-xs text-gray-500 mb-1">Call Quality</div>
                      <div className="font-bold text-green-600">{directCallDetailsData.directCallFeatures[0].technicalSpecs.callQuality}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {directCallDetailsData.directCallFeatures[0].features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setIsDirectCallDetailsModalOpen(false)}>
                  Close
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setDirectCallDetailsStep(2)}
                >
                  Next: Expert Network
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Expert Network */}
          {directCallDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Star className="w-5 h-5 mr-2" />
                  Global Fashion Expert Network
                </h3>
                
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200 mb-6">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Target className="w-4 h-4 mr-2 text-green-500" />
                    {directCallDetailsData.directCallFeatures[1].name}
                  </h4>
                  <p className="text-gray-700 mb-4">{directCallDetailsData.directCallFeatures[1].description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">Expert Network</div>
                      <div className="font-bold text-green-600">{directCallDetailsData.directCallFeatures[1].technicalSpecs.expertNetwork}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">Response Time</div>
                      <div className="font-bold text-blue-600">{directCallDetailsData.directCallFeatures[1].technicalSpecs.responseTime}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">Availability</div>
                      <div className="font-bold text-purple-600">{directCallDetailsData.directCallFeatures[1].technicalSpecs.availability}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">Specializations</div>
                      <div className="font-bold text-orange-600">{directCallDetailsData.directCallFeatures[1].technicalSpecs.specializations}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {directCallDetailsData.directCallFeatures[1].features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-4 border">
                    <h5 className="font-semibold text-black mb-3 flex items-center">
                      <Phone className="w-4 h-4 mr-2 text-blue-500" />
                      P2P Connection Analytics
                    </h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Quality Score</span>
                        <span className="font-bold text-green-600">{directCallDetailsData.directCallFeatures[0].analytics.qualityScore}%</span>
                      </div>
                      <Progress value={directCallDetailsData.directCallFeatures[0].analytics.qualityScore} className="h-2" />
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">User Satisfaction</span>
                        <span className="font-bold text-blue-600">{directCallDetailsData.directCallFeatures[0].analytics.userSatisfaction}%</span>
                      </div>
                      <Progress value={directCallDetailsData.directCallFeatures[0].analytics.userSatisfaction} className="h-2" />
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 border">
                    <h5 className="font-semibold text-black mb-3 flex items-center">
                      <Star className="w-4 h-4 mr-2 text-purple-500" />
                      Expert Network Analytics
                    </h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Adoption Rate</span>
                        <span className="font-bold text-purple-600">{directCallDetailsData.directCallFeatures[1].analytics.adoptionRate}%</span>
                      </div>
                      <Progress value={directCallDetailsData.directCallFeatures[1].analytics.adoptionRate} className="h-2" />
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Performance</span>
                        <span className="font-bold text-green-600">{directCallDetailsData.directCallFeatures[1].analytics.performanceRating}%</span>
                      </div>
                      <Progress value={directCallDetailsData.directCallFeatures[1].analytics.performanceRating} className="h-2" />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setDirectCallDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setDirectCallDetailsStep(3)}
                >
                  Next: Infrastructure
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {directCallDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Globe className="w-5 h-5 mr-2" />
                  Direct Call Infrastructure & Security
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Phone className="w-4 h-4 mr-2 text-blue-500" />
                      Connection Technology
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{directCallDetailsData.technicalInfrastructure.connectionTechnology.protocol}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{directCallDetailsData.technicalInfrastructure.connectionTechnology.quality}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{directCallDetailsData.technicalInfrastructure.connectionTechnology.security}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{directCallDetailsData.technicalInfrastructure.connectionTechnology.reliability}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Globe className="w-4 h-4 mr-2 text-purple-500" />
                      Global Infrastructure
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{directCallDetailsData.technicalInfrastructure.globalInfrastructure.datacenters}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{directCallDetailsData.technicalInfrastructure.globalInfrastructure.bandwidth}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{directCallDetailsData.technicalInfrastructure.globalInfrastructure.latency}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{directCallDetailsData.technicalInfrastructure.globalInfrastructure.scalability}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-2 text-green-500" />
                      Privacy & Security Features
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{directCallDetailsData.technicalInfrastructure.privacyFeatures.anonymity}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{directCallDetailsData.technicalInfrastructure.privacyFeatures.recording}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{directCallDetailsData.technicalInfrastructure.privacyFeatures.verification}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{directCallDetailsData.technicalInfrastructure.privacyFeatures.reporting}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setDirectCallDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setDirectCallDetailsStep(4)}
                >
                  Next: Professional Tools
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Professional Features */}
          {directCallDetailsStep === 4 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Award className="w-5 h-5 mr-2" />
                  Professional Direct Call Tools
                </h3>
                
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-500" />
                    Advanced Professional Features
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Target className="w-4 h-4 mr-2 text-blue-500" />
                          Expert Matching
                        </h5>
                        <p className="text-sm text-gray-700">{directCallDetailsData.professionalFeatures.expertMatching}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Calendar className="w-4 h-4 mr-2 text-red-500" />
                          Scheduling System
                        </h5>
                        <p className="text-sm text-gray-700">{directCallDetailsData.professionalFeatures.schedulingSystem}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Settings className="w-4 h-4 mr-2 text-purple-500" />
                          Payment Integration
                        </h5>
                        <p className="text-sm text-gray-700">{directCallDetailsData.professionalFeatures.paymentIntegration}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Image className="w-4 h-4 mr-2 text-green-500" />
                          Portfolio Sharing
                        </h5>
                        <p className="text-sm text-gray-700">{directCallDetailsData.professionalFeatures.portfolioSharing}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Heart className="w-4 h-4 mr-2 text-pink-500" />
                          Follow-Up Tools
                        </h5>
                        <p className="text-sm text-gray-700">{directCallDetailsData.professionalFeatures.followUpTools}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Crown className="w-4 h-4 mr-2 text-yellow-500" />
                          Premium Support
                        </h5>
                        <p className="text-sm text-gray-700">24/7 dedicated support for direct call technical issues and expert consultations</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Connect with Fashion Experts?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Connect directly with 2,847+ verified fashion experts and stylists worldwide. Get instant consultations, 
                    professional advice, and personalized styling recommendations through secure peer-to-peer connections.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-green-600 text-white">
                        2,847 Experts
                      </Badge>
                      <Badge className="bg-blue-600 text-white">
                        P2P Technology
                      </Badge>
                      <Badge className="bg-purple-600 text-white">
                        Professional Tools
                      </Badge>
                    </div>
                    <Button 
                      className="bg-white text-black hover:bg-gray-100"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Start Direct Call
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setDirectCallDetailsStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setIsDirectCallDetailsModalOpen(false)}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Comprehensive Image Sharing Details Modal */}
      <Dialog open={isImageSharingDetailsModalOpen} onOpenChange={setIsImageSharingDetailsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center text-black">
              <Image className="w-6 h-6 mr-3 text-black" />
              Image Sharing Technology Details
              <Badge className="ml-3 bg-black text-white">{imageSharingDetailsStep} of 4</Badge>
            </DialogTitle>
          </DialogHeader>

          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    imageSharingDetailsStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {imageSharingDetailsStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && <div className={`w-12 h-1 ${imageSharingDetailsStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              Step {imageSharingDetailsStep}: {
                imageSharingDetailsStep === 1 ? 'Fashion Analysis' :
                imageSharingDetailsStep === 2 ? 'Smart Sharing' :
                imageSharingDetailsStep === 3 ? 'Infrastructure' : 'Professional Tools'
              }
            </div>
          </div>

          {/* Step 1: Fashion Image Analysis */}
          {imageSharingDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Image className="w-5 h-5 mr-2" />
                  Instant Fashion Image Analysis
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Daily Uploads</span>
                        <div className="flex items-center">
                          <Upload className="w-4 h-4 mr-1 text-green-500" />
                          <span className="font-bold text-green-600">{imageSharingDetailsData.imageSharingOverview.dailyUploads.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">Fashion images processed today</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Processing Speed</span>
                        <span className="font-bold text-blue-600">{imageSharingDetailsData.imageSharingOverview.processingSpeed}</span>
                      </div>
                      <div className="text-xs text-gray-500">AI analysis response time</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Supported Formats</span>
                        <span className="font-bold text-green-600">{imageSharingDetailsData.imageSharingOverview.supportedFormats}</span>
                      </div>
                      <div className="text-xs text-gray-500">Image format compatibility</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Total Storage</span>
                        <span className="font-bold text-purple-600">{imageSharingDetailsData.imageSharingOverview.totalStorage}</span>
                      </div>
                      <div className="text-xs text-gray-500">Cloud storage capacity used</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Compression Rate</span>
                        <span className="font-bold text-green-600">{imageSharingDetailsData.imageSharingOverview.compressionRate}</span>
                      </div>
                      <div className="text-xs text-gray-500">Smart compression efficiency</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">User Satisfaction</span>
                        <span className="font-bold text-orange-600">{imageSharingDetailsData.imageSharingOverview.userSatisfaction}</span>
                      </div>
                      <div className="text-xs text-gray-500">Overall satisfaction rating</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
                    {imageSharingDetailsData.imageSharingFeatures[0].name}
                  </h4>
                  <p className="text-gray-700 mb-3">{imageSharingDetailsData.imageSharingFeatures[0].description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-3 border">
                      <div className="text-xs text-gray-500 mb-1">Processing Time</div>
                      <div className="font-bold text-blue-600">{imageSharingDetailsData.imageSharingFeatures[0].technicalSpecs.processingTime}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border">
                      <div className="text-xs text-gray-500 mb-1">Accuracy Rate</div>
                      <div className="font-bold text-green-600">{imageSharingDetailsData.imageSharingFeatures[0].technicalSpecs.accuracy}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {imageSharingDetailsData.imageSharingFeatures[0].features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setIsImageSharingDetailsModalOpen(false)}>
                  Close
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setImageSharingDetailsStep(2)}
                >
                  Next: Smart Sharing
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Smart Outfit Sharing */}
          {imageSharingDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Share className="w-5 h-5 mr-2" />
                  Smart Outfit Sharing & Coordination
                </h3>
                
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200 mb-6">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Target className="w-4 h-4 mr-2 text-green-500" />
                    {imageSharingDetailsData.imageSharingFeatures[1].name}
                  </h4>
                  <p className="text-gray-700 mb-4">{imageSharingDetailsData.imageSharingFeatures[1].description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">Image Resolution</div>
                      <div className="font-bold text-green-600">{imageSharingDetailsData.imageSharingFeatures[1].technicalSpecs.imageResolution}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">Social Integration</div>
                      <div className="font-bold text-blue-600">{imageSharingDetailsData.imageSharingFeatures[1].technicalSpecs.socialIntegration}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {imageSharingDetailsData.imageSharingFeatures[1].features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-4 border">
                    <h5 className="font-semibold text-black mb-3 flex items-center">
                      <Image className="w-4 h-4 mr-2 text-blue-500" />
                      Fashion Analysis Analytics
                    </h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Quality Score</span>
                        <span className="font-bold text-green-600">{imageSharingDetailsData.imageSharingFeatures[0].analytics.qualityScore}%</span>
                      </div>
                      <Progress value={imageSharingDetailsData.imageSharingFeatures[0].analytics.qualityScore} className="h-2" />
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">User Satisfaction</span>
                        <span className="font-bold text-blue-600">{imageSharingDetailsData.imageSharingFeatures[0].analytics.userSatisfaction}%</span>
                      </div>
                      <Progress value={imageSharingDetailsData.imageSharingFeatures[0].analytics.userSatisfaction} className="h-2" />
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 border">
                    <h5 className="font-semibold text-black mb-3 flex items-center">
                      <Share className="w-4 h-4 mr-2 text-purple-500" />
                      Smart Sharing Analytics
                    </h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Adoption Rate</span>
                        <span className="font-bold text-purple-600">{imageSharingDetailsData.imageSharingFeatures[1].analytics.adoptionRate}%</span>
                      </div>
                      <Progress value={imageSharingDetailsData.imageSharingFeatures[1].analytics.adoptionRate} className="h-2" />
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Performance</span>
                        <span className="font-bold text-green-600">{imageSharingDetailsData.imageSharingFeatures[1].analytics.performanceRating}%</span>
                      </div>
                      <Progress value={imageSharingDetailsData.imageSharingFeatures[1].analytics.performanceRating} className="h-2" />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setImageSharingDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setImageSharingDetailsStep(3)}
                >
                  Next: Infrastructure
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {imageSharingDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Globe className="w-5 h-5 mr-2" />
                  Image Processing Infrastructure & Security
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Image className="w-4 h-4 mr-2 text-blue-500" />
                      Image Processing Technology
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{imageSharingDetailsData.technicalInfrastructure.imageProcessing.aiVision}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{imageSharingDetailsData.technicalInfrastructure.imageProcessing.cloudStorage}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{imageSharingDetailsData.technicalInfrastructure.imageProcessing.compression}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{imageSharingDetailsData.technicalInfrastructure.imageProcessing.security}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Share className="w-4 h-4 mr-2 text-purple-500" />
                      Social Features
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{imageSharingDetailsData.technicalInfrastructure.socialFeatures.sharing}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{imageSharingDetailsData.technicalInfrastructure.socialFeatures.collaboration}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{imageSharingDetailsData.technicalInfrastructure.socialFeatures.discovery}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{imageSharingDetailsData.technicalInfrastructure.socialFeatures.engagement}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-2 text-green-500" />
                      Quality Assurance
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{imageSharingDetailsData.technicalInfrastructure.qualityAssurance.moderation}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{imageSharingDetailsData.technicalInfrastructure.qualityAssurance.enhancement}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{imageSharingDetailsData.technicalInfrastructure.qualityAssurance.backup}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{imageSharingDetailsData.technicalInfrastructure.qualityAssurance.analytics}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setImageSharingDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setImageSharingDetailsStep(4)}
                >
                  Next: Professional Tools
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Professional Features */}
          {imageSharingDetailsStep === 4 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Award className="w-5 h-5 mr-2" />
                  Professional Image Sharing Tools
                </h3>
                
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-500" />
                    Advanced Professional Features
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Folder className="w-4 h-4 mr-2 text-blue-500" />
                          Portfolio Management
                        </h5>
                        <p className="text-sm text-gray-700">{imageSharingDetailsData.professionalFeatures.portfolioManagement}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Handshake className="w-4 h-4 mr-2 text-red-500" />
                          Brand Collaboration
                        </h5>
                        <p className="text-sm text-gray-700">{imageSharingDetailsData.professionalFeatures.brandCollaboration}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
                          Trend Analysis
                        </h5>
                        <p className="text-sm text-gray-700">{imageSharingDetailsData.professionalFeatures.trendAnalysis}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <ShoppingBag className="w-4 h-4 mr-2 text-green-500" />
                          Commerce Integration
                        </h5>
                        <p className="text-sm text-gray-700">{imageSharingDetailsData.professionalFeatures.commerceIntegration}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <MessageSquare className="w-4 h-4 mr-2 text-pink-500" />
                          Expert Feedback
                        </h5>
                        <p className="text-sm text-gray-700">{imageSharingDetailsData.professionalFeatures.expertFeedback}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Crown className="w-4 h-4 mr-2 text-yellow-500" />
                          Premium Support
                        </h5>
                        <p className="text-sm text-gray-700">24/7 dedicated support for image processing issues and professional fashion consultation</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Share Your Fashion Story?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Upload and share fashion images with instant AI analysis, brand recognition, and styling suggestions. 
                    Connect with fashion community through smart sharing features and professional portfolio tools.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-green-600 text-white">
                        99.4% Accuracy
                      </Badge>
                      <Badge className="bg-blue-600 text-white">
                        AI Analysis
                      </Badge>
                      <Badge className="bg-purple-600 text-white">
                        Smart Sharing
                      </Badge>
                    </div>
                    <Button 
                      className="bg-white text-black hover:bg-gray-100"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Image
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setImageSharingDetailsStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setIsImageSharingDetailsModalOpen(false)}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Comprehensive Emoji Details Modal */}
      <Dialog open={isEmojiDetailsModalOpen} onOpenChange={setIsEmojiDetailsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center text-black">
              <Smile className="w-6 h-6 mr-3 text-black" />
              Emoji & Reactions Technology Details
              <Badge className="ml-3 bg-black text-white">{emojiDetailsStep} of 4</Badge>
            </DialogTitle>
          </DialogHeader>

          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    emojiDetailsStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {emojiDetailsStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && <div className={`w-12 h-1 ${emojiDetailsStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              Step {emojiDetailsStep}: {
                emojiDetailsStep === 1 ? 'Fashion Emojis' :
                emojiDetailsStep === 2 ? 'AI Suggestions' :
                emojiDetailsStep === 3 ? 'Infrastructure' : 'Professional Tools'
              }
            </div>
          </div>

          {/* Step 1: Fashion Emoji Collection */}
          {emojiDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Smile className="w-5 h-5 mr-2" />
                  Fashion Emoji Collection
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Total Emojis</span>
                        <div className="flex items-center">
                          <Smile className="w-4 h-4 mr-1 text-green-500" />
                          <span className="font-bold text-green-600">{emojiDetailsData.emojiOverview.totalEmojis.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">Complete emoji library available</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Daily Usage</span>
                        <span className="font-bold text-blue-600">{emojiDetailsData.emojiOverview.dailyUsage.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Emoji reactions sent today</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Fashion Emojis</span>
                        <span className="font-bold text-green-600">{emojiDetailsData.emojiOverview.fashionEmojis}</span>
                      </div>
                      <div className="text-xs text-gray-500">Specialized fashion expressions</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Custom Emojis</span>
                        <span className="font-bold text-purple-600">{emojiDetailsData.emojiOverview.customEmojis}</span>
                      </div>
                      <div className="text-xs text-gray-500">User-created expressions</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Animated Emojis</span>
                        <span className="font-bold text-green-600">{emojiDetailsData.emojiOverview.animatedEmojis}</span>
                      </div>
                      <div className="text-xs text-gray-500">Dynamic animated expressions</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Engagement Increase</span>
                        <span className="font-bold text-orange-600">{emojiDetailsData.emojiOverview.engagementIncrease}</span>
                      </div>
                      <div className="text-xs text-gray-500">Boost in user engagement</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
                    {emojiDetailsData.emojiFeatures[0].name}
                  </h4>
                  <p className="text-gray-700 mb-3">{emojiDetailsData.emojiFeatures[0].description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-3 border">
                      <div className="text-xs text-gray-500 mb-1">Fashion Emojis</div>
                      <div className="font-bold text-blue-600">{emojiDetailsData.emojiFeatures[0].technicalSpecs.totalFashionEmojis}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border">
                      <div className="text-xs text-gray-500 mb-1">Categories</div>
                      <div className="font-bold text-green-600">{emojiDetailsData.emojiFeatures[0].technicalSpecs.categories}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {emojiDetailsData.emojiFeatures[0].features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setIsEmojiDetailsModalOpen(false)}>
                  Close
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setEmojiDetailsStep(2)}
                >
                  Next: AI Suggestions
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: AI-Powered Suggestions */}
          {emojiDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Target className="w-5 h-5 mr-2" />
                  AI-Powered Emoji Suggestions
                </h3>
                
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200 mb-6">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-green-500" />
                    {emojiDetailsData.emojiFeatures[1].name}
                  </h4>
                  <p className="text-gray-700 mb-4">{emojiDetailsData.emojiFeatures[1].description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">AI Accuracy</div>
                      <div className="font-bold text-green-600">{emojiDetailsData.emojiFeatures[1].technicalSpecs.aiAccuracy}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">Response Time</div>
                      <div className="font-bold text-blue-600">{emojiDetailsData.emojiFeatures[1].technicalSpecs.responseTime}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {emojiDetailsData.emojiFeatures[1].features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-4 border">
                    <h5 className="font-semibold text-black mb-3 flex items-center">
                      <Smile className="w-4 h-4 mr-2 text-blue-500" />
                      Fashion Emoji Analytics
                    </h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Quality Score</span>
                        <span className="font-bold text-green-600">{emojiDetailsData.emojiFeatures[0].analytics.qualityScore}%</span>
                      </div>
                      <Progress value={emojiDetailsData.emojiFeatures[0].analytics.qualityScore} className="h-2" />
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">User Satisfaction</span>
                        <span className="font-bold text-blue-600">{emojiDetailsData.emojiFeatures[0].analytics.userSatisfaction}%</span>
                      </div>
                      <Progress value={emojiDetailsData.emojiFeatures[0].analytics.userSatisfaction} className="h-2" />
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 border">
                    <h5 className="font-semibold text-black mb-3 flex items-center">
                      <Target className="w-4 h-4 mr-2 text-purple-500" />
                      AI Suggestions Analytics
                    </h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Adoption Rate</span>
                        <span className="font-bold text-purple-600">{emojiDetailsData.emojiFeatures[1].analytics.adoptionRate}%</span>
                      </div>
                      <Progress value={emojiDetailsData.emojiFeatures[1].analytics.adoptionRate} className="h-2" />
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Performance</span>
                        <span className="font-bold text-green-600">{emojiDetailsData.emojiFeatures[1].analytics.performanceRating}%</span>
                      </div>
                      <Progress value={emojiDetailsData.emojiFeatures[1].analytics.performanceRating} className="h-2" />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setEmojiDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setEmojiDetailsStep(3)}
                >
                  Next: Infrastructure
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {emojiDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Globe className="w-5 h-5 mr-2" />
                  Emoji System Infrastructure & Performance
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Smile className="w-4 h-4 mr-2 text-blue-500" />
                      Emoji System Technology
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{emojiDetailsData.technicalInfrastructure.emojiSystem.storage}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{emojiDetailsData.technicalInfrastructure.emojiSystem.rendering}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{emojiDetailsData.technicalInfrastructure.emojiSystem.customization}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{emojiDetailsData.technicalInfrastructure.emojiSystem.accessibility}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Share className="w-4 h-4 mr-2 text-purple-500" />
                      Social Features
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{emojiDetailsData.technicalInfrastructure.socialFeatures.reactions}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{emojiDetailsData.technicalInfrastructure.socialFeatures.trending}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{emojiDetailsData.technicalInfrastructure.socialFeatures.collections}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{emojiDetailsData.technicalInfrastructure.socialFeatures.sharing}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <BarChart3 className="w-4 h-4 mr-2 text-green-500" />
                      Performance Optimization
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{emojiDetailsData.technicalInfrastructure.performanceOptimization.caching}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{emojiDetailsData.technicalInfrastructure.performanceOptimization.compression}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{emojiDetailsData.technicalInfrastructure.performanceOptimization.loading}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{emojiDetailsData.technicalInfrastructure.performanceOptimization.analytics}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setEmojiDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setEmojiDetailsStep(4)}
                >
                  Next: Professional Tools
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Professional Features */}
          {emojiDetailsStep === 4 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Award className="w-5 h-5 mr-2" />
                  Professional Emoji & Reaction Tools
                </h3>
                
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-500" />
                    Advanced Professional Features
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Crown className="w-4 h-4 mr-2 text-blue-500" />
                          Brand Emojis
                        </h5>
                        <p className="text-sm text-gray-700">{emojiDetailsData.professionalFeatures.brandEmojis}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Calendar className="w-4 h-4 mr-2 text-red-500" />
                          Campaign Integration
                        </h5>
                        <p className="text-sm text-gray-700">{emojiDetailsData.professionalFeatures.campaignIntegration}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
                          Analytics Insights
                        </h5>
                        <p className="text-sm text-gray-700">{emojiDetailsData.professionalFeatures.analyticsInsights}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Users className="w-4 h-4 mr-2 text-green-500" />
                          Community Management
                        </h5>
                        <p className="text-sm text-gray-700">{emojiDetailsData.professionalFeatures.communityManagement}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <TrendingUp className="w-4 h-4 mr-2 text-pink-500" />
                          Marketing Tools
                        </h5>
                        <p className="text-sm text-gray-700">{emojiDetailsData.professionalFeatures.marketingTools}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Settings className="w-4 h-4 mr-2 text-yellow-500" />
                          Premium Support
                        </h5>
                        <p className="text-sm text-gray-700">24/7 dedicated support for emoji systems and custom brand expression creation</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Express Your Fashion Style?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Access 4,847+ fashion emojis with AI-powered suggestions and custom brand expressions. 
                    Enhance your fashion conversations with specialized emojis and professional analytics.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-green-600 text-white">
                        4,847 Emojis
                      </Badge>
                      <Badge className="bg-blue-600 text-white">
                        AI Suggestions
                      </Badge>
                      <Badge className="bg-purple-600 text-white">
                        Fashion Focus
                      </Badge>
                    </div>
                    <Button 
                      className="bg-white text-black hover:bg-gray-100"
                    >
                      <Smile className="w-4 h-4 mr-2" />
                      Open Emoji Panel
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setEmojiDetailsStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setIsEmojiDetailsModalOpen(false)}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Comprehensive Gift Details Modal */}
      <Dialog open={isGiftDetailsModalOpen} onOpenChange={setIsGiftDetailsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center text-black">
              <Gift className="w-6 h-6 mr-3 text-black" />
              Gift & Sharing Technology Details
              <Badge className="ml-3 bg-black text-white">{giftDetailsStep} of 4</Badge>
            </DialogTitle>
          </DialogHeader>

          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    giftDetailsStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {giftDetailsStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && <div className={`w-12 h-1 ${giftDetailsStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              Step {giftDetailsStep}: {
                giftDetailsStep === 1 ? 'Fashion Gifts' :
                giftDetailsStep === 2 ? 'AI Recommendations' :
                giftDetailsStep === 3 ? 'Infrastructure' : 'Professional Tools'
              }
            </div>
          </div>

          {/* Step 1: Fashion Gift Collection */}
          {giftDetailsStep === 1 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Gift className="w-5 h-5 mr-2" />
                  Fashion Gift Collection
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Total Gifts</span>
                        <div className="flex items-center">
                          <Gift className="w-4 h-4 mr-1 text-green-500" />
                          <span className="font-bold text-green-600">{giftDetailsData.giftOverview.totalGifts.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">Unique virtual gifts available</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Daily Gifting</span>
                        <span className="font-bold text-blue-600">{giftDetailsData.giftOverview.dailyGifting.toLocaleString()}</span>
                      </div>
                      <div className="text-xs text-gray-500">Gifts sent today</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Fashion Gifts</span>
                        <span className="font-bold text-green-600">{giftDetailsData.giftOverview.fashionGifts}</span>
                      </div>
                      <div className="text-xs text-gray-500">Fashion-specific gifts</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Premium Gifts</span>
                        <span className="font-bold text-purple-600">{giftDetailsData.giftOverview.premiumGifts}</span>
                      </div>
                      <div className="text-xs text-gray-500">Exclusive luxury items</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Unique Recipients</span>
                        <span className="font-bold text-green-600">{giftDetailsData.giftOverview.uniqueRecipients}</span>
                      </div>
                      <div className="text-xs text-gray-500">People receiving gifts today</div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Total Value</span>
                        <span className="font-bold text-orange-600">{giftDetailsData.giftOverview.totalValue}</span>
                      </div>
                      <div className="text-xs text-gray-500">Community gift value</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
                    {giftDetailsData.giftFeatures[0].name}
                  </h4>
                  <p className="text-gray-700 mb-3">{giftDetailsData.giftFeatures[0].description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-3 border">
                      <div className="text-xs text-gray-500 mb-1">Fashion Gifts</div>
                      <div className="font-bold text-blue-600">{giftDetailsData.giftFeatures[0].technicalSpecs.totalFashionGifts}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border">
                      <div className="text-xs text-gray-500 mb-1">Categories</div>
                      <div className="font-bold text-green-600">{giftDetailsData.giftFeatures[0].technicalSpecs.categories}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {giftDetailsData.giftFeatures[0].features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setIsGiftDetailsModalOpen(false)}>
                  Close
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setGiftDetailsStep(2)}
                >
                  Next: AI Recommendations
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: AI-Powered Recommendations */}
          {giftDetailsStep === 2 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Target className="w-5 h-5 mr-2" />
                  AI-Powered Gift Recommendations
                </h3>
                
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200 mb-6">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-green-500" />
                    {giftDetailsData.giftFeatures[1].name}
                  </h4>
                  <p className="text-gray-700 mb-4">{giftDetailsData.giftFeatures[1].description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">AI Accuracy</div>
                      <div className="font-bold text-green-600">{giftDetailsData.giftFeatures[1].technicalSpecs.aiAccuracy}</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border text-center">
                      <div className="text-xs text-gray-500 mb-1">Response Time</div>
                      <div className="font-bold text-blue-600">{giftDetailsData.giftFeatures[1].technicalSpecs.responseTime}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {giftDetailsData.giftFeatures[1].features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-4 border">
                    <h5 className="font-semibold text-black mb-3 flex items-center">
                      <Gift className="w-4 h-4 mr-2 text-blue-500" />
                      Fashion Gift Analytics
                    </h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Quality Score</span>
                        <span className="font-bold text-green-600">{giftDetailsData.giftFeatures[0].analytics.qualityScore}%</span>
                      </div>
                      <Progress value={giftDetailsData.giftFeatures[0].analytics.qualityScore} className="h-2" />
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">User Satisfaction</span>
                        <span className="font-bold text-blue-600">{giftDetailsData.giftFeatures[0].analytics.userSatisfaction}%</span>
                      </div>
                      <Progress value={giftDetailsData.giftFeatures[0].analytics.userSatisfaction} className="h-2" />
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 border">
                    <h5 className="font-semibold text-black mb-3 flex items-center">
                      <Target className="w-4 h-4 mr-2 text-purple-500" />
                      AI Recommendations Analytics
                    </h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Adoption Rate</span>
                        <span className="font-bold text-purple-600">{giftDetailsData.giftFeatures[1].analytics.adoptionRate}%</span>
                      </div>
                      <Progress value={giftDetailsData.giftFeatures[1].analytics.adoptionRate} className="h-2" />
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Performance</span>
                        <span className="font-bold text-green-600">{giftDetailsData.giftFeatures[1].analytics.performanceRating}%</span>
                      </div>
                      <Progress value={giftDetailsData.giftFeatures[1].analytics.performanceRating} className="h-2" />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setGiftDetailsStep(1)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setGiftDetailsStep(3)}
                >
                  Next: Infrastructure
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Technical Infrastructure */}
          {giftDetailsStep === 3 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Globe className="w-5 h-5 mr-2" />
                  Gift System Infrastructure & Performance
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Gift className="w-4 h-4 mr-2 text-blue-500" />
                      Gift System Technology
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{giftDetailsData.technicalInfrastructure.giftSystem.delivery}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{giftDetailsData.technicalInfrastructure.giftSystem.storage}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{giftDetailsData.technicalInfrastructure.giftSystem.personalization}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{giftDetailsData.technicalInfrastructure.giftSystem.integration}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Share className="w-4 h-4 mr-2 text-purple-500" />
                      Social Features
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{giftDetailsData.technicalInfrastructure.socialFeatures.sharing}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{giftDetailsData.technicalInfrastructure.socialFeatures.collections}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{giftDetailsData.technicalInfrastructure.socialFeatures.achievements}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{giftDetailsData.technicalInfrastructure.socialFeatures.events}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <BarChart3 className="w-4 h-4 mr-2 text-green-500" />
                      Economic System
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{giftDetailsData.technicalInfrastructure.economicSystem.valueTracking}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{giftDetailsData.technicalInfrastructure.economicSystem.marketplace}</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{giftDetailsData.technicalInfrastructure.economicSystem.rewards}</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{giftDetailsData.technicalInfrastructure.economicSystem.analytics}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setGiftDetailsStep(2)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setGiftDetailsStep(4)}
                >
                  Next: Professional Tools
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Professional Features */}
          {giftDetailsStep === 4 && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                  <Award className="w-5 h-5 mr-2" />
                  Professional Gift & Partnership Tools
                </h3>
                
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                  <h4 className="font-bold text-black mb-4 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-500" />
                    Advanced Professional Features
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Crown className="w-4 h-4 mr-2 text-blue-500" />
                          Brand Partnerships
                        </h5>
                        <p className="text-sm text-gray-700">{giftDetailsData.professionalFeatures.brandPartnerships}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Users className="w-4 h-4 mr-2 text-red-500" />
                          Influencer Programs
                        </h5>
                        <p className="text-sm text-gray-700">{giftDetailsData.professionalFeatures.influencerPrograms}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Heart className="w-4 h-4 mr-2 text-purple-500" />
                          Charity Integration
                        </h5>
                        <p className="text-sm text-gray-700">{giftDetailsData.professionalFeatures.charityIntegration}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Building className="w-4 h-4 mr-2 text-green-500" />
                          Corporate Gifting
                        </h5>
                        <p className="text-sm text-gray-700">{giftDetailsData.professionalFeatures.corporateGifting}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Star className="w-4 h-4 mr-2 text-pink-500" />
                          Premium Gifting
                        </h5>
                        <p className="text-sm text-gray-700">{giftDetailsData.professionalFeatures.premiumGifting}</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 border">
                        <h5 className="font-semibold text-black mb-2 flex items-center">
                          <Settings className="w-4 h-4 mr-2 text-yellow-500" />
                          Enterprise Support
                        </h5>
                        <p className="text-sm text-gray-700">24/7 dedicated support for gift partnerships and corporate gifting programs</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black text-white rounded-lg p-6">
                  <h4 className="font-bold text-white mb-3 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                    Ready to Share Fashion Love?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Access 3,295+ virtual gifts with AI-powered recommendations and fashion-specific collections. 
                    Show appreciation with luxury gifts and exclusive fashion experiences.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Badge className="bg-green-600 text-white">
                        3,295 Gifts
                      </Badge>
                      <Badge className="bg-blue-600 text-white">
                        AI Recommendations
                      </Badge>
                      <Badge className="bg-purple-600 text-white">
                        Fashion Focus
                      </Badge>
                    </div>
                    <Button 
                      className="bg-white text-black hover:bg-gray-100"
                    >
                      <Gift className="w-4 h-4 mr-2" />
                      Send Gift
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setGiftDetailsStep(3)}>
                  <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
                  Previous
                </Button>
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => setIsGiftDetailsModalOpen(false)}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}