import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { 
  Gift, Package, Heart, Users, Star, Send, Check, X, AlertCircle,
  Instagram, Youtube, Camera, Sparkles, Crown, MapPin, Truck,
  Clock, TrendingUp, Target, Mail, Phone, Building, CheckCircle,
  Filter, Grid, List, Search, Calendar, BarChart3, Award, Zap,
  Eye, BookmarkPlus, Share2, Download, ShoppingBag, Gem, Palette,
  Settings, Bell, Wallet, DollarSign, Plus, Minus, ArrowUp, ArrowDown,
  Globe, Shield, Verified, ThumbsUp, MessageSquare, Bookmark,
  Archive, FileText, Calculator, PieChart, Activity, Layers, Trophy
} from "lucide-react";
import { SiInstagram, SiTiktok, SiYoutube, SiFacebook, SiSnapchat, SiPinterest } from "react-icons/si";

interface GiftingCampaign {
  id: string;
  brandName: string;
  brandLogo: string;
  productName: string;
  productImage: string;
  productValue: string;
  category: string;
  minFollowers: number;
  minEngagement: number;
  availableUnits: number;
  applicants: number;
  requiresPost: boolean;
  postRequirements?: string;
  deadline: string;
  description: string;
  verified: boolean;
}

interface Application {
  id: string;
  campaignId: string;
  status: 'pending' | 'approved' | 'rejected' | 'shipped';
  appliedDate: string;
  influencerStats: {
    followers: string;
    engagement: string;
    platform: string;
  };
  shippingInfo?: {
    fullName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    phone: string;
    email: string;
  };
}

