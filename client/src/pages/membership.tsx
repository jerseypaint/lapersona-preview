import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { 
  Crown, 
  Star, 
  Sparkles, 
  Users, 
  MapPin, 
  Calendar, 
  Gift, 
  Shield, 
  Zap,
  Globe,
  Gem,
  Trophy,
  Ticket,
  Plane,
  Heart,
  ShoppingBag,
  CreditCard,
  CheckCircle,
  ArrowRight,
  Wallet,
  Diamond,
  Award,
  Clock,
  Target,
  Flame
} from "lucide-react";

interface MembershipTier {
  id: string;
  name: string;
  price: number;
  yearlyPrice: number;
  description: string;
  color: string;
  icon: React.ReactNode;
  benefits: string[];
  exclusiveFeatures: string[];
  irl: {
    events: string[];
    perks: string[];
    locations: string[];
  };
  badge: string;
  popular?: boolean;
}

export default function Membership() {
  const { toast } = useToast();
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [membershipForm, setMembershipForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    fashionInterests: '',
    preferredEvents: ''
  });

  const membershipTiers: MembershipTier[] = [
    {
      id: 'insider',
      name: 'Fashion Insider',
      price: 29,
      yearlyPrice: 299,
      description: 'Exclusive access to fashion insights and early product drops',
      color: 'from-purple-500 to-pink-500',
      icon: <Star className="h-6 w-6" />,
      benefits: [
        'Early access to product launches',
        'Exclusive fashion trend reports',
        'Monthly styling consultations',
        'Priority customer support',
        '10% discount on all purchases'
      ],
      exclusiveFeatures: [
        'AI-powered styling recommendations',
        'Celebrity outfit alerts',
        'Trend prediction insights',
        'Exclusive newsletter'
      ],
      irl: {
        events: ['Quarterly styling workshops', 'Local fashion meetups'],
        perks: ['Access to member-only pop-up shops', 'Designer discount partnerships'],
        locations: ['New York', 'Los Angeles', 'Miami', 'Chicago']
      },
      badge: 'Insider'
    },
    {
      id: 'elite',
      name: 'Fashion Elite',
      price: 99,
      yearlyPrice: 999,
      description: 'Premium access with exclusive events and concierge services',
      color: 'from-gold-500 to-yellow-500',
      icon: <Crown className="h-6 w-6" />,
      benefits: [
        'Personal fashion concierge',
        'Exclusive designer previews',
        'VIP event invitations',
        'Custom styling sessions',
        '20% discount on all purchases',
        'Free shipping worldwide'
      ],
      exclusiveFeatures: [
        'One-on-one designer consultations',
        'Exclusive fashion week access',
        'Limited edition product access',
        'Personal shopper services'
      ],
      irl: {
        events: ['Fashion Week front row seats', 'Designer studio tours', 'Exclusive runway shows'],
        perks: ['Luxury hotel partnerships', 'Private shopping experiences', 'Celebrity stylist access'],
        locations: ['New York', 'Los Angeles', 'Paris', 'Milan', 'London', 'Tokyo']
      },
      badge: 'Elite',
      popular: true
    },
    {
      id: 'icon',
      name: 'Fashion Icon',
      price: 299,
      yearlyPrice: 2999,
      description: 'Ultimate luxury experience with global access and bespoke services',
      color: 'from-black to-gray-800',
      icon: <Diamond className="h-6 w-6" />,
      benefits: [
        '24/7 fashion concierge',
        'Bespoke styling services',
        'Private designer collaborations',
        'Exclusive brand partnerships',
        '30% discount on all purchases',
        'Complimentary luxury shipping',
        'Personal fashion photographer'
      ],
      exclusiveFeatures: [
        'Direct designer relationships',
        'Custom piece commissions',
        'Fashion collection curation',
        'Investment piece consulting'
      ],
      irl: {
        events: ['Private fashion shows', 'Designer dinner parties', 'Global fashion capitals tours'],
        perks: ['Luxury jet partnerships', 'Five-star accommodation', 'Michelin dining experiences'],
        locations: ['Global access to 50+ cities', 'Private events worldwide']
      },
      badge: 'Icon'
    }
  ];

  const handleJoinMembership = (tierId: string) => {
    setSelectedTier(tierId);
    toast({
      title: "Membership Selected",
      description: "Complete your details to join our exclusive fashion community"
    });
  };

  const handleSubmitApplication = () => {
    if (!selectedTier) return;
    
    toast({
      title: "Application Submitted",
      description: "Welcome to our exclusive fashion community! You'll receive a confirmation email shortly."
    });
    
    // Reset form
    setSelectedTier(null);
    setMembershipForm({
      fullName: '',
      email: '',
      phone: '',
      city: '',
      fashionInterests: '',
      preferredEvents: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-black to-gray-900 text-white p-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Crown className="h-12 w-12 text-gold-400" />
            <h1 className="text-4xl font-bold">Exclusive Membership Club</h1>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join the world's most exclusive fashion community with IRL experiences, 
            designer access, and luxury lifestyle benefits
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <span className={`font-medium ${billingCycle === 'monthly' ? 'text-black dark:text-white' : 'text-gray-500'}`}>
            Monthly
          </span>
          <Switch
            checked={billingCycle === 'yearly'}
            onCheckedChange={(checked) => setBillingCycle(checked ? 'yearly' : 'monthly')}
          />
          <span className={`font-medium ${billingCycle === 'yearly' ? 'text-black dark:text-white' : 'text-gray-500'}`}>
            Yearly
          </span>
          {billingCycle === 'yearly' && (
            <Badge className="bg-green-600 text-white">Save up to 20%</Badge>
          )}
        </div>

        {/* Membership Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {membershipTiers.map((tier) => (
            <Card 
              key={tier.id} 
              className={`relative ${tier.popular ? 'ring-2 ring-purple-500' : ''} hover:shadow-xl transition-all duration-300`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-purple-600 text-white px-4 py-1">Most Popular</Badge>
                </div>
              )}
              
              <CardHeader className="text-center">
                <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r ${tier.color} flex items-center justify-center text-white mb-4`}>
                  {tier.icon}
                </div>
                <CardTitle className="text-2xl">{tier.name}</CardTitle>
                <CardDescription className="text-base">{tier.description}</CardDescription>
                
                <div className="mt-4">
                  <div className="text-4xl font-bold">
                    ${billingCycle === 'yearly' ? tier.yearlyPrice : tier.price}
                  </div>
                  <div className="text-gray-500">
                    {billingCycle === 'yearly' ? 'per year' : 'per month'}
                  </div>
                  {billingCycle === 'yearly' && (
                    <div className="text-sm text-green-600 font-medium">
                      Save ${(tier.price * 12) - tier.yearlyPrice}/year
                    </div>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Core Benefits */}
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Core Benefits
                  </h4>
                  <ul className="space-y-2 text-sm">
                    {tier.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Exclusive Features */}
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-purple-600" />
                    Exclusive Features
                  </h4>
                  <ul className="space-y-2 text-sm">
                    {tier.exclusiveFeatures.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Star className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* IRL Experiences */}
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-blue-600" />
                    IRL Experiences
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="font-medium text-blue-600 mb-1">Events:</p>
                      <ul className="space-y-1">
                        {tier.irl.events.map((event, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <Calendar className="h-3 w-3 text-blue-600 mt-1 flex-shrink-0" />
                            {event}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-medium text-orange-600 mb-1">Perks:</p>
                      <ul className="space-y-1">
                        {tier.irl.perks.map((perk, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <Gift className="h-3 w-3 text-orange-600 mt-1 flex-shrink-0" />
                            {perk}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={() => handleJoinMembership(tier.id)}
                  className={`w-full bg-gradient-to-r ${tier.color} hover:opacity-90 text-white`}
                >
                  Join {tier.name}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Global Locations */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-6 w-6 text-blue-600" />
              Global Presence
            </CardTitle>
            <CardDescription>
              Experience exclusive fashion events and services in major fashion capitals worldwide
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                'New York', 'Los Angeles', 'Paris', 'Milan', 'London', 'Tokyo',
                'Seoul', 'Sydney', 'Dubai', 'Hong Kong', 'Singapore', 'Mumbai'
              ].map((city) => (
                <div key={city} className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <MapPin className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium">{city}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Member Testimonials */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-6 w-6 text-purple-600" />
              Member Experiences
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: "Sarah Chen",
                  tier: "Fashion Icon",
                  testimonial: "The private Fashion Week access and designer collaborations have transformed my wardrobe completely.",
                  avatar: "SC"
                },
                {
                  name: "Marcus Williams", 
                  tier: "Fashion Elite",
                  testimonial: "Meeting other fashion enthusiasts at exclusive events has created lifelong friendships.",
                  avatar: "MW"
                },
                {
                  name: "Isabella Rodriguez",
                  tier: "Fashion Insider", 
                  testimonial: "The styling consultations and trend reports keep me ahead of every fashion curve.",
                  avatar: "IR"
                }
              ].map((testimonial, index) => (
                <div key={index} className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <Badge variant="outline" className="text-xs">{testimonial.tier}</Badge>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                    "{testimonial.testimonial}"
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Application Form */}
        {selectedTier && (
          <Card className="fixed inset-0 z-50 m-4 overflow-y-auto bg-white dark:bg-gray-900 border-2 border-purple-500">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-6 w-6 text-purple-600" />
                    Join {membershipTiers.find(t => t.id === selectedTier)?.name}
                  </CardTitle>
                  <CardDescription>
                    Complete your membership application to unlock exclusive benefits
                  </CardDescription>
                </div>
                <Button variant="outline" onClick={() => setSelectedTier(null)}>
                  Cancel
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <Input 
                    placeholder="Enter your full name"
                    value={membershipForm.fullName}
                    onChange={(e) => setMembershipForm(prev => ({ ...prev, fullName: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input 
                    type="email"
                    placeholder="your.email@example.com"
                    value={membershipForm.email}
                    onChange={(e) => setMembershipForm(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number</label>
                  <Input 
                    placeholder="+1 (555) 123-4567"
                    value={membershipForm.phone}
                    onChange={(e) => setMembershipForm(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">City</label>
                  <Input 
                    placeholder="New York, NY"
                    value={membershipForm.city}
                    onChange={(e) => setMembershipForm(prev => ({ ...prev, city: e.target.value }))}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Fashion Interests</label>
                <textarea 
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 min-h-[80px]"
                  placeholder="Tell us about your fashion interests, favorite designers, style preferences..."
                  value={membershipForm.fashionInterests}
                  onChange={(e) => setMembershipForm(prev => ({ ...prev, fashionInterests: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Preferred Events</label>
                <textarea 
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 min-h-[60px]"
                  placeholder="What types of fashion events are you most interested in attending?"
                  value={membershipForm.preferredEvents}
                  onChange={(e) => setMembershipForm(prev => ({ ...prev, preferredEvents: e.target.value }))}
                />
              </div>

              {/* Payment Summary */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-lg">
                <h4 className="font-bold text-purple-800 dark:text-purple-300 mb-3">Membership Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Membership Tier:</span>
                    <span className="font-semibold">{membershipTiers.find(t => t.id === selectedTier)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Billing Cycle:</span>
                    <span className="font-semibold capitalize">{billingCycle}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Amount:</span>
                    <span className="font-bold text-lg">
                      ${billingCycle === 'yearly' 
                        ? membershipTiers.find(t => t.id === selectedTier)?.yearlyPrice 
                        : membershipTiers.find(t => t.id === selectedTier)?.price}
                    </span>
                  </div>
                </div>
              </div>

              <Button 
                onClick={handleSubmitApplication}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                size="lg"
              >
                <CreditCard className="h-5 w-5 mr-2" />
                Complete Membership Application
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}