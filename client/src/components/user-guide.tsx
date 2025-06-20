import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  User, Users, Crown, ShoppingBag, Heart, Camera, Video, 
  Upload, CreditCard, Star, Search, MessageCircle, Share2,
  TrendingUp, Award, Gift, Zap, Eye, Play, DollarSign,
  CheckCircle, ArrowRight, Info, Lightbulb, Target
} from "lucide-react";

export default function UserGuide() {
  const [activeTab, setActiveTab] = useState("overview");

  const guideData = {
    overview: {
      title: "Welcome to FashionSense",
      description: "The ultimate AI-driven fashion marketplace connecting creators, designers, and fashion enthusiasts with cutting-edge investment and social commerce features",
      keyFeatures: [
        "Discover luxury fashion from 50+ premium brands and marketplaces",
        "Invest in emerging designers through equity, presale, and product funding",
        "AI-powered celebrity outfit scanning and trend prediction",
        "Live virtual styling sessions with professional stylists",
        "Advanced fashion history timeline and cultural insights",
        "Weather-adaptive styling recommendations with real-time data",
        "Virtual fashion museum with immersive 3D experiences",
        "Social commerce with video content and community features",
        "Cryptocurrency and traditional payment options for investments",
        "Professional designer spotlight stories and behind-the-scenes content"
      ]
    },
    creators: {
      title: "Creator's Guide",
      sections: [
        {
          title: "Getting Started as a Creator",
          icon: <User className="h-5 w-5" />,
          steps: [
            {
              title: "Create Your Profile",
              description: "Set up your creator profile with bio, portfolio, and brand story",
              action: "Go to Profile → Edit Profile → Creator Mode"
            },
            {
              title: "Verify Your Identity",
              description: "Complete verification to unlock creator features and build trust",
              action: "Profile → Verification → Submit Documents"
            },
            {
              title: "Set Up Payment Methods",
              description: "Add bank account or payment details for receiving funds",
              action: "Profile → Payment Settings → Add Payment Method"
            }
          ]
        },
        {
          title: "Uploading Content",
          icon: <Upload className="h-5 w-5" />,
          steps: [
            {
              title: "Upload Product Images",
              description: "High-quality photos of your designs (1080x1080 minimum)",
              action: "Designer Showcase → Add Collection → Upload Images"
            },
            {
              title: "Upload Video Content",
              description: "Showcase your designs with videos (MP4, MOV, AVI up to 100MB)",
              action: "Designer Showcase → Video Showcase → Upload Video"
            },
            {
              title: "Add Product Details",
              description: "Include descriptions, materials, sizes, and pricing",
              action: "Fill out product information form completely"
            }
          ]
        },
        {
          title: "Investment & Fundraising Campaigns",
          icon: <Target className="h-5 w-5" />,
          steps: [
            {
              title: "Choose Campaign Type",
              description: "Select equity investment, presale, or product funding campaign",
              action: "Designer Showcase → Funding → New Campaign → Select Type"
            },
            {
              title: "Set Investment Details",
              description: "Configure goal amount, equity percentage, and payment methods",
              action: "Campaign → Details → Set Goal & Equity Terms"
            },
            {
              title: "Add Crypto Wallets",
              description: "Include Bitcoin, Ethereum, USDT wallet addresses for crypto payments",
              action: "Campaign → Payment Methods → Add Cryptocurrency Wallets"
            },
            {
              title: "Launch Investment Round",
              description: "Go live and start collecting investments from backers",
              action: "Campaign → Review → Launch Investment Round"
            },
            {
              title: "Manage Investors",
              description: "Share updates, financial reports, and engage with investors",
              action: "Campaign → Updates → Post Financial Updates"
            }
          ]
        },
        {
          title: "Building Your Audience",
          icon: <Users className="h-5 w-5" />,
          steps: [
            {
              title: "Share on Social Feed",
              description: "Post regular updates about your design process",
              action: "Social Feed → Share Style → Post Update"
            },
            {
              title: "Engage with Community",
              description: "Like, comment, and share other creators' work",
              action: "Browse Social Feed → Interact with posts"
            },
            {
              title: "Join Live Events",
              description: "Participate in fashion shows and challenges",
              action: "Live Streams → Join Event"
            }
          ]
        }
      ]
    },
    subscribers: {
      title: "Subscriber's Guide",
      sections: [
        {
          title: "Discovering Fashion",
          icon: <Search className="h-5 w-5" />,
          steps: [
            {
              title: "Browse Products",
              description: "Explore thousands of luxury and designer items",
              action: "Products → Filter by brand, category, price"
            },
            {
              title: "Use AI Visual Search",
              description: "Upload photos to find similar items instantly with AI-powered recognition",
              action: "Visual Search → Upload Image → Get Results"
            },
            {
              title: "Celebrity Outfit Scanner",
              description: "Scan celebrity social media posts to identify and shop their outfits",
              action: "Celebrity Outfits → Upload Post Image → Get Outfit Breakdown"
            },
            {
              title: "AI Trend Predictions",
              description: "Discover upcoming fashion trends with AI-powered forecasting",
              action: "Trend Prediction Engine → View Forecasts → Shop Trending Items"
            },
            {
              title: "Weather-Adaptive Styling",
              description: "Get outfit recommendations based on real-time weather data",
              action: "Weather Styling → Enter Location → Get Styled for Weather"
            }
          ]
        },
        {
          title: "Investment & Supporting Designers",
          icon: <Heart className="h-5 w-5" />,
          steps: [
            {
              title: "Invest in Equity Rounds",
              description: "Become a stakeholder in promising fashion brands with equity investments",
              action: "Designer Showcase → Funding → Equity Campaigns → Invest"
            },
            {
              title: "Pre-order Collections",
              description: "Support upcoming collections through presale campaigns",
              action: "Designer Showcase → Funding → Presale Campaigns → Pre-order"
            },
            {
              title: "Cryptocurrency Payments",
              description: "Invest using Bitcoin, Ethereum, USDT, or traditional payment methods",
              action: "Investment Dialog → Choose Payment Method → Crypto Wallet"
            },
            {
              title: "Track Your Investments",
              description: "Monitor your portfolio and receive investor updates",
              action: "Profile → Investments → View Portfolio"
            }
          ]
        },
        {
          title: "Interactive Fashion Experiences",
          icon: <Play className="h-5 w-5" />,
          steps: [
            {
              title: "Join Live Styling Sessions",
              description: "Get personalized advice from professional stylists in real-time",
              action: "Live Style Sessions → Browse Sessions → Join Live"
            },
            {
              title: "Explore Fashion History",
              description: "Discover fashion evolution through our interactive timeline",
              action: "Fashion History Timeline → Select Era → Explore Trends"
            },
            {
              title: "Visit Virtual Museum",
              description: "Experience immersive 3D fashion exhibitions and collections",
              action: "Virtual Fashion Museum → Enter Exhibition → 3D Experience"
            },
            {
              title: "Watch Designer Stories",
              description: "Get behind-the-scenes access to designer creative processes",
              action: "Designer Spotlight Stories → Choose Designer → Watch Story"
            }
          ]
        },
        {
          title: "Social Features",
          icon: <MessageCircle className="h-5 w-5" />,
          steps: [
            {
              title: "Join Chat Rooms",
              description: "Connect with fashion enthusiasts in themed rooms",
              action: "Chat Rooms → Select Room → Join Conversation"
            },
            {
              title: "Share Your Style",
              description: "Post outfit photos and get feedback from community",
              action: "Social Feed → Share Style → Upload Photo"
            },
            {
              title: "Watch Live Shows",
              description: "Attend virtual fashion shows and runway events",
              action: "Live Streams → Select Show → Watch"
            }
          ]
        },
        {
          title: "Shopping & Payments",
          icon: <CreditCard className="h-5 w-5" />,
          steps: [
            {
              title: "Add to Wishlist",
              description: "Save items you love for later purchase",
              action: "Product Page → Heart Icon → Add to Wishlist"
            },
            {
              title: "Set Price Alerts",
              description: "Get notified when items go on sale",
              action: "Product Page → Price Alert → Set Alert"
            },
            {
              title: "Secure Checkout",
              description: "Purchase items with Stripe secure payment",
              action: "Cart → Checkout → Enter Payment Details"
            }
          ]
        }
      ]
    },
    features: {
      title: "Platform Features",
      categories: [
        {
          title: "Core Shopping & Discovery",
          icon: <ShoppingBag className="h-5 w-5" />,
          features: [
            "Browse thousands of luxury fashion items from 50+ premium brands",
            "AI-powered product recommendations with advanced algorithms",
            "Visual search with image upload and instant recognition",
            "Celebrity outfit scanning from social media posts",
            "Price tracking and alerts across multiple retailers",
            "Wishlist management with social sharing",
            "Secure payments with Stripe and cryptocurrency support"
          ]
        },
        {
          title: "AI-Powered Fashion Intelligence",
          icon: <Zap className="h-5 w-5" />,
          features: [
            "Trend prediction engine with market forecasting",
            "Weather-adaptive styling with real-time data integration",
            "Celebrity outfit identification and shopping links",
            "Advanced style profiling and recommendation algorithms",
            "Fashion history insights with cultural context",
            "Personalized styling suggestions based on preferences"
          ]
        },
        {
          title: "Investment & Fundraising Ecosystem",
          icon: <Crown className="h-5 w-5" />,
          features: [
            "Equity investment rounds with ownership stakes",
            "Presale campaigns for upcoming collections",
            "Product funding for new designer launches",
            "Cryptocurrency payment integration (Bitcoin, Ethereum, USDT)",
            "Financial projections and valuation tracking",
            "Investor updates and portfolio management",
            "Multi-tier reward systems for different investment levels",
            "Real-time funding progress and campaign analytics"
          ]
        },
        {
          title: "Interactive Fashion Experiences",
          icon: <Users className="h-5 w-5" />,
          features: [
            "Live virtual styling sessions with professional stylists",
            "Interactive fashion history timeline spanning decades",
            "Virtual fashion museum with 3D immersive exhibitions",
            "Designer spotlight stories with behind-the-scenes access",
            "Real-time chat rooms organized by fashion interests",
            "Social feed for style sharing and community engagement",
            "Fashion challenges and competitions with rewards"
          ]
        },
        {
          title: "Advanced Cultural & Technology Features",
          icon: <Zap className="h-5 w-5" />,
          features: [
            "Weather-adaptive styling with real-time meteorological data",
            "Celebrity outfit scanning and identification from social media",
            "Comprehensive fashion history with cultural impact analysis",
            "AI-powered trend forecasting and market predictions",
            "Smart fabric and material identification technology",
            "Virtual try-on experiences with AR integration",
            "Blockchain authentication for luxury item verification"
          ]
        }
      ]
    },
    monetization: {
      title: "Revenue Opportunities",
      forCreators: [
        {
          title: "Equity Investment Rounds",
          description: "Raise capital by offering equity stakes in your fashion brand",
          potential: "$100K-$2M+ per round",
          icon: <DollarSign className="h-5 w-5" />
        },
        {
          title: "Presale Campaigns",
          description: "Fund upcoming collections through pre-orders and early access",
          potential: "$25K-$500K per collection",
          icon: <Star className="h-5 w-5" />
        },
        {
          title: "Product Funding",
          description: "Launch new products with community backing and rewards",
          potential: "$10K-$200K per product line",
          icon: <Gift className="h-5 w-5" />
        },
        {
          title: "Cryptocurrency Payments",
          description: "Accept Bitcoin, Ethereum, USDT for global investment access",
          potential: "0% additional fees",
          icon: <TrendingUp className="h-5 w-5" />
        },
        {
          title: "Content & Video Showcases",
          description: "Monetize design process videos and behind-the-scenes content",
          potential: "$1-$5 per 1K views",
          icon: <Video className="h-5 w-5" />
        },
        {
          title: "Affiliate Partnerships",
          description: "Earn from promoting complementary designers and brands",
          potential: "8-25% commission",
          icon: <Share2 className="h-5 w-5" />
        }
      ],
      forInfluencers: [
        {
          title: "Investment Opportunities",
          description: "Invest in promising fashion brands and earn equity returns",
          potential: "10-300% ROI potential",
          icon: <Star className="h-5 w-5" />
        },
        {
          title: "Celebrity Style Monetization",
          description: "Earn from identifying and promoting celebrity outfits",
          potential: "5-25% commission",
          icon: <TrendingUp className="h-5 w-5" />
        },
        {
          title: "Live Styling Sessions",
          description: "Host professional styling sessions and earn from consultations",
          potential: "$100-$1K per session",
          icon: <Play className="h-5 w-5" />
        },
        {
          title: "Fashion Content Creation",
          description: "Create educational content about fashion history and trends",
          potential: "$200-$2K per piece",
          icon: <Video className="h-5 w-5" />
        }
      ]
    },
    tips: {
      title: "Success Tips",
      creatorTips: [
        {
          title: "High-Quality Content",
          description: "Use professional photography and video",
          icon: <Camera className="h-5 w-5" />
        },
        {
          title: "Consistent Posting",
          description: "Share updates regularly to maintain engagement",
          icon: <Upload className="h-5 w-5" />
        },
        {
          title: "Community Engagement",
          description: "Respond to comments and build relationships",
          icon: <MessageCircle className="h-5 w-5" />
        },
        {
          title: "Clear Brand Story",
          description: "Communicate your unique design philosophy",
          icon: <Lightbulb className="h-5 w-5" />
        },
        {
          title: "Transparent Communication",
          description: "Keep supporters updated on campaign progress",
          icon: <Info className="h-5 w-5" />
        }
      ],
      subscriberTips: [
        {
          title: "Support Early",
          description: "Back campaigns early for exclusive rewards",
          icon: <Gift className="h-5 w-5" />
        },
        {
          title: "Share Discoveries",
          description: "Help designers by sharing their work",
          icon: <Share2 className="h-5 w-5" />
        },
        {
          title: "Engage Actively",
          description: "Like, comment, and participate in discussions",
          icon: <Heart className="h-5 w-5" />
        },
        {
          title: "Use Wishlists",
          description: "Save items and track price changes",
          icon: <Star className="h-5 w-5" />
        },
        {
          title: "Join Events",
          description: "Participate in live shows and challenges",
          icon: <Award className="h-5 w-5" />
        }
      ]
    },
    faq: {
      title: "Frequently Asked Questions",
      sections: [
        {
          category: "Getting Started",
          questions: [
            {
              question: "How do I create an account?",
              answer: "Click 'Sign Up' in the top right corner. You can sign up with email or use social login. For creators, complete profile verification to unlock all features."
            },
            {
              question: "Is FashionSense free to use?",
              answer: "Browsing and basic features are free. Creators pay a small platform fee (5-15%) on successful campaigns. Premium features like AI styling require subscription."
            },
            {
              question: "What makes FashionSense different from other fashion platforms?",
              answer: "We combine AI-powered recommendations, creator crowdfunding, celebrity outfit analysis, video showcases, and social community features in one comprehensive platform."
            }
          ]
        },
        {
          category: "For Creators",
          questions: [
            {
              question: "How do I start a crowdfunding campaign?",
              answer: "Go to Designer Showcase → Create Campaign. Set your funding goal, add product images/videos, create reward tiers, and launch. Campaigns run for 30-60 days."
            },
            {
              question: "What percentage does the platform take?",
              answer: "We charge 5% platform fee + 3% payment processing fee on successful campaigns. No upfront costs or hidden fees."
            },
            {
              question: "Can I sell products directly without crowdfunding?",
              answer: "Yes! Once verified, you can list products for direct sale. We take 10% commission on direct sales with 85% going to creators."
            },
            {
              question: "What video formats are supported?",
              answer: "We support MP4, MOV, and AVI files up to 100MB. Recommended resolution is 1080p or higher for best quality."
            },
            {
              question: "How do I get verified as a creator?",
              answer: "Submit government ID, business documents (if applicable), and portfolio samples. Verification typically takes 2-3 business days."
            }
          ]
        },
        {
          category: "For Subscribers",
          questions: [
            {
              question: "How does the AI recommendation system work?",
              answer: "Our AI analyzes your browsing history, likes, purchases, and style preferences to suggest products that match your taste and budget."
            },
            {
              question: "Can I return items I purchase?",
              answer: "Return policies vary by creator/brand. Check individual product pages for specific return terms. Most offer 14-30 day returns."
            },
            {
              question: "How do price alerts work?",
              answer: "Set alerts on any product to get notified when prices drop. You can set percentage discounts or specific price targets."
            },
            {
              question: "What is the celebrity outfit scanner?",
              answer: "Upload photos of celebrities and our AI identifies their clothing items, provides purchase links, and suggests similar affordable alternatives."
            }
          ]
        },
        {
          category: "Payments & Security",
          questions: [
            {
              question: "Is my payment information secure?",
              answer: "Yes, we use Stripe for secure payment processing. We never store your full credit card details on our servers."
            },
            {
              question: "When do creators receive payment?",
              answer: "For crowdfunding: after successful campaign completion. For direct sales: within 7 days of delivery confirmation."
            },
            {
              question: "What payment methods do you accept?",
              answer: "We accept all major credit cards, debit cards, Apple Pay, Google Pay, and bank transfers through Stripe."
            },
            {
              question: "How does blockchain authentication work?",
              answer: "We create immutable records of luxury items on blockchain networks to verify authenticity and prevent counterfeiting."
            }
          ]
        },
        {
          category: "Technical Support",
          questions: [
            {
              question: "The app is running slowly, what should I do?",
              answer: "Clear your browser cache, disable browser extensions, or try using a different browser. Contact support if issues persist."
            },
            {
              question: "I can't upload videos, what's wrong?",
              answer: "Check file size (max 100MB), format (MP4/MOV/AVI), and internet connection. Try compressing the video if it's too large."
            },
            {
              question: "How do I report inappropriate content?",
              answer: "Use the report button on any post/profile, or contact support directly. We review all reports within 24 hours."
            },
            {
              question: "Can I use the platform on mobile?",
              answer: "Yes! Our platform is fully responsive and works on all devices. We also have iOS and Android apps coming soon."
            }
          ]
        },
        {
          category: "Community & Social",
          questions: [
            {
              question: "How do chat rooms work?",
              answer: "Join themed chat rooms based on interests (luxury fashion, streetwear, etc.). Real-time messaging with moderated discussions."
            },
            {
              question: "Can I host live streams?",
              answer: "Verified creators can host live fashion shows, styling sessions, and product launches. Apply for streaming permissions in your profile."
            },
            {
              question: "How do fashion challenges work?",
              answer: "Join weekly challenges, submit your styled looks, vote on others' entries, and win prizes. Challenges have different themes and difficulty levels."
            }
          ]
        }
      ]
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Platform Guide</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to know to make the most of FashionSense - 
              whether you're a creator building your brand or a fashion enthusiast discovering new styles.
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full max-w-5xl mx-auto grid-cols-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="creators">Creators</TabsTrigger>
              <TabsTrigger value="subscribers">Subscribers</TabsTrigger>
              <TabsTrigger value="features">Features</TabsTrigger>
              <TabsTrigger value="monetization">Revenue</TabsTrigger>
              <TabsTrigger value="faq">FAQ</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Eye className="h-6 w-6" />
                    <span>{guideData.overview.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg text-gray-600 mb-6">
                    {guideData.overview.description}
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    {guideData.overview.keyFeatures.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex space-x-4">
                    <Button 
                      onClick={() => setActiveTab("creators")}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      I'm a Creator <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                    <Button 
                      onClick={() => setActiveTab("subscribers")}
                      variant="outline"
                    >
                      I'm a Subscriber <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="creators" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Crown className="h-6 w-6" />
                    <span>{guideData.creators.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {guideData.creators.sections.map((section, sectionIndex) => (
                      <div key={sectionIndex}>
                        <div className="flex items-center space-x-2 mb-4">
                          {section.icon}
                          <h3 className="text-xl font-semibold">{section.title}</h3>
                        </div>
                        
                        <div className="grid gap-4">
                          {section.steps.map((step, stepIndex) => (
                            <Card key={stepIndex} className="border-l-4 border-l-purple-500">
                              <CardContent className="pt-4">
                                <div className="flex items-start justify-between">
                                  <div className="flex-1">
                                    <h4 className="font-semibold mb-2">{step.title}</h4>
                                    <p className="text-gray-600 mb-2">{step.description}</p>
                                    <Badge variant="outline" className="text-xs">
                                      {step.action}
                                    </Badge>
                                  </div>
                                  <div className="bg-purple-100 text-purple-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold ml-4">
                                    {stepIndex + 1}
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Lightbulb className="h-6 w-6" />
                    <span>Creator Success Tips</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {guideData.tips.creatorTips.map((tip, index) => (
                      <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                        {tip.icon}
                        <div>
                          <h4 className="font-semibold mb-1">{tip.title}</h4>
                          <p className="text-sm text-gray-600">{tip.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="subscribers" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="h-6 w-6" />
                    <span>{guideData.subscribers.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {guideData.subscribers.sections.map((section, sectionIndex) => (
                      <div key={sectionIndex}>
                        <div className="flex items-center space-x-2 mb-4">
                          {section.icon}
                          <h3 className="text-xl font-semibold">{section.title}</h3>
                        </div>
                        
                        <div className="grid gap-4">
                          {section.steps.map((step, stepIndex) => (
                            <Card key={stepIndex} className="border-l-4 border-l-blue-500">
                              <CardContent className="pt-4">
                                <div className="flex items-start justify-between">
                                  <div className="flex-1">
                                    <h4 className="font-semibold mb-2">{step.title}</h4>
                                    <p className="text-gray-600 mb-2">{step.description}</p>
                                    <Badge variant="outline" className="text-xs">
                                      {step.action}
                                    </Badge>
                                  </div>
                                  <div className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold ml-4">
                                    {stepIndex + 1}
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Star className="h-6 w-6" />
                    <span>Subscriber Success Tips</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {guideData.tips.subscriberTips.map((tip, index) => (
                      <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                        {tip.icon}
                        <div>
                          <h4 className="font-semibold mb-1">{tip.title}</h4>
                          <p className="text-sm text-gray-600">{tip.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="features" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {guideData.features.categories.map((category, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        {category.icon}
                        <span>{category.title}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {category.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="monetization" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Crown className="h-6 w-6" />
                      <span>For Creators & Designers</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {guideData.monetization.forCreators.map((opportunity, index) => (
                        <div key={index} className="border rounded-lg p-4">
                          <div className="flex items-center space-x-2 mb-2">
                            {opportunity.icon}
                            <h4 className="font-semibold">{opportunity.title}</h4>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{opportunity.description}</p>
                          <Badge className="bg-green-100 text-green-800">
                            {opportunity.potential}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Star className="h-6 w-6" />
                      <span>For Influencers</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {guideData.monetization.forInfluencers.map((opportunity, index) => (
                        <div key={index} className="border rounded-lg p-4">
                          <div className="flex items-center space-x-2 mb-2">
                            {opportunity.icon}
                            <h4 className="font-semibold">{opportunity.title}</h4>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{opportunity.description}</p>
                          <Badge className="bg-blue-100 text-blue-800">
                            {opportunity.potential}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="faq" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Info className="h-6 w-6" />
                    <span>{guideData.faq.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {guideData.faq.sections.map((section, sectionIndex) => (
                      <div key={sectionIndex}>
                        <h3 className="text-xl font-semibold mb-4 text-purple-600">
                          {section.category}
                        </h3>
                        <Accordion type="single" collapsible className="space-y-2">
                          {section.questions.map((item, itemIndex) => (
                            <AccordionItem key={itemIndex} value={`item-${sectionIndex}-${itemIndex}`} className="border rounded-lg px-4">
                              <AccordionTrigger className="text-left hover:no-underline">
                                <span className="font-medium">{item.question}</span>
                              </AccordionTrigger>
                              <AccordionContent className="text-gray-600 leading-relaxed">
                                {item.answer}
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Contact Support */}
              <Card>
                <CardHeader>
                  <CardTitle>Still Need Help?</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                      <MessageCircle className="h-6 w-6" />
                      <span className="font-semibold">Live Chat</span>
                      <span className="text-xs text-center">24/7 support available</span>
                    </Button>
                    <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                      <Info className="h-6 w-6" />
                      <span className="font-semibold">Help Center</span>
                      <span className="text-xs text-center">Detailed tutorials</span>
                    </Button>
                    <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                      <Users className="h-6 w-6" />
                      <span className="font-semibold">Community</span>
                      <span className="text-xs text-center">Ask other users</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Quick Start Actions */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Ready to Get Started?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Button className="h-auto p-6 flex flex-col items-center space-y-2">
                  <Crown className="h-8 w-8" />
                  <span className="font-semibold">Start Creating</span>
                  <span className="text-xs text-center">Launch your design career</span>
                </Button>
                <Button variant="outline" className="h-auto p-6 flex flex-col items-center space-y-2">
                  <ShoppingBag className="h-8 w-8" />
                  <span className="font-semibold">Browse Products</span>
                  <span className="text-xs text-center">Discover luxury fashion</span>
                </Button>
                <Button variant="outline" className="h-auto p-6 flex flex-col items-center space-y-2">
                  <Users className="h-8 w-8" />
                  <span className="font-semibold">Join Community</span>
                  <span className="text-xs text-center">Connect with fashion lovers</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}