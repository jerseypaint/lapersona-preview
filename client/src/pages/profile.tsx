import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Heart, Bell, Package, LogOut } from "lucide-react";
import Header from "@/components/header";
import { Link } from "wouter";

// Define proper TypeScript interfaces
interface UserProfile {
  id?: string;
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  profileImageUrl?: string | null;
  preferences?: any;
  createdAt?: Date;
  updatedAt?: Date;
  purchaseHistory?: any[];
  wishlistCount?: number;
  priceAlertsCount?: number;
  outfitsCount?: number;
  styleProfile?: {
    topBrands: string[];
    favoriteCategories: string[];
    averageSpend: number;
    preferredColors: string[];
  };
}

export default function Profile() {
  const { user, isAuthenticated } = useAuth();
  
  // Fetch user profile from auth endpoint
  const { data: authUser, isLoading } = useQuery<UserProfile>({
    queryKey: ["/api/auth/user"],
    enabled: true,
  });

  // Fetch wishlist count
  const { data: wishlist } = useQuery({
    queryKey: ["/api/wishlist"],
    enabled: isAuthenticated,
  });

  // Fetch cart for purchase history (temporary)
  const { data: cart } = useQuery({
    queryKey: ["/api/cart"],
    enabled: true,
  });

  const profileData: UserProfile = authUser ? {
    id: authUser.id,
    email: authUser.email,
    firstName: authUser.firstName,
    lastName: authUser.lastName,
    profileImageUrl: authUser.profileImageUrl,
    preferences: authUser.preferences || {},
    createdAt: authUser.createdAt,
    updatedAt: authUser.updatedAt,
    wishlistCount: Array.isArray(wishlist) ? wishlist.length : 0,
    priceAlertsCount: 0,
    outfitsCount: 0,
    purchaseHistory: []
  } : null;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <div className="container mx-auto px-4 py-8 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      </div>
    );
  }

  if (!profileData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[60vh]">
          <h2 className="text-2xl font-semibold mb-4">Please Sign In</h2>
          <p className="text-gray-600 mb-6">Sign in to view your profile and manage your account</p>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            className="flex items-center gap-2"
          >
            <LogOut className="h-4 w-4" />
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      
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
                    {profileData?.wishlistCount || 0} saved items
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Bell className="h-8 w-8 mx-auto mb-4 text-blue-500" />
                <h3 className="font-semibold mb-2">Notifications</h3>
                <p className="text-sm text-gray-600">
                  {profileData?.priceAlertsCount || 0} notifications
                </p>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Package className="h-8 w-8 mx-auto mb-4 text-green-500" />
                <h3 className="font-semibold mb-2">Style Outfits</h3>
                <p className="text-sm text-gray-600">
                  {profileData?.outfitsCount || 0} curated looks
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          {profileData?.purchaseHistory && profileData.purchaseHistory.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {profileData.purchaseHistory.slice(0, 5).map((purchase: any, index: number) => (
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