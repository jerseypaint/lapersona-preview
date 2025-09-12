import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Crown, Sparkles, Star, LucideIcon } from "lucide-react";
import Header from "@/components/header";

interface SubscriptionTier {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  icon: LucideIcon;
  color: string;
  badge: string;
}

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const SubscriptionCheckoutForm = ({ selectedTier }: { selectedTier: SubscriptionTier }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/subscription-success`,
      },
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Subscription Activated!",
        description: `Welcome to ${selectedTier.name}!`,
      });
    }

    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <Button 
        type="submit" 
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3"
        disabled={!stripe || isProcessing}
      >
        {isProcessing ? "Processing..." : `Subscribe to ${selectedTier.name} - $${selectedTier.price}/month`}
      </Button>
    </form>
  );
};

export default function SubscriptionCheckout() {
  const [clientSecret, setClientSecret] = useState("");
  const [selectedTier, setSelectedTier] = useState<SubscriptionTier | null>(null);
  const { toast } = useToast();

  const subscriptionTiers: SubscriptionTier[] = [
    {
      id: "fashionsense_pro",
      name: "FashionSense Pro",
      price: 19,
      description: "Perfect for fashion enthusiasts",
      features: [
        "AI-Powered Style Recommendations",
        "Early Access to Sales",
        "Price Drop Alerts",
        "Unlimited Wishlist Items",
        "Basic Virtual Try-On"
      ],
      icon: Sparkles,
      color: "from-blue-500 to-purple-600",
      badge: "Most Popular"
    },
    {
      id: "style_expert",
      name: "Style Expert",
      price: 39,
      description: "For serious fashion professionals",
      features: [
        "Everything in Pro",
        "Personal Style Consultant",
        "VIP Event Access",
        "Advanced AI Styling",
        "Custom Outfit Creation",
        "Brand Partnership Opportunities"
      ],
      icon: Crown,
      color: "from-purple-600 to-pink-600",
      badge: "Best Value"
    },
    {
      id: "vip_access",
      name: "VIP Access",
      price: 99,
      description: "Ultimate luxury fashion experience",
      features: [
        "Everything in Style Expert",
        "Exclusive Designer Drops",
        "Private Sale Access",
        "Personal Shopping Concierge",
        "Direct Designer Communication",
        "Fashion Week Invitations",
        "Premium White-Glove Service"
      ],
      icon: Star,
      color: "from-yellow-500 to-orange-600",
      badge: "Luxury"
    }
  ];

  useEffect(() => {
    if (selectedTier) {
      // Create subscription as soon as tier is selected
      apiRequest("POST", "/api/create-subscription", { 
        tier: selectedTier.id,
        price: selectedTier.price 
      })
        .then((res) => res.json())
        .then((data) => {
          setClientSecret(data.clientSecret);
        })
        .catch((error) => {
          toast({
            title: "Error",
            description: "Failed to initialize subscription. Please try again.",
            variant: "destructive",
          });
        });
    }
  }, [selectedTier, toast]);

  if (selectedTier && !clientSecret) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full" />
        </div>
      </div>
    );
  }

  if (selectedTier && clientSecret) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2">Complete Your Subscription</h1>
              <p className="text-gray-600">You're subscribing to {selectedTier.name}</p>
            </div>

            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <selectedTier.icon className="h-6 w-6" />
                    <span>{selectedTier.name}</span>
                  </CardTitle>
                  <Badge className="bg-green-100 text-green-800">{selectedTier.badge}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold mb-4">${selectedTier.price}/month</div>
                <div className="space-y-2">
                  {selectedTier.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-600" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Information</CardTitle>
              </CardHeader>
              <CardContent>
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                  <SubscriptionCheckoutForm selectedTier={selectedTier} />
                </Elements>
              </CardContent>
            </Card>

            <div className="text-center mt-6">
              <Button 
                variant="outline" 
                onClick={() => setSelectedTier(null)}
                className="mr-4"
              >
                Back to Plans
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Choose Your Fashion Journey</h1>
            <p className="text-xl text-gray-600">
              Unlock premium features and elevate your style with FashionSense subscriptions
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {subscriptionTiers.map((tier) => {
              const IconComponent = tier.icon;
              return (
                <Card 
                  key={tier.id} 
                  className={`relative overflow-hidden border-2 hover:border-purple-300 transition-all cursor-pointer transform hover:scale-105 ${
                    tier.badge === "Most Popular" ? "border-purple-300 shadow-lg" : ""
                  }`}
                  onClick={() => setSelectedTier(tier)}
                >
                  {tier.badge && (
                    <div className={`absolute top-0 right-0 bg-gradient-to-r ${tier.color} text-white px-3 py-1 text-xs font-semibold rounded-bl-lg`}>
                      {tier.badge}
                    </div>
                  )}
                  
                  <CardHeader className="text-center pb-4">
                    <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${tier.color} rounded-full flex items-center justify-center`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl">{tier.name}</CardTitle>
                    <p className="text-gray-600">{tier.description}</p>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <div className="text-center mb-6">
                      <div className="text-4xl font-bold">${tier.price}</div>
                      <div className="text-gray-500">/month</div>
                    </div>
                    
                    <div className="space-y-3 mb-6">
                      {tier.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Button 
                      className={`w-full bg-gradient-to-r ${tier.color} text-white font-semibold`}
                      onClick={() => setSelectedTier(tier)}
                    >
                      Get Started
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-500 mb-4">All plans include a 14-day free trial. Cancel anytime.</p>
            <div className="flex justify-center space-x-8 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Check className="h-4 w-4 text-green-600" />
                <span>No setup fees</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="h-4 w-4 text-green-600" />
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="h-4 w-4 text-green-600" />
                <span>24/7 support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}