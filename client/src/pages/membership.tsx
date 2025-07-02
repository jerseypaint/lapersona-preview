import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { 
  Users, 
  MapPin, 
  Calendar, 
  CheckCircle,
  CreditCard,
  Building2,
  Wine,
  Camera,
  Briefcase,
  Star
} from "lucide-react";

export default function Membership() {
  const { toast } = useToast();
  const [membershipForm, setMembershipForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    profession: '',
    company: '',
    referredBy: '',
    whyJoin: ''
  });

  const handleSubmitApplication = () => {
    toast({
      title: "Application Submitted",
      description: "Thank you for your interest! We'll review your application and contact you within 48 hours."
    });
    
    // Reset form
    setMembershipForm({
      fullName: '',
      email: '',
      phone: '',
      profession: '',
      company: '',
      referredBy: '',
      whyJoin: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-black to-gray-900 text-white p-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Building2 className="h-12 w-12 text-white" />
            <h1 className="text-4xl font-bold">Stylepicks Members Club</h1>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            An exclusive fashion community in the heart of NYC. Where industry professionals, 
            creatives, and fashion enthusiasts connect.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Club Overview */}
        <Card className="mb-12">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl mb-4">Join Our Exclusive Club</CardTitle>
            <div className="text-center mb-6">
              <div className="text-5xl font-bold text-black dark:text-white">$2,500</div>
              <div className="text-gray-500 text-lg">Annual Membership</div>
            </div>
            <CardDescription className="text-lg">
              Located in SoHo, NYC - A private sanctuary for fashion industry professionals 
              and style enthusiasts to network, collaborate, and enjoy exclusive experiences.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Club Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-6 w-6 text-blue-600" />
                Private Club Space
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">5,000 sq ft private club in SoHo</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">Co-working spaces and meeting rooms</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">Private dining room and bar</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">Fashion library and inspiration lounge</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-6 w-6 text-purple-600" />
                Exclusive Events
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">Monthly designer showcases</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">Industry networking dinners</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">Fashion Week private parties</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">Trunk shows and sample sales</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-6 w-6 text-orange-600" />
                Networking
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">Fashion industry professionals</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">Designers and creative directors</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">Fashion editors and stylists</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">Entrepreneurs and investors</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-6 w-6 text-yellow-600" />
                Member Benefits
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">24/7 club access</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">Guest privileges (3 per month)</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">Complimentary coffee and light meals</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">Priority booking for events</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Location */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-6 w-6 text-blue-600" />
              Location
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <div className="text-lg font-semibold mb-2">SoHo, New York City</div>
              <div className="text-gray-600 dark:text-gray-400 mb-4">
                Located in the heart of SoHo's fashion district, our club is steps away from luxury boutiques, 
                galleries, and the finest restaurants NYC has to offer.
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="font-medium">Walking Distance:</div>
                  <div className="text-gray-600 dark:text-gray-400">
                    • Chanel, Prada, Louis Vuitton<br/>
                    • Fashion Week venues<br/>
                    • Art galleries & showrooms
                  </div>
                </div>
                <div>
                  <div className="font-medium">Transportation:</div>
                  <div className="text-gray-600 dark:text-gray-400">
                    • 6 subway stations nearby<br/>
                    • Taxi & ride-share accessible<br/>
                    • Parking partnerships available
                  </div>
                </div>
                <div>
                  <div className="font-medium">Dining:</div>
                  <div className="text-gray-600 dark:text-gray-400">
                    • World-class restaurants<br/>
                    • Trendy cafes & bars<br/>
                    • Private chef partnerships
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Membership Application */}
        <Card>
          <CardHeader>
            <CardTitle>Membership Application</CardTitle>
            <CardDescription>
              Apply for membership to join our exclusive fashion community. All applications are reviewed by our membership committee.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name *</label>
                <Input 
                  placeholder="Enter your full name"
                  value={membershipForm.fullName}
                  onChange={(e) => setMembershipForm(prev => ({ ...prev, fullName: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email *</label>
                <Input 
                  type="email"
                  placeholder="your.email@example.com"
                  value={membershipForm.email}
                  onChange={(e) => setMembershipForm(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone Number *</label>
                <Input 
                  placeholder="+1 (555) 123-4567"
                  value={membershipForm.phone}
                  onChange={(e) => setMembershipForm(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Profession *</label>
                <Input 
                  placeholder="e.g. Fashion Designer, Stylist, Editor"
                  value={membershipForm.profession}
                  onChange={(e) => setMembershipForm(prev => ({ ...prev, profession: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Company/Brand</label>
                <Input 
                  placeholder="Where do you work?"
                  value={membershipForm.company}
                  onChange={(e) => setMembershipForm(prev => ({ ...prev, company: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Referred By</label>
                <Input 
                  placeholder="Current member who referred you (optional)"
                  value={membershipForm.referredBy}
                  onChange={(e) => setMembershipForm(prev => ({ ...prev, referredBy: e.target.value }))}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Why do you want to join? *</label>
              <textarea 
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 min-h-[100px]"
                placeholder="Tell us about your interest in fashion, your professional background, and what you hope to gain from membership..."
                value={membershipForm.whyJoin}
                onChange={(e) => setMembershipForm(prev => ({ ...prev, whyJoin: e.target.value }))}
              />
            </div>

            {/* Membership Summary */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 p-6 rounded-lg">
              <h4 className="font-bold mb-3">Membership Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Annual Membership Fee:</span>
                  <span className="font-bold text-lg">$2,500</span>
                </div>
                <div className="flex justify-between">
                  <span>Application Fee:</span>
                  <span className="font-bold">$250</span>
                </div>
                <div className="flex justify-between">
                  <span>Processing Time:</span>
                  <span>5-7 business days</span>
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400 mt-3">
                  * Application fee is non-refundable and will be applied to membership dues upon approval
                </div>
              </div>
            </div>

            <Button 
              onClick={handleSubmitApplication}
              className="w-full bg-black hover:bg-gray-800 text-white"
              size="lg"
            >
              <CreditCard className="h-5 w-5 mr-2" />
              Submit Application & Pay $250 Fee
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}