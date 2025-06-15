import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Heart, Bell, Package, LogOut } from "lucide-react";
import Header from "@/components/header";
import { Link } from "wouter";

export default function Profile() {
  const { user } = useAuth();
  
  const { data: profile = {}, isLoading } = useQuery({
    queryKey: ["/api/user/profile"],
    enabled: !!user,
  });

  // Mock profile data for development since auth is temporarily disabled
  const mockProfile = {
    profileImageUrl: null,
    firstName: "Fashion",
    lastName: "User",
    email: "user@fashionsense.com",
    wishlistCount: 12,
    priceAlertsCount: 5,
    outfitsCount: 8,
    purchaseHistory: []
  };

  const profileData = (profile && typeof profile === 'object' && Object.keys(profile).length > 0) ? profile : mockProfile;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <Header />
        <div className="container mx-auto px-4 py-8 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="flex items-center space-x-6">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={profileData?.profileImageUrl || ""} />
                  <AvatarFallback className="text-xl">
                    {profileData?.firstName?.[0]}{profileData?.lastName?.[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold mb-2">
                    {profileData?.firstName} {profileData?.lastName}
                  </h1>
                  <p className="text-gray-600 mb-4">{profileData?.email}</p>
                  <div className="flex items-center space-x-4">
                    <Badge variant="outline" className="flex items-center gap-2">
                      <Heart className="h-4 w-4" />
                      {profileData?.wishlistCount || 0} Items
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-2">
                      <Bell className="h-4 w-4" />
                      {profileData?.priceAlertsCount || 0} Alerts
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-2">
                      <Package className="h-4 w-4" />
                      {profileData?.outfitsCount || 0} Outfits
                    </Badge>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => window.location.href = '/api/logout'}
                  className="flex items-center gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Link href="/wishlist">
              <Card className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <Heart className="h-8 w-8 mx-auto mb-4 text-red-500" />
                  <h3 className="font-semibold mb-2">My Wishlist</h3>
                  <p className="text-sm text-gray-600">
                    {profile?.wishlistCount || 0} saved items
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/price-alerts">
              <Card className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <Bell className="h-8 w-8 mx-auto mb-4 text-blue-500" />
                  <h3 className="font-semibold mb-2">Price Alerts</h3>
                  <p className="text-sm text-gray-600">
                    {profile?.priceAlertsCount || 0} active alerts
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Package className="h-8 w-8 mx-auto mb-4 text-green-500" />
                <h3 className="font-semibold mb-2">Style Outfits</h3>
                <p className="text-sm text-gray-600">
                  {profile?.outfitsCount || 0} curated looks
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          {profile?.purchaseHistory && profile.purchaseHistory.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {profile.purchaseHistory.slice(0, 5).map((purchase, index) => (
                    <div key={index} className="flex items-center justify-between py-3 border-b last:border-b-0">
                      <div>
                        <p className="font-medium">Purchase #{purchase.id}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(purchase.purchaseDate || '').toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${purchase.price}</p>
                        <Badge variant={purchase.orderStatus === 'delivered' ? 'default' : 'secondary'}>
                          {purchase.orderStatus}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}