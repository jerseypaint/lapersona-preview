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

  // Tracking data already declared above

  const handleTrackPackage = (applicationData: any) => {
    setSelectedApplicationForTracking(applicationData);
    setIsTrackPackageModalOpen(true);
    setTrackPackageStep(1);
  };

  // Find Similar Campaigns Modal States
  const [isFindSimilarModalOpen, setIsFindSimilarModalOpen] = useState(false);
  const [findSimilarStep, setFindSimilarStep] = useState(1);
  const [selectedUserForSimilar, setSelectedUserForSimilar] = useState<any>(null);
  return <div>Product Gifting Page</div>;
}