export default function ProductGifting() {
  const { toast } = useToast();
  const [selectedTab, setSelectedTab] = useState("discover");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedCampaign, setSelectedCampaign] = useState<GiftingCampaign | null>(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [showShippingForm, setShowShippingForm] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [applicationForm, setApplicationForm] = useState({
    socialHandle: "",
    platform: "instagram",
    followers: "",
    engagement: "",
    contentStyle: "",
    whyApply: ""
  });

  // Shipping Tracking Modal States
  const [isShippingTrackingModalOpen, setIsShippingTrackingModalOpen] = useState(false);
  const [trackingStep, setTrackingStep] = useState(1);
  const [selectedShipmentForTracking, setSelectedShipmentForTracking] = useState<any>(null);
  const [trackingData, setTrackingData] = useState({
    trackingNumber: "1Z999AA1234567890",
    carrier: "UPS",
    service: "UPS Ground",
    estimatedDelivery: "Feb 12, 2025",
    shippedDate: "Feb 3, 2025",
    currentStatus: "Out for Delivery",
    deliveryProgress: 85,
    shippingAddress: {
      name: "Sarah Johnson",
      street: "123 Fashion Ave",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "United States"
    },
    packageDetails: {
      weight: "2.5 lbs",
      dimensions: "12 x 8 x 4 inches",
      contents: "Sephora Holiday Beauty Box",
      value: "$185",
      insurance: "$200"
    },
    trackingHistory: [
      {
        date: "Feb 12, 2025",
        time: "9:24 AM",
        status: "Out for delivery",
        location: "New York, NY",
        description: "Package is out for delivery and will arrive by end of day",
        completed: false
      },
      {
        date: "Feb 12, 2025",
        time: "7:15 AM",
        status: "Arrived at facility",
        location: "New York, NY",
        description: "Arrived at UPS facility - New York Distribution Center",
        completed: true
      },
      {
        date: "Feb 11, 2025",
        time: "11:42 PM",
        status: "In transit",
        location: "Newark, NJ",
        description: "Package is in transit to next facility",
        completed: true
      },
      {
        date: "Feb 10, 2025",
        time: "3:28 PM",
        status: "Departed facility",
        location: "Philadelphia, PA",
        description: "Departed from UPS facility - Philadelphia Distribution Center",
        completed: true
      },
      {
        date: "Feb 9, 2025",
        time: "8:15 AM",
        status: "Arrived at facility",
        location: "Philadelphia, PA",
        description: "Arrived at UPS facility - Philadelphia Distribution Center",
        completed: true
      },
      {
        date: "Feb 8, 2025",
        time: "2:45 PM",
        status: "In transit",
        location: "Baltimore, MD",
        description: "Package is in transit from origin facility",
        completed: true
      },
      {
        date: "Feb 3, 2025",
        time: "10:30 AM",
        status: "Shipped",
        location: "Los Angeles, CA",
        description: "Package shipped from Sephora fulfillment center",
        completed: true
      },
      {
        date: "Feb 2, 2025",
        time: "4:20 PM",
        status: "Processed",
        location: "Los Angeles, CA",
        description: "Order processed and prepared for shipment",
        completed: true
      }
    ]
  });

  const handleTrackShipping = () => {
    setSelectedShipmentForTracking({
      campaign: "Sephora - Holiday Beauty Box",
      trackingNumber: "1Z999AA1234567890",
      status: "Out for Delivery"
    });
    setIsShippingTrackingModalOpen(true);
    setTrackingStep(1);
  };

  // Application Details Modal States
  const [isApplicationDetailsModalOpen, setIsApplicationDetailsModalOpen] = useState(false);
  const [applicationDetailsStep, setApplicationDetailsStep] = useState(1);
  const [selectedApplicationForDetails, setSelectedApplicationForDetails] = useState<any>(null);
  const [applicationDetailsData, setApplicationDetailsData] = useState({
    applicationId: "APP-2025-001",
    campaign: {
      brandName: "Glossier",
      productName: "Complete Skincare Set",
      productValue: "$150",
      category: "Beauty",
      description: "Full-size skincare essentials including cleanser, serum, and moisturizer",
      requirements: "One Instagram Story mentioning @glossier within 7 days",
      noContentRequired: false
    },
    applicationStatus: {
      status: "Approved",
      appliedDate: "Feb 8, 2025",
      reviewedDate: "Feb 9, 2025",
      approvalTime: "18 hours",
      progress: 100,
      currentStage: "Approved - Awaiting Shipment"
    },
    creatorProfile: {
      name: "Sarah Johnson",
      email: "sarah.johnson@email.com",
      phone: "+1 (555) 123-4567",
      location: "New York, NY",
      socialPlatforms: {
        instagram: {
          handle: "@sarahjohnson",
          followers: "12.4K",
          engagement: "4.8%",
          verified: true,
          averageLikes: "595",
          averageComments: "47"
        },
        tiktok: {
          handle: "@sarahj_style",
          followers: "8.2K",
          engagement: "6.2%",
          verified: false,
          averageViews: "2.1K",
          averageLikes: "430"
        }
      },
      contentStyle: ["Minimalist", "Natural Beauty", "Sustainable Living"],
      demographics: {
        age: "25-34",
        gender: "Female",
        interests: ["Beauty", "Skincare", "Wellness", "Fashion"],
        location: "Urban - New York Metro"
      }
    },
    applicationDetails: {
      submissionMethod: "Platform Application",
      applicationScore: 92,
      matchingCriteria: {
        followersMatch: true,
        engagementMatch: true,
        demographicsMatch: true,
        contentStyleMatch: true,
        audienceMatch: true
      },
      competitionStats: {
        totalApplicants: 127,
        approvalRate: "18%",
        userRanking: 8,
        scoringBreakdown: {
          followerCount: 25,
          engagement: 28,
          contentQuality: 22,
          audienceAlignment: 17
        }
      }
    },
    campaignRequirements: {
      contentDeadline: "7 days after receipt",
      postingRequirements: ["Instagram Story", "Tag @glossier", "Use #GlossierPartner"],
      contentGuidelines: {
        tone: "Authentic and natural",
        style: "Lifestyle focused",
        restrictions: ["No competing brands", "No negative reviews"],
        suggestions: ["Show before/after", "Demonstrate product use", "Share honest experience"]
      },
      deliverables: {
        required: ["1 Instagram Story"],
        optional: ["Instagram Post", "Product Review"],
        timeline: "Within 7 days of product receipt"
      }
    },
    shippingInfo: {
      status: "Preparing for shipment",
      estimatedShipDate: "Feb 12, 2025",
      estimatedDelivery: "Feb 15-17, 2025",
      shippingMethod: "Standard shipping",
      trackingAvailable: false,
      address: {
        name: "Sarah Johnson",
        street: "123 Fashion Ave, Apt 4B",
        city: "New York",
        state: "NY",
        zipCode: "10001",
        country: "United States"
      }
    },
    communicationHistory: [
      {
        date: "Feb 9, 2025",
        time: "2:30 PM",
        type: "Approval Notification",
        sender: "Glossier Team",
        message: "Congratulations! Your application has been approved. We'll be shipping your skincare set within 3-5 business days.",
        status: "sent"
      },
      {
        date: "Feb 8, 2025",
        time: "11:45 AM",
        type: "Application Confirmation",
        sender: "System",
        message: "Thank you for applying to the Glossier Complete Skincare Set campaign. We'll review your application and get back to you within 24-48 hours.",
        status: "sent"
      }
    ]
  });

  const handleViewApplicationDetails = (applicationData: any) => {
    setSelectedApplicationForDetails(applicationData);
    setIsApplicationDetailsModalOpen(true);
    setApplicationDetailsStep(1);
  };

  // Follow Up Modal States
  const [isFollowUpModalOpen, setIsFollowUpModalOpen] = useState(false);
  const [followUpStep, setFollowUpStep] = useState(1);
  const [selectedApplicationForFollowUp, setSelectedApplicationForFollowUp] = useState<any>(null);
  const [followUpData, setFollowUpData] = useState({
    applicationInfo: {
      applicationId: "APP-2025-002",
      campaign: "Reformation - Summer Dress Collection",
      brandName: "Reformation",
      productValue: "$298",
      appliedDate: "Feb 10, 2025",
      status: "Under Review",
      expectedResponse: "Feb 12, 2025",
      daysWaiting: 2,
      urgencyLevel: "Medium"
    },
    followUpHistory: [
      {
        date: "Feb 10, 2025",
        time: "11:45 AM",
        type: "Application Submitted",
        action: "Initial application sent",
        status: "Completed",
        response: "Application received and under review"
      }
    ],
    communicationPreferences: {
      preferredMethod: "email",
      tone: "professional",
      frequency: "weekly",
      autoFollowUp: true,
      includeMetrics: true
    },
    followUpTemplates: [
      {
        id: "polite-inquiry",
        name: "Polite Status Inquiry",
        subject: "Following up on {Campaign} Application",
        tone: "Professional & Polite",
        urgency: "Low",
        content: "Hello {BrandName} team,\n\nI hope this message finds you well. I wanted to follow up on my application for the {Campaign} campaign that I submitted on {ApplicationDate}.\n\nI'm very excited about the opportunity to work with {BrandName} and showcase the {ProductName} to my engaged audience of {FollowerCount} followers.\n\nI understand you likely receive many applications, but I wanted to respectfully inquire about the status of my application and the expected timeline for a decision.\n\nThank you for your time and consideration.\n\nBest regards,\n{CreatorName}"
      },
      {
        id: "value-proposition",
        name: "Value Proposition Reminder",
        subject: "Additional Value for {Campaign} Partnership",
        tone: "Confident & Professional",
        urgency: "Medium", 
        content: "Hi {BrandName} team,\n\nI wanted to follow up on my {Campaign} application and share some additional context about the value I can bring to this partnership.\n\nSince submitting my application:\n• My engagement rate has increased to {EngagementRate}%\n• I've gained {NewFollowers} new followers\n• My recent fashion content has performed exceptionally well\n\nI'm particularly passionate about sustainable fashion and believe {BrandName}'s values align perfectly with my audience's interests. I have several creative content ideas that would authentically showcase the {ProductName} while driving meaningful engagement.\n\nI'd love to discuss this opportunity further at your convenience.\n\nBest,\n{CreatorName}"
      },
      {
        id: "urgent-follow-up",
        name: "Urgent Follow-Up",
        subject: "Time-Sensitive: {Campaign} Application Status",
        tone: "Urgent but Respectful",
        urgency: "High",
        content: "Hello {BrandName} team,\n\nI hope you're doing well. I'm following up on my application for the {Campaign} campaign submitted on {ApplicationDate}.\n\nAs we're approaching the campaign deadline, I wanted to check on the status of my application. If selected, I'm ready to begin content creation immediately and can deliver high-quality results within your timeline.\n\nMy metrics continue to grow:\n• {FollowerCount} engaged followers\n• {EngagementRate}% engagement rate\n• Proven track record with similar campaigns\n\nI'm very interested in this partnership and would appreciate any update you can provide.\n\nThank you for your consideration.\n\n{CreatorName}"
      }
    ],
    customMessage: {
      subject: "",
      content: "",
      tone: "professional",
      includeBrandMention: true,
      includeMetrics: true,
      includePortfolio: false,
      urgencyLevel: "medium"
    },
    brandContactInfo: {
      primaryContact: "partnerships@reformation.com",
      brandManager: "Jessica Martinez",
      socialMedia: "@reformation",
      responseTime: "2-3 business days",
      preferredContactTime: "9 AM - 5 PM PST"
    },
    followUpStrategies: [
      {
        strategy: "Email Follow-Up",
        description: "Professional email to brand partnership team",
        timing: "2-3 days after application",
        successRate: "65%",
        recommended: true
      },
      {
        strategy: "Social Media Engagement",
        description: "Engage with brand's recent posts professionally",
        timing: "Daily light engagement",
        successRate: "45%",
        recommended: true
      },
      {
        strategy: "Direct Message",
        description: "Polite DM through Instagram or other platforms",
        timing: "1 week after application",
        successRate: "35%",
        recommended: false
      },
      {
        strategy: "Phone Call",
        description: "Direct phone call to partnerships department",
        timing: "Only if very urgent",
        successRate: "25%",
        recommended: false
      }
    ]
  });

  const handleFollowUp = (applicationData: any) => {
    setSelectedApplicationForFollowUp(applicationData);
    setIsFollowUpModalOpen(true);
    setFollowUpStep(1);
  };

  // Similar Campaigns Modal States
  const [isSimilarCampaignsModalOpen, setIsSimilarCampaignsModalOpen] = useState(false);
  const [similarCampaignsStep, setSimilarCampaignsStep] = useState(1);
  const [selectedApplicationForSimilar, setSelectedApplicationForSimilar] = useState<any>(null);
  const [similarCampaignsData, setSimilarCampaignsData] = useState({
    originalApplication: {
      campaign: "Away - Carry-On Travel Set",
      brandName: "Away",
      category: "Lifestyle",
      productValue: "$445",
      status: "Rejected",
      appliedDate: "Feb 5, 2025",
      rejectionReason: "High competition - 1,247 applications for 15 spots",
      feedback: "Great profile! This campaign was highly competitive. We encourage you to apply for future Away campaigns."
    },
    matchingCriteria: {
      category: "Lifestyle",
      priceRange: "$300-500",
      audienceSize: "10K-25K followers",
      engagementRate: "4.5-6%",
      demographics: "Young professionals, travel enthusiasts",
      contentStyle: "Minimal, authentic lifestyle content"
    },
    similarCampaigns: [
      {
        id: "SC-001",
        brandName: "Calpak",
        brandLogo: "C",
        productName: "Travel Pro Collection",
        productImage: "🧳",
        productValue: "$399",
        category: "Lifestyle",
        minFollowers: 8000,
        minEngagement: 4.2,
        availableUnits: 35,
        applicants: 234,
        matchScore: 95,
        deadline: "Feb 28, 2025",
        description: "Professional travel gear for the modern traveler - luggage, packing cubes, and accessories",
        requiresPost: true,
        postRequirements: "1 Instagram post + 2 Stories showcasing travel setup",
        brandTags: ["#CalPakTravel", "#TravelInStyle"],
        estimatedApprovalChance: 78,
        competitionLevel: "Medium",
        averageResponseTime: "3-5 days",
        verified: true,
        reasons: ["Same lifestyle category", "Similar price point", "Travel theme match", "Comparable follower requirements"]
      },
      {
        id: "SC-002",
        brandName: "Monos",
        brandLogo: "M",
        productName: "Metro Collection Luggage",
        productImage: "✈️",
        productValue: "$425",
        category: "Lifestyle",
        minFollowers: 12000,
        minEngagement: 4.8,
        availableUnits: 20,
        applicants: 445,
        matchScore: 92,
        deadline: "Mar 5, 2025",
        description: "Sleek, durable luggage designed for urban travelers with a focus on style and functionality",
        requiresPost: true,
        postRequirements: "1 Instagram post + 1 Reel showing luggage features",
        brandTags: ["#MonosTravel", "#UrbanTravel"],
        estimatedApprovalChance: 65,
        competitionLevel: "High",
        averageResponseTime: "2-4 days",
        verified: true,
        reasons: ["Premium travel category", "Similar demographics", "Urban lifestyle focus", "Quality brand match"]
      },
      {
        id: "SC-003",
        brandName: "Béis",
        brandLogo: "B",
        productName: "The Weekender Set",
        productImage: "👜",
        productValue: "$385",
        category: "Lifestyle",
        minFollowers: 15000,
        minEngagement: 5.2,
        availableUnits: 28,
        applicants: 567,
        matchScore: 89,
        deadline: "Mar 10, 2025",
        description: "Stylish travel accessories and bags perfect for weekend getaways and everyday use",
        requiresPost: true,
        postRequirements: "2 Instagram posts showing different use cases",
        brandTags: ["#BéisTravel", "#WeekendVibes"],
        estimatedApprovalChance: 72,
        competitionLevel: "Medium-High",
        averageResponseTime: "1-3 days",
        verified: true,
        reasons: ["Travel accessories focus", "Weekend lifestyle", "Similar engagement needs", "Style-focused content"]
      },
      {
        id: "SC-004",
        brandName: "Paravel",
        brandLogo: "P",
        productName: "Sustainable Travel Collection",
        productImage: "🌱",
        productValue: "$350",
        category: "Lifestyle",
        minFollowers: 10000,
        minEngagement: 4.5,
        availableUnits: 42,
        applicants: 312,
        matchScore: 87,
        deadline: "Mar 15, 2025",
        description: "Eco-friendly travel gear made from recycled materials - perfect for conscious travelers",
        requiresPost: true,
        postRequirements: "1 Instagram post highlighting sustainability",
        brandTags: ["#ParavelTravel", "#SustainableTravel"],
        estimatedApprovalChance: 81,
        competitionLevel: "Medium",
        averageResponseTime: "2-4 days",
        verified: true,
        reasons: ["Sustainable focus", "Travel category", "Lower competition", "Growing brand awareness"]
      },
      {
        id: "SC-005",
        brandName: "July",
        brandLogo: "J",
        productName: "Smart Luggage Line",
        productImage: "📱",
        productValue: "$475",
        category: "Lifestyle",
        minFollowers: 18000,
        minEngagement: 5.5,
        availableUnits: 15,
        applicants: 892,
        matchScore: 85,
        deadline: "Feb 25, 2025",
        description: "Tech-enabled luggage with GPS tracking, built-in scale, and USB charging",
        requiresPost: true,
        postRequirements: "1 Instagram Reel demonstrating smart features",
        brandTags: ["#JulyLuggage", "#SmartTravel"],
        estimatedApprovalChance: 58,
        competitionLevel: "Very High",
        averageResponseTime: "5-7 days",
        verified: true,
        reasons: ["Premium tech luggage", "Innovation focus", "Higher value point", "Tech-savvy audience"]
      }
    ],
    algorithms: {
      matchingFactors: [
        { factor: "Product Category", weight: 25, score: 100 },
        { factor: "Price Range", weight: 20, score: 95 },
        { factor: "Audience Demographics", weight: 20, score: 88 },
        { factor: "Content Requirements", weight: 15, score: 82 },
        { factor: "Brand Aesthetic", weight: 10, score: 76 },
        { factor: "Engagement Rate", weight: 10, score: 91 }
      ],
      personalizedScoring: {
        previousApprovals: ["Beauty: 78%", "Fashion: 65%", "Lifestyle: 72%"],
        contentStyle: "Minimal, authentic, lifestyle-focused",
        audienceInsights: "25-35 years, urban professionals, travel interested",
        engagementPatterns: "High story engagement, moderate post likes",
        optimalPostingTimes: "Tue-Thu 11AM-2PM, Weekends 9AM-12PM"
      }
    },
    actionPlan: {
      immediateActions: [
        "Apply to Paravel (81% approval chance, lower competition)",
        "Apply to Calpak (78% approval chance, good match)",
        "Save Béis for next week (currently high volume)"
      ],
      strategicTiming: [
        "Calpak: Apply within 3 days (peak review period)",
        "Paravel: Apply by end of week (sustainability trend peak)",
        "Monos: Wait 1 week (let current wave of applications settle)"
      ],
      contentPreparation: [
        "Create travel mood board for applications",
        "Prepare lifestyle travel content examples", 
        "Update bio to highlight travel content focus",
        "Gather metrics for travel-related posts"
      ]
    }
  });

  const handleSimilarCampaigns = (applicationData: any) => {
    setSelectedApplicationForSimilar(applicationData);
    setIsSimilarCampaignsModalOpen(true);
    setSimilarCampaignsStep(1);
  };

  // Upload Content Modal States
  const [isUploadContentModalOpen, setIsUploadContentModalOpen] = useState(false);
  const [uploadContentStep, setUploadContentStep] = useState(1);
  const [selectedApplicationForUpload, setSelectedApplicationForUpload] = useState<any>(null);
  const [uploadContentData, setUploadContentData] = useState({
    campaign: {
      brandName: "Sephora",
      productName: "Holiday Beauty Box",
      productValue: "$185",
      contentRequirements: "One Instagram Story mentioning @sephora within 7 days",
      brandTags: ["#SephoraPartner", "#HolidayBeauty"],
      dueDate: "Feb 19, 2025",
      status: "Delivered",
      tracking: "#1Z999AA1234567890"
    },
    contentGuidelines: {
      platforms: ["Instagram Story", "Instagram Post"],
      format: ["Photo", "Video", "Carousel"],
      timing: "Within 7 days of delivery",
      hashtags: ["#SephoraPartner", "#HolidayBeauty", "#Gifted"],
      mentions: ["@sephora"],
      disclosure: "#ad or #gifted required by FTC",
      quality: "High-resolution images, good lighting",
      style: "Authentic, lifestyle-focused content"
    },
    uploadProgress: {
      currentStep: "Content Creation",
      totalSteps: 4,
      completed: ["Product Received", "Unboxing Photos"],
      pending: ["Content Creation", "Post Scheduling"],
      timeline: "2 days remaining"
    },
    contentLibrary: [
      {
        id: "CL-001",
        type: "Unboxing Video",
        platform: "Instagram Story",
        status: "Draft",
        thumbnail: "📱",
        duration: "45 seconds",
        created: "Feb 11, 2025",
        likes: 0,
        engagement: "0%",
        compliance: "Pending Review"
      },
      {
        id: "CL-002", 
        type: "Product Showcase",
        platform: "Instagram Post",
        status: "Ready to Post",
        thumbnail: "📸",
        dimensions: "1080x1080",
        created: "Feb 12, 2025",
        likes: 0,
        engagement: "0%",
        compliance: "Approved"
      },
      {
        id: "CL-003",
        type: "Tutorial Video",
        platform: "Instagram Reel",
        status: "In Progress",
        thumbnail: "🎬",
        duration: "30 seconds",
        created: "Feb 13, 2025",
        likes: 0,
        engagement: "0%",
        compliance: "Not Submitted"
      }
    ],
    analytics: {
      totalUploads: 12,
      successRate: 94,
      avgEngagement: 4.2,
      topPerforming: "Tutorial Videos",
      brandSatisfaction: 98,
      complianceRate: 100,
      responseRate: "Within 24 hours"
    },
    submissionTracking: {
      requirementsMet: 75,
      deadlineStatus: "On Track", 
      brandApproval: "Pending",
      paymentStatus: "Scheduled",
      nextSteps: [
        "Complete final content piece",
        "Submit for brand review",
        "Schedule content posting",
        "Track engagement metrics"
      ]
    },
    brandFeedback: {
      previousCampaigns: [
        {
          campaign: "Summer Collection",
          rating: 5,
          feedback: "Excellent content quality and authentic storytelling",
          date: "Jan 2025"
        },
        {
          campaign: "Black Friday Sale",
          rating: 4.8,
          feedback: "Great engagement rates and professional photography",
          date: "Nov 2024"
        }
      ],
      currentPreferences: [
        "Natural lighting preferred",
        "Include product details in caption",
        "Show real-world usage scenarios",
        "Maintain authentic voice and style"
      ]
    }
  });

  const handleUploadContent = (applicationData: any) => {
    setSelectedApplicationForUpload(applicationData);
    setIsUploadContentModalOpen(true);
    setUploadContentStep(1);
  };

  // Track Package Modal States
  const [isTrackPackageModalOpen, setIsTrackPackageModalOpen] = useState(false);
  const [trackPackageStep, setTrackPackageStep] = useState(1);
  const [selectedApplicationForTracking, setSelectedApplicationForTracking] = useState<any>(null);
    timeline: [
      {
        id: "TL-001",
        date: "Feb 3, 2025",
        time: "9:15 AM",
        status: "Label Created",
        location: "Sephora Warehouse - NJ",
        description: "Shipping label created and package prepared for pickup",
        icon: "📦",
        completed: true
      },
      {
        id: "TL-002",
        date: "Feb 3, 2025",
        time: "3:45 PM",
        status: "Package Picked Up",
        location: "Sephora Warehouse - NJ",
        description: "Package picked up by UPS driver",
        icon: "🚚",
        completed: true
      },
      {
        id: "TL-003",
        date: "Feb 4, 2025",
        time: "1:20 AM",
        status: "Departed Facility",
        location: "Newark, NJ",
        description: "Package departed from origin facility",
        icon: "🏭",
        completed: true
      },
      {
        id: "TL-004",
        date: "Feb 5, 2025",
        time: "11:30 AM",
        status: "In Transit",
        location: "Philadelphia, PA",
        description: "Package in transit to next facility",
        icon: "🚛",
        completed: true
      },
      {
        id: "TL-005",
        date: "Feb 7, 2025",
        time: "7:45 AM",
        status: "Arrived at Facility",
        location: "Regional Sort Facility - Your State",
        description: "Package arrived at regional distribution center",
        icon: "🏪",
        completed: true
      },
      {
        id: "TL-006",
        date: "Feb 10, 2025",
        time: "6:15 AM",
        status: "Departed Facility",
        location: "Regional Sort Facility - Your State",
        description: "Package departed for local delivery facility",
        icon: "🚐",
        completed: true
      },
      {
        id: "TL-007",
        date: "Feb 11, 2025",
        time: "2:30 PM",
        status: "Arrived at Local Facility",
        location: "Local Facility - Your City",
        description: "Package arrived at local delivery facility",
        icon: "🏢",
        completed: true
      },
      {
        id: "TL-008",
        date: "Feb 12, 2025",
        time: "8:00 AM",
        status: "Out for Delivery",
        location: "Local Facility - Your City",
        description: "Package loaded on delivery vehicle for final delivery",
        icon: "🚚",
        completed: true,
        current: true
      },
      {
        id: "TL-009",
        date: "Feb 12, 2025",
        time: "Expected by 6:00 PM",
        status: "Delivered",
        location: "Your Address",
        description: "Package delivered to recipient",
        icon: "✅",
        completed: false,
        pending: true
      }
    ]
  });

  const [trackingData, setTrackingData] = useState({
    shipment: {
      trackingNumber: "#1Z999AA1234567890",
      carrier: "UPS",
      serviceName: "UPS Ground",
      packageWeight: "2.5 lbs",
      packageDimensions: "12x8x4 inches",
      shippedDate: "Feb 3, 2025",
      estimatedDelivery: "Feb 12, 2025",
      actualDelivery: null,
      status: "Out for Delivery",
      currentLocation: "Local Facility - Your City",
      recipientName: "Your Name",
      recipientAddress: "123 Main St, Your City, State 12345"
    },
    timeline: [
      {
        id: "TL-001",
        date: "Feb 3, 2025",
        time: "9:15 AM",
        status: "Label Created",
        location: "Sephora Warehouse - NJ",
        description: "Shipping label created and package prepared for pickup",
        icon: "📦",
        completed: true
      },
      {
        id: "TL-002",
        date: "Feb 3, 2025",
        time: "3:45 PM",
        status: "Package Picked Up",
        location: "Sephora Warehouse - NJ",
        description: "Package picked up by UPS driver",
        icon: "🚚",
        completed: true
      },
      {
        id: "TL-003",
        date: "Feb 4, 2025",
        time: "1:20 AM",
        status: "Departed Facility",
        location: "Newark, NJ",
        description: "Package departed from origin facility",
        icon: "🏭",
        completed: true
      },
      {
        id: "TL-004",
        date: "Feb 5, 2025",
        time: "11:30 AM",
        status: "In Transit",
        location: "Philadelphia, PA",
        description: "Package in transit to next facility",
        icon: "🚛",
        completed: true
      },
      {
        id: "TL-005",
        date: "Feb 7, 2025",
        time: "7:45 AM",
        status: "Arrived at Facility",
        location: "Regional Sort Facility - Your State",
        description: "Package arrived at regional distribution center",
        icon: "🏪",
        completed: true
      },
      {
        id: "TL-006",
        date: "Feb 10, 2025",
        time: "6:15 AM",
        status: "Departed Facility",
        location: "Regional Sort Facility - Your State",
        description: "Package departed for local delivery facility",
        icon: "🚐",
        completed: true
      },
      {
        id: "TL-007",
        date: "Feb 11, 2025",
        time: "2:30 PM",
        status: "Arrived at Local Facility",
        location: "Local Facility - Your City",
        description: "Package arrived at local delivery facility",
        icon: "🏢",
        completed: true
      },
      {
        id: "TL-008",
        date: "Feb 12, 2025",
        time: "8:00 AM",
        status: "Out for Delivery",
        location: "Local Facility - Your City",
        description: "Package loaded on delivery vehicle for final delivery",
        icon: "🚚",
        completed: true,
        current: true
      },
      {
        id: "TL-009",
        date: "Feb 12, 2025",
        time: "Expected by 6:00 PM",
        status: "Delivered",
        location: "Your Address",
        description: "Package delivered to recipient",
        icon: "✅",
        completed: false,
        pending: true
      }
    ],
    deliveryOptions: {
      signatureRequired: false,
      deliveryInstructions: "Leave at front door",
      alternateDeliveryDate: "Feb 13, 2025",
      holdAtLocation: "UPS Customer Center - 456 Commerce St",
      deliveryWindow: "10:00 AM - 6:00 PM",
      authorizedLocation: "Front porch, behind flower pot"
    },
    notifications: {
      sms: "+1 (555) 123-4567",
      email: "your.email@example.com",
      preferences: ["Delivery Attempt", "Out for Delivery", "Delivered", "Exception"],
      frequency: "All Updates"
    },
    packageDetails: {
      contents: [
        {
          item: "Sephora Holiday Beauty Box",
          description: "Curated selection of premium beauty products",
          value: "$185",
          quantity: 1
        }
      ],
      specialHandling: "Fragile",
      insuranceValue: "$200",
      declaredValue: "$185",
      customsInfo: "Not Applicable (Domestic)"
    },
    analytics: {
      averageDeliveryTime: "5-7 business days",
      onTimeDeliveryRate: 94,
      carrierRating: 4.6,
      deliveryAttempts: 1,
      rescheduledDeliveries: 0,
      packageCondition: "Excellent"
    },
    supportActions: {
      contactCarrier: "1-800-PICK-UPS",
      reportIssue: "Available 24/7",
      fileInsuranceClaim: "Within 60 days",
      trackingHelp: "Online chat available",
      deliveryPreferences: "Manage online or via app"
    }
  });

  const handleTrackPackage = (applicationData: any) => {
    setSelectedApplicationForTracking(applicationData);
    setIsTrackPackageModalOpen(true);
    setTrackPackageStep(1);
  };

  // Find Similar Campaigns Modal States
  const [isFindSimilarModalOpen, setIsFindSimilarModalOpen] = useState(false);
  const [findSimilarStep, setFindSimilarStep] = useState(1);
  const [selectedUserForSimilar, setSelectedUserForSimilar] = useState<any>(null);
  const [similarCampaignsData, setSimilarCampaignsData] = useState({
    userProfile: {
      name: "Your Creator Profile",
      followers: 12400,
      engagement: 4.8,
      niche: ["Beauty", "Lifestyle", "Fashion"],
      approvedCampaigns: 23,
      successRate: 68,
      averageDeliveryTime: "7 days",
      preferredBrands: ["Sephora", "Glossier", "Reformation", "Fenty Beauty"],
      contentStyle: "Authentic lifestyle content with natural lighting",
      audienceDemographics: {
        ageRange: "18-34",
        topLocations: ["United States", "Canada", "United Kingdom"],
        genderSplit: "75% Female, 25% Male",
        interests: ["Beauty", "Fashion", "Wellness", "Travel"]
      }
    },
    matchingAlgorithm: {
      criteriaWeighting: {
        brandAlignment: 35,
        audienceMatch: 25,
        engagementFit: 20,
        contentStyle: 15,
        pastSuccess: 5
      },
      aiConfidence: 94,
      analysisDepth: "Deep Learning Analysis",
      dataPoints: 1247,
      lastUpdated: "Feb 12, 2025 - 2:30 PM"
    },
    similarCampaigns: [
      {
        id: "SC-001",
        brandName: "Fenty Beauty",
        brandLogo: "F",
        productName: "Soft Matte Complexion Collection",
        productImage: "💄",
        productValue: "$210",
        category: "Beauty",
        matchScore: 94,
        applicationDeadline: "Feb 18, 2025",
        availableUnits: 35,
        currentApplicants: 89,
        requirements: {
          minFollowers: 8000,
          minEngagement: 4.0,
          contentRequired: "Instagram Post + Story",
          postTimeline: "Within 10 days"
        },
        matchReasons: [
          "Strong beauty content alignment (98% match)",
          "Similar audience demographics to your successful campaigns",
          "Brand previously approved your applications",
          "Engagement rate exceeds minimum requirements"
        ],
        successPrediction: {
          approvalChance: 89,
          competitionLevel: "Medium",
          optimalApplicationTime: "Within 2 days",
          recommendedApproach: "Highlight recent beauty collaborations"
        },
        brandInsights: {
          responseTime: "24-48 hours",
          approvalRate: 42,
          contentPreferences: ["Diverse representation", "Natural lighting", "Real-world application"],
          previousFeedback: "Excellent engagement rates and authentic storytelling"
        }
      },
      {
        id: "SC-002",
        brandName: "The Ordinary",
        brandLogo: "T",
        productName: "Complete Skincare Routine Bundle",
        productImage: "🧴",
        productValue: "$95",
        category: "Skincare",
        matchScore: 91,
        applicationDeadline: "Feb 22, 2025",
        availableUnits: 50,
        currentApplicants: 156,
        requirements: {
          minFollowers: 5000,
          minEngagement: 3.5,
          contentRequired: "Educational content preferred",
          postTimeline: "Within 14 days"
        },
        matchReasons: [
          "Educational content style matches brand values",
          "Skincare niche alignment (95% match)",
          "Audience age demographic perfect fit",
          "Previous skincare campaigns showed high engagement"
        ],
        successPrediction: {
          approvalChance: 82,
          competitionLevel: "High",
          optimalApplicationTime: "Apply immediately",
          recommendedApproach: "Focus on ingredient education and routine building"
        },
        brandInsights: {
          responseTime: "3-5 days",
          approvalRate: 35,
          contentPreferences: ["Educational content", "Before/after results", "Scientific approach"],
          previousFeedback: "Appreciate detailed product explanations"
        }
      },
      {
        id: "SC-003",
        brandName: "Glow Recipe",
        brandLogo: "G",
        productName: "K-Beauty Essentials Set",
        productImage: "✨",
        productValue: "$155",
        category: "K-Beauty",
        matchScore: 88,
        applicationDeadline: "Feb 25, 2025",
        availableUnits: 40,
        currentApplicants: 203,
        requirements: {
          minFollowers: 10000,
          minEngagement: 4.2,
          contentRequired: "Instagram Post + Reel",
          postTimeline: "Within 7 days"
        },
        matchReasons: [
          "K-beauty content experience from previous campaigns",
          "Engagement rate significantly above minimum",
          "Aesthetic style matches brand guidelines",
          "Audience shows high interest in Korean skincare"
        ],
        successPrediction: {
          approvalChance: 76,
          competitionLevel: "High",
          optimalApplicationTime: "Within 3 days",
          recommendedApproach: "Showcase K-beauty routine knowledge"
        },
        brandInsights: {
          responseTime: "2-4 days",
          approvalRate: 28,
          contentPreferences: ["Aesthetic visuals", "Routine integration", "Glass skin focus"],
          previousFeedback: "Love the authentic approach to K-beauty"
        }
      },
      {
        id: "SC-004",
        brandName: "Summer Fridays",
        brandLogo: "S",
        productName: "Jet Lag Recovery Skincare Kit",
        productImage: "🌅",
        productValue: "$125",
        category: "Lifestyle Beauty",
        matchScore: 85,
        applicationDeadline: "Feb 20, 2025",
        availableUnits: 25,
        currentApplicants: 134,
        requirements: {
          minFollowers: 7500,
          minEngagement: 3.8,
          contentRequired: "Lifestyle integration preferred",
          postTimeline: "Within 12 days"
        },
        matchReasons: [
          "Lifestyle content integration matches brand positioning",
          "Travel content from your profile aligns with jet lag theme",
          "Consistent posting schedule matches brand expectations",
          "Previous wellness campaigns showed strong performance"
        ],
        successPrediction: {
          approvalChance: 73,
          competitionLevel: "Medium-High",
          optimalApplicationTime: "Within 4 days",
          recommendedApproach: "Highlight travel lifestyle and skincare routine"
        },
        brandInsights: {
          responseTime: "24-72 hours",
          approvalRate: 38,
          contentPreferences: ["Lifestyle integration", "Travel themes", "Self-care focus"],
          previousFeedback: "Appreciate authentic lifestyle content"
        }
      }
    ],
    applicationStrategy: {
      recommendedOrder: [
        {
          campaign: "Fenty Beauty",
          priority: "High",
          timing: "Apply within 24 hours",
          reason: "Highest match score and approval probability"
        },
        {
          campaign: "The Ordinary", 
          priority: "High",
          timing: "Apply within 48 hours",
          reason: "Strong educational content alignment"
        },
        {
          campaign: "Summer Fridays",
          priority: "Medium",
          timing: "Apply within 3-4 days",
          reason: "Good lifestyle integration potential"
        },
        {
          campaign: "Glow Recipe",
          priority: "Medium",
          timing: "Apply within 5 days",
          reason: "High competition but strong aesthetic match"
        }
      ],
      optimizationTips: [
        "Apply to beauty campaigns during weekdays for better visibility",
        "Mention specific product benefits in your application",
        "Highlight engagement rates from similar past collaborations",
        "Include examples of educational content for skincare brands"
      ],
      timingStrategy: "Stagger applications 12-24 hours apart to avoid overwhelming brands"
    },
    performanceInsights: {
      currentSuccess: {
        totalMatches: 47,
        highConfidenceMatches: 12,
        appliedToCampaigns: 8,
        approvalRate: 62,
        averageMatchScore: 83
      },
      trendAnalysis: {
        bestPerformingCategories: ["Beauty", "Lifestyle", "Wellness"],
        optimalPostingTimes: "Tuesday-Thursday 11AM-2PM",
        seasonalTrends: "Skincare campaigns peak in January-March",
        audienceGrowthRate: "+12% monthly"
      },
      improvementAreas: [
        "Consider expanding into fitness/wellness niche (growing demand)",
        "Increase video content for better engagement with beauty brands",
        "Build relationships with sustainable beauty brands (emerging trend)",
        "Develop more educational content for skincare campaigns"
      ]
    }
  });

  const handleFindSimilarCampaigns = (userData: any) => {
    setSelectedUserForSimilar(userData);
    setIsFindSimilarModalOpen(true);
    setFindSimilarStep(1);
  };

  // Export Applications Modal States
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportStep, setExportStep] = useState(1);
  const [selectedExportData, setSelectedExportData] = useState<any>(null);
  const [exportApplicationsData, setExportApplicationsData] = useState({
    exportSummary: {
      totalApplications: 47,
      dateRange: "Jan 2024 - Feb 2025",
      totalValue: "$15.2K",
      categories: ["Beauty", "Fashion", "Lifestyle", "Wellness"],
      brands: 23,
      successRate: 68,
      averageResponseTime: "3.2 days",
      lastExport: "Never"
    },
    filterOptions: {
      dateRanges: [
        { label: "All Time", value: "all", applications: 47 },
        { label: "Last 30 Days", value: "30d", applications: 8 },
        { label: "Last 90 Days", value: "90d", applications: 18 },
        { label: "Last 6 Months", value: "6m", applications: 31 },
        { label: "Last Year", value: "1y", applications: 42 },
        { label: "Custom Range", value: "custom", applications: 0 }
      ],
      statusFilters: [
        { label: "All Statuses", value: "all", count: 47 },
        { label: "Approved", value: "approved", count: 23 },
        { label: "Pending", value: "pending", count: 16 },
        { label: "Rejected", value: "rejected", count: 6 },
        { label: "Shipped", value: "shipped", count: 18 },
        { label: "Delivered", value: "delivered", count: 15 }
      ],
      categoryFilters: [
        { label: "All Categories", value: "all", count: 47 },
        { label: "Beauty", value: "beauty", count: 18 },
        { label: "Fashion", value: "fashion", count: 14 },
        { label: "Lifestyle", value: "lifestyle", count: 9 },
        { label: "Wellness", value: "wellness", count: 6 }
      ],
      dataFields: [
        { field: "Application ID", included: true, description: "Unique identifier for each application" },
        { field: "Brand Name", included: true, description: "Company or brand name" },
        { field: "Product Name", included: true, description: "Name of the gifted product" },
        { field: "Product Value", included: true, description: "Retail value of the product" },
        { field: "Category", included: true, description: "Product category (Beauty, Fashion, etc.)" },
        { field: "Application Date", included: true, description: "Date application was submitted" },
        { field: "Status", included: true, description: "Current application status" },
        { field: "Response Date", included: true, description: "Date brand responded to application" },
        { field: "Approval Date", included: false, description: "Date application was approved (if applicable)" },
        { field: "Shipping Date", included: false, description: "Date product was shipped" },
        { field: "Tracking Number", included: false, description: "Package tracking information" },
        { field: "Content Requirements", included: false, description: "Required content posting details" },
        { field: "Engagement Metrics", included: false, description: "Post performance data" },
        { field: "Brand Feedback", included: false, description: "Comments from brand partners" },
        { field: "Commission Earned", included: false, description: "Affiliate commission amount" }
      ]
    },
    exportFormats: [
      {
        format: "CSV",
        description: "Comma-separated values, compatible with Excel and Google Sheets",
        fileSize: "~45 KB",
        recommended: true,
        features: ["Easy to import", "Universal compatibility", "Lightweight"]
      },
      {
        format: "Excel (.xlsx)",
        description: "Microsoft Excel format with advanced formatting",
        fileSize: "~125 KB",
        recommended: false,
        features: ["Rich formatting", "Multiple sheets", "Charts and graphs"]
      },
      {
        format: "PDF",
        description: "Formatted report with visual presentation",
        fileSize: "~280 KB",
        recommended: false,
        features: ["Professional layout", "Print-ready", "Visual charts"]
      },
      {
        format: "JSON",
        description: "Machine-readable format for developers",
        fileSize: "~35 KB",
        recommended: false,
        features: ["API compatible", "Structured data", "Programmatic access"]
      }
    ],
    previewData: {
      sampleApplications: [
        {
          applicationId: "APP-2025-001",
          brandName: "Glossier",
          productName: "Complete Skincare Set",
          productValue: "$150",
          category: "Beauty",
          applicationDate: "2025-02-08",
          status: "Approved",
          responseDate: "2025-02-09",
          approvalDate: "2025-02-09",
          shippingDate: "2025-02-10",
          trackingNumber: "#1Z999AA1234567890",
          contentRequirements: "Instagram Story within 7 days",
          engagementMetrics: "2.4K views, 4.8% engagement",
          brandFeedback: "Excellent content quality",
          commissionEarned: "$15.00"
        },
        {
          applicationId: "APP-2025-002",
          brandName: "Sephora",
          productName: "Holiday Beauty Box",
          productValue: "$185",
          category: "Beauty",
          applicationDate: "2025-01-25",
          status: "Delivered",
          responseDate: "2025-01-26",
          approvalDate: "2025-01-26",
          shippingDate: "2025-02-03",
          trackingNumber: "#1Z999BB9876543210",
          contentRequirements: "Instagram Story + Post within 7 days",
          engagementMetrics: "3.1K views, 5.2% engagement",
          brandFeedback: "Great authentic storytelling",
          commissionEarned: "$22.50"
        },
        {
          applicationId: "APP-2025-003",
          brandName: "Reformation",
          productName: "Summer Dress Collection",
          productValue: "$298",
          category: "Fashion",
          applicationDate: "2025-01-15",
          status: "Pending",
          responseDate: null,
          approvalDate: null,
          shippingDate: null,
          trackingNumber: null,
          contentRequirements: "No posting required",
          engagementMetrics: null,
          brandFeedback: null,
          commissionEarned: null
        }
      ],
      totalRecords: 47,
      estimatedFileSize: "45 KB",
      generationTime: "~2-3 seconds"
    },
    analyticsData: {
      exportHistory: [
        {
          date: "Never exported before",
          format: null,
          recordCount: 0,
          fileSize: null
        }
      ],
      usageStats: {
        mostExportedCategory: "Beauty",
        averageExportsPerMonth: 0,
        peakExportPeriod: "End of month",
        popularFormats: ["CSV (recommended)", "Excel", "PDF"]
      },
      dataInsights: {
        applicationTrends: [
          "Most applications submitted on Mondays and Tuesdays",
          "Beauty category has highest approval rate (72%)",
          "Average response time has improved by 15% over last 6 months",
          "Premium brands typically require 48-72 hours for response"
        ],
        exportRecommendations: [
          "Export monthly for better tracking and analysis",
          "Include engagement metrics for performance optimization",
          "Use CSV format for easy integration with analytics tools",
          "Filter by status to focus on successful campaigns"
        ]
      }
    },
    automationFeatures: {
      scheduledExports: {
        available: true,
        frequencies: ["Weekly", "Monthly", "Quarterly"],
        emailDelivery: true,
        cloudStorage: ["Google Drive", "Dropbox", "OneDrive"]
      },
      customReports: {
        templates: [
          "Monthly Performance Report",
          "Brand Partnership Summary",
          "Campaign Success Analysis",
          "Revenue Tracking Report"
        ],
        customization: ["Date ranges", "Metrics selection", "Visual formatting", "Automated insights"]
      },
      apiAccess: {
        available: false,
        comingSoon: true,
        features: ["Real-time data", "Webhook notifications", "Custom integrations", "Programmatic exports"]
      }
    }
  });

  const handleExportApplications = (exportData: any) => {
    setSelectedExportData(exportData);
    setIsExportModalOpen(true);
    setExportStep(1);
  };

  // Set Alerts Modal States
  const [isSetAlertsModalOpen, setIsSetAlertsModalOpen] = useState(false);
  const [alertsStep, setAlertsStep] = useState(1);
  const [selectedAlertsData, setSelectedAlertsData] = useState<any>(null);
  const [alertsSystemData, setAlertsSystemData] = useState({
    currentAlerts: {
      activeAlerts: 8,
      totalNotifications: 156,
      lastNotification: "2 hours ago",
      notificationChannels: ["Email", "SMS", "Push", "In-App"],
      alertTypes: ["New Campaigns", "Price Drops", "Deadlines", "Status Updates"],
      response: "Within 5 minutes",
      successRate: 94
    },
    alertCategories: [
      {
        category: "Campaign Matching",
        description: "Get notified when new campaigns match your profile",
        alertTypes: [
          {
            type: "Perfect Match",
            description: "95%+ match score campaigns",
            enabled: true,
            frequency: "Immediate",
            lastTriggered: "2 hours ago",
            totalTriggers: 12,
            priority: "High"
          },
          {
            type: "Good Match", 
            description: "80-94% match score campaigns",
            enabled: true,
            frequency: "Daily digest",
            lastTriggered: "Yesterday",
            totalTriggers: 34,
            priority: "Medium"
          },
          {
            type: "Brand-Specific",
            description: "New campaigns from your preferred brands",
            enabled: false,
            frequency: "Immediate",
            lastTriggered: "3 days ago",
            totalTriggers: 8,
            priority: "Medium"
          },
          {
            type: "Category Alerts",
            description: "Campaigns in your top categories (Beauty, Fashion)",
            enabled: true,
            frequency: "Twice daily",
            lastTriggered: "4 hours ago",
            totalTriggers: 45,
            priority: "Low"
          }
        ]
      },
      {
        category: "Application Updates",
        description: "Track the status of your submitted applications",
        alertTypes: [
          {
            type: "Status Changes",
            description: "Application approved, rejected, or under review",
            enabled: true,
            frequency: "Immediate",
            lastTriggered: "6 hours ago",
            totalTriggers: 23,
            priority: "High"
          },
          {
            type: "Shipping Updates",
            description: "Package shipped, out for delivery, delivered",
            enabled: true,
            frequency: "Real-time",
            lastTriggered: "1 day ago",
            totalTriggers: 18,
            priority: "High"
          },
          {
            type: "Content Deadlines",
            description: "Reminders for content posting requirements",
            enabled: true,
            frequency: "24h & 48h before",
            lastTriggered: "2 days ago",
            totalTriggers: 15,
            priority: "Medium"
          },
          {
            type: "Brand Communication",
            description: "Messages or feedback from brand partners",
            enabled: false,
            frequency: "Immediate",
            lastTriggered: "1 week ago",
            totalTriggers: 7,
            priority: "Medium"
          }
        ]
      },
      {
        category: "Performance & Analytics",
        description: "Insights about your campaign performance",
        alertTypes: [
          {
            type: "Engagement Milestones",
            description: "When your content hits engagement goals",
            enabled: false,
            frequency: "Daily",
            lastTriggered: "3 days ago",
            totalTriggers: 9,
            priority: "Low"
          },
          {
            type: "Monthly Reports",
            description: "Comprehensive performance summaries",
            enabled: true,
            frequency: "Monthly",
            lastTriggered: "Feb 1, 2025",
            totalTriggers: 3,
            priority: "Low"
          },
          {
            type: "Achievement Unlocks",
            description: "New badges or milestone achievements",
            enabled: true,
            frequency: "When earned",
            lastTriggered: "1 week ago",
            totalTriggers: 5,
            priority: "Low"
          }
        ]
      },
      {
        category: "Market Intelligence",
        description: "Industry trends and opportunities",
        alertTypes: [
          {
            type: "Trending Brands",
            description: "New brands joining the platform",
            enabled: false,
            frequency: "Weekly",
            lastTriggered: "1 week ago",
            totalTriggers: 4,
            priority: "Low"
          },
          {
            type: "Price Changes",
            description: "Product value increases or special offers",
            enabled: true,
            frequency: "When detected",
            lastTriggered: "5 days ago",
            totalTriggers: 11,
            priority: "Medium"
          },
          {
            type: "Competitor Activity",
            description: "Insights from similar creators' successes",
            enabled: false,
            frequency: "Weekly digest",
            lastTriggered: "Never",
            totalTriggers: 0,
            priority: "Low"
          }
        ]
      }
    ],
    notificationChannels: [
      {
        channel: "Email",
        enabled: true,
        address: "your.email@example.com",
        frequency: "Immediate + Daily digest",
        lastSent: "2 hours ago",
        totalSent: 89,
        openRate: 76,
        preferences: {
          htmlFormat: true,
          includeSummary: true,
          attachAnalytics: false,
          groupSimilar: true
        }
      },
      {
        channel: "SMS",
        enabled: true,
        number: "+1 (555) 123-4567",
        frequency: "High priority only",
        lastSent: "Yesterday",
        totalSent: 23,
        deliveryRate: 98,
        preferences: {
          quietHours: "10 PM - 8 AM",
          weekendsOnly: false,
          emergencyOverride: true,
          shortFormat: true
        }
      },
      {
        channel: "Push Notifications",
        enabled: true,
        device: "iPhone, Desktop Chrome",
        frequency: "All alerts",
        lastSent: "3 hours ago",
        totalSent: 156,
        clickThrough: 34,
        preferences: {
          showPreview: true,
          soundEnabled: true,
          badgeCount: true,
          quietHours: "11 PM - 7 AM"
        }
      },
      {
        channel: "In-App Notifications",
        enabled: true,
        location: "Dashboard bell icon",
        frequency: "All activity",
        lastSeen: "1 hour ago",
        totalReceived: 203,
        readRate: 89,
        preferences: {
          autoMarkRead: false,
          groupByType: true,
          showTimestamp: true,
          persistDuration: "30 days"
        }
      }
    ],
    smartFeatures: {
      aiOptimization: {
        enabled: true,
        description: "AI learns your preferences and optimizes alert timing",
        features: [
          "Optimal notification timing based on your activity patterns",
          "Priority scoring based on your past engagement",
          "Duplicate alert prevention and smart grouping",
          "Predictive alerts for campaigns likely to interest you"
        ],
        performance: {
          accuracyRate: 91,
          falsePositiveRate: 4,
          engagementImprovement: 23,
          timesSaved: "~15 minutes daily"
        }
      },
      batchProcessing: {
        enabled: false,
        description: "Group related alerts into digestible batches",
        options: [
          "Hourly batches (max 5 alerts per batch)",
          "Morning & Evening summaries",
          "Weekend batch delivery",
          "Priority-based batching"
        ]
      },
      contextualFiltering: {
        enabled: true,
        description: "Filter alerts based on your current activity and availability",
        filters: [
          "Don't notify during content creation hours",
          "Reduce alerts during high application periods",
          "Pause non-urgent alerts during vacations",
          "Prioritize deadline alerts during busy periods"
        ]
      }
    },
    analytics: {
      alertEffectiveness: {
        totalAlertsReceived: 1247,
        alertsActedUpon: 834,
        actionRate: 67,
        averageResponseTime: "12 minutes",
        mostEffectiveType: "Perfect Match Campaigns",
        leastEffectiveType: "Competitor Activity",
        peakActivityHours: "9 AM - 11 AM, 2 PM - 4 PM"
      },
      recentActivity: [
        {
          date: "Feb 12, 2025",
          time: "2:15 PM",
          alert: "Perfect Match Campaign",
          brand: "Fenty Beauty",
          action: "Applied",
          status: "Approved",
          value: "$210"
        },
        {
          date: "Feb 12, 2025", 
          time: "10:30 AM",
          alert: "Shipping Update",
          brand: "Sephora",
          action: "Package delivered",
          status: "Content pending",
          value: "$185"
        },
        {
          date: "Feb 11, 2025",
          time: "4:45 PM",
          alert: "Application Status",
          brand: "Glossier",
          action: "Viewed",
          status: "Under review",
          value: "$150"
        },
        {
          date: "Feb 11, 2025",
          time: "9:20 AM",
          alert: "Content Deadline",
          brand: "Summer Fridays",
          action: "Content posted",
          status: "Completed",
          value: "$125"
        }
      ],
      optimizationSuggestions: [
        "Enable brand-specific alerts for your top 5 preferred brands",
        "Consider batching low-priority alerts to reduce notification fatigue",
        "Your engagement is highest with immediate notifications - keep current settings",
        "Weekend alerts have 45% lower action rate - consider pausing non-urgent alerts"
      ]
    },
    automation: {
      autoActions: {
        available: true,
        enabled: false,
        actions: [
          {
            trigger: "Perfect match campaign (95%+ score)",
            action: "Auto-apply with saved preferences",
            enabled: false,
            safetyCheck: "Require manual review for campaigns over $200"
          },
          {
            trigger: "Content deadline approaching (24h)",
            action: "Create content reminder with brand guidelines",
            enabled: true,
            safetyCheck: "None"
          },
          {
            trigger: "Package delivered",
            action: "Set content creation reminder for tomorrow",
            enabled: true,
            safetyCheck: "Only for approved applications"
          }
        ]
      },
      smartScheduling: {
        available: true,
        enabled: true,
        description: "Automatically schedule notifications for optimal times",
        features: [
          "Learn from your interaction patterns",
          "Avoid notification during focus time",
          "Cluster related alerts together",
          "Respect Do Not Disturb periods"
        ]
      }
    }
  });

  const handleSetAlerts = (alertsData: any) => {
    setSelectedAlertsData(alertsData);
    setIsSetAlertsModalOpen(true);
    setAlertsStep(1);
  };

  const giftingCampaigns: GiftingCampaign[] = [
    {
      id: "1",
      brandName: "Glossier",
      brandLogo: "G",
      productName: "The Complete Skincare Set",
      productImage: "✨",
      productValue: "$150",
      category: "beauty",
      minFollowers: 5000,
      minEngagement: 3.5,
      availableUnits: 50,
      applicants: 127,
      requiresPost: true,
      postRequirements: "One Instagram Story mentioning @glossier within 7 days",
      deadline: "Feb 20, 2025",
      description: "Full-size skincare essentials including cleanser, serum, and moisturizer",
      verified: true
    },
    {
      id: "2",
      brandName: "Reformation",
      brandLogo: "R",
      productName: "Sustainable Summer Dress Collection",
      productImage: "👗",
      productValue: "$298",
      category: "fashion",
      minFollowers: 10000,
      minEngagement: 4.0,
      availableUnits: 25,
      applicants: 89,
      requiresPost: false,
      deadline: "Feb 25, 2025",
      description: "Choose any dress from our new eco-friendly summer collection - no posting required!",
      verified: true
    }
  ];

  const handleSubmitApplication = () => {
    toast({
      title: "Application Submitted!",
      description: "We'll review your application and get back to you within 24 hours.",
    });
    setShowApplicationModal(false);
  };

  const handleSubmitShipping = () => {
    toast({
      title: "Shipping Info Saved!",
      description: "Your gift will be shipped within 3-5 business days.",
    });
    setShowShippingForm(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-black rounded-full">
              <Gift className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-black">Product Gifting Marketplace</h1>
          </div>
          <p className="text-lg text-black max-w-3xl mx-auto">
            Connect with premium brands and receive free products in exchange for authentic content creation. 
            No upfront costs, just quality engagement and creativity.
          </p>
        </div>

        {/* Main Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white border-2 border-black">
            <TabsTrigger value="discover" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
              <Search className="h-4 w-4 mr-2" />
              Discover Campaigns
            </TabsTrigger>
            <TabsTrigger value="applications" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
              <FileText className="h-4 w-4 mr-2" />
              My Applications
            </TabsTrigger>
            <TabsTrigger value="analytics" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="guide" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
              <BookmarkPlus className="h-4 w-4 mr-2" />
              How It Works
            </TabsTrigger>
          </TabsList>

          {/* Discover Tab */}
          <TabsContent value="discover" className="space-y-6">
            {/* Filters */}
            <div className="flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-lg border-2 border-black">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40 border-black">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="beauty">Beauty</SelectItem>
                  <SelectItem value="fashion">Fashion</SelectItem>
                  <SelectItem value="lifestyle">Lifestyle</SelectItem>
                </SelectContent>
              </Select>
              
              <Button variant="outline" size="sm" className="border-black text-black">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
              
              <div className="ml-auto flex items-center gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={viewMode === "grid" ? "bg-black text-white" : "border-black text-black"}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={viewMode === "list" ? "bg-black text-white" : "border-black text-black"}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Campaign Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {giftingCampaigns.map((campaign) => (
                <Card key={campaign.id} className="border-2 border-black hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-bold">
                          {campaign.brandLogo}
                        </div>
                        <div>
                          <CardTitle className="text-lg text-black">{campaign.brandName}</CardTitle>
                          <div className="flex items-center gap-2">
                            {campaign.verified && <Verified className="h-4 w-4 text-blue-500" />}
                            <Badge variant="outline" className="text-xs border-black text-black">
                              {campaign.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-2xl">{campaign.productImage}</div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-black mb-2">{campaign.productName}</h4>
                      <p className="text-sm text-gray-600 mb-3">{campaign.description}</p>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-bold text-black">{campaign.productValue} Value</span>
                        <Badge className="bg-green-100 text-green-800">
                          {campaign.availableUnits} available
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-gray-500" />
                        <span className="text-black">Min {campaign.minFollowers.toLocaleString()} followers</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Heart className="h-4 w-4 text-gray-500" />
                        <span className="text-black">{campaign.minEngagement}% min engagement</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span className="text-black">Apply by {campaign.deadline}</span>
                      </div>
                    </div>

                    {campaign.requiresPost && (
                      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-start gap-2">
                          <Camera className="h-4 w-4 text-blue-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-blue-900">Content Required</p>
                            <p className="text-xs text-blue-700">{campaign.postRequirements}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-sm text-gray-600">{campaign.applicants} applicants</span>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => {
                          setSelectedCampaign(campaign);
                          setShowApplicationModal(true);
                        }}
                      >
                        Apply Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="applications" className="space-y-8">
            {/* Applications Overview Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-black mb-2">My Applications</h2>
                <p className="text-gray-600">Track all your product gifting applications and their status</p>
              </div>
              <div className="flex items-center gap-4">
                <Select defaultValue="all">
                  <SelectTrigger className="w-40 border-black">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Applications</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="border-2 border-black">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-black">47</div>
                  <div className="text-sm text-gray-600">Total Applied</div>
                </CardContent>
              </Card>
              <Card className="border-2 border-black">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">23</div>
                  <div className="text-sm text-gray-600">Approved</div>
                </CardContent>
              </Card>
              <Card className="border-2 border-black">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">16</div>
                  <div className="text-sm text-gray-600">Pending</div>
                </CardContent>
              </Card>
              <Card className="border-2 border-black">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-black">$15.2K</div>
                  <div className="text-sm text-gray-600">Total Value</div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Applications */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-black">Recent Applications</h3>
              
              {/* Application Card - Approved */}
              <Card className="border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">
                        G
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-black text-lg">Glossier - Complete Skincare Set</h4>
                          <Badge className="bg-green-100 text-green-800 border-green-300">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Approved
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              Applied: Feb 8, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <CheckCircle className="h-4 w-4" />
                              Approved: Feb 9, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4" />
                              $150 Value
                            </span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              Instagram: 12.4K followers
                            </span>
                            <span className="flex items-center gap-1">
                              <Heart className="h-4 w-4" />
                              4.8% engagement
                            </span>
                          </div>
                        </div>
                        <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-start gap-2">
                            <Camera className="h-4 w-4 text-blue-600 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-blue-900">Content Required</p>
                              <p className="text-xs text-blue-700">One Instagram Story mentioning @glossier within 7 days</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button size="sm" className="bg-black text-white" onClick={handleTrackShipping}>
                        <Truck className="h-4 w-4 mr-2" />
                        Track Shipping
                      </Button>
                      <Button variant="outline" size="sm" className="border-black text-black" onClick={() => handleViewApplicationDetails({
                        campaign: "Glossier - Complete Skincare Set",
                        status: "Approved",
                        applicationId: "APP-2025-001"
                      })}>
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Application Card - Pending */}
              <Card className="border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">
                        R
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-black text-lg">Reformation - Summer Dress Collection</h4>
                          <Badge className="bg-blue-100 text-blue-800 border-blue-300">
                            <Clock className="h-3 w-3 mr-1" />
                            Under Review
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              Applied: Feb 10, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              Est. Response: Feb 12, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4" />
                              $298 Value
                            </span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              Instagram: 12.4K followers
                            </span>
                            <span className="flex items-center gap-1">
                              <Heart className="h-4 w-4" />
                              4.8% engagement
                            </span>
                          </div>
                        </div>
                        <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
                          <div className="flex items-start gap-2">
                            <Gift className="h-4 w-4 text-green-600 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-green-900">No Content Required</p>
                              <p className="text-xs text-green-700">This is a no-strings-attached gift campaign</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button variant="outline" size="sm" className="border-black text-black" onClick={() => handleFollowUp({
                        campaign: "Reformation - Summer Dress Collection",
                        status: "Pending",
                        applicationId: "APP-2025-002"
                      })}>
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Follow Up
                      </Button>
                      <Button variant="outline" size="sm" className="border-black text-black" onClick={() => handleViewApplicationDetails({
                        campaign: "Reformation - Summer Dress Collection",
                        status: "Pending",
                        applicationId: "APP-2025-002"
                      })}>
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Application Progress</span>
                      <span className="text-blue-600 font-medium">Under Review (2/3)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{width: '67%'}}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Application Card - Rejected */}
              <Card className="border-2 border-black bg-red-50">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">
                        A
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-black text-lg">Away - Carry-On Travel Set</h4>
                          <Badge className="bg-red-100 text-red-800 border-red-300">
                            <X className="h-3 w-3 mr-1" />
                            Not Selected
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              Applied: Feb 5, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <X className="h-4 w-4" />
                              Declined: Feb 7, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4" />
                              $445 Value
                            </span>
                          </div>
                        </div>
                        <div className="mt-3 p-3 bg-gray-100 rounded-lg border border-gray-200">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="h-4 w-4 text-gray-600 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-gray-900">Feedback</p>
                              <p className="text-xs text-gray-700">Great profile! This campaign was highly competitive. We encourage you to apply for future Away campaigns.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button variant="outline" size="sm" className="border-black text-black" onClick={() => handleSimilarCampaigns({
                        campaign: "Away - Carry-On Travel Set",
                        status: "Rejected",
                        brandName: "Away"
                      })}>
                        <Search className="h-4 w-4 mr-2" />
                        Similar Campaigns
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Application Card - Shipped */}
              <Card className="border-2 border-black bg-green-50">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">
                        S
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-black text-lg">Sephora - Holiday Beauty Box</h4>
                          <Badge className="bg-green-100 text-green-800 border-green-300">
                            <Truck className="h-3 w-3 mr-1" />
                            Shipped
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              Applied: Jan 28, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <Truck className="h-4 w-4" />
                              Shipped: Feb 3, 2025
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4" />
                              $185 Value
                            </span>
                          </div>
                        </div>
                        <div className="mt-3 p-3 bg-blue-100 rounded-lg border border-blue-200">
                          <div className="flex items-start gap-2">
                            <Truck className="h-4 w-4 text-blue-600 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-blue-900">Tracking: #1Z999AA1234567890</p>
                              <p className="text-xs text-blue-700">Expected delivery: Feb 12, 2025 • Out for delivery</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button size="sm" className="bg-black text-white" onClick={() => handleUploadContent({
                        campaign: "Sephora - Holiday Beauty Box",
                        status: "Delivered",
                        productValue: "$185"
                      })}>
                        <Camera className="h-4 w-4 mr-2" />
                        Upload Content
                      </Button>
                      <Button variant="outline" size="sm" className="border-black text-black" onClick={() => handleTrackPackage({
                        campaign: "Sephora - Holiday Beauty Box",
                        tracking: "#1Z999AA1234567890",
                        status: "Out for Delivery"
                      })}>
                        <Truck className="h-4 w-4 mr-2" />
                        Track Package
                      </Button>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Delivery Progress</span>
                      <span className="text-green-600 font-medium">Out for Delivery</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{width: '85%'}}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Load More / Pagination */}
            <div className="text-center pt-6">
              <Button variant="outline" className="border-black text-black">
                <Plus className="h-4 w-4 mr-2" />
                Load More Applications
              </Button>
              <p className="text-sm text-gray-600 mt-2">Showing 4 of 47 applications</p>
            </div>

            {/* Quick Actions */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-lg flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col" onClick={() => handleFindSimilarCampaigns({
                    type: "discovery",
                    userProfile: "Active Creator",
                    approvedCampaigns: 23
                  })}>
                    <Search className="h-5 w-5" />
                    <span className="font-medium">Find Similar Campaigns</span>
                    <span className="text-xs text-gray-600 text-center">Discover campaigns matching your approved applications</span>
                  </Button>
                  <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col" onClick={() => handleExportApplications({
                    type: "export",
                    totalApplications: 47,
                    dateRange: "All Time"
                  })}>
                    <FileText className="h-5 w-5" />
                    <span className="font-medium">Export Applications</span>
                    <span className="text-xs text-gray-600 text-center">Download your application history as CSV</span>
                  </Button>
                  <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col" onClick={() => handleSetAlerts({
                    type: "alerts",
                    currentAlerts: 3,
                    activeNotifications: true
                  })}>
                    <Bell className="h-5 w-5" />
                    <span className="font-medium">Set Alerts</span>
                    <span className="text-xs text-gray-600 text-center">Get notified when new campaigns match your profile</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-8">
            {/* Analytics Overview Header */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-black mb-4">Performance Analytics</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Track your gifting campaign performance, application success rates, and optimize your strategy with data-driven insights.
              </p>
            </div>

            {/* Key Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Applications</p>
                      <p className="text-3xl font-bold text-black">47</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <ArrowUp className="h-3 w-3" />
                        +12% this month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <FileText className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Approved</p>
                      <p className="text-3xl font-bold text-black">23</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <ArrowUp className="h-3 w-3" />
                        +18% this month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Success Rate</p>
                      <p className="text-3xl font-bold text-black">68%</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <ArrowUp className="h-3 w-3" />
                        +5% this month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <Target className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Value</p>
                      <p className="text-3xl font-bold text-black">$15.2K</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <ArrowUp className="h-3 w-3" />
                        +34% this month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                      <DollarSign className="h-6 w-6 text-yellow-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Application Status Overview */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <PieChart className="h-6 w-6" />
                  Application Status Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                        <span className="font-medium text-black">Approved</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-green-700">23</div>
                        <div className="text-sm text-green-600">49%</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                        <span className="font-medium text-black">Pending</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-blue-700">16</div>
                        <div className="text-sm text-blue-600">34%</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                        <span className="font-medium text-black">Rejected</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-red-700">8</div>
                        <div className="text-sm text-red-600">17%</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Performance Insights</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-2">
                        <TrendingUp className="h-4 w-4 text-green-600 mt-0.5" />
                        <span className="text-gray-600">Your success rate is 18% above platform average</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Star className="h-4 w-4 text-yellow-600 mt-0.5" />
                        <span className="text-gray-600">Beauty campaigns show highest approval rate (78%)</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Calendar className="h-4 w-4 text-blue-600 mt-0.5" />
                        <span className="text-gray-600">Best application time: Monday-Wednesday mornings</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Users className="h-4 w-4 text-purple-600 mt-0.5" />
                        <span className="text-gray-600">Campaigns requiring 5K-15K followers have best success</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Category Performance */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <BarChart3 className="h-6 w-6" />
                  Performance by Category
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-black">Beauty</span>
                      <span className="text-sm text-gray-600">18 applications • 78% success</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-pink-500 h-2 rounded-full" style={{width: '78%'}}></div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>14 approved • $4.2K value</span>
                      <span>Avg: $300/campaign</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-black">Fashion</span>
                      <span className="text-sm text-gray-600">19 applications • 63% success</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{width: '63%'}}></div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>12 approved • $7.8K value</span>
                      <span>Avg: $650/campaign</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-black">Lifestyle</span>
                      <span className="text-sm text-gray-600">10 applications • 60% success</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{width: '60%'}}></div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>6 approved • $3.2K value</span>
                      <span>Avg: $533/campaign</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Monthly Performance Trend */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <Activity className="h-6 w-6" />
                  Monthly Performance Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-black">December 2024</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Applications:</span>
                        <span className="font-medium text-black">12</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Approved:</span>
                        <span className="font-medium text-green-600">7</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Success Rate:</span>
                        <span className="font-medium text-black">58%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Value:</span>
                        <span className="font-medium text-black">$3.1K</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-black">January 2025</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Applications:</span>
                        <span className="font-medium text-black">18</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Approved:</span>
                        <span className="font-medium text-green-600">11</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Success Rate:</span>
                        <span className="font-medium text-black">61%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Value:</span>
                        <span className="font-medium text-black">$5.8K</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-black">February 2025</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Applications:</span>
                        <span className="font-medium text-black">17</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Approved:</span>
                        <span className="font-medium text-green-600">12</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Success Rate:</span>
                        <span className="font-medium text-black">71%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Value:</span>
                        <span className="font-medium text-black">$6.3K</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Performing Brands */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <Award className="h-6 w-6" />
                  Top Performing Brands
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Brands with highest approval rates and product values
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
                        G
                      </div>
                      <div>
                        <h4 className="font-medium text-black">Glossier</h4>
                        <p className="text-sm text-gray-600">Beauty • 4 applications</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">100% approval</div>
                      <div className="text-sm text-gray-600">Avg. $150 value</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
                        R
                      </div>
                      <div>
                        <h4 className="font-medium text-black">Reformation</h4>
                        <p className="text-sm text-gray-600">Fashion • 3 applications</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">100% approval</div>
                      <div className="text-sm text-gray-600">Avg. $298 value</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
                        A
                      </div>
                      <div>
                        <h4 className="font-medium text-black">Away</h4>
                        <p className="text-sm text-gray-600">Lifestyle • 2 applications</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">50% approval</div>
                      <div className="text-sm text-gray-600">Avg. $445 value</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Optimization Recommendations */}
            <Card className="border-2 border-black bg-gray-50">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <Zap className="h-6 w-6" />
                  Optimization Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-black flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      Opportunities
                    </h4>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start gap-2">
                        <ArrowUp className="h-4 w-4 text-green-600 mt-0.5" />
                        <span className="text-gray-600">Focus on beauty campaigns - your approval rate is 20% higher than average</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Clock className="h-4 w-4 text-blue-600 mt-0.5" />
                        <span className="text-gray-600">Apply early in the week for 15% better success rates</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Target className="h-4 w-4 text-purple-600 mt-0.5" />
                        <span className="text-gray-600">Target campaigns requiring 5K-15K followers for optimal matching</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-orange-600" />
                      Areas to Improve
                    </h4>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start gap-2">
                        <ArrowDown className="h-4 w-4 text-orange-600 mt-0.5" />
                        <span className="text-gray-600">Lifestyle campaign success below average - consider refining your pitch</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <MessageSquare className="h-4 w-4 text-blue-600 mt-0.5" />
                        <span className="text-gray-600">Personalize application messages more - generic applications have 30% lower success</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Camera className="h-4 w-4 text-green-600 mt-0.5" />
                        <span className="text-gray-600">Update your portfolio with recent high-quality content</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="guide" className="space-y-8">
            {/* How It Works Overview */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-black mb-4">How Product Gifting Works</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Connect with premium brands, receive free products, and create authentic content. 
                Here's your complete guide to successful product gifting campaigns.
              </p>
            </div>

            {/* Step-by-Step Process */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <Target className="h-6 w-6" />
                  5-Step Process to Success
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Follow these steps to maximize your product gifting opportunities
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold flex-shrink-0">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold text-black mb-2">Browse & Discover Campaigns</h4>
                      <p className="text-gray-600 mb-3">
                        Explore campaigns from verified brands across beauty, fashion, and lifestyle categories. 
                        Use filters to find opportunities that match your audience and engagement level.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="border-black text-black">Filter by Category</Badge>
                        <Badge variant="outline" className="border-black text-black">Check Requirements</Badge>
                        <Badge variant="outline" className="border-black text-black">View Product Value</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold flex-shrink-0">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold text-black mb-2">Submit Your Application</h4>
                      <p className="text-gray-600 mb-3">
                        Complete your profile with authentic follower counts, engagement rates, and explain 
                        why you're the perfect fit for the campaign. Be genuine and specific.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="border-black text-black">Social Media Handle</Badge>
                        <Badge variant="outline" className="border-black text-black">Follower Count</Badge>
                        <Badge variant="outline" className="border-black text-black">Engagement Rate</Badge>
                        <Badge variant="outline" className="border-black text-black">Personal Message</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold flex-shrink-0">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold text-black mb-2">Wait for Brand Approval</h4>
                      <p className="text-gray-600 mb-3">
                        Brands typically review applications within 24-48 hours. They consider your audience 
                        alignment, content quality, and engagement authenticity.
                      </p>
                      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-blue-600" />
                          <span className="text-sm font-medium text-blue-900">
                            Average approval time: 24-48 hours
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold flex-shrink-0">
                      4
                    </div>
                    <div>
                      <h4 className="font-semibold text-black mb-2">Receive Your Gift</h4>
                      <p className="text-gray-600 mb-3">
                        Once approved, provide your shipping details. Products are sent directly from the brand, 
                        usually within 3-5 business days.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="border-black text-black">Free Shipping</Badge>
                        <Badge variant="outline" className="border-black text-black">Direct from Brand</Badge>
                        <Badge variant="outline" className="border-black text-black">3-5 Days Delivery</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold flex-shrink-0">
                      5
                    </div>
                    <div>
                      <h4 className="font-semibold text-black mb-2">Create Content (If Required)</h4>
                      <p className="text-gray-600 mb-3">
                        Some campaigns require posts, others are "no strings attached" gifts. 
                        Always check requirements and follow brand guidelines for content creation.
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                          <div className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-600" />
                            <span className="text-sm font-medium text-green-900">Content Required</span>
                          </div>
                        </div>
                        <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                          <div className="flex items-center gap-2">
                            <Gift className="h-4 w-4 text-purple-600" />
                            <span className="text-sm font-medium text-purple-900">No Strings Attached</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Requirements & Guidelines */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <Shield className="h-6 w-6" />
                  Requirements & Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-black flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Audience Requirements
                    </h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Minimum follower counts vary by campaign (typically 1K-50K+)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Engagement rate of 2-10% is generally expected</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Authentic, active audience with real engagement</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Content style aligned with brand aesthetic</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black flex items-center gap-2">
                      <Camera className="h-5 w-5" />
                      Content Guidelines
                    </h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>High-quality photos and videos</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Authentic product usage and reviews</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Include required hashtags and mentions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Post within specified timeframes</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Success Tips */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <Trophy className="h-6 w-6" />
                  Tips for Success
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Star className="h-6 w-6 text-blue-600" />
                    </div>
                    <h4 className="font-semibold text-black">Build Authentic Engagement</h4>
                    <p className="text-sm text-gray-600">
                      Focus on genuine interactions rather than follower count. Brands value quality over quantity.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Palette className="h-6 w-6 text-green-600" />
                    </div>
                    <h4 className="font-semibold text-black">Develop Your Aesthetic</h4>
                    <p className="text-sm text-gray-600">
                      Create a consistent visual style that brands can easily identify and align with.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <MessageSquare className="h-6 w-6 text-purple-600" />
                    </div>
                    <h4 className="font-semibold text-black">Personalize Applications</h4>
                    <p className="text-sm text-gray-600">
                      Explain why you genuinely want the product and how it fits your content style.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Platform Stats */}
            <Card className="border-2 border-black bg-gray-50">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <Activity className="h-6 w-6" />
                  Platform Statistics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-black">500+</div>
                    <div className="text-sm text-gray-600">Active Brands</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-black">50K+</div>
                    <div className="text-sm text-gray-600">Registered Creators</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-black">$2M+</div>
                    <div className="text-sm text-gray-600">Products Gifted</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-black">85%</div>
                    <div className="text-sm text-gray-600">Success Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* FAQ */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="text-black text-xl flex items-center gap-2">
                  <AlertCircle className="h-6 w-6" />
                  Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-black mb-2">Do I have to pay anything?</h4>
                    <p className="text-gray-600">No, product gifting is completely free. You receive products at no cost in exchange for potential content creation.</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-black mb-2">What if I don't get approved?</h4>
                    <p className="text-gray-600">Keep applying to different campaigns. Each brand has different criteria, so rejection from one doesn't mean rejection from all.</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-black mb-2">Can I sell the gifted products?</h4>
                    <p className="text-gray-600">Most brands prefer you keep and use the products authentically. Check individual campaign terms for specific guidelines.</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-black mb-2">How often can I apply?</h4>
                    <p className="text-gray-600">You can apply to multiple campaigns simultaneously. There's no limit, but focus on campaigns that truly align with your audience.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Application Modal */}
        {showApplicationModal && selectedCampaign && (
          <Dialog open={showApplicationModal} onOpenChange={setShowApplicationModal}>
            <DialogContent className="max-w-2xl bg-white border-2 border-black">
              <DialogHeader>
                <DialogTitle className="text-black">Apply to {selectedCampaign.brandName}</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="platform" className="text-black">Primary Platform</Label>
                  <Select value={applicationForm.platform} onValueChange={(value) => 
                    setApplicationForm({...applicationForm, platform: value})
                  }>
                    <SelectTrigger className="border-black">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="tiktok">TikTok</SelectItem>
                      <SelectItem value="youtube">YouTube</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="handle" className="text-black">Social Media Handle</Label>
                  <Input
                    id="handle"
                    value={applicationForm.socialHandle}
                    onChange={(e) => setApplicationForm({...applicationForm, socialHandle: e.target.value})}
                    placeholder="@yourusername"
                    className="border-black"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="followers" className="text-black">Followers</Label>
                    <Input
                      id="followers"
                      value={applicationForm.followers}
                      onChange={(e) => setApplicationForm({...applicationForm, followers: e.target.value})}
                      placeholder="10,000"
                      className="border-black"
                    />
                  </div>
                  <div>
                    <Label htmlFor="engagement" className="text-black">Engagement Rate %</Label>
                    <Input
                      id="engagement"
                      value={applicationForm.engagement}
                      onChange={(e) => setApplicationForm({...applicationForm, engagement: e.target.value})}
                      placeholder="4.5"
                      className="border-black"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="why" className="text-black">Why do you want this product?</Label>
                  <Textarea
                    id="why"
                    value={applicationForm.whyApply}
                    onChange={(e) => setApplicationForm({...applicationForm, whyApply: e.target.value})}
                    placeholder="Tell us why you're the perfect fit for this campaign..."
                    className="border-black"
                  />
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setShowApplicationModal(false)} className="border-black text-black">
                  Cancel
                </Button>
                <Button onClick={handleSubmitApplication} className="bg-black text-white">
                  Submit Application
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}

        {/* Comprehensive Shipping Tracking Modal */}
        <Dialog open={isShippingTrackingModalOpen} onOpenChange={() => setIsShippingTrackingModalOpen(false)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
                <Truck className="h-6 w-6" />
                Package Tracking: {selectedShipmentForTracking?.campaign}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Progress Steps */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    trackingStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    1
                  </div>
                  <span className={`text-sm ${trackingStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Tracking Overview
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${trackingStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    trackingStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    2
                  </div>
                  <span className={`text-sm ${trackingStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Shipment Details
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${trackingStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    trackingStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    3
                  </div>
                  <span className={`text-sm ${trackingStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Tracking History
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${trackingStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    trackingStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    4
                  </div>
                  <span className={`text-sm ${trackingStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Delivery Management
                  </span>
                </div>
              </div>

              {/* Current Status Banner */}
              <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-4 border-l-4 border-blue-500">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-black text-lg">{trackingData.currentStatus}</h4>
                    <p className="text-sm text-gray-600">Tracking #{trackingData.trackingNumber} • {trackingData.carrier}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-blue-100 text-blue-800">
                      <Clock className="h-3 w-3 mr-1" />
                      Estimated: {trackingData.estimatedDelivery}
                    </Badge>
                    <Badge className="bg-green-100 text-green-800">
                      <Truck className="h-3 w-3 mr-1" />
                      In Transit
                    </Badge>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Delivery Progress</span>
                    <span className="font-medium text-blue-600">{trackingData.deliveryProgress}% Complete</span>
                  </div>
                  <Progress value={trackingData.deliveryProgress} className="h-3" />
                </div>
              </div>

              {/* Step 1: Tracking Overview */}
              {trackingStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Real-time Tracking Overview</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Current Status</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Truck className="h-5 w-5 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <h5 className="font-medium text-black">{trackingData.currentStatus}</h5>
                            <p className="text-sm text-gray-600 mt-1">
                              {trackingData.trackingHistory[0]?.description}
                            </p>
                            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {trackingData.trackingHistory[0]?.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {trackingData.trackingHistory[0]?.date} at {trackingData.trackingHistory[0]?.time}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h5 className="font-medium text-black mb-3">Quick Actions</h5>
                        <div className="space-y-2">
                          <Button variant="outline" className="w-full justify-start border-gray-300">
                            <Bell className="h-4 w-4 mr-2" />
                            Set Delivery Notifications
                          </Button>
                          <Button variant="outline" className="w-full justify-start border-gray-300">
                            <MapPin className="h-4 w-4 mr-2" />
                            Update Delivery Address
                          </Button>
                          <Button variant="outline" className="w-full justify-start border-gray-300">
                            <Calendar className="h-4 w-4 mr-2" />
                            Schedule Delivery
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Delivery Information</h4>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-white border border-gray-200 rounded-lg text-center">
                          <div className="text-lg font-bold text-black">{trackingData.estimatedDelivery}</div>
                          <div className="text-sm text-gray-600">Estimated Delivery</div>
                        </div>
                        <div className="p-3 bg-white border border-gray-200 rounded-lg text-center">
                          <div className="text-lg font-bold text-green-600">{trackingData.deliveryProgress}%</div>
                          <div className="text-sm text-gray-600">Progress</div>
                        </div>
                        <div className="p-3 bg-white border border-gray-200 rounded-lg text-center">
                          <div className="text-lg font-bold text-blue-600">{trackingData.carrier}</div>
                          <div className="text-sm text-gray-600">Carrier</div>
                        </div>
                        <div className="p-3 bg-white border border-gray-200 rounded-lg text-center">
                          <div className="text-lg font-bold text-purple-600">{trackingData.service}</div>
                          <div className="text-sm text-gray-600">Service</div>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">Delivery Address</h5>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div className="font-medium text-black">{trackingData.shippingAddress.name}</div>
                          <div>{trackingData.shippingAddress.street}</div>
                          <div>{trackingData.shippingAddress.city}, {trackingData.shippingAddress.state} {trackingData.shippingAddress.zipCode}</div>
                          <div>{trackingData.shippingAddress.country}</div>
                        </div>
                      </div>

                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <h5 className="font-medium text-yellow-800 mb-2">📦 Delivery Instructions</h5>
                        <div className="space-y-1 text-sm text-yellow-700">
                          <div>• Signature required for delivery</div>
                          <div>• Safe location: Front porch</div>
                          <div>• Delivery window: 9 AM - 7 PM</div>
                          <div>• Contact if not available: Call or text</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Shipment Details */}
              {trackingStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Detailed Shipment Information</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Package Details</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Contents:</span>
                            <span className="font-medium text-black">{trackingData.packageDetails.contents}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Weight:</span>
                            <span className="font-medium text-black">{trackingData.packageDetails.weight}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Dimensions:</span>
                            <span className="font-medium text-black">{trackingData.packageDetails.dimensions}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Value:</span>
                            <span className="font-medium text-green-600">{trackingData.packageDetails.value}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Insurance:</span>
                            <span className="font-medium text-blue-600">{trackingData.packageDetails.insurance}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">🔒 Security Features</h5>
                        <div className="space-y-2 text-sm text-blue-700">
                          <div className="flex items-center gap-2">
                            <Shield className="h-4 w-4" />
                            <span>Package sealed with tamper-evident tape</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Verified className="h-4 w-4" />
                            <span>Signature confirmation required</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4" />
                            <span>Real-time GPS tracking enabled</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Camera className="h-4 w-4" />
                            <span>Delivery photo confirmation</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Shipping Timeline</h4>
                      
                      <div className="space-y-3">
                        <div className="p-3 bg-white border border-gray-200 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Order Processed:</span>
                            <span className="font-medium text-black">Feb 2, 2025</span>
                          </div>
                        </div>
                        <div className="p-3 bg-white border border-gray-200 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Shipped Date:</span>
                            <span className="font-medium text-black">{trackingData.shippedDate}</span>
                          </div>
                        </div>
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-blue-600">Current Status:</span>
                            <span className="font-medium text-blue-800">{trackingData.currentStatus}</span>
                          </div>
                        </div>
                        <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-green-600">Estimated Delivery:</span>
                            <span className="font-medium text-green-800">{trackingData.estimatedDelivery}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h5 className="font-medium text-black mb-3">Transit Route Map</h5>
                        <div className="bg-white border border-gray-200 rounded p-4 text-center">
                          <div className="text-gray-500 mb-2">📍 Route Visualization</div>
                          <div className="space-y-2 text-sm">
                            <div className="flex items-center justify-between">
                              <span className="text-gray-600">Origin:</span>
                              <span className="font-medium">Los Angeles, CA</span>
                            </div>
                            <div className="border-l-2 border-dashed border-gray-300 ml-2 pl-4 py-2">
                              <div className="text-xs text-gray-500">↓ Philadelphia, PA</div>
                              <div className="text-xs text-gray-500">↓ Newark, NJ</div>
                              <div className="text-xs text-gray-500">↓ New York, NY</div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-gray-600">Destination:</span>
                              <span className="font-medium">New York, NY</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Carrier Contact Information</h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-black">{trackingData.carrier}</div>
                        <div className="text-sm text-gray-600">Primary Carrier</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-600">1-800-PICK-UPS</div>
                        <div className="text-sm text-gray-600">Customer Service</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-600">24/7</div>
                        <div className="text-sm text-gray-600">Support Available</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Tracking History */}
              {trackingStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Complete Tracking History</h3>
                  
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-4">
                      <h4 className="font-semibold text-black">Timeline Events</h4>
                      
                      <div className="space-y-4">
                        {trackingData.trackingHistory.map((event, index) => (
                          <div key={index} className={`p-4 rounded-lg border-l-4 ${
                            event.completed 
                              ? 'bg-green-50 border-green-500' 
                              : 'bg-blue-50 border-blue-500'
                          }`}>
                            <div className="flex items-start justify-between">
                              <div className="flex items-start gap-3 flex-1">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                  event.completed 
                                    ? 'bg-green-500 text-white' 
                                    : 'bg-blue-500 text-white'
                                }`}>
                                  {event.completed ? (
                                    <CheckCircle className="h-4 w-4" />
                                  ) : (
                                    <Clock className="h-4 w-4" />
                                  )}
                                </div>
                                <div className="flex-1">
                                  <h5 className={`font-medium ${
                                    event.completed ? 'text-green-800' : 'text-blue-800'
                                  }`}>
                                    {event.status}
                                  </h5>
                                  <p className={`text-sm mt-1 ${
                                    event.completed ? 'text-green-700' : 'text-blue-700'
                                  }`}>
                                    {event.description}
                                  </p>
                                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                                    <span className="flex items-center gap-1">
                                      <MapPin className="h-3 w-3" />
                                      {event.location}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Calendar className="h-3 w-3" />
                                      {event.date}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Clock className="h-3 w-3" />
                                      {event.time}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Tracking Analytics</h4>
                      
                      <div className="space-y-3">
                        <div className="p-3 bg-white border border-gray-200 rounded-lg text-center">
                          <div className="text-xl font-bold text-blue-600">
                            {trackingData.trackingHistory.filter(e => e.completed).length}
                          </div>
                          <div className="text-sm text-gray-600">Completed Events</div>
                        </div>
                        
                        <div className="p-3 bg-white border border-gray-200 rounded-lg text-center">
                          <div className="text-xl font-bold text-green-600">9 days</div>
                          <div className="text-sm text-gray-600">Total Transit Time</div>
                        </div>
                        
                        <div className="p-3 bg-white border border-gray-200 rounded-lg text-center">
                          <div className="text-xl font-bold text-purple-600">2,847 mi</div>
                          <div className="text-sm text-gray-600">Distance Traveled</div>
                        </div>
                        
                        <div className="p-3 bg-white border border-gray-200 rounded-lg text-center">
                          <div className="text-xl font-bold text-orange-600">5</div>
                          <div className="text-sm text-gray-600">Facilities Visited</div>
                        </div>
                      </div>

                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h5 className="font-medium text-blue-800 mb-2">🚚 Transit Insights</h5>
                        <div className="space-y-2 text-sm text-blue-700">
                          <div>• Package moved through 5 distribution centers</div>
                          <div>• Average facility processing time: 4.2 hours</div>
                          <div>• On schedule for estimated delivery</div>
                          <div>• No delays or exceptions reported</div>
                        </div>
                      </div>

                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <h5 className="font-medium text-yellow-800 mb-2">⚡ Real-time Updates</h5>
                        <div className="space-y-2 text-sm text-yellow-700">
                          <div>• Last scan: 2 minutes ago</div>
                          <div>• Location accuracy: ±0.1 miles</div>
                          <div>• Next update expected: 15 minutes</div>
                          <div>• Temperature monitoring: Active</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Delivery Management */}
              {trackingStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Delivery Management & Options</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Delivery Options</h4>
                      
                      <div className="space-y-3">
                        <div className="p-4 bg-white border border-gray-200 rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <h5 className="font-medium text-black">Delivery Instructions</h5>
                            <Button variant="outline" size="sm" className="border-gray-300">
                              <Settings className="h-4 w-4 mr-2" />
                              Edit
                            </Button>
                          </div>
                          <div className="space-y-2 text-sm text-gray-600">
                            <div>• Leave at front door if no answer</div>
                            <div>• Call/text before delivery</div>
                            <div>• Signature required for packages over $100</div>
                            <div>• Do not deliver to neighbors</div>
                          </div>
                        </div>

                        <div className="p-4 bg-white border border-gray-200 rounded-lg">
                          <h5 className="font-medium text-black mb-3">Delivery Window</h5>
                          <div className="space-y-2">
                            <div className="flex justify-between items-center text-sm">
                              <span className="text-gray-600">Today's Window:</span>
                              <span className="font-medium text-black">10:00 AM - 2:00 PM</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                              <span className="text-gray-600">Driver ETA:</span>
                              <span className="font-medium text-green-600">11:45 AM (± 15 min)</span>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-white border border-gray-200 rounded-lg">
                          <h5 className="font-medium text-black mb-3">Alternative Options</h5>
                          <div className="space-y-2">
                            <Button variant="outline" className="w-full justify-start border-gray-300">
                              <MapPin className="h-4 w-4 mr-2" />
                              Hold at UPS Store
                            </Button>
                            <Button variant="outline" className="w-full justify-start border-gray-300">
                              <Calendar className="h-4 w-4 mr-2" />
                              Reschedule Delivery
                            </Button>
                            <Button variant="outline" className="w-full justify-start border-gray-300">
                              <Truck className="h-4 w-4 mr-2" />
                              Redirect to Different Address
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Post-Delivery Actions</h4>
                      
                      <div className="space-y-3">
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <h5 className="font-medium text-green-800 mb-3">✅ After You Receive Your Package</h5>
                          <div className="space-y-2">
                            <Button className="w-full bg-black text-white">
                              <Camera className="h-4 w-4 mr-2" />
                              Upload Unboxing Content
                            </Button>
                            <Button variant="outline" className="w-full border-green-300 text-green-700">
                              <Star className="h-4 w-4 mr-2" />
                              Rate Your Experience
                            </Button>
                            <Button variant="outline" className="w-full border-green-300 text-green-700">
                              <MessageSquare className="h-4 w-4 mr-2" />
                              Provide Feedback
                            </Button>
                          </div>
                        </div>

                        <div className="p-4 bg-white border border-gray-200 rounded-lg">
                          <h5 className="font-medium text-black mb-3">📱 Mobile Notifications</h5>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">SMS Updates</span>
                              <Switch checked />
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">Email Notifications</span>
                              <Switch checked />
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">Push Notifications</span>
                              <Switch />
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">Call Before Delivery</span>
                              <Switch checked />
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <h5 className="font-medium text-blue-800 mb-3">🛡️ Package Protection</h5>
                          <div className="space-y-2 text-sm text-blue-700">
                            <div className="flex items-center gap-2">
                              <Shield className="h-4 w-4" />
                              <span>Insured up to {trackingData.packageDetails.insurance}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4" />
                              <span>Damage protection included</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Truck className="h-4 w-4" />
                              <span>Theft protection coverage</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <AlertCircle className="h-4 w-4" />
                              <span>Report issues within 48 hours</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Final Summary */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">🎉 Tracking Summary</h4>
                    <div className="grid md:grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-xl font-bold text-black">{trackingData.trackingNumber}</div>
                        <div className="text-sm text-gray-600">Tracking Number</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-blue-600">{trackingData.estimatedDelivery}</div>
                        <div className="text-sm text-gray-600">Delivery Date</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-green-600">{trackingData.deliveryProgress}%</div>
                        <div className="text-sm text-gray-600">Complete</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-purple-600">{trackingData.packageDetails.value}</div>
                        <div className="text-sm text-gray-600">Package Value</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                <div className="flex items-center gap-2">
                  {trackingStep > 1 && (
                    <Button 
                      variant="outline" 
                      onClick={() => setTrackingStep(trackingStep - 1)}
                      className="border-gray-300"
                    >
                      <ArrowDown className="h-4 w-4 mr-2 rotate-90" />
                      Previous
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {trackingStep === 4 && (
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Package tracking complete</div>
                      <div className="text-xl font-bold text-black">{trackingData.currentStatus}</div>
                    </div>
                  )}
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      if (trackingStep < 4) {
                        setTrackingStep(trackingStep + 1);
                      } else {
                        // Close modal and show success
                        toast({
                          title: "Tracking Complete!",
                          description: `Your ${trackingData.packageDetails.contents} is out for delivery and should arrive by ${trackingData.estimatedDelivery}.`,
                        });
                        setIsShippingTrackingModalOpen(false);
                        setTrackingStep(1);
                      }
                    }}
                  >
                    {trackingStep === 4 ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Complete Tracking
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowUp className="h-4 w-4 ml-2 rotate-90" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Comprehensive Application Details Modal */}
        <Dialog open={isApplicationDetailsModalOpen} onOpenChange={() => setIsApplicationDetailsModalOpen(false)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
                <Eye className="h-6 w-6" />
                Application Details: {selectedApplicationForDetails?.campaign}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Progress Steps */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    applicationDetailsStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    1
                  </div>
                  <span className={`text-sm ${applicationDetailsStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Application Overview
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${applicationDetailsStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    applicationDetailsStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    2
                  </div>
                  <span className={`text-sm ${applicationDetailsStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Creator Profile
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${applicationDetailsStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    applicationDetailsStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    3
                  </div>
                  <span className={`text-sm ${applicationDetailsStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Campaign Requirements
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${applicationDetailsStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    applicationDetailsStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    4
                  </div>
                  <span className={`text-sm ${applicationDetailsStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Status & Communications
                  </span>
                </div>
              </div>

              {/* Application Status Banner */}
              <div className={`rounded-lg p-4 border-l-4 ${
                applicationDetailsData.applicationStatus.status === 'Approved' 
                  ? 'bg-gradient-to-r from-green-50 to-blue-50 border-green-500'
                  : applicationDetailsData.applicationStatus.status === 'Pending'
                  ? 'bg-gradient-to-r from-blue-50 to-yellow-50 border-blue-500'
                  : 'bg-gradient-to-r from-red-50 to-gray-50 border-red-500'
              }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-black text-lg">{applicationDetailsData.applicationStatus.status}</h4>
                    <p className="text-sm text-gray-600">Application #{applicationDetailsData.applicationId} • {applicationDetailsData.campaign.brandName}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={
                      applicationDetailsData.applicationStatus.status === 'Approved' 
                        ? 'bg-green-100 text-green-800'
                        : applicationDetailsData.applicationStatus.status === 'Pending'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-red-100 text-red-800'
                    }>
                      <Clock className="h-3 w-3 mr-1" />
                      {applicationDetailsData.applicationStatus.currentStage}
                    </Badge>
                    <Badge className="bg-purple-100 text-purple-800">
                      <Star className="h-3 w-3 mr-1" />
                      Score: {applicationDetailsData.applicationDetails.applicationScore}
                    </Badge>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Application Progress</span>
                    <span className="font-medium text-blue-600">{applicationDetailsData.applicationStatus.progress}% Complete</span>
                  </div>
                  <Progress value={applicationDetailsData.applicationStatus.progress} className="h-3" />
                </div>
              </div>

              {/* Step 1: Application Overview */}
              {applicationDetailsStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Complete Application Overview</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Campaign Information</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Brand:</span>
                            <span className="font-medium text-black">{applicationDetailsData.campaign.brandName}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Product:</span>
                            <span className="font-medium text-black">{applicationDetailsData.campaign.productName}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Value:</span>
                            <span className="font-medium text-green-600">{applicationDetailsData.campaign.productValue}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Category:</span>
                            <span className="font-medium text-blue-600">{applicationDetailsData.campaign.category}</span>
                          </div>
                        </div>
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <p className="text-sm text-gray-600">{applicationDetailsData.campaign.description}</p>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">📊 Competition Analytics</h5>
                        <div className="grid grid-cols-2 gap-4 text-center">
                          <div>
                            <div className="text-lg font-bold text-blue-800">{applicationDetailsData.applicationDetails.competitionStats.totalApplicants}</div>
                            <div className="text-sm text-blue-600">Total Applicants</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-blue-800">{applicationDetailsData.applicationDetails.competitionStats.approvalRate}</div>
                            <div className="text-sm text-blue-600">Approval Rate</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-green-600">#{applicationDetailsData.applicationDetails.competitionStats.userRanking}</div>
                            <div className="text-sm text-blue-600">Your Ranking</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-purple-600">{applicationDetailsData.applicationDetails.applicationScore}</div>
                            <div className="text-sm text-blue-600">Application Score</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Application Timeline</h4>
                      
                      <div className="space-y-3">
                        <div className="p-3 bg-white border border-gray-200 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Applied Date:</span>
                            <span className="font-medium text-black">{applicationDetailsData.applicationStatus.appliedDate}</span>
                          </div>
                        </div>
                        {applicationDetailsData.applicationStatus.reviewedDate && (
                          <div className="p-3 bg-white border border-gray-200 rounded-lg">
                            <div className="flex justify-between items-center">
                              <span className="text-gray-600">Reviewed Date:</span>
                              <span className="font-medium text-black">{applicationDetailsData.applicationStatus.reviewedDate}</span>
                            </div>
                          </div>
                        )}
                        <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-green-600">Review Time:</span>
                            <span className="font-medium text-green-800">{applicationDetailsData.applicationStatus.approvalTime}</span>
                          </div>
                        </div>
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="text-blue-600">Current Status:</span>
                            <span className="font-medium text-blue-800">{applicationDetailsData.applicationStatus.currentStage}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h5 className="font-medium text-black mb-3">Matching Criteria</h5>
                        <div className="space-y-2">
                          {Object.entries(applicationDetailsData.applicationDetails.matchingCriteria).map(([key, value]) => (
                            <div key={key} className="flex items-center justify-between">
                              <span className="text-sm text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                              <span className="flex items-center gap-1">
                                {value ? (
                                  <CheckCircle className="h-4 w-4 text-green-600" />
                                ) : (
                                  <X className="h-4 w-4 text-red-600" />
                                )}
                                <span className={`text-sm font-medium ${value ? 'text-green-600' : 'text-red-600'}`}>
                                  {value ? 'Match' : 'No Match'}
                                </span>
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Scoring Breakdown */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">Application Scoring Breakdown</h4>
                    <div className="grid md:grid-cols-4 gap-4">
                      {Object.entries(applicationDetailsData.applicationDetails.competitionStats.scoringBreakdown).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="text-xl font-bold text-black">{value}/30</div>
                          <div className="text-sm text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                          <Progress value={(value / 30) * 100} className="h-2 mt-2" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Creator Profile */}
              {applicationDetailsStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Detailed Creator Profile Analysis</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Personal Information</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Full Name:</span>
                            <span className="font-medium text-black">{applicationDetailsData.creatorProfile.name}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Email:</span>
                            <span className="font-medium text-black">{applicationDetailsData.creatorProfile.email}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Phone:</span>
                            <span className="font-medium text-black">{applicationDetailsData.creatorProfile.phone}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Location:</span>
                            <span className="font-medium text-black">{applicationDetailsData.creatorProfile.location}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">Content Style</h5>
                        <div className="flex flex-wrap gap-2">
                          {applicationDetailsData.creatorProfile.contentStyle.map((style, index) => (
                            <Badge key={index} variant="outline" className="border-black text-black">
                              {style}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">👥 Demographics</h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-blue-600">Age Range:</span>
                            <span className="font-medium text-blue-800">{applicationDetailsData.creatorProfile.demographics.age}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-600">Gender:</span>
                            <span className="font-medium text-blue-800">{applicationDetailsData.creatorProfile.demographics.gender}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-600">Location Type:</span>
                            <span className="font-medium text-blue-800">{applicationDetailsData.creatorProfile.demographics.location}</span>
                          </div>
                        </div>
                        <div className="mt-3 pt-3 border-t border-blue-200">
                          <h6 className="font-medium text-blue-800 mb-2">Interests:</h6>
                          <div className="flex flex-wrap gap-1">
                            {applicationDetailsData.creatorProfile.demographics.interests.map((interest, index) => (
                              <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                                {interest}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Social Media Analytics</h4>
                      
                      {/* Instagram Analytics */}
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="flex items-center gap-3 mb-3">
                          <SiInstagram className="h-5 w-5 text-pink-600" />
                          <h5 className="font-medium text-black">Instagram</h5>
                          {applicationDetailsData.creatorProfile.socialPlatforms.instagram.verified && (
                            <Badge variant="outline" className="border-blue-300 text-blue-600">
                              <Verified className="h-3 w-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <span className="text-gray-600">Handle:</span>
                            <div className="font-medium text-black">{applicationDetailsData.creatorProfile.socialPlatforms.instagram.handle}</div>
                          </div>
                          <div>
                            <span className="text-gray-600">Followers:</span>
                            <div className="font-medium text-blue-600">{applicationDetailsData.creatorProfile.socialPlatforms.instagram.followers}</div>
                          </div>
                          <div>
                            <span className="text-gray-600">Engagement:</span>
                            <div className="font-medium text-green-600">{applicationDetailsData.creatorProfile.socialPlatforms.instagram.engagement}</div>
                          </div>
                          <div>
                            <span className="text-gray-600">Avg. Likes:</span>
                            <div className="font-medium text-purple-600">{applicationDetailsData.creatorProfile.socialPlatforms.instagram.averageLikes}</div>
                          </div>
                        </div>
                      </div>

                      {/* TikTok Analytics */}
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="flex items-center gap-3 mb-3">
                          <SiTiktok className="h-5 w-5 text-black" />
                          <h5 className="font-medium text-black">TikTok</h5>
                          {!applicationDetailsData.creatorProfile.socialPlatforms.tiktok.verified && (
                            <Badge variant="outline" className="border-gray-300 text-gray-600">
                              Unverified
                            </Badge>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <span className="text-gray-600">Handle:</span>
                            <div className="font-medium text-black">{applicationDetailsData.creatorProfile.socialPlatforms.tiktok.handle}</div>
                          </div>
                          <div>
                            <span className="text-gray-600">Followers:</span>
                            <div className="font-medium text-blue-600">{applicationDetailsData.creatorProfile.socialPlatforms.tiktok.followers}</div>
                          </div>
                          <div>
                            <span className="text-gray-600">Engagement:</span>
                            <div className="font-medium text-green-600">{applicationDetailsData.creatorProfile.socialPlatforms.tiktok.engagement}</div>
                          </div>
                          <div>
                            <span className="text-gray-600">Avg. Views:</span>
                            <div className="font-medium text-purple-600">{applicationDetailsData.creatorProfile.socialPlatforms.tiktok.averageViews}</div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <h5 className="font-medium text-yellow-800 mb-3">🏆 Platform Performance</h5>
                        <div className="space-y-2 text-sm text-yellow-700">
                          <div>• Instagram engagement rate 23% above average</div>
                          <div>• TikTok growth rate +15% in last 30 days</div>
                          <div>• Cross-platform audience overlap: 67%</div>
                          <div>• Content consistency score: 8.4/10</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Campaign Requirements */}
              {applicationDetailsStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Complete Campaign Requirements & Guidelines</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Content Requirements</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">Posting Requirements</h5>
                        <div className="space-y-2">
                          {applicationDetailsData.campaignRequirements.postingRequirements.map((req, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              <span className="text-sm text-black">{req}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">Deliverables</h5>
                        <div className="space-y-3">
                          <div>
                            <h6 className="text-sm font-medium text-green-800 mb-1">Required:</h6>
                            <div className="space-y-1">
                              {applicationDetailsData.campaignRequirements.deliverables.required.map((item, index) => (
                                <div key={index} className="flex items-center gap-2">
                                  <Star className="h-3 w-3 text-green-600" />
                                  <span className="text-sm text-black">{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h6 className="text-sm font-medium text-blue-800 mb-1">Optional:</h6>
                            <div className="space-y-1">
                              {applicationDetailsData.campaignRequirements.deliverables.optional.map((item, index) => (
                                <div key={index} className="flex items-center gap-2">
                                  <Plus className="h-3 w-3 text-blue-600" />
                                  <span className="text-sm text-gray-600">{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">Timeline:</span>
                            <span className="font-medium text-black">{applicationDetailsData.campaignRequirements.deliverables.timeline}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-3">⏰ Important Deadlines</h5>
                        <div className="space-y-2 text-sm text-green-700">
                          <div className="flex justify-between">
                            <span>Content Deadline:</span>
                            <span className="font-medium">{applicationDetailsData.campaignRequirements.contentDeadline}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Estimated Ship Date:</span>
                            <span className="font-medium">{applicationDetailsData.shippingInfo.estimatedShipDate}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Estimated Delivery:</span>
                            <span className="font-medium">{applicationDetailsData.shippingInfo.estimatedDelivery}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Content Guidelines</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">Style Guidelines</h5>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="font-medium text-gray-700">Tone:</span>
                            <span className="ml-2 text-black">{applicationDetailsData.campaignRequirements.contentGuidelines.tone}</span>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Style:</span>
                            <span className="ml-2 text-black">{applicationDetailsData.campaignRequirements.contentGuidelines.style}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <h5 className="font-medium text-red-800 mb-3">🚫 Restrictions</h5>
                        <div className="space-y-1">
                          {applicationDetailsData.campaignRequirements.contentGuidelines.restrictions.map((restriction, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <X className="h-3 w-3 text-red-600" />
                              <span className="text-sm text-red-700">{restriction}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">💡 Content Suggestions</h5>
                        <div className="space-y-1">
                          {applicationDetailsData.campaignRequirements.contentGuidelines.suggestions.map((suggestion, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <Sparkles className="h-3 w-3 text-blue-600" />
                              <span className="text-sm text-blue-700">{suggestion}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h5 className="font-medium text-black mb-3">Shipping Information</h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Status:</span>
                            <span className="font-medium text-blue-600">{applicationDetailsData.shippingInfo.status}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Method:</span>
                            <span className="font-medium text-black">{applicationDetailsData.shippingInfo.shippingMethod}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Tracking:</span>
                            <span className="font-medium text-gray-600">
                              {applicationDetailsData.shippingInfo.trackingAvailable ? 'Available' : 'Not yet available'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Status & Communications */}
              {applicationDetailsStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Application Status & Communication History</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Communication Timeline</h4>
                      
                      <div className="space-y-3">
                        {applicationDetailsData.communicationHistory.map((comm, index) => (
                          <div key={index} className="p-4 bg-white border border-gray-200 rounded-lg">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                  <Mail className="h-4 w-4 text-blue-600" />
                                </div>
                                <div>
                                  <h5 className="font-medium text-black text-sm">{comm.type}</h5>
                                  <p className="text-xs text-gray-500">From: {comm.sender}</p>
                                </div>
                              </div>
                              <div className="text-right text-xs text-gray-500">
                                <div>{comm.date}</div>
                                <div>{comm.time}</div>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                              {comm.message}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-3">✅ Next Steps</h5>
                        <div className="space-y-2 text-sm text-green-700">
                          <div>• Wait for product shipment notification</div>
                          <div>• Prepare content strategy and ideas</div>
                          <div>• Review brand guidelines and hashtags</div>
                          <div>• Set reminder for content deadline</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Application Actions</h4>
                      
                      <div className="space-y-3">
                        <Button className="w-full bg-black text-white">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Contact Brand Team
                        </Button>
                        <Button variant="outline" className="w-full border-black text-black">
                          <Download className="h-4 w-4 mr-2" />
                          Download Guidelines PDF
                        </Button>
                        <Button variant="outline" className="w-full border-black text-black">
                          <Calendar className="h-4 w-4 mr-2" />
                          Add to Calendar
                        </Button>
                        <Button variant="outline" className="w-full border-black text-black">
                          <Share2 className="h-4 w-4 mr-2" />
                          Share Application
                        </Button>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📱 Notification Settings</h5>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Shipping Updates</span>
                            <Switch checked />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Content Reminders</span>
                            <Switch checked />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Campaign Updates</span>
                            <Switch />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Brand Messages</span>
                            <Switch checked />
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h5 className="font-medium text-yellow-800 mb-3">⚠️ Important Reminders</h5>
                        <div className="space-y-2 text-sm text-yellow-700">
                          <div>• Content must be posted within 7 days</div>
                          <div>• Tag @glossier in all posts</div>
                          <div>• Use hashtag #GlossierPartner</div>
                          <div>• Maintain authentic tone and style</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Final Summary */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">🎉 Application Summary</h4>
                    <div className="grid md:grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-xl font-bold text-black">{applicationDetailsData.applicationId}</div>
                        <div className="text-sm text-gray-600">Application ID</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-green-600">{applicationDetailsData.applicationStatus.status}</div>
                        <div className="text-sm text-gray-600">Current Status</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-blue-600">{applicationDetailsData.campaign.productValue}</div>
                        <div className="text-sm text-gray-600">Product Value</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-purple-600">{applicationDetailsData.applicationDetails.applicationScore}</div>
                        <div className="text-sm text-gray-600">Application Score</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                <div className="flex items-center gap-2">
                  {applicationDetailsStep > 1 && (
                    <Button 
                      variant="outline" 
                      onClick={() => setApplicationDetailsStep(applicationDetailsStep - 1)}
                      className="border-gray-300"
                    >
                      <ArrowDown className="h-4 w-4 mr-2 rotate-90" />
                      Previous
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {applicationDetailsStep === 4 && (
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Application review complete</div>
                      <div className="text-xl font-bold text-black">{applicationDetailsData.applicationStatus.status}</div>
                    </div>
                  )}
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      if (applicationDetailsStep < 4) {
                        setApplicationDetailsStep(applicationDetailsStep + 1);
                      } else {
                        // Close modal and show success
                        toast({
                          title: "Application Review Complete!",
                          description: `Your ${applicationDetailsData.campaign.productName} application is ${applicationDetailsData.applicationStatus.status.toLowerCase()}. ${applicationDetailsData.shippingInfo.trackingAvailable ? 'Tracking information will be available soon.' : 'You\'ll receive shipping notifications when your product ships.'}`,
                        });
                        setIsApplicationDetailsModalOpen(false);
                        setApplicationDetailsStep(1);
                      }
                    }}
                  >
                    {applicationDetailsStep === 4 ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Complete Review
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowUp className="h-4 w-4 ml-2 rotate-90" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Comprehensive Follow-Up Modal */}
        <Dialog open={isFollowUpModalOpen} onOpenChange={() => setIsFollowUpModalOpen(false)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
                <MessageSquare className="h-6 w-6" />
                Follow-Up Strategy: {selectedApplicationForFollowUp?.campaign}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Progress Steps */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    followUpStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    1
                  </div>
                  <span className={`text-sm ${followUpStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Application Status
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${followUpStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    followUpStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    2
                  </div>
                  <span className={`text-sm ${followUpStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Communication Strategy
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${followUpStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    followUpStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    3
                  </div>
                  <span className={`text-sm ${followUpStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Message Templates
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${followUpStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    followUpStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    4
                  </div>
                  <span className={`text-sm ${followUpStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Send Follow-Up
                  </span>
                </div>
              </div>

              {/* Application Status Banner */}
              <div className={`rounded-lg p-4 border-l-4 ${
                followUpData.applicationInfo.urgencyLevel === 'High' 
                  ? 'bg-gradient-to-r from-red-50 to-orange-50 border-red-500'
                  : followUpData.applicationInfo.urgencyLevel === 'Medium'
                  ? 'bg-gradient-to-r from-blue-50 to-yellow-50 border-blue-500'
                  : 'bg-gradient-to-r from-green-50 to-blue-50 border-green-500'
              }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-black text-lg">{followUpData.applicationInfo.status}</h4>
                    <p className="text-sm text-gray-600">Application #{followUpData.applicationInfo.applicationId} • {followUpData.applicationInfo.brandName}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={
                      followUpData.applicationInfo.urgencyLevel === 'High' 
                        ? 'bg-red-100 text-red-800'
                        : followUpData.applicationInfo.urgencyLevel === 'Medium'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-green-100 text-green-800'
                    }>
                      <Clock className="h-3 w-3 mr-1" />
                      {followUpData.applicationInfo.daysWaiting} days waiting
                    </Badge>
                    <Badge className="bg-purple-100 text-purple-800">
                      <DollarSign className="h-3 w-3 mr-1" />
                      {followUpData.applicationInfo.productValue} value
                    </Badge>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Follow-up Urgency</span>
                    <span className={`font-medium ${
                      followUpData.applicationInfo.urgencyLevel === 'High' ? 'text-red-600' :
                      followUpData.applicationInfo.urgencyLevel === 'Medium' ? 'text-yellow-600' : 'text-green-600'
                    }`}>{followUpData.applicationInfo.urgencyLevel} Priority</span>
                  </div>
                  <Progress value={
                    followUpData.applicationInfo.urgencyLevel === 'High' ? 85 :
                    followUpData.applicationInfo.urgencyLevel === 'Medium' ? 60 : 30
                  } className="h-3" />
                </div>
              </div>

              {/* Step 1: Application Status */}
              {followUpStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Current Application Status Review</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Application Timeline</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Campaign:</span>
                            <span className="font-medium text-black">{followUpData.applicationInfo.campaign}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Brand:</span>
                            <span className="font-medium text-black">{followUpData.applicationInfo.brandName}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Applied Date:</span>
                            <span className="font-medium text-black">{followUpData.applicationInfo.appliedDate}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Expected Response:</span>
                            <span className="font-medium text-blue-600">{followUpData.applicationInfo.expectedResponse}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Days Waiting:</span>
                            <span className="font-medium text-orange-600">{followUpData.applicationInfo.daysWaiting} days</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">📧 Brand Contact Information</h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-blue-600">Primary Contact:</span>
                            <span className="font-medium text-blue-800">{followUpData.brandContactInfo.primaryContact}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-600">Brand Manager:</span>
                            <span className="font-medium text-blue-800">{followUpData.brandContactInfo.brandManager}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-600">Response Time:</span>
                            <span className="font-medium text-blue-800">{followUpData.brandContactInfo.responseTime}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-blue-600">Contact Hours:</span>
                            <span className="font-medium text-blue-800">{followUpData.brandContactInfo.preferredContactTime}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Follow-Up History</h4>
                      
                      <div className="space-y-3">
                        {followUpData.followUpHistory.map((item, index) => (
                          <div key={index} className="p-4 bg-white border border-gray-200 rounded-lg">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                  <CheckCircle className="h-4 w-4 text-green-600" />
                                </div>
                                <div>
                                  <h5 className="font-medium text-black text-sm">{item.type}</h5>
                                  <p className="text-xs text-gray-500">{item.date} • {item.time}</p>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-800">
                                {item.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{item.action}</p>
                            <p className="text-xs text-blue-600 bg-blue-50 p-2 rounded">
                              {item.response}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h5 className="font-medium text-yellow-800 mb-3">⚠️ Follow-Up Recommendations</h5>
                        <div className="space-y-2 text-sm text-yellow-700">
                          <div>• {followUpData.applicationInfo.daysWaiting} days have passed since application</div>
                          <div>• Expected response date is {followUpData.applicationInfo.expectedResponse}</div>
                          <div>• Recommended action: Professional follow-up email</div>
                          <div>• Best timing: Business hours (9 AM - 5 PM PST)</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Communication Strategy */}
              {followUpStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Strategic Communication Approach</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Follow-Up Strategies</h4>
                      
                      <div className="space-y-3">
                        {followUpData.followUpStrategies.map((strategy, index) => (
                          <div key={index} className={`p-4 border rounded-lg ${
                            strategy.recommended 
                              ? 'bg-green-50 border-green-200' 
                              : 'bg-gray-50 border-gray-200'
                          }`}>
                            <div className="flex items-center justify-between mb-2">
                              <h5 className="font-medium text-black">{strategy.strategy}</h5>
                              <div className="flex items-center gap-2">
                                <Badge className={
                                  strategy.recommended 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-gray-100 text-gray-800'
                                }>
                                  {strategy.successRate} success
                                </Badge>
                                {strategy.recommended && (
                                  <Badge className="bg-blue-100 text-blue-800">
                                    <Star className="h-3 w-3 mr-1" />
                                    Recommended
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{strategy.description}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {strategy.timing}
                              </span>
                              <span className="flex items-center gap-1">
                                <Target className="h-3 w-3" />
                                {strategy.successRate} effectiveness
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Communication Preferences</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">Your Settings</h5>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Preferred Method:</span>
                            <Select defaultValue={followUpData.communicationPreferences.preferredMethod}>
                              <SelectTrigger className="w-32 h-8 text-sm">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="email">Email</SelectItem>
                                <SelectItem value="dm">Direct Message</SelectItem>
                                <SelectItem value="phone">Phone Call</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Communication Tone:</span>
                            <Select defaultValue={followUpData.communicationPreferences.tone}>
                              <SelectTrigger className="w-32 h-8 text-sm">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="professional">Professional</SelectItem>
                                <SelectItem value="friendly">Friendly</SelectItem>
                                <SelectItem value="urgent">Urgent</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Follow-up Frequency:</span>
                            <Select defaultValue={followUpData.communicationPreferences.frequency}>
                              <SelectTrigger className="w-32 h-8 text-sm">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="daily">Daily</SelectItem>
                                <SelectItem value="weekly">Weekly</SelectItem>
                                <SelectItem value="biweekly">Bi-weekly</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">Advanced Options</h5>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Auto Follow-up</span>
                            <Switch checked={followUpData.communicationPreferences.autoFollowUp} />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Include Metrics</span>
                            <Switch checked={followUpData.communicationPreferences.includeMetrics} />
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">📊 Strategy Analysis</h5>
                        <div className="space-y-2 text-sm text-blue-700">
                          <div>• Email follow-up: 65% success rate (recommended)</div>
                          <div>• Social engagement: 45% effectiveness</div>
                          <div>• Optimal timing: Tuesday-Thursday, 10 AM - 2 PM</div>
                          <div>• Include recent metrics for higher response rates</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Message Templates */}
              {followUpStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Professional Message Templates</h3>
                  
                  <div className="space-y-4">
                    {followUpData.followUpTemplates.map((template, index) => (
                      <div key={template.id} className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <h5 className="font-medium text-black">{template.name}</h5>
                            <Badge className={
                              template.urgency === 'High' ? 'bg-red-100 text-red-800' :
                              template.urgency === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }>
                              {template.urgency} Priority
                            </Badge>
                            <Badge variant="outline" className="border-blue-300 text-blue-600">
                              {template.tone}
                            </Badge>
                          </div>
                          <Button size="sm" variant="outline" className="border-black text-black">
                            <Copy className="h-4 w-4 mr-2" />
                            Use Template
                          </Button>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <h6 className="font-medium text-gray-700 mb-2">Subject Line:</h6>
                            <p className="text-sm bg-gray-50 p-3 rounded border">{template.subject}</p>
                          </div>
                          <div>
                            <h6 className="font-medium text-gray-700 mb-2">Preview:</h6>
                            <div className="text-sm bg-gray-50 p-3 rounded border max-h-24 overflow-y-auto">
                              {template.content.split('\n').slice(0, 3).map((line, i) => (
                                <p key={i} className="mb-1">{line}</p>
                              ))}
                              {template.content.split('\n').length > 3 && (
                                <p className="text-gray-500 italic">...and more</p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Custom Message Builder */}
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-3">✏️ Custom Message Builder</h4>
                    <div className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-blue-700 mb-2 block">Subject Line:</label>
                          <input 
                            type="text" 
                            className="w-full p-2 border border-blue-300 rounded text-sm"
                            placeholder="Enter custom subject line..."
                            value={followUpData.customMessage.subject}
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-blue-700 mb-2 block">Tone:</label>
                          <Select defaultValue={followUpData.customMessage.tone}>
                            <SelectTrigger className="border-blue-300">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="professional">Professional</SelectItem>
                              <SelectItem value="friendly">Friendly</SelectItem>
                              <SelectItem value="urgent">Urgent</SelectItem>
                              <SelectItem value="casual">Casual</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-blue-700 mb-2 block">Message Content:</label>
                        <textarea 
                          className="w-full p-3 border border-blue-300 rounded text-sm h-32"
                          placeholder="Write your custom follow-up message..."
                          value={followUpData.customMessage.content}
                        />
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <input 
                            type="checkbox" 
                            id="includeBrand" 
                            checked={followUpData.customMessage.includeBrandMention}
                          />
                          <label htmlFor="includeBrand" className="text-sm text-blue-700">Include brand mention</label>
                        </div>
                        <div className="flex items-center gap-2">
                          <input 
                            type="checkbox" 
                            id="includeMetrics" 
                            checked={followUpData.customMessage.includeMetrics}
                          />
                          <label htmlFor="includeMetrics" className="text-sm text-blue-700">Include my metrics</label>
                        </div>
                        <div className="flex items-center gap-2">
                          <input 
                            type="checkbox" 
                            id="includePortfolio" 
                            checked={followUpData.customMessage.includePortfolio}
                          />
                          <label htmlFor="includePortfolio" className="text-sm text-blue-700">Include portfolio link</label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Send Follow-Up */}
              {followUpStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Send Professional Follow-Up</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Final Message Review</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="space-y-3">
                          <div>
                            <h5 className="font-medium text-black mb-2">To:</h5>
                            <p className="text-sm bg-gray-50 p-2 rounded">{followUpData.brandContactInfo.primaryContact}</p>
                          </div>
                          <div>
                            <h5 className="font-medium text-black mb-2">Subject:</h5>
                            <p className="text-sm bg-gray-50 p-2 rounded">Following up on {followUpData.applicationInfo.campaign} Application</p>
                          </div>
                          <div>
                            <h5 className="font-medium text-black mb-2">Message:</h5>
                            <div className="text-sm bg-gray-50 p-3 rounded border max-h-48 overflow-y-auto">
                              <p className="mb-2">Hello {followUpData.applicationInfo.brandName} team,</p>
                              <p className="mb-2">I hope this message finds you well. I wanted to follow up on my application for the {followUpData.applicationInfo.campaign} campaign that I submitted on {followUpData.applicationInfo.appliedDate}.</p>
                              <p className="mb-2">I'm very excited about the opportunity to work with {followUpData.applicationInfo.brandName} and showcase this beautiful collection to my engaged audience.</p>
                              <p className="mb-2">Since submitting my application, my metrics continue to grow: 12.4K Instagram followers with 4.8% engagement rate, and my recent fashion content has performed exceptionally well.</p>
                              <p className="mb-2">I understand you likely receive many applications, but I wanted to respectfully inquire about the status of my application and the expected timeline for a decision.</p>
                              <p className="mb-2">Thank you for your time and consideration.</p>
                              <p>Best regards,<br />Sarah Johnson</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-3">✅ Pre-Send Checklist</h5>
                        <div className="space-y-2 text-sm text-green-700">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4" />
                            Professional tone and formatting
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4" />
                            Brand name mentioned correctly
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4" />
                            Current metrics included
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4" />
                            Respectful and enthusiastic tone
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4" />
                            Clear call-to-action
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Send Options</h4>
                      
                      <div className="space-y-3">
                        <Button className="w-full bg-black text-white h-12 text-base">
                          <Mail className="h-5 w-5 mr-2" />
                          Send Follow-Up Email Now
                        </Button>
                        
                        <Button variant="outline" className="w-full border-black text-black h-12 text-base">
                          <Clock className="h-5 w-5 mr-2" />
                          Schedule for Later
                        </Button>
                        
                        <Button variant="outline" className="w-full border-black text-black h-12 text-base">
                          <Copy className="h-5 w-5 mr-2" />
                          Copy to Clipboard
                        </Button>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📈 Follow-Up Tracking</h5>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Read Receipt</span>
                            <Switch />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Auto-Reminder</span>
                            <Switch checked />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Response Tracking</span>
                            <Switch checked />
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h5 className="font-medium text-yellow-800 mb-3">⏰ Optimal Timing</h5>
                        <div className="space-y-2 text-sm text-yellow-700">
                          <div>• Best days: Tuesday - Thursday</div>
                          <div>• Optimal time: 10 AM - 2 PM PST</div>
                          <div>• Avoid: Mondays and Fridays</div>
                          <div>• Response rate peaks at 11 AM</div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">📊 Expected Outcomes</h5>
                        <div className="space-y-2 text-sm text-blue-700">
                          <div>• 65% chance of response within 48 hours</div>
                          <div>• 85% brands appreciate professional follow-ups</div>
                          <div>• Follow-ups increase approval rates by 23%</div>
                          <div>• Your profile scoring: 92/100</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                <div className="flex items-center gap-2">
                  {followUpStep > 1 && (
                    <Button 
                      variant="outline" 
                      onClick={() => setFollowUpStep(followUpStep - 1)}
                      className="border-gray-300"
                    >
                      <ArrowDown className="h-4 w-4 mr-2 rotate-90" />
                      Previous
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {followUpStep === 4 && (
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Ready to send professional follow-up</div>
                      <div className="text-xl font-bold text-black">65% Expected Response Rate</div>
                    </div>
                  )}
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      if (followUpStep < 4) {
                        setFollowUpStep(followUpStep + 1);
                      } else {
                        // Send follow-up and show success
                        toast({
                          title: "Follow-Up Sent Successfully!",
                          description: `Your professional follow-up has been sent to ${followUpData.brandContactInfo.primaryContact}. You'll be notified when they respond. Expected response time: ${followUpData.brandContactInfo.responseTime}.`,
                        });
                        setIsFollowUpModalOpen(false);
                        setFollowUpStep(1);
                      }
                    }}
                  >
                    {followUpStep === 4 ? (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send Follow-Up
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowUp className="h-4 w-4 ml-2 rotate-90" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Comprehensive Similar Campaigns Modal */}
        <Dialog open={isSimilarCampaignsModalOpen} onOpenChange={() => setIsSimilarCampaignsModalOpen(false)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
                <Search className="h-6 w-6" />
                Similar Campaigns Discovery: {selectedApplicationForSimilar?.campaign}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Progress Steps */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    similarCampaignsStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    1
                  </div>
                  <span className={`text-sm ${similarCampaignsStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Matching Analysis
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${similarCampaignsStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    similarCampaignsStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    2
                  </div>
                  <span className={`text-sm ${similarCampaignsStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Campaign Results
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${similarCampaignsStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    similarCampaignsStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    3
                  </div>
                  <span className={`text-sm ${similarCampaignsStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    AI Recommendations
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${similarCampaignsStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    similarCampaignsStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    4
                  </div>
                  <span className={`text-sm ${similarCampaignsStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Action Plan
                  </span>
                </div>
              </div>

              {/* Original Application Banner */}
              <div className="rounded-lg p-4 border-l-4 bg-gradient-to-r from-red-50 to-gray-50 border-red-500">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-black text-lg">{similarCampaignsData.originalApplication.status}</h4>
                    <p className="text-sm text-gray-600">Finding better opportunities based on: {similarCampaignsData.originalApplication.campaign}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-red-100 text-red-800">
                      <X className="h-3 w-3 mr-1" />
                      {similarCampaignsData.originalApplication.status}
                    </Badge>
                    <Badge className="bg-purple-100 text-purple-800">
                      <Search className="h-3 w-3 mr-1" />
                      5 matches found
                    </Badge>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Match Success Potential</span>
                    <span className="font-medium text-green-600">High - Up to 81% approval chance</span>
                  </div>
                  <Progress value={81} className="h-3" />
                </div>
              </div>

              {/* Step 1: Matching Analysis */}
              {similarCampaignsStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">AI-Powered Matching Analysis</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Original Application Profile</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Campaign:</span>
                            <span className="font-medium text-black">{similarCampaignsData.originalApplication.campaign}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Brand:</span>
                            <span className="font-medium text-black">{similarCampaignsData.originalApplication.brandName}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Category:</span>
                            <span className="font-medium text-blue-600">{similarCampaignsData.originalApplication.category}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Value:</span>
                            <span className="font-medium text-green-600">{similarCampaignsData.originalApplication.productValue}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Applied:</span>
                            <span className="font-medium text-black">{similarCampaignsData.originalApplication.appliedDate}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <h5 className="font-medium text-red-800 mb-3">❌ Rejection Analysis</h5>
                        <div className="space-y-2 text-sm text-red-700">
                          <div><strong>Reason:</strong> {similarCampaignsData.originalApplication.rejectionReason}</div>
                          <div><strong>Feedback:</strong> {similarCampaignsData.originalApplication.feedback}</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Matching Criteria</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Category:</span>
                            <span className="font-medium text-black">{similarCampaignsData.matchingCriteria.category}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Price Range:</span>
                            <span className="font-medium text-black">{similarCampaignsData.matchingCriteria.priceRange}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Audience Size:</span>
                            <span className="font-medium text-black">{similarCampaignsData.matchingCriteria.audienceSize}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Engagement:</span>
                            <span className="font-medium text-black">{similarCampaignsData.matchingCriteria.engagementRate}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Demographics:</span>
                            <span className="font-medium text-black">{similarCampaignsData.matchingCriteria.demographics}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Content Style:</span>
                            <span className="font-medium text-black">{similarCampaignsData.matchingCriteria.contentStyle}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">🎯 Algorithm Factors</h5>
                        <div className="space-y-3">
                          {similarCampaignsData.algorithms.matchingFactors.map((factor, index) => (
                            <div key={index} className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span className="text-blue-700">{factor.factor} ({factor.weight}%)</span>
                                <span className="font-medium text-blue-800">{factor.score}/100</span>
                              </div>
                              <Progress value={factor.score} className="h-2" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Personalized Insights */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">📊 Your Personal Performance Data</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-medium text-gray-700 mb-2">Category Success Rates:</h5>
                        <div className="space-y-1 text-sm">
                          {similarCampaignsData.algorithms.personalizedScoring.previousApprovals.map((rate, index) => (
                            <div key={index} className="flex justify-between">
                              <span className="text-gray-600">{rate.split(':')[0]}:</span>
                              <span className="font-medium text-green-600">{rate.split(':')[1]}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h5 className="font-medium text-gray-700 mb-2">Content Insights:</h5>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div>Style: {similarCampaignsData.algorithms.personalizedScoring.contentStyle}</div>
                          <div>Audience: {similarCampaignsData.algorithms.personalizedScoring.audienceInsights}</div>
                          <div>Patterns: {similarCampaignsData.algorithms.personalizedScoring.engagementPatterns}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Campaign Results */}
              {similarCampaignsStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Similar Campaign Opportunities</h3>
                  
                  <div className="space-y-4">
                    {similarCampaignsData.similarCampaigns.map((campaign, index) => (
                      <div key={campaign.id} className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">
                              {campaign.brandLogo}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h4 className="font-semibold text-black text-lg">{campaign.brandName} - {campaign.productName}</h4>
                                <Badge className="bg-green-100 text-green-800">
                                  <Star className="h-3 w-3 mr-1" />
                                  {campaign.matchScore}% match
                                </Badge>
                                {campaign.verified && (
                                  <Badge variant="outline" className="border-blue-300 text-blue-600">
                                    <Verified className="h-3 w-3 mr-1" />
                                    Verified
                                  </Badge>
                                )}
                              </div>
                              
                              <div className="grid md:grid-cols-2 gap-4 mb-3">
                                <div className="space-y-2 text-sm text-gray-600">
                                  <div className="flex items-center gap-2">
                                    <DollarSign className="h-4 w-4" />
                                    <span className="font-bold text-green-600">{campaign.productValue} Value</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Users className="h-4 w-4" />
                                    <span>Min {campaign.minFollowers.toLocaleString()} followers</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Heart className="h-4 w-4" />
                                    <span>{campaign.minEngagement}% min engagement</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4" />
                                    <span>Apply by {campaign.deadline}</span>
                                  </div>
                                </div>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Available:</span>
                                    <span className="font-medium text-green-600">{campaign.availableUnits} units</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Applicants:</span>
                                    <span className="font-medium text-blue-600">{campaign.applicants}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Competition:</span>
                                    <span className={`font-medium ${
                                      campaign.competitionLevel === 'Low' ? 'text-green-600' :
                                      campaign.competitionLevel === 'Medium' ? 'text-yellow-600' : 'text-red-600'
                                    }`}>{campaign.competitionLevel}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Approval Chance:</span>
                                    <span className="font-medium text-purple-600">{campaign.estimatedApprovalChance}%</span>
                                  </div>
                                </div>
                              </div>
                              
                              <p className="text-sm text-gray-600 mb-3">{campaign.description}</p>
                              
                              {campaign.requiresPost && (
                                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 mb-3">
                                  <div className="flex items-start gap-2">
                                    <Camera className="h-4 w-4 text-blue-600 mt-0.5" />
                                    <div>
                                      <p className="text-sm font-medium text-blue-900">Content Required</p>
                                      <p className="text-xs text-blue-700">{campaign.postRequirements}</p>
                                    </div>
                                  </div>
                                </div>
                              )}
                              
                              <div className="p-3 bg-gray-50 rounded-lg">
                                <h6 className="font-medium text-gray-800 mb-2">Why This Matches:</h6>
                                <div className="flex flex-wrap gap-1">
                                  {campaign.reasons.map((reason, reasonIndex) => (
                                    <span key={reasonIndex} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                                      {reason}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col gap-2">
                            <Button size="sm" className="bg-black text-white">
                              <Plus className="h-4 w-4 mr-2" />
                              Apply Now
                            </Button>
                            <Button variant="outline" size="sm" className="border-black text-black">
                              <Bookmark className="h-4 w-4 mr-2" />
                              Save for Later
                            </Button>
                          </div>
                        </div>
                        
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Estimated Approval Chance</span>
                            <span className={`font-medium ${
                              campaign.estimatedApprovalChance >= 70 ? 'text-green-600' :
                              campaign.estimatedApprovalChance >= 50 ? 'text-yellow-600' : 'text-red-600'
                            }`}>{campaign.estimatedApprovalChance}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                            <div 
                              className={`h-2 rounded-full ${
                                campaign.estimatedApprovalChance >= 70 ? 'bg-green-500' :
                                campaign.estimatedApprovalChance >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{width: `${campaign.estimatedApprovalChance}%`}}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: AI Recommendations */}
              {similarCampaignsStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">AI-Powered Strategic Recommendations</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Priority Recommendations</h4>
                      
                      <div className="space-y-3">
                        {similarCampaignsData.similarCampaigns.slice(0, 3).map((campaign, index) => (
                          <div key={campaign.id} className={`p-4 rounded-lg border ${
                            index === 0 ? 'bg-green-50 border-green-200' :
                            index === 1 ? 'bg-blue-50 border-blue-200' :
                            'bg-yellow-50 border-yellow-200'
                          }`}>
                            <div className="flex items-center justify-between mb-2">
                              <h5 className="font-medium text-black">#{index + 1} {campaign.brandName}</h5>
                              <Badge className={
                                index === 0 ? 'bg-green-100 text-green-800' :
                                index === 1 ? 'bg-blue-100 text-blue-800' :
                                'bg-yellow-100 text-yellow-800'
                              }>
                                {campaign.estimatedApprovalChance}% chance
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{campaign.productName}</p>
                            <div className="text-xs space-y-1">
                              <div className="font-medium text-gray-700">
                                {index === 0 ? '🎯 Best Match:' :
                                 index === 1 ? '⚡ Quick Win:' :
                                 '🔥 Trending:'} {campaign.matchScore}% algorithm match
                              </div>
                              <div className="text-gray-600">
                                Competition: {campaign.competitionLevel} • Response: {campaign.averageResponseTime}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h5 className="font-medium text-purple-800 mb-3">🧠 AI Strategy Insights</h5>
                        <div className="space-y-2 text-sm text-purple-700">
                          <div>• Lifestyle category shows 72% success rate for your profile</div>
                          <div>• Apply within 48 hours for optimal review timing</div>
                          <div>• Travel content performs best Tue-Thu 11AM-2PM</div>
                          <div>• Sustainable brands align with your audience values</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Success Optimization</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📈 Approval Rate Boosters</h5>
                        <div className="space-y-3">
                          <div className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                            <div className="text-sm">
                              <div className="font-medium text-black">Content Portfolio Match</div>
                              <div className="text-gray-600">Highlight your travel and lifestyle content</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                            <div className="text-sm">
                              <div className="font-medium text-black">Engagement Quality</div>
                              <div className="text-gray-600">Your story engagement rate is above average</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                            <div className="text-sm">
                              <div className="font-medium text-black">Audience Demographics</div>
                              <div className="text-gray-600">Perfect match for urban professional targeting</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                            <div className="text-sm">
                              <div className="font-medium text-black">Application Timing</div>
                              <div className="text-gray-600">Apply during brand's peak review windows</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h5 className="font-medium text-black mb-3">⚠️ Risk Factors</h5>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div>• High competition brands: July, Monos</div>
                          <div>• Seasonal timing affects travel campaigns</div>
                          <div>• Content quality expectations vary by brand</div>
                          <div>• Response rates slower for luxury brands</div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">🎨 Content Strategy Tips</h5>
                        <div className="space-y-2 text-sm text-blue-700">
                          <div>• Focus on authentic travel lifestyle</div>
                          <div>• Show products in real-use scenarios</div>
                          <div>• Highlight sustainability when applicable</div>
                          <div>• Maintain consistent brand aesthetic</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Action Plan */}
              {similarCampaignsStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Strategic Action Plan</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Immediate Actions (Today)</h4>
                      
                      <div className="space-y-3">
                        {similarCampaignsData.actionPlan.immediateActions.map((action, index) => (
                          <div key={index} className="p-3 bg-green-50 border border-green-200 rounded-lg">
                            <div className="flex items-start gap-2">
                              <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                {index + 1}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-green-900">{action}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📋 Application Checklist</h5>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <input type="checkbox" className="rounded" />
                            <span className="text-sm text-gray-600">Review brand guidelines and aesthetics</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="checkbox" className="rounded" />
                            <span className="text-sm text-gray-600">Prepare relevant content examples</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="checkbox" className="rounded" />
                            <span className="text-sm text-gray-600">Update metrics and follower counts</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="checkbox" className="rounded" />
                            <span className="text-sm text-gray-600">Craft personalized application message</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input type="checkbox" className="rounded" />
                            <span className="text-sm text-gray-600">Set calendar reminders for deadlines</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Strategic Timing</h4>
                      
                      <div className="space-y-3">
                        {similarCampaignsData.actionPlan.strategicTiming.map((timing, index) => (
                          <div key={index} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                            <div className="flex items-start gap-2">
                              <Clock className="h-4 w-4 text-blue-600 mt-0.5" />
                              <div className="text-sm text-blue-800">{timing}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h5 className="font-medium text-yellow-800 mb-3">📅 Content Preparation</h5>
                        <div className="space-y-2">
                          {similarCampaignsData.actionPlan.contentPreparation.map((prep, index) => (
                            <div key={index} className="flex items-start gap-2">
                              <div className="w-4 h-4 bg-yellow-500 rounded-full mt-1"></div>
                              <span className="text-sm text-yellow-700">{prep}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">🎯 Success Tracking</h5>
                        <div className="space-y-3">
                          <Button size="sm" className="w-full bg-black text-white">
                            <Calendar className="h-4 w-4 mr-2" />
                            Set Application Reminders
                          </Button>
                          <Button variant="outline" size="sm" className="w-full border-black text-black">
                            <Bell className="h-4 w-4 mr-2" />
                            Enable Success Notifications
                          </Button>
                          <Button variant="outline" size="sm" className="w-full border-black text-black">
                            <Download className="h-4 w-4 mr-2" />
                            Export Action Plan
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Final Summary */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">🎉 Campaign Discovery Summary</h4>
                    <div className="grid md:grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-xl font-bold text-black">5</div>
                        <div className="text-sm text-gray-600">Similar Campaigns</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-green-600">81%</div>
                        <div className="text-sm text-gray-600">Best Approval Rate</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-blue-600">95%</div>
                        <div className="text-sm text-gray-600">Top Match Score</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-purple-600">$2,084</div>
                        <div className="text-sm text-gray-600">Total Potential Value</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                <div className="flex items-center gap-2">
                  {similarCampaignsStep > 1 && (
                    <Button 
                      variant="outline" 
                      onClick={() => setSimilarCampaignsStep(similarCampaignsStep - 1)}
                      className="border-gray-300"
                    >
                      <ArrowDown className="h-4 w-4 mr-2 rotate-90" />
                      Previous
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {similarCampaignsStep === 4 && (
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Ready to apply to top matches</div>
                      <div className="text-xl font-bold text-black">Up to 81% Success Rate</div>
                    </div>
                  )}
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      if (similarCampaignsStep < 4) {
                        setSimilarCampaignsStep(similarCampaignsStep + 1);
                      } else {
                        // Complete discovery and show success
                        toast({
                          title: "Campaign Discovery Complete!",
                          description: "Found 5 similar campaigns with up to 81% approval chance. Action plan created with strategic timing recommendations.",
                        });
                        setIsSimilarCampaignsModalOpen(false);
                        setSimilarCampaignsStep(1);
                      }
                    }}
                  >
                    {similarCampaignsStep === 4 ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Start Applying
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowUp className="h-4 w-4 ml-2 rotate-90" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Comprehensive Upload Content Modal */}
        <Dialog open={isUploadContentModalOpen} onOpenChange={() => setIsUploadContentModalOpen(false)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
                <Camera className="h-6 w-6" />
                Content Upload Management: {selectedApplicationForUpload?.campaign}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Progress Steps */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    uploadContentStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    1
                  </div>
                  <span className={`text-sm ${uploadContentStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Guidelines & Requirements
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${uploadContentStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    uploadContentStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    2
                  </div>
                  <span className={`text-sm ${uploadContentStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Content Library
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${uploadContentStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    uploadContentStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    3
                  </div>
                  <span className={`text-sm ${uploadContentStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Analytics & Tracking
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${uploadContentStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    uploadContentStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    4
                  </div>
                  <span className={`text-sm ${uploadContentStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Submission & Review
                  </span>
                </div>
              </div>

              {/* Campaign Status Banner */}
              <div className="rounded-lg p-4 border-l-4 bg-gradient-to-r from-green-50 to-blue-50 border-green-500">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-black text-lg">{uploadContentData.campaign.status}</h4>
                    <p className="text-sm text-gray-600">Content creation for: {uploadContentData.campaign.brandName} - {uploadContentData.campaign.productName}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      {uploadContentData.campaign.status}
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-800">
                      <Clock className="h-3 w-3 mr-1" />
                      Due: {uploadContentData.campaign.dueDate}
                    </Badge>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Content Progress</span>
                    <span className="font-medium text-blue-600">{uploadContentData.submissionTracking.requirementsMet}% Complete</span>
                  </div>
                  <Progress value={uploadContentData.submissionTracking.requirementsMet} className="h-3" />
                </div>
              </div>

              {/* Step 1: Guidelines & Requirements */}
              {uploadContentStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Content Guidelines & Requirements</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Campaign Details</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Brand:</span>
                            <span className="font-medium text-black">{uploadContentData.campaign.brandName}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Product:</span>
                            <span className="font-medium text-black">{uploadContentData.campaign.productName}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Value:</span>
                            <span className="font-medium text-green-600">{uploadContentData.campaign.productValue}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Due Date:</span>
                            <span className="font-medium text-red-600">{uploadContentData.campaign.dueDate}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Tracking:</span>
                            <span className="font-medium text-blue-600">{uploadContentData.campaign.tracking}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">📋 Content Requirements</h5>
                        <div className="text-sm text-blue-700">
                          <strong>Required:</strong> {uploadContentData.campaign.contentRequirements}
                        </div>
                        <div className="mt-2 space-y-1 text-xs text-blue-600">
                          {uploadContentData.campaign.brandTags.map((tag, index) => (
                            <span key={index} className="inline-block mr-2 px-2 py-1 bg-blue-100 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h5 className="font-medium text-yellow-800 mb-3">⚠️ Timeline Status</h5>
                        <div className="space-y-2 text-sm text-yellow-700">
                          <div><strong>Current:</strong> {uploadContentData.uploadProgress.currentStep}</div>
                          <div><strong>Remaining:</strong> {uploadContentData.uploadProgress.timeline}</div>
                          <div><strong>Progress:</strong> {uploadContentData.uploadProgress.completed.length}/{uploadContentData.uploadProgress.totalSteps} steps</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Content Guidelines</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📱 Platform Requirements</h5>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-gray-600">Platforms:</span>
                            <div className="mt-1 flex flex-wrap gap-1">
                              {uploadContentData.contentGuidelines.platforms.map((platform, index) => (
                                <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                                  {platform}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-600">Formats:</span>
                            <div className="mt-1 flex flex-wrap gap-1">
                              {uploadContentData.contentGuidelines.format.map((format, index) => (
                                <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                                  {format}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-600">Timing:</span>
                            <span className="font-medium text-black ml-2">{uploadContentData.contentGuidelines.timing}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">🏷️ Required Elements</h5>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-gray-600">Hashtags:</span>
                            <div className="mt-1 flex flex-wrap gap-1">
                              {uploadContentData.contentGuidelines.hashtags.map((hashtag, index) => (
                                <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                                  {hashtag}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-600">Mentions:</span>
                            <div className="mt-1 flex flex-wrap gap-1">
                              {uploadContentData.contentGuidelines.mentions.map((mention, index) => (
                                <span key={index} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">
                                  {mention}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-600">Disclosure:</span>
                            <span className="font-medium text-red-600 ml-2">{uploadContentData.contentGuidelines.disclosure}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-3">✨ Quality Standards</h5>
                        <div className="space-y-1 text-sm text-green-700">
                          <div>• {uploadContentData.contentGuidelines.quality}</div>
                          <div>• {uploadContentData.contentGuidelines.style}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Brand Preferences */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">💡 Brand Preferences & Past Feedback</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-medium text-gray-700 mb-2">Current Preferences:</h5>
                        <div className="space-y-1 text-sm text-gray-600">
                          {uploadContentData.brandFeedback.currentPreferences.map((pref, index) => (
                            <div key={index} className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                              <span>{pref}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h5 className="font-medium text-gray-700 mb-2">Previous Campaign Feedback:</h5>
                        <div className="space-y-2">
                          {uploadContentData.brandFeedback.previousCampaigns.map((campaign, index) => (
                            <div key={index} className="p-2 bg-white rounded border">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-medium text-gray-700">{campaign.campaign}</span>
                                <div className="flex items-center gap-1">
                                  <Star className="h-3 w-3 text-yellow-500" />
                                  <span className="text-xs text-yellow-600">{campaign.rating}</span>
                                </div>
                              </div>
                              <p className="text-xs text-gray-600">{campaign.feedback}</p>
                              <span className="text-xs text-gray-400">{campaign.date}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Content Library */}
              {uploadContentStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Content Library & Management</h3>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <Button className="bg-black text-white">
                        <Plus className="h-4 w-4 mr-2" />
                        Upload New Content
                      </Button>
                      <Button variant="outline" className="border-black text-black">
                        <FolderOpen className="h-4 w-4 mr-2" />
                        Organize Library
                      </Button>
                    </div>
                    <div className="flex items-center gap-2">
                      <Select defaultValue="all">
                        <SelectTrigger className="w-32 border-black">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Content</SelectItem>
                          <SelectItem value="draft">Drafts</SelectItem>
                          <SelectItem value="ready">Ready to Post</SelectItem>
                          <SelectItem value="progress">In Progress</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {uploadContentData.contentLibrary.map((content, index) => (
                      <div key={content.id} className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4">
                            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                              {content.thumbnail}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h4 className="font-semibold text-black text-lg">{content.type}</h4>
                                <Badge className={
                                  content.status === 'Ready to Post' ? 'bg-green-100 text-green-800' :
                                  content.status === 'Draft' ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-blue-100 text-blue-800'
                                }>
                                  {content.status}
                                </Badge>
                                <Badge variant="outline" className="border-purple-300 text-purple-600">
                                  {content.platform}
                                </Badge>
                              </div>
                              
                              <div className="grid md:grid-cols-2 gap-4 mb-3">
                                <div className="space-y-2 text-sm text-gray-600">
                                  <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    <span>Created: {content.created}</span>
                                  </div>
                                  {content.duration && (
                                    <div className="flex items-center gap-2">
                                      <Clock className="h-4 w-4" />
                                      <span>Duration: {content.duration}</span>
                                    </div>
                                  )}
                                  {content.dimensions && (
                                    <div className="flex items-center gap-2">
                                      <Image className="h-4 w-4" />
                                      <span>Size: {content.dimensions}</span>
                                    </div>
                                  )}
                                </div>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Likes:</span>
                                    <span className="font-medium text-black">{content.likes}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Engagement:</span>
                                    <span className="font-medium text-black">{content.engagement}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Compliance:</span>
                                    <span className={`font-medium ${
                                      content.compliance === 'Approved' ? 'text-green-600' :
                                      content.compliance === 'Pending Review' ? 'text-yellow-600' :
                                      'text-red-600'
                                    }`}>{content.compliance}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col gap-2">
                            <Button size="sm" className="bg-black text-white">
                              <Edit className="h-4 w-4 mr-2" />
                              Edit Content
                            </Button>
                            <Button variant="outline" size="sm" className="border-black text-black">
                              <Eye className="h-4 w-4 mr-2" />
                              Preview
                            </Button>
                            {content.status === 'Ready to Post' && (
                              <Button size="sm" className="bg-green-600 text-white">
                                <Send className="h-4 w-4 mr-2" />
                                Schedule Post
                              </Button>
                            )}
                          </div>
                        </div>
                        
                        {content.status === 'Ready to Post' && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">Ready for publication</span>
                              <span className="text-green-600 font-medium">All requirements met</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                              <div className="bg-green-500 h-2 rounded-full" style={{width: '100%'}}></div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Content Creation Tips */}
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-800 mb-3">💡 Content Creation Tips</h4>
                    <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-700">
                      <div>
                        <h5 className="font-medium mb-2">Photography Tips:</h5>
                        <ul className="space-y-1">
                          <li>• Use natural lighting when possible</li>
                          <li>• Show products in real-use scenarios</li>
                          <li>• Include lifestyle context</li>
                          <li>• Maintain consistent aesthetic</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-medium mb-2">Video Tips:</h5>
                        <ul className="space-y-1">
                          <li>• Keep videos under 30 seconds for Stories</li>
                          <li>• Use captions for accessibility</li>
                          <li>• Show product features clearly</li>
                          <li>• Add trending audio for Reels</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Analytics & Tracking */}
              {uploadContentStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Performance Analytics & Tracking</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Campaign Performance</h4>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-black">{uploadContentData.analytics.totalUploads}</div>
                            <div className="text-sm text-gray-600">Total Uploads</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-green-600">{uploadContentData.analytics.successRate}%</div>
                            <div className="text-sm text-gray-600">Success Rate</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-blue-600">{uploadContentData.analytics.avgEngagement}%</div>
                            <div className="text-sm text-gray-600">Avg Engagement</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-purple-600">{uploadContentData.analytics.brandSatisfaction}%</div>
                            <div className="text-sm text-gray-600">Brand Satisfaction</div>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📊 Performance Insights</h5>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Top Performing:</span>
                            <span className="font-medium text-black">{uploadContentData.analytics.topPerforming}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Compliance Rate:</span>
                            <span className="font-medium text-green-600">{uploadContentData.analytics.complianceRate}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Response Rate:</span>
                            <span className="font-medium text-blue-600">{uploadContentData.analytics.responseRate}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-3">🎯 Optimization Recommendations</h5>
                        <div className="space-y-2 text-sm text-green-700">
                          <div>• Tutorial videos perform 32% better than static posts</div>
                          <div>• Natural lighting increases engagement by 18%</div>
                          <div>• Stories posted 11AM-2PM get highest reach</div>
                          <div>• Adding product details boosts conversion</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Content Timeline</h4>
                      
                      <div className="space-y-3">
                        {uploadContentData.uploadProgress.completed.map((step, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                            <CheckCircle className="h-5 w-5 text-green-600" />
                            <div>
                              <span className="font-medium text-green-800">{step}</span>
                              <div className="text-xs text-green-600">Completed</div>
                            </div>
                          </div>
                        ))}
                        
                        <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <Clock className="h-5 w-5 text-blue-600" />
                          <div>
                            <span className="font-medium text-blue-800">{uploadContentData.uploadProgress.currentStep}</span>
                            <div className="text-xs text-blue-600">In Progress</div>
                          </div>
                        </div>
                        
                        {uploadContentData.uploadProgress.pending.map((step, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <Clock className="h-5 w-5 text-gray-400" />
                            <div>
                              <span className="font-medium text-gray-700">{step}</span>
                              <div className="text-xs text-gray-500">Pending</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">⏰ Engagement Timeline</h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Best Posting Times:</span>
                            <span className="font-medium text-black">Tue-Thu 11AM-2PM</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Peak Engagement:</span>
                            <span className="font-medium text-black">Weekends 9AM-12PM</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Story Views Peak:</span>
                            <span className="font-medium text-black">Mon-Wed 7PM-9PM</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h5 className="font-medium text-yellow-800 mb-3">🚨 Deadline Tracking</h5>
                        <div className="space-y-2 text-sm text-yellow-700">
                          <div><strong>Due Date:</strong> {uploadContentData.campaign.dueDate}</div>
                          <div><strong>Time Remaining:</strong> {uploadContentData.uploadProgress.timeline}</div>
                          <div><strong>Status:</strong> {uploadContentData.submissionTracking.deadlineStatus}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Submission & Review */}
              {uploadContentStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Submission & Review Management</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Submission Status</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📋 Requirements Checklist</h5>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-sm text-gray-700">Product received and unboxed</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-sm text-gray-700">Initial content created</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-blue-600" />
                            <span className="text-sm text-gray-700">Final content piece (in progress)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Circle className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-700">Content scheduled for posting</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Circle className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-700">Engagement tracking enabled</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">🔄 Next Steps</h5>
                        <div className="space-y-2">
                          {uploadContentData.submissionTracking.nextSteps.map((step, index) => (
                            <div key={index} className="flex items-start gap-2">
                              <div className="w-5 h-5 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                                {index + 1}
                              </div>
                              <span className="text-sm text-blue-700">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-3">💰 Payment Tracking</h5>
                        <div className="space-y-2 text-sm text-green-700">
                          <div><strong>Status:</strong> {uploadContentData.submissionTracking.paymentStatus}</div>
                          <div><strong>Campaign Value:</strong> {uploadContentData.campaign.productValue}</div>
                          <div><strong>Expected Date:</strong> Within 7 days of completion</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Review & Approval</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">👁️ Brand Review Status</h5>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Current Status:</span>
                            <Badge className="bg-yellow-100 text-yellow-800">
                              {uploadContentData.submissionTracking.brandApproval}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Review Time:</span>
                            <span className="font-medium text-black">24-48 hours</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Compliance Rate:</span>
                            <span className="font-medium text-green-600">{uploadContentData.analytics.complianceRate}%</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">🎬 Content Actions</h5>
                        <div className="space-y-3">
                          <Button className="w-full bg-black text-white">
                            <Upload className="h-4 w-4 mr-2" />
                            Submit Final Content
                          </Button>
                          <Button variant="outline" className="w-full border-black text-black">
                            <Eye className="h-4 w-4 mr-2" />
                            Preview All Content
                          </Button>
                          <Button variant="outline" className="w-full border-black text-black">
                            <Calendar className="h-4 w-4 mr-2" />
                            Schedule Posts
                          </Button>
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h5 className="font-medium text-purple-800 mb-3">📈 Success Metrics</h5>
                        <div className="space-y-2 text-sm text-purple-700">
                          <div>• Content uploaded on time: 94% success rate</div>
                          <div>• Brand approval rate: 98% for your content</div>
                          <div>• Average engagement: 4.2% above platform average</div>
                          <div>• Repeat collaboration rate: 87%</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Final Summary */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">🎉 Content Upload Summary</h4>
                    <div className="grid md:grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-xl font-bold text-black">{uploadContentData.contentLibrary.length}</div>
                        <div className="text-sm text-gray-600">Content Pieces</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-green-600">{uploadContentData.submissionTracking.requirementsMet}%</div>
                        <div className="text-sm text-gray-600">Requirements Met</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-blue-600">2</div>
                        <div className="text-sm text-gray-600">Days Remaining</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-purple-600">{uploadContentData.campaign.productValue}</div>
                        <div className="text-sm text-gray-600">Campaign Value</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                <div className="flex items-center gap-2">
                  {uploadContentStep > 1 && (
                    <Button 
                      variant="outline" 
                      onClick={() => setUploadContentStep(uploadContentStep - 1)}
                      className="border-gray-300"
                    >
                      <ArrowDown className="h-4 w-4 mr-2 rotate-90" />
                      Previous
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {uploadContentStep === 4 && (
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Ready to complete submission</div>
                      <div className="text-xl font-bold text-black">{uploadContentData.submissionTracking.requirementsMet}% Complete</div>
                    </div>
                  )}
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      if (uploadContentStep < 4) {
                        setUploadContentStep(uploadContentStep + 1);
                      } else {
                        // Complete upload management and show success
                        toast({
                          title: "Content Upload Complete!",
                          description: "All content has been uploaded and submitted for brand review. Tracking and analytics are now active.",
                        });
                        setIsUploadContentModalOpen(false);
                        setUploadContentStep(1);
                      }
                    }}
                  >
                    {uploadContentStep === 4 ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Complete Upload
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowUp className="h-4 w-4 ml-2 rotate-90" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Comprehensive Track Package Modal */}
        <Dialog open={isTrackPackageModalOpen} onOpenChange={() => setIsTrackPackageModalOpen(false)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
                <Truck className="h-6 w-6" />
                Package Tracking: {selectedApplicationForTracking?.campaign}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Progress Steps */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    trackPackageStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    1
                  </div>
                  <span className={`text-sm ${trackPackageStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Tracking Overview
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${trackPackageStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    trackPackageStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    2
                  </div>
                  <span className={`text-sm ${trackPackageStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Shipment Timeline
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${trackPackageStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    trackPackageStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    3
                  </div>
                  <span className={`text-sm ${trackPackageStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Delivery Options
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${trackPackageStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    trackPackageStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    4
                  </div>
                  <span className={`text-sm ${trackPackageStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Support & Actions
                  </span>
                </div>
              </div>

              {/* Shipment Status Banner */}
              <div className="rounded-lg p-4 border-l-4 bg-gradient-to-r from-blue-50 to-green-50 border-blue-500">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-black text-lg">{trackingData.shipment.status}</h4>
                    <p className="text-sm text-gray-600">Tracking: {trackingData.shipment.trackingNumber} via {trackingData.shipment.carrier}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-blue-100 text-blue-800">
                      <Truck className="h-3 w-3 mr-1" />
                      {trackingData.shipment.status}
                    </Badge>
                    <Badge className="bg-green-100 text-green-800">
                      <Clock className="h-3 w-3 mr-1" />
                      Est: {trackingData.shipment.estimatedDelivery}
                    </Badge>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Delivery Progress</span>
                    <span className="font-medium text-blue-600">85% Complete</span>
                  </div>
                  <Progress value={85} className="h-3" />
                </div>
              </div>

              {/* Step 1: Tracking Overview */}
              {trackPackageStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Package Tracking Overview</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Shipment Information</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Tracking Number:</span>
                            <span className="font-medium text-black">{trackingData.shipment.trackingNumber}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Carrier:</span>
                            <span className="font-medium text-black">{trackingData.shipment.carrier}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Service:</span>
                            <span className="font-medium text-black">{trackingData.shipment.serviceName}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Shipped Date:</span>
                            <span className="font-medium text-black">{trackingData.shipment.shippedDate}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Est. Delivery:</span>
                            <span className="font-medium text-green-600">{trackingData.shipment.estimatedDelivery}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">📦 Package Details</h5>
                        <div className="space-y-2 text-sm text-blue-700">
                          <div><strong>Weight:</strong> {trackingData.shipment.packageWeight}</div>
                          <div><strong>Dimensions:</strong> {trackingData.shipment.packageDimensions}</div>
                          <div><strong>Current Location:</strong> {trackingData.shipment.currentLocation}</div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-3">📍 Delivery Address</h5>
                        <div className="space-y-1 text-sm text-green-700">
                          <div><strong>Recipient:</strong> {trackingData.shipment.recipientName}</div>
                          <div><strong>Address:</strong> {trackingData.shipment.recipientAddress}</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Package Contents</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📦 Contents</h5>
                        <div className="space-y-3">
                          {trackingData.packageDetails.contents.map((item, index) => (
                            <div key={index} className="p-3 bg-gray-50 rounded border">
                              <div className="font-medium text-black">{item.item}</div>
                              <div className="text-sm text-gray-600">{item.description}</div>
                              <div className="flex justify-between mt-2 text-sm">
                                <span className="text-gray-600">Quantity: {item.quantity}</span>
                                <span className="font-medium text-green-600">{item.value}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">🔒 Insurance & Handling</h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Declared Value:</span>
                            <span className="font-medium text-black">{trackingData.packageDetails.declaredValue}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Insurance Value:</span>
                            <span className="font-medium text-green-600">{trackingData.packageDetails.insuranceValue}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Special Handling:</span>
                            <span className="font-medium text-red-600">{trackingData.packageDetails.specialHandling}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Customs Info:</span>
                            <span className="font-medium text-black">{trackingData.packageDetails.customsInfo}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h5 className="font-medium text-purple-800 mb-3">📊 Delivery Analytics</h5>
                        <div className="space-y-2 text-sm text-purple-700">
                          <div><strong>Average Delivery:</strong> {trackingData.analytics.averageDeliveryTime}</div>
                          <div><strong>On-Time Rate:</strong> {trackingData.analytics.onTimeDeliveryRate}%</div>
                          <div><strong>Carrier Rating:</strong> ⭐ {trackingData.analytics.carrierRating}/5.0</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Shipment Timeline */}
              {trackPackageStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Detailed Shipment Timeline</h3>
                  
                  <div className="space-y-4">
                    {trackingData.timeline.map((event, index) => (
                      <div key={event.id} className={`p-4 rounded-lg border ${
                        event.current ? 'bg-blue-50 border-blue-300' :
                        event.completed ? 'bg-green-50 border-green-200' :
                        'bg-gray-50 border-gray-200'
                      }`}>
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
                              event.current ? 'bg-blue-500 text-white' :
                              event.completed ? 'bg-green-500 text-white' :
                              'bg-gray-300 text-gray-600'
                            }`}>
                              {event.current ? (
                                <Truck className="h-6 w-6" />
                              ) : event.completed ? (
                                <CheckCircle className="h-6 w-6" />
                              ) : (
                                <Clock className="h-6 w-6" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h4 className={`font-semibold text-lg ${
                                  event.current ? 'text-blue-800' :
                                  event.completed ? 'text-green-800' :
                                  'text-gray-700'
                                }`}>{event.status}</h4>
                                <Badge className={
                                  event.current ? 'bg-blue-100 text-blue-800' :
                                  event.completed ? 'bg-green-100 text-green-800' :
                                  'bg-gray-100 text-gray-600'
                                }>
                                  {event.current ? 'Current' :
                                   event.completed ? 'Completed' :
                                   'Pending'}
                                </Badge>
                              </div>
                              
                              <div className="space-y-2 text-sm">
                                <div className="flex items-center gap-4">
                                  <span className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4 text-gray-500" />
                                    <span className="font-medium">{event.date}</span>
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-4 w-4 text-gray-500" />
                                    <span className="font-medium">{event.time}</span>
                                  </span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <MapPin className="h-4 w-4 text-gray-500" />
                                  <span className="font-medium text-gray-700">{event.location}</span>
                                </div>
                                <p className={`text-sm ${
                                  event.current ? 'text-blue-700' :
                                  event.completed ? 'text-green-700' :
                                  'text-gray-600'
                                }`}>{event.description}</p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="text-2xl">{event.icon}</div>
                        </div>
                        
                        {event.current && (
                          <div className="mt-4 pt-4 border-t border-blue-200">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-blue-600">Currently in progress</span>
                              <span className="font-medium text-blue-800">Expected completion: Today by 6:00 PM</span>
                            </div>
                            <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
                              <div className="bg-blue-500 h-2 rounded-full animate-pulse" style={{width: '75%'}}></div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Real-time Updates */}
                  <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                    <h4 className="font-semibold text-yellow-800 mb-3">⚡ Real-time Updates</h4>
                    <div className="space-y-2 text-sm text-yellow-700">
                      <div>• Package is currently on the delivery vehicle</div>
                      <div>• Driver is making deliveries in your neighborhood</div>
                      <div>• Estimated delivery window: 2:00 PM - 6:00 PM today</div>
                      <div>• You'll receive an SMS notification when delivered</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Delivery Options */}
              {trackPackageStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Delivery Options & Preferences</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Current Delivery Settings</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📋 Delivery Instructions</h5>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Signature Required:</span>
                            <Badge className={trackingData.deliveryOptions.signatureRequired ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}>
                              {trackingData.deliveryOptions.signatureRequired ? 'Yes' : 'No'}
                            </Badge>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Delivery Window:</span>
                            <span className="font-medium text-black">{trackingData.deliveryOptions.deliveryWindow}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Instructions:</span>
                            <div className="mt-1 p-2 bg-gray-50 rounded text-black font-medium">
                              "{trackingData.deliveryOptions.deliveryInstructions}"
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-600">Authorized Location:</span>
                            <div className="mt-1 p-2 bg-blue-50 rounded text-blue-700 font-medium">
                              {trackingData.deliveryOptions.authorizedLocation}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">🔔 Notification Settings</h5>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">SMS Number:</span>
                            <span className="font-medium text-black">{trackingData.notifications.sms}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Email:</span>
                            <span className="font-medium text-black">{trackingData.notifications.email}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Frequency:</span>
                            <span className="font-medium text-black">{trackingData.notifications.frequency}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Alert Types:</span>
                            <div className="mt-1 flex flex-wrap gap-1">
                              {trackingData.notifications.preferences.map((pref, index) => (
                                <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                                  {pref}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Alternative Options</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📅 Reschedule Delivery</h5>
                        <div className="space-y-3">
                          <div className="text-sm text-gray-600">
                            If you won't be available, you can reschedule for another day
                          </div>
                          <div className="p-3 bg-yellow-50 rounded border border-yellow-200">
                            <div className="font-medium text-yellow-800">Alternative Date Available:</div>
                            <div className="text-sm text-yellow-700">{trackingData.deliveryOptions.alternateDeliveryDate}</div>
                          </div>
                          <Button className="w-full bg-black text-white">
                            <Calendar className="h-4 w-4 mr-2" />
                            Reschedule Delivery
                          </Button>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">🏪 Hold at Location</h5>
                        <div className="space-y-3">
                          <div className="text-sm text-gray-600">
                            Have your package held at a secure location for pickup
                          </div>
                          <div className="p-3 bg-blue-50 rounded border border-blue-200">
                            <div className="font-medium text-blue-800">Pickup Location:</div>
                            <div className="text-sm text-blue-700">{trackingData.deliveryOptions.holdAtLocation}</div>
                          </div>
                          <Button variant="outline" className="w-full border-black text-black">
                            <MapPin className="h-4 w-4 mr-2" />
                            Request Hold at Location
                          </Button>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-3">✅ Delivery Optimization</h5>
                        <div className="space-y-2 text-sm text-green-700">
                          <div>• Current delivery settings are optimal</div>
                          <div>• Package will be left in secure location</div>
                          <div>• Notifications enabled for all key updates</div>
                          <div>• No signature required for faster delivery</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">⚡ Quick Actions</h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Edit className="h-5 w-5" />
                        <span className="font-medium">Update Instructions</span>
                        <span className="text-xs text-gray-600 text-center">Modify delivery preferences</span>
                      </Button>
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Bell className="h-5 w-5" />
                        <span className="font-medium">Manage Notifications</span>
                        <span className="text-xs text-gray-600 text-center">Update alert preferences</span>
                      </Button>
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <MapPin className="h-5 w-5" />
                        <span className="font-medium">Change Address</span>
                        <span className="text-xs text-gray-600 text-center">Redirect to different location</span>
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Support & Actions */}
              {trackPackageStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Support & Actions</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Customer Support</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📞 Contact Carrier</h5>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Phone Support:</span>
                            <span className="font-medium text-black">{trackingData.supportActions.contactCarrier}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Online Chat:</span>
                            <span className="font-medium text-green-600">{trackingData.supportActions.trackingHelp}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Issue Reporting:</span>
                            <span className="font-medium text-blue-600">{trackingData.supportActions.reportIssue}</span>
                          </div>
                          <Button className="w-full bg-black text-white">
                            <Phone className="h-4 w-4 mr-2" />
                            Contact UPS Support
                          </Button>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">🛡️ Claims & Insurance</h5>
                        <div className="space-y-3">
                          <div className="text-sm text-gray-600">
                            Your package is fully insured for {trackingData.packageDetails.insuranceValue}
                          </div>
                          <div className="p-3 bg-green-50 rounded border border-green-200">
                            <div className="font-medium text-green-800">Insurance Coverage:</div>
                            <div className="text-sm text-green-700">
                              Damage, loss, or theft protection included
                            </div>
                          </div>
                          <div className="text-xs text-gray-500">
                            Claims must be filed within 60 days of shipment
                          </div>
                          <Button variant="outline" className="w-full border-black text-black">
                            <Shield className="h-4 w-4 mr-2" />
                            File Insurance Claim
                          </Button>
                        </div>
                      </div>

                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h5 className="font-medium text-yellow-800 mb-3">⚠️ Delivery Issues</h5>
                        <div className="space-y-2 text-sm text-yellow-700">
                          <div>• Package not delivered by expected date</div>
                          <div>• Damaged package received</div>
                          <div>• Incorrect delivery address</div>
                          <div>• Missing signature confirmation</div>
                        </div>
                        <Button variant="outline" className="w-full mt-3 border-yellow-600 text-yellow-800">
                          <AlertCircle className="h-4 w-4 mr-2" />
                          Report Delivery Issue
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Performance & Analytics</h4>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-black">{trackingData.analytics.deliveryAttempts}</div>
                            <div className="text-sm text-gray-600">Delivery Attempts</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-green-600">{trackingData.analytics.onTimeDeliveryRate}%</div>
                            <div className="text-sm text-gray-600">On-Time Rate</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-blue-600">{trackingData.analytics.carrierRating}</div>
                            <div className="text-sm text-gray-600">Carrier Rating</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-purple-600">{trackingData.analytics.rescheduledDeliveries}</div>
                            <div className="text-sm text-gray-600">Rescheduled</div>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📈 Tracking Actions</h5>
                        <div className="space-y-3">
                          <Button className="w-full bg-black text-white">
                            <Download className="h-4 w-4 mr-2" />
                            Download Tracking Report
                          </Button>
                          <Button variant="outline" className="w-full border-black text-black">
                            <Share className="h-4 w-4 mr-2" />
                            Share Tracking Info
                          </Button>
                          <Button variant="outline" className="w-full border-black text-black">
                            <Bell className="h-4 w-4 mr-2" />
                            Set Delivery Alerts
                          </Button>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">💡 Tracking Tips</h5>
                        <div className="space-y-2 text-sm text-blue-700">
                          <div>• Check tracking multiple times on delivery day</div>
                          <div>• Keep delivery area clear and accessible</div>
                          <div>• Enable SMS notifications for real-time updates</div>
                          <div>• Contact carrier immediately if issues arise</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Final Summary */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">📦 Tracking Summary</h4>
                    <div className="grid md:grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-xl font-bold text-black">9</div>
                        <div className="text-sm text-gray-600">Tracking Events</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-blue-600">85%</div>
                        <div className="text-sm text-gray-600">Progress Complete</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-green-600">Today</div>
                        <div className="text-sm text-gray-600">Expected Delivery</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-purple-600">{trackingData.packageDetails.declaredValue}</div>
                        <div className="text-sm text-gray-600">Package Value</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                <div className="flex items-center gap-2">
                  {trackPackageStep > 1 && (
                    <Button 
                      variant="outline" 
                      onClick={() => setTrackPackageStep(trackPackageStep - 1)}
                      className="border-gray-300"
                    >
                      <ArrowDown className="h-4 w-4 mr-2 rotate-90" />
                      Previous
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {trackPackageStep === 4 && (
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Package tracking complete</div>
                      <div className="text-xl font-bold text-black">Expected Today</div>
                    </div>
                  )}
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      if (trackPackageStep < 4) {
                        setTrackPackageStep(trackPackageStep + 1);
                      } else {
                        // Complete tracking and show success
                        toast({
                          title: "Package Tracking Complete!",
                          description: "Full tracking information reviewed. Package is out for delivery and expected today by 6:00 PM.",
                        });
                        setIsTrackPackageModalOpen(false);
                        setTrackPackageStep(1);
                      }
                    }}
                  >
                    {trackPackageStep === 4 ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Complete Tracking
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowUp className="h-4 w-4 ml-2 rotate-90" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Comprehensive Find Similar Campaigns Modal */}
        <Dialog open={isFindSimilarModalOpen} onOpenChange={() => setIsFindSimilarModalOpen(false)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
                <Search className="h-6 w-6" />
                AI-Powered Campaign Discovery
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Progress Steps */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    findSimilarStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    1
                  </div>
                  <span className={`text-sm ${findSimilarStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Profile Analysis
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${findSimilarStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    findSimilarStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    2
                  </div>
                  <span className={`text-sm ${findSimilarStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Matched Campaigns
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${findSimilarStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    findSimilarStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    3
                  </div>
                  <span className={`text-sm ${findSimilarStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Application Strategy
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${findSimilarStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    findSimilarStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    4
                  </div>
                  <span className={`text-sm ${findSimilarStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Performance Insights
                  </span>
                </div>
              </div>

              {/* AI Analysis Banner */}
              <div className="rounded-lg p-4 border-l-4 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-500">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-black text-lg">AI Campaign Matching Complete</h4>
                    <p className="text-sm text-gray-600">Analyzed {similarCampaignsData.matchingAlgorithm.dataPoints} data points with {similarCampaignsData.matchingAlgorithm.aiConfidence}% confidence</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-purple-100 text-purple-800">
                      <Brain className="h-3 w-3 mr-1" />
                      AI Powered
                    </Badge>
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      {similarCampaignsData.similarCampaigns.length} Matches Found
                    </Badge>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Match Confidence</span>
                    <span className="font-medium text-purple-600">{similarCampaignsData.matchingAlgorithm.aiConfidence}% Confidence</span>
                  </div>
                  <Progress value={similarCampaignsData.matchingAlgorithm.aiConfidence} className="h-3" />
                </div>
              </div>

              {/* Step 1: Profile Analysis */}
              {findSimilarStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Your Creator Profile Analysis</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Profile Overview</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Profile Name:</span>
                            <span className="font-medium text-black">{similarCampaignsData.userProfile.name}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Followers:</span>
                            <span className="font-medium text-black">{similarCampaignsData.userProfile.followers.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Engagement Rate:</span>
                            <span className="font-medium text-green-600">{similarCampaignsData.userProfile.engagement}%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Success Rate:</span>
                            <span className="font-medium text-blue-600">{similarCampaignsData.userProfile.successRate}%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Approved Campaigns:</span>
                            <span className="font-medium text-purple-600">{similarCampaignsData.userProfile.approvedCampaigns}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">🎯 Content Niche</h5>
                        <div className="flex flex-wrap gap-2">
                          {similarCampaignsData.userProfile.niche.map((niche, index) => (
                            <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                              {niche}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-3">🏆 Preferred Brands</h5>
                        <div className="space-y-2">
                          {similarCampaignsData.userProfile.preferredBrands.map((brand, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                {brand.charAt(0)}
                              </div>
                              <span className="text-green-700 text-sm">{brand}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Audience Demographics</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">👥 Audience Insights</h5>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Age Range:</span>
                            <span className="font-medium text-black">{similarCampaignsData.userProfile.audienceDemographics.ageRange}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Gender Split:</span>
                            <span className="font-medium text-black">{similarCampaignsData.userProfile.audienceDemographics.genderSplit}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Top Locations:</span>
                            <div className="mt-1 flex flex-wrap gap-1">
                              {similarCampaignsData.userProfile.audienceDemographics.topLocations.map((location, index) => (
                                <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                                  {location}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-600">Interests:</span>
                            <div className="mt-1 flex flex-wrap gap-1">
                              {similarCampaignsData.userProfile.audienceDemographics.interests.map((interest, index) => (
                                <span key={index} className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded">
                                  {interest}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">🎨 Content Style</h5>
                        <div className="text-sm text-gray-700 italic">
                          "{similarCampaignsData.userProfile.contentStyle}"
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h5 className="font-medium text-purple-800 mb-3">🤖 AI Matching Criteria</h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-purple-600">Brand Alignment:</span>
                            <span className="font-medium text-purple-800">{similarCampaignsData.matchingAlgorithm.criteriaWeighting.brandAlignment}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-600">Audience Match:</span>
                            <span className="font-medium text-purple-800">{similarCampaignsData.matchingAlgorithm.criteriaWeighting.audienceMatch}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-600">Engagement Fit:</span>
                            <span className="font-medium text-purple-800">{similarCampaignsData.matchingAlgorithm.criteriaWeighting.engagementFit}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-600">Content Style:</span>
                            <span className="font-medium text-purple-800">{similarCampaignsData.matchingAlgorithm.criteriaWeighting.contentStyle}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-purple-600">Past Success:</span>
                            <span className="font-medium text-purple-800">{similarCampaignsData.matchingAlgorithm.criteriaWeighting.pastSuccess}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Matched Campaigns */}
              {findSimilarStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">AI-Matched Campaign Opportunities</h3>
                  
                  <div className="space-y-4">
                    {similarCampaignsData.similarCampaigns.map((campaign, index) => (
                      <div key={campaign.id} className="p-6 bg-white border border-gray-200 rounded-lg hover:shadow-lg transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold text-lg">
                              {campaign.brandLogo}
                            </div>
                            <div>
                              <div className="flex items-center gap-3 mb-2">
                                <h4 className="font-semibold text-black text-lg">{campaign.brandName}</h4>
                                <Badge className={`${
                                  campaign.matchScore >= 90 ? 'bg-green-100 text-green-800' :
                                  campaign.matchScore >= 85 ? 'bg-blue-100 text-blue-800' :
                                  'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {campaign.matchScore}% Match
                                </Badge>
                                <Badge className={`${
                                  campaign.successPrediction.competitionLevel === 'Medium' ? 'bg-blue-100 text-blue-800' :
                                  campaign.successPrediction.competitionLevel === 'High' ? 'bg-red-100 text-red-800' :
                                  'bg-green-100 text-green-800'
                                }`}>
                                  {campaign.successPrediction.competitionLevel} Competition
                                </Badge>
                              </div>
                              <div className="text-lg font-medium text-black mb-2">{campaign.productName}</div>
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span className="flex items-center gap-1">
                                  <DollarSign className="h-4 w-4" />
                                  {campaign.productValue} Value
                                </span>
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-4 w-4" />
                                  Apply by {campaign.applicationDeadline}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Users className="h-4 w-4" />
                                  {campaign.currentApplicants} applicants
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="text-3xl">{campaign.productImage}</div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <h5 className="font-medium text-black mb-2">🎯 Why This Matches</h5>
                              <div className="space-y-1">
                                {campaign.matchReasons.map((reason, idx) => (
                                  <div key={idx} className="flex items-start gap-2 text-sm">
                                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">{reason}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="p-3 bg-green-50 rounded border border-green-200">
                              <h6 className="font-medium text-green-800 mb-2">📈 Success Prediction</h6>
                              <div className="space-y-1 text-sm text-green-700">
                                <div><strong>Approval Chance:</strong> {campaign.successPrediction.approvalChance}%</div>
                                <div><strong>Optimal Timing:</strong> {campaign.successPrediction.optimalApplicationTime}</div>
                                <div><strong>Recommended Approach:</strong> {campaign.successPrediction.recommendedApproach}</div>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div>
                              <h5 className="font-medium text-black mb-2">📋 Requirements</h5>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Min Followers:</span>
                                  <span className="font-medium text-black">{campaign.requirements.minFollowers.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Min Engagement:</span>
                                  <span className="font-medium text-black">{campaign.requirements.minEngagement}%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Content Required:</span>
                                  <span className="font-medium text-black">{campaign.requirements.contentRequired}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Timeline:</span>
                                  <span className="font-medium text-black">{campaign.requirements.postTimeline}</span>
                                </div>
                              </div>
                            </div>

                            <div className="p-3 bg-blue-50 rounded border border-blue-200">
                              <h6 className="font-medium text-blue-800 mb-2">🏢 Brand Insights</h6>
                              <div className="space-y-1 text-sm text-blue-700">
                                <div><strong>Response Time:</strong> {campaign.brandInsights.responseTime}</div>
                                <div><strong>Approval Rate:</strong> {campaign.brandInsights.approvalRate}%</div>
                                <div><strong>Previous Feedback:</strong> "{campaign.brandInsights.previousFeedback}"</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <Badge className="bg-purple-100 text-purple-800">
                                Category: {campaign.category}
                              </Badge>
                              <Badge className="bg-gray-100 text-gray-700">
                                {campaign.availableUnits} Units Available
                              </Badge>
                            </div>
                            <Button className="bg-black text-white">
                              <Send className="h-4 w-4 mr-2" />
                              Apply Now
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Application Strategy */}
              {findSimilarStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Strategic Application Plan</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Recommended Application Order</h4>
                      
                      <div className="space-y-3">
                        {similarCampaignsData.applicationStrategy.recommendedOrder.map((item, index) => (
                          <div key={index} className={`p-4 rounded-lg border-l-4 ${
                            item.priority === 'High' ? 'bg-red-50 border-red-500' :
                            'bg-yellow-50 border-yellow-500'
                          }`}>
                            <div className="flex items-center justify-between mb-2">
                              <h5 className="font-medium text-black">{index + 1}. {item.campaign}</h5>
                              <Badge className={
                                item.priority === 'High' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                              }>
                                {item.priority} Priority
                              </Badge>
                            </div>
                            <div className="space-y-1 text-sm">
                              <div><strong>Timing:</strong> {item.timing}</div>
                              <div><strong>Reason:</strong> {item.reason}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h5 className="font-medium text-purple-800 mb-3">⏰ Timing Strategy</h5>
                        <p className="text-sm text-purple-700">
                          {similarCampaignsData.applicationStrategy.timingStrategy}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Optimization Tips</h4>
                      
                      <div className="space-y-3">
                        {similarCampaignsData.applicationStrategy.optimizationTips.map((tip, index) => (
                          <div key={index} className="p-3 bg-white border border-gray-200 rounded-lg">
                            <div className="flex items-start gap-2">
                              <Lightbulb className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{tip}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-3">🎯 Success Factors</h5>
                        <div className="space-y-2 text-sm text-green-700">
                          <div>• Strong engagement rate above industry average</div>
                          <div>• Consistent content style matching brand preferences</div>
                          <div>• Previous successful collaborations in similar niches</div>
                          <div>• Audience demographics align with target markets</div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">📱 Application Best Practices</h5>
                        <div className="space-y-2 text-sm text-blue-700">
                          <div>• Submit applications during business hours (9 AM - 5 PM)</div>
                          <div>• Include portfolio examples relevant to the brand</div>
                          <div>• Personalize each application with brand-specific insights</div>
                          <div>• Follow up appropriately based on brand response time</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Action Buttons */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">⚡ Quick Actions</h4>
                    <div className="grid md:grid-cols-4 gap-4">
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Send className="h-5 w-5" />
                        <span className="font-medium">Apply to Top Match</span>
                        <span className="text-xs text-gray-600 text-center">Start with Fenty Beauty</span>
                      </Button>
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Calendar className="h-5 w-5" />
                        <span className="font-medium">Schedule Applications</span>
                        <span className="text-xs text-gray-600 text-center">Set reminders for timing</span>
                      </Button>
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <FileText className="h-5 w-5" />
                        <span className="font-medium">Save Strategy</span>
                        <span className="text-xs text-gray-600 text-center">Export application plan</span>
                      </Button>
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Bell className="h-5 w-5" />
                        <span className="font-medium">Set Alerts</span>
                        <span className="text-xs text-gray-600 text-center">Monitor new matches</span>
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Performance Insights */}
              {findSimilarStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Performance Analytics & Insights</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Current Performance</h4>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-black">{similarCampaignsData.performanceInsights.currentSuccess.totalMatches}</div>
                            <div className="text-sm text-gray-600">Total Matches</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-green-600">{similarCampaignsData.performanceInsights.currentSuccess.highConfidenceMatches}</div>
                            <div className="text-sm text-gray-600">High Confidence</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-blue-600">{similarCampaignsData.performanceInsights.currentSuccess.approvalRate}%</div>
                            <div className="text-sm text-gray-600">Approval Rate</div>
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-black">
                          <CardContent className="p-4 text-center">
                            <div className="text-2xl font-bold text-purple-600">{similarCampaignsData.performanceInsights.currentSuccess.averageMatchScore}</div>
                            <div className="text-sm text-gray-600">Avg Match Score</div>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📊 Trend Analysis</h5>
                        <div className="space-y-2 text-sm">
                          <div><strong>Best Categories:</strong> {similarCampaignsData.performanceInsights.trendAnalysis.bestPerformingCategories.join(", ")}</div>
                          <div><strong>Optimal Posting:</strong> {similarCampaignsData.performanceInsights.trendAnalysis.optimalPostingTimes}</div>
                          <div><strong>Seasonal Trends:</strong> {similarCampaignsData.performanceInsights.trendAnalysis.seasonalTrends}</div>
                          <div><strong>Growth Rate:</strong> {similarCampaignsData.performanceInsights.trendAnalysis.audienceGrowthRate}</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Improvement Opportunities</h4>
                      
                      <div className="space-y-3">
                        {similarCampaignsData.performanceInsights.improvementAreas.map((area, index) => (
                          <div key={index} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <div className="flex items-start gap-2">
                              <TrendingUp className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-yellow-800">{area}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-3">🎯 Optimization Score</h5>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>Profile Optimization</span>
                              <span className="font-medium">85%</span>
                            </div>
                            <Progress value={85} className="h-2" />
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>Content Strategy</span>
                              <span className="font-medium">92%</span>
                            </div>
                            <Progress value={92} className="h-2" />
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>Brand Alignment</span>
                              <span className="font-medium">78%</span>
                            </div>
                            <Progress value={78} className="h-2" />
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">📈 Growth Recommendations</h5>
                        <div className="space-y-2 text-sm text-blue-700">
                          <div>• Focus on video content for higher engagement</div>
                          <div>• Expand into emerging beauty trends (clean beauty, K-beauty)</div>
                          <div>• Build stronger relationships with existing brand partners</div>
                          <div>• Increase posting consistency during peak engagement hours</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Final Summary */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">🎯 Campaign Discovery Summary</h4>
                    <div className="grid md:grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-xl font-bold text-black">{similarCampaignsData.similarCampaigns.length}</div>
                        <div className="text-sm text-gray-600">Matched Campaigns</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-green-600">89%</div>
                        <div className="text-sm text-gray-600">Avg Approval Chance</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-blue-600">$585</div>
                        <div className="text-sm text-gray-600">Total Opportunity Value</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-purple-600">94%</div>
                        <div className="text-sm text-gray-600">AI Confidence</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                <div className="flex items-center gap-2">
                  {findSimilarStep > 1 && (
                    <Button 
                      variant="outline" 
                      onClick={() => setFindSimilarStep(findSimilarStep - 1)}
                      className="border-gray-300"
                    >
                      <ArrowDown className="h-4 w-4 mr-2 rotate-90" />
                      Previous
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {findSimilarStep === 4 && (
                    <div className="text-right">
                      <div className="text-sm text-gray-600">AI analysis complete</div>
                      <div className="text-xl font-bold text-black">{similarCampaignsData.similarCampaigns.length} campaigns matched</div>
                    </div>
                  )}
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      if (findSimilarStep < 4) {
                        setFindSimilarStep(findSimilarStep + 1);
                      } else {
                        // Complete analysis and show success
                        toast({
                          title: "Campaign Discovery Complete!",
                          description: `Found ${similarCampaignsData.similarCampaigns.length} matching campaigns with strategic application plan ready.`,
                        });
                        setIsFindSimilarModalOpen(false);
                        setFindSimilarStep(1);
                      }
                    }}
                  >
                    {findSimilarStep === 4 ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Complete Discovery
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowUp className="h-4 w-4 ml-2 rotate-90" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Comprehensive Export Applications Modal */}
        <Dialog open={isExportModalOpen} onOpenChange={() => setIsExportModalOpen(false)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
                <FileText className="h-6 w-6" />
                Export Application Data
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Progress Steps */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    exportStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    1
                  </div>
                  <span className={`text-sm ${exportStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Export Overview
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${exportStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    exportStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    2
                  </div>
                  <span className={`text-sm ${exportStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Filter & Customize
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${exportStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    exportStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    3
                  </div>
                  <span className={`text-sm ${exportStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Preview & Format
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${exportStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    exportStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    4
                  </div>
                  <span className={`text-sm ${exportStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Generate & Download
                  </span>
                </div>
              </div>

              {/* Export Summary Banner */}
              <div className="rounded-lg p-4 border-l-4 bg-gradient-to-r from-green-50 to-blue-50 border-green-500">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-black text-lg">Ready to Export {exportApplicationsData.exportSummary.totalApplications} Applications</h4>
                    <p className="text-sm text-gray-600">Data from {exportApplicationsData.exportSummary.dateRange} • Total value: {exportApplicationsData.exportSummary.totalValue}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-100 text-green-800">
                      <Database className="h-3 w-3 mr-1" />
                      {exportApplicationsData.exportSummary.totalApplications} Records
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-800">
                      <Calendar className="h-3 w-3 mr-1" />
                      {exportApplicationsData.exportSummary.dateRange}
                    </Badge>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Export Progress</span>
                    <span className="font-medium text-green-600">Ready to Configure</span>
                  </div>
                  <Progress value={25 * exportStep} className="h-3" />
                </div>
              </div>

              {/* Step 1: Export Overview */}
              {exportStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Application Data Overview</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Data Summary</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Total Applications:</span>
                            <span className="font-medium text-black">{exportApplicationsData.exportSummary.totalApplications}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Date Range:</span>
                            <span className="font-medium text-black">{exportApplicationsData.exportSummary.dateRange}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Total Value:</span>
                            <span className="font-medium text-green-600">{exportApplicationsData.exportSummary.totalValue}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Success Rate:</span>
                            <span className="font-medium text-blue-600">{exportApplicationsData.exportSummary.successRate}%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Partner Brands:</span>
                            <span className="font-medium text-purple-600">{exportApplicationsData.exportSummary.brands}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">📊 Categories Included</h5>
                        <div className="flex flex-wrap gap-2">
                          {exportApplicationsData.exportSummary.categories.map((category, index) => (
                            <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                              {category}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-3">📈 Performance Metrics</h5>
                        <div className="space-y-2 text-sm text-green-700">
                          <div><strong>Success Rate:</strong> {exportApplicationsData.exportSummary.successRate}% approval rate</div>
                          <div><strong>Response Time:</strong> {exportApplicationsData.exportSummary.averageResponseTime} average</div>
                          <div><strong>Last Export:</strong> {exportApplicationsData.exportSummary.lastExport}</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Export Benefits</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">🎯 Why Export Your Data</h5>
                        <div className="space-y-3">
                          <div className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">Analyze application patterns and success rates</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">Track revenue and commission earnings</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">Create reports for tax purposes</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">Backup important application records</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">Share performance data with agents or partners</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h5 className="font-medium text-yellow-800 mb-3">💡 Export Tips</h5>
                        <div className="space-y-2 text-sm text-yellow-700">
                          <div>• Export monthly for consistent tracking</div>
                          <div>• Include engagement metrics for optimization</div>
                          <div>• Filter by successful campaigns for analysis</div>
                          <div>• Use CSV format for easy spreadsheet import</div>
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h5 className="font-medium text-purple-800 mb-3">🔒 Data Privacy</h5>
                        <div className="space-y-2 text-sm text-purple-700">
                          <div>• All exports are secure and encrypted</div>
                          <div>• No personal brand information shared</div>
                          <div>• Compliance with data protection regulations</div>
                          <div>• Download links expire after 24 hours</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Filter & Customize */}
              {exportStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Filter & Customize Export</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Date Range</h4>
                      
                      <div className="space-y-3">
                        {exportApplicationsData.filterOptions.dateRanges.map((range, index) => (
                          <div key={index} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <input type="radio" name="dateRange" className="text-black" defaultChecked={range.value === 'all'} />
                                <span className="font-medium text-black">{range.label}</span>
                              </div>
                              <Badge className="bg-gray-100 text-gray-700">
                                {range.applications} apps
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>

                      <h4 className="font-semibold text-black pt-4">Application Status</h4>
                      
                      <div className="space-y-3">
                        {exportApplicationsData.filterOptions.statusFilters.map((status, index) => (
                          <div key={index} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <input type="checkbox" className="text-black" defaultChecked={status.value === 'all'} />
                                <span className="font-medium text-black">{status.label}</span>
                              </div>
                              <Badge className={`${
                                status.value === 'approved' ? 'bg-green-100 text-green-800' :
                                status.value === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                status.value === 'rejected' ? 'bg-red-100 text-red-800' :
                                'bg-gray-100 text-gray-700'
                              }`}>
                                {status.count}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Categories</h4>
                      
                      <div className="space-y-3">
                        {exportApplicationsData.filterOptions.categoryFilters.map((category, index) => (
                          <div key={index} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <input type="checkbox" className="text-black" defaultChecked={category.value === 'all'} />
                                <span className="font-medium text-black">{category.label}</span>
                              </div>
                              <Badge className="bg-purple-100 text-purple-800">
                                {category.count}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>

                      <h4 className="font-semibold text-black pt-4">Data Fields</h4>
                      
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="space-y-3 max-h-64 overflow-y-auto">
                          {exportApplicationsData.filterOptions.dataFields.map((field, index) => (
                            <div key={index} className="flex items-start gap-2">
                              <input 
                                type="checkbox" 
                                className="text-black mt-1" 
                                defaultChecked={field.included} 
                              />
                              <div className="flex-1">
                                <div className="font-medium text-black text-sm">{field.field}</div>
                                <div className="text-xs text-gray-600">{field.description}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Filter Presets */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">⚡ Quick Presets</h4>
                    <div className="grid md:grid-cols-4 gap-4">
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Trophy className="h-5 w-5" />
                        <span className="font-medium">Successful Only</span>
                        <span className="text-xs text-gray-600 text-center">Approved & delivered</span>
                      </Button>
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Calendar className="h-5 w-5" />
                        <span className="font-medium">Last Month</span>
                        <span className="text-xs text-gray-600 text-center">Recent activity only</span>
                      </Button>
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <DollarSign className="h-5 w-5" />
                        <span className="font-medium">High Value</span>
                        <span className="text-xs text-gray-600 text-center">$100+ products</span>
                      </Button>
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Star className="h-5 w-5" />
                        <span className="font-medium">Beauty Focus</span>
                        <span className="text-xs text-gray-600 text-center">Beauty category only</span>
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Preview & Format */}
              {exportStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Preview Data & Select Format</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Data Preview</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-4">
                          <h5 className="font-medium text-black">Sample Data (3 of {exportApplicationsData.previewData.totalRecords})</h5>
                          <Badge className="bg-blue-100 text-blue-800">
                            {exportApplicationsData.previewData.estimatedFileSize}
                          </Badge>
                        </div>
                        
                        <div className="space-y-3 max-h-80 overflow-y-auto">
                          {exportApplicationsData.previewData.sampleApplications.map((app, index) => (
                            <div key={index} className="p-3 bg-gray-50 rounded border">
                              <div className="grid grid-cols-2 gap-2 text-sm">
                                <div><strong>ID:</strong> {app.applicationId}</div>
                                <div><strong>Brand:</strong> {app.brandName}</div>
                                <div><strong>Product:</strong> {app.productName}</div>
                                <div><strong>Value:</strong> {app.productValue}</div>
                                <div><strong>Category:</strong> {app.category}</div>
                                <div><strong>Status:</strong> 
                                  <Badge className={`ml-2 ${
                                    app.status === 'Approved' ? 'bg-green-100 text-green-800' :
                                    app.status === 'Delivered' ? 'bg-blue-100 text-blue-800' :
                                    'bg-yellow-100 text-yellow-800'
                                  }`}>
                                    {app.status}
                                  </Badge>
                                </div>
                                <div><strong>Applied:</strong> {app.applicationDate}</div>
                                <div><strong>Commission:</strong> {app.commissionEarned || 'N/A'}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        <div className="mt-4 pt-4 border-t border-gray-200 text-sm text-gray-600">
                          Preview shows first 3 records. Full export will include all {exportApplicationsData.previewData.totalRecords} applications.
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Export Format</h4>
                      
                      <div className="space-y-3">
                        {exportApplicationsData.exportFormats.map((format, index) => (
                          <div key={index} className={`p-4 border rounded-lg cursor-pointer hover:bg-gray-50 ${
                            format.recommended ? 'border-green-500 bg-green-50' : 'border-gray-200'
                          }`}>
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <input 
                                  type="radio" 
                                  name="exportFormat" 
                                  className="text-black" 
                                  defaultChecked={format.recommended}
                                />
                                <span className="font-medium text-black">{format.format}</span>
                                {format.recommended && (
                                  <Badge className="bg-green-100 text-green-800">Recommended</Badge>
                                )}
                              </div>
                              <span className="text-sm text-gray-600">{format.fileSize}</span>
                            </div>
                            <p className="text-sm text-gray-700 mb-2">{format.description}</p>
                            <div className="flex flex-wrap gap-1">
                              {format.features.map((feature, idx) => (
                                <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                                  {feature}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">📋 Export Details</h5>
                        <div className="space-y-2 text-sm text-blue-700">
                          <div><strong>Records:</strong> {exportApplicationsData.previewData.totalRecords} applications</div>
                          <div><strong>File Size:</strong> {exportApplicationsData.previewData.estimatedFileSize}</div>
                          <div><strong>Generation Time:</strong> {exportApplicationsData.previewData.generationTime}</div>
                          <div><strong>Download:</strong> Available for 24 hours</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Generate & Download */}
              {exportStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Generate Export & Analytics</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Export Generation</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="text-center py-8">
                          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Download className="h-8 w-8 text-green-600" />
                          </div>
                          <h5 className="font-semibold text-black mb-2">Ready to Generate Export</h5>
                          <p className="text-sm text-gray-600 mb-4">
                            Your export will include {exportApplicationsData.previewData.totalRecords} applications in CSV format
                          </p>
                          <Button className="bg-black text-white">
                            <Download className="h-4 w-4 mr-2" />
                            Generate & Download
                          </Button>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-3">✅ Export Summary</h5>
                        <div className="space-y-2 text-sm text-green-700">
                          <div><strong>Applications:</strong> 47 total records</div>
                          <div><strong>Date Range:</strong> All time</div>
                          <div><strong>Format:</strong> CSV (Recommended)</div>
                          <div><strong>File Size:</strong> ~45 KB</div>
                          <div><strong>Fields:</strong> 8 core data fields included</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Data Insights</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📊 Application Trends</h5>
                        <div className="space-y-3">
                          {exportApplicationsData.analyticsData.dataInsights.applicationTrends.map((trend, index) => (
                            <div key={index} className="flex items-start gap-2">
                              <TrendingUp className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{trend}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h5 className="font-medium text-yellow-800 mb-3">💡 Export Recommendations</h5>
                        <div className="space-y-3">
                          {exportApplicationsData.analyticsData.dataInsights.exportRecommendations.map((rec, index) => (
                            <div key={index} className="flex items-start gap-2">
                              <Lightbulb className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-yellow-700">{rec}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h5 className="font-medium text-purple-800 mb-3">🚀 Automation Features</h5>
                        <div className="space-y-2 text-sm text-purple-700">
                          <div><strong>Scheduled Exports:</strong> Available (Weekly, Monthly, Quarterly)</div>
                          <div><strong>Email Delivery:</strong> Automatic delivery to your inbox</div>
                          <div><strong>Cloud Storage:</strong> Google Drive, Dropbox, OneDrive sync</div>
                          <div><strong>API Access:</strong> Coming soon for developers</div>
                        </div>
                        <Button variant="outline" className="w-full mt-3 border-purple-600 text-purple-800">
                          <Settings className="h-4 w-4 mr-2" />
                          Setup Automation
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Final Action Buttons */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">⚡ Additional Actions</h4>
                    <div className="grid md:grid-cols-4 gap-4">
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Mail className="h-5 w-5" />
                        <span className="font-medium">Email Export</span>
                        <span className="text-xs text-gray-600 text-center">Send to your inbox</span>
                      </Button>
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Cloud className="h-5 w-5" />
                        <span className="font-medium">Save to Cloud</span>
                        <span className="text-xs text-gray-600 text-center">Google Drive sync</span>
                      </Button>
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Calendar className="h-5 w-5" />
                        <span className="font-medium">Schedule Exports</span>
                        <span className="text-xs text-gray-600 text-center">Automated delivery</span>
                      </Button>
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Share className="h-5 w-5" />
                        <span className="font-medium">Share Link</span>
                        <span className="text-xs text-gray-600 text-center">Generate secure link</span>
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                <div className="flex items-center gap-2">
                  {exportStep > 1 && (
                    <Button 
                      variant="outline" 
                      onClick={() => setExportStep(exportStep - 1)}
                      className="border-gray-300"
                    >
                      <ArrowDown className="h-4 w-4 mr-2 rotate-90" />
                      Previous
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {exportStep === 4 && (
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Export ready</div>
                      <div className="text-xl font-bold text-black">{exportApplicationsData.previewData.totalRecords} applications</div>
                    </div>
                  )}
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      if (exportStep < 4) {
                        setExportStep(exportStep + 1);
                      } else {
                        // Complete export and show success
                        toast({
                          title: "Export Generated Successfully!",
                          description: `Downloaded ${exportApplicationsData.previewData.totalRecords} applications as CSV file. Check your downloads folder.`,
                        });
                        setIsExportModalOpen(false);
                        setExportStep(1);
                      }
                    }}
                  >
                    {exportStep === 4 ? (
                      <>
                        <Download className="h-4 w-4 mr-2" />
                        Download Export
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowUp className="h-4 w-4 ml-2 rotate-90" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Comprehensive Set Alerts Modal */}
        <Dialog open={isSetAlertsModalOpen} onOpenChange={() => setIsSetAlertsModalOpen(false)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
                <Bell className="h-6 w-6" />
                Smart Alert Management
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Progress Steps */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    alertsStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    1
                  </div>
                  <span className={`text-sm ${alertsStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Alert Overview
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${alertsStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    alertsStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    2
                  </div>
                  <span className={`text-sm ${alertsStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Configure Alerts
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${alertsStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    alertsStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    3
                  </div>
                  <span className={`text-sm ${alertsStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Channels & Smart Features
                  </span>
                </div>
                <div className={`flex-1 h-0.5 ${alertsStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    alertsStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    4
                  </div>
                  <span className={`text-sm ${alertsStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                    Analytics & Automation
                  </span>
                </div>
              </div>

              {/* Alert System Status Banner */}
              <div className="rounded-lg p-4 border-l-4 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-500">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-black text-lg">{alertsSystemData.currentAlerts.activeAlerts} Active Alert Types</h4>
                    <p className="text-sm text-gray-600">{alertsSystemData.currentAlerts.totalNotifications} notifications sent • Last: {alertsSystemData.currentAlerts.lastNotification}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-blue-100 text-blue-800">
                      <Bell className="h-3 w-3 mr-1" />
                      {alertsSystemData.currentAlerts.activeAlerts} Active
                    </Badge>
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      {alertsSystemData.currentAlerts.successRate}% Success
                    </Badge>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Alert Response Rate</span>
                    <span className="font-medium text-blue-600">{alertsSystemData.currentAlerts.response}</span>
                  </div>
                  <Progress value={alertsSystemData.currentAlerts.successRate} className="h-3" />
                </div>
              </div>

              {/* Step 1: Alert Overview */}
              {alertsStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Current Alert System Overview</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">System Status</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Active Alerts:</span>
                            <span className="font-medium text-black">{alertsSystemData.currentAlerts.activeAlerts}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Total Notifications:</span>
                            <span className="font-medium text-black">{alertsSystemData.currentAlerts.totalNotifications}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Response Time:</span>
                            <span className="font-medium text-green-600">{alertsSystemData.currentAlerts.response}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Success Rate:</span>
                            <span className="font-medium text-blue-600">{alertsSystemData.currentAlerts.successRate}%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Last Notification:</span>
                            <span className="font-medium text-purple-600">{alertsSystemData.currentAlerts.lastNotification}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">📱 Notification Channels</h5>
                        <div className="flex flex-wrap gap-2">
                          {alertsSystemData.currentAlerts.notificationChannels.map((channel, index) => (
                            <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                              {channel}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-3">🔔 Alert Types</h5>
                        <div className="flex flex-wrap gap-2">
                          {alertsSystemData.currentAlerts.alertTypes.map((type, index) => (
                            <span key={index} className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                              {type}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Alert Benefits</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">🎯 Why Use Smart Alerts</h5>
                        <div className="space-y-3">
                          <div className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">Never miss high-value campaign opportunities</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">Track application status changes in real-time</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">Get reminded about content deadlines</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">Receive shipping and delivery updates</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">Stay informed about market trends</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h5 className="font-medium text-yellow-800 mb-3">💡 Smart Features</h5>
                        <div className="space-y-2 text-sm text-yellow-700">
                          <div>• AI-optimized timing based on your activity</div>
                          <div>• Contextual filtering to reduce noise</div>
                          <div>• Batch processing for better focus</div>
                          <div>• Multi-channel delivery options</div>
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <h5 className="font-medium text-purple-800 mb-3">⚙️ Automation Available</h5>
                        <div className="space-y-2 text-sm text-purple-700">
                          <div>• Auto-apply to perfect match campaigns</div>
                          <div>• Smart scheduling based on your patterns</div>
                          <div>• Content deadline reminders</div>
                          <div>• Performance milestone notifications</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Configure Alerts */}
              {alertsStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Configure Alert Categories</h3>
                  
                  <div className="space-y-6">
                    {alertsSystemData.alertCategories.map((category, catIndex) => (
                      <div key={catIndex} className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="mb-4">
                          <h4 className="font-semibold text-black text-lg">{category.category}</h4>
                          <p className="text-sm text-gray-600">{category.description}</p>
                        </div>
                        
                        <div className="space-y-3">
                          {category.alertTypes.map((alert, alertIndex) => (
                            <div key={alertIndex} className={`p-3 border rounded-lg ${
                              alert.enabled ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'
                            }`}>
                              <div className="flex items-start justify-between mb-2">
                                <div className="flex items-center gap-3">
                                  <input 
                                    type="checkbox" 
                                    checked={alert.enabled}
                                    className="text-black mt-1" 
                                  />
                                  <div>
                                    <h5 className="font-medium text-black">{alert.type}</h5>
                                    <p className="text-sm text-gray-600">{alert.description}</p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <Badge className={`${
                                    alert.priority === 'High' ? 'bg-red-100 text-red-800' :
                                    alert.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-gray-100 text-gray-800'
                                  }`}>
                                    {alert.priority}
                                  </Badge>
                                </div>
                              </div>
                              
                              <div className="grid md:grid-cols-4 gap-4 text-sm">
                                <div>
                                  <span className="text-gray-500">Frequency:</span>
                                  <div className="font-medium text-black">{alert.frequency}</div>
                                </div>
                                <div>
                                  <span className="text-gray-500">Last Triggered:</span>
                                  <div className="font-medium text-black">{alert.lastTriggered}</div>
                                </div>
                                <div>
                                  <span className="text-gray-500">Total Triggers:</span>
                                  <div className="font-medium text-black">{alert.totalTriggers}</div>
                                </div>
                                <div className="flex items-center gap-2">
                                  {alert.enabled ? (
                                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                                  ) : (
                                    <Badge className="bg-gray-100 text-gray-600">Disabled</Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Configuration Presets */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">⚡ Quick Presets</h4>
                    <div className="grid md:grid-cols-4 gap-4">
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Zap className="h-5 w-5" />
                        <span className="font-medium">High Priority Only</span>
                        <span className="text-xs text-gray-600 text-center">Perfect matches & deadlines</span>
                      </Button>
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Clock className="h-5 w-5" />
                        <span className="font-medium">Balanced Alerts</span>
                        <span className="text-xs text-gray-600 text-center">Recommended settings</span>
                      </Button>
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Maximize className="h-5 w-5" />
                        <span className="font-medium">Everything</span>
                        <span className="text-xs text-gray-600 text-center">All available alerts</span>
                      </Button>
                      <Button variant="outline" className="border-black text-black flex items-center gap-2 h-auto p-4 flex-col">
                        <Minimize className="h-5 w-5" />
                        <span className="font-medium">Minimal</span>
                        <span className="text-xs text-gray-600 text-center">Only critical alerts</span>
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Channels & Smart Features */}
              {alertsStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Notification Channels & Smart Features</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Notification Channels</h4>
                      
                      <div className="space-y-4">
                        {alertsSystemData.notificationChannels.map((channel, index) => (
                          <div key={index} className={`p-4 border rounded-lg ${
                            channel.enabled ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'
                          }`}>
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <input 
                                  type="checkbox" 
                                  checked={channel.enabled}
                                  className="text-black mt-1" 
                                />
                                <div>
                                  <h5 className="font-semibold text-black">{channel.channel}</h5>
                                  <p className="text-sm text-gray-600">{
                                    channel.channel === 'Email' ? channel.address :
                                    channel.channel === 'SMS' ? channel.number :
                                    channel.channel === 'Push Notifications' ? channel.device :
                                    channel.location
                                  }</p>
                                </div>
                              </div>
                              {channel.enabled && (
                                <Badge className="bg-green-100 text-green-800">Active</Badge>
                              )}
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                              <div>
                                <span className="text-gray-500">Frequency:</span>
                                <div className="font-medium text-black">{channel.frequency}</div>
                              </div>
                              <div>
                                <span className="text-gray-500">Last Sent:</span>
                                <div className="font-medium text-black">{channel.lastSent}</div>
                              </div>
                              <div>
                                <span className="text-gray-500">Total Sent:</span>
                                <div className="font-medium text-black">{channel.totalSent}</div>
                              </div>
                              <div>
                                <span className="text-gray-500">Performance:</span>
                                <div className="font-medium text-black">
                                  {channel.openRate ? `${channel.openRate}% open` :
                                   channel.deliveryRate ? `${channel.deliveryRate}% delivery` :
                                   channel.clickThrough ? `${channel.clickThrough}% CTR` :
                                   `${channel.readRate}% read`}
                                </div>
                              </div>
                            </div>

                            <Button variant="outline" className="w-full border-gray-300 text-gray-700 text-sm">
                              <Settings className="h-4 w-4 mr-2" />
                              Configure {channel.channel} Settings
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Smart Features</h4>
                      
                      <div className="space-y-4">
                        <div className={`p-4 border rounded-lg ${
                          alertsSystemData.smartFeatures.aiOptimization.enabled ? 'border-blue-200 bg-blue-50' : 'border-gray-200 bg-gray-50'
                        }`}>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <input 
                                type="checkbox" 
                                checked={alertsSystemData.smartFeatures.aiOptimization.enabled}
                                className="text-black" 
                              />
                              <div>
                                <h5 className="font-semibold text-black">AI Optimization</h5>
                                <p className="text-sm text-gray-600">{alertsSystemData.smartFeatures.aiOptimization.description}</p>
                              </div>
                            </div>
                            <Badge className="bg-purple-100 text-purple-800">
                              <Brain className="h-3 w-3 mr-1" />
                              AI Powered
                            </Badge>
                          </div>

                          <div className="space-y-2 mb-3">
                            {alertsSystemData.smartFeatures.aiOptimization.features.map((feature, idx) => (
                              <div key={idx} className="flex items-start gap-2 text-sm text-blue-700">
                                <CheckCircle className="h-3 w-3 mt-1 flex-shrink-0" />
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>

                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-500">Accuracy:</span>
                              <div className="font-medium text-blue-600">{alertsSystemData.smartFeatures.aiOptimization.performance.accuracyRate}%</div>
                            </div>
                            <div>
                              <span className="text-gray-500">Time Saved:</span>
                              <div className="font-medium text-green-600">{alertsSystemData.smartFeatures.aiOptimization.performance.timesSaved}</div>
                            </div>
                          </div>
                        </div>

                        <div className={`p-4 border rounded-lg ${
                          alertsSystemData.smartFeatures.batchProcessing.enabled ? 'border-yellow-200 bg-yellow-50' : 'border-gray-200 bg-gray-50'
                        }`}>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <input 
                                type="checkbox" 
                                checked={alertsSystemData.smartFeatures.batchProcessing.enabled}
                                className="text-black" 
                              />
                              <div>
                                <h5 className="font-semibold text-black">Batch Processing</h5>
                                <p className="text-sm text-gray-600">{alertsSystemData.smartFeatures.batchProcessing.description}</p>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-1">
                            {alertsSystemData.smartFeatures.batchProcessing.options.map((option, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-sm">
                                <input type="radio" name="batchOption" className="text-black" />
                                <span className="text-gray-700">{option}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className={`p-4 border rounded-lg ${
                          alertsSystemData.smartFeatures.contextualFiltering.enabled ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'
                        }`}>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <input 
                                type="checkbox" 
                                checked={alertsSystemData.smartFeatures.contextualFiltering.enabled}
                                className="text-black" 
                              />
                              <div>
                                <h5 className="font-semibold text-black">Contextual Filtering</h5>
                                <p className="text-sm text-gray-600">{alertsSystemData.smartFeatures.contextualFiltering.description}</p>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {alertsSystemData.smartFeatures.contextualFiltering.filters.map((filter, idx) => (
                              <div key={idx} className="flex items-start gap-2 text-sm text-green-700">
                                <CheckCircle className="h-3 w-3 mt-1 flex-shrink-0" />
                                <span>{filter}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Analytics & Automation */}
              {alertsStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-black mb-4">Alert Analytics & Automation</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Performance Analytics</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📊 Alert Effectiveness</h5>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Total Received:</span>
                            <span className="font-medium text-black">{alertsSystemData.analytics.alertEffectiveness.totalAlertsReceived}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Acted Upon:</span>
                            <span className="font-medium text-green-600">{alertsSystemData.analytics.alertEffectiveness.alertsActedUpon}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Action Rate:</span>
                            <span className="font-medium text-blue-600">{alertsSystemData.analytics.alertEffectiveness.actionRate}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Response Time:</span>
                            <span className="font-medium text-purple-600">{alertsSystemData.analytics.alertEffectiveness.averageResponseTime}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-3">🏆 Most Effective</h5>
                        <div className="space-y-2 text-sm text-blue-700">
                          <div><strong>Best Type:</strong> {alertsSystemData.analytics.alertEffectiveness.mostEffectiveType}</div>
                          <div><strong>Peak Hours:</strong> {alertsSystemData.analytics.alertEffectiveness.peakActivityHours}</div>
                          <div><strong>Least Effective:</strong> {alertsSystemData.analytics.alertEffectiveness.leastEffectiveType}</div>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">📈 Recent Activity</h5>
                        <div className="space-y-3 max-h-64 overflow-y-auto">
                          {alertsSystemData.analytics.recentActivity.map((activity, index) => (
                            <div key={index} className="p-2 bg-gray-50 rounded border">
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-medium text-gray-600">{activity.date}</span>
                                  <span className="text-xs text-gray-500">{activity.time}</span>
                                </div>
                                <Badge className="text-xs bg-gray-100 text-gray-700">{activity.value}</Badge>
                              </div>
                              <div className="text-sm">
                                <strong>{activity.alert}:</strong> {activity.brand}
                              </div>
                              <div className="flex items-center justify-between text-xs text-gray-600">
                                <span>Action: {activity.action}</span>
                                <Badge className={`text-xs ${
                                  activity.status.includes('Approved') ? 'bg-green-100 text-green-800' :
                                  activity.status.includes('pending') ? 'bg-yellow-100 text-yellow-800' :
                                  activity.status.includes('Completed') ? 'bg-blue-100 text-blue-800' :
                                  'bg-gray-100 text-gray-700'
                                }`}>
                                  {activity.status}
                                </Badge>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-black">Automation Settings</h4>
                      
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <h5 className="font-medium text-black">Auto Actions</h5>
                          <Badge className={`${
                            alertsSystemData.automation.autoActions.enabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'
                          }`}>
                            {alertsSystemData.automation.autoActions.enabled ? 'Enabled' : 'Disabled'}
                          </Badge>
                        </div>
                        
                        <div className="space-y-3">
                          {alertsSystemData.automation.autoActions.actions.map((action, index) => (
                            <div key={index} className="p-3 bg-gray-50 rounded border">
                              <div className="flex items-start justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  <input 
                                    type="checkbox" 
                                    checked={action.enabled}
                                    className="text-black mt-1" 
                                  />
                                  <div className="flex-1">
                                    <div className="font-medium text-black text-sm">When: {action.trigger}</div>
                                    <div className="text-sm text-gray-600">Do: {action.action}</div>
                                  </div>
                                </div>
                              </div>
                              <div className="text-xs text-gray-500 mt-2">
                                <strong>Safety:</strong> {action.safetyCheck}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <div className="flex items-center gap-2 mb-3">
                          <input 
                            type="checkbox" 
                            checked={alertsSystemData.automation.smartScheduling.enabled}
                            className="text-black" 
                          />
                          <h5 className="font-medium text-purple-800">Smart Scheduling</h5>
                        </div>
                        <p className="text-sm text-purple-700 mb-3">{alertsSystemData.automation.smartScheduling.description}</p>
                        <div className="space-y-1">
                          {alertsSystemData.automation.smartScheduling.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-sm text-purple-700">
                              <CheckCircle className="h-3 w-3 mt-1 flex-shrink-0" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h5 className="font-medium text-yellow-800 mb-3">💡 Optimization Suggestions</h5>
                        <div className="space-y-2">
                          {alertsSystemData.analytics.optimizationSuggestions.map((suggestion, index) => (
                            <div key={index} className="flex items-start gap-2 text-sm text-yellow-700">
                              <Lightbulb className="h-3 w-3 mt-1 flex-shrink-0" />
                              <span>{suggestion}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Final Configuration Summary */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-black mb-3">🎯 Alert System Summary</h4>
                    <div className="grid md:grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-xl font-bold text-black">{alertsSystemData.currentAlerts.activeAlerts}</div>
                        <div className="text-sm text-gray-600">Active Alert Types</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-blue-600">4</div>
                        <div className="text-sm text-gray-600">Notification Channels</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-green-600">{alertsSystemData.currentAlerts.successRate}%</div>
                        <div className="text-sm text-gray-600">Success Rate</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-purple-600">{alertsSystemData.analytics.alertEffectiveness.actionRate}%</div>
                        <div className="text-sm text-gray-600">Action Rate</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                <div className="flex items-center gap-2">
                  {alertsStep > 1 && (
                    <Button 
                      variant="outline" 
                      onClick={() => setAlertsStep(alertsStep - 1)}
                      className="border-gray-300"
                    >
                      <ArrowDown className="h-4 w-4 mr-2 rotate-90" />
                      Previous
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {alertsStep === 4 && (
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Alert system configured</div>
                      <div className="text-xl font-bold text-black">{alertsSystemData.currentAlerts.activeAlerts} active alerts</div>
                    </div>
                  )}
                  
                  <Button 
                    className="bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      if (alertsStep < 4) {
                        setAlertsStep(alertsStep + 1);
                      } else {
                        // Complete alert setup and show success
                        toast({
                          title: "Alert System Updated!",
                          description: `Configured ${alertsSystemData.currentAlerts.activeAlerts} alert types with smart features enabled.`,
                        });
                        setIsSetAlertsModalOpen(false);
                        setAlertsStep(1);
                      }
                    }}
                  >
                    {alertsStep === 4 ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Save Alert Settings
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowUp className="h-4 w-4 ml-2 rotate-90" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}