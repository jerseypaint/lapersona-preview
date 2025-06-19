import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { 
  User, Settings, Heart, Bell, CreditCard, Shield, 
  Camera, Edit3, Save, MapPin, Calendar, Star, 
  Palette, Ruler, Tag, Globe, Lock, Eye
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface UserProfile {
  id: string;
  username: string;
  email: string;
  fullName: string;
  bio?: string;
  avatar?: string;
  location?: string;
  birthDate?: Date;
  preferences: {
    style: string[];
    brands: string[];
    priceRange: [number, number];
    sizes: {
      clothing: string;
      shoes: string;
    };
    colors: string[];
    notifications: {
      priceAlerts: boolean;
      newArrivals: boolean;
      sales: boolean;
      wishlistUpdates: boolean;
      recommendations: boolean;
    };
    privacy: {
      profileVisibility: 'public' | 'friends' | 'private';
      showPurchases: boolean;
      showWishlists: boolean;
      allowRecommendations: boolean;
    };
  };
  stats: {
    itemsSaved: number;
    itemsPurchased: number;
    moneySpent: number;
    moneySaved: number;
    followersCount: number;
    followingCount: number;
  };
}

const STYLE_PREFERENCES = [
  "Minimalist", "Bohemian", "Classic", "Trendy", "Edgy", "Romantic",
  "Sporty", "Vintage", "Preppy", "Streetwear", "Luxury", "Casual"
];

const COLOR_PREFERENCES = [
  "Black", "White", "Gray", "Navy", "Beige", "Brown", "Red", "Pink",
  "Purple", "Blue", "Green", "Yellow", "Orange", "Multi-color"
];

const CLOTHING_SIZES = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "XXXL"];
const SHOE_SIZES = ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12"];

export function UserProfile() {
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<UserProfile>>({});

  const queryClient = useQueryClient();

  const { data: profile, isLoading } = useQuery({
    queryKey: ['/api/user/profile'],
    select: (data) => data as UserProfile
  });

  const updateProfileMutation = useMutation({
    mutationFn: (profileData: Partial<UserProfile>) =>
      apiRequest('/api/user/profile', {
        method: 'PATCH',
        body: JSON.stringify(profileData),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/user/profile'] });
      setIsEditing(false);
    },
  });

  const handleSaveProfile = () => {
    if (formData) {
      updateProfileMutation.mutate(formData);
    }
  };

  const handleEditToggle = () => {
    if (isEditing) {
      setFormData({});
    } else {
      setFormData(profile || {});
    }
    setIsEditing(!isEditing);
  };

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateNestedFormData = (path: string[], value: any) => {
    setFormData(prev => {
      const newData = { ...prev };
      let current = newData;
      
      for (let i = 0; i < path.length - 1; i++) {
        if (!current[path[i]]) current[path[i]] = {};
        current = current[path[i]];
      }
      
      current[path[path.length - 1]] = value;
      return newData;
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-light tracking-wide">Profile Settings</h1>
          <p className="text-gray-600 mt-1">Manage your account and preferences</p>
        </div>
        
        <Button
          onClick={isEditing ? handleSaveProfile : handleEditToggle}
          className={isEditing ? "bg-green-600 text-white hover:bg-green-700" : "bg-black text-white hover:bg-gray-800"}
          disabled={updateProfileMutation.isPending}
        >
          {isEditing ? (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </>
          ) : (
            <>
              <Edit3 className="h-4 w-4 mr-2" />
              Edit Profile
            </>
          )}
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="bg-white border border-black/10">
            <CardHeader>
              <CardTitle className="flex items-center text-lg font-medium">
                <User className="h-5 w-5 mr-2" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar Section */}
              <div className="flex items-center space-x-6">
                <div className="relative">
                  <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
                    {profile?.avatar ? (
                      <img src={profile.avatar} alt="Avatar" className="w-24 h-24 rounded-full object-cover" />
                    ) : (
                      <User className="h-12 w-12 text-gray-400" />
                    )}
                  </div>
                  {isEditing && (
                    <Button size="sm" className="absolute -bottom-2 -right-2 rounded-full">
                      <Camera className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium">{profile?.fullName || 'Your Name'}</h3>
                  <p className="text-gray-600">@{profile?.username || 'username'}</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center space-x-1">
                      <Heart className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{profile?.stats.itemsSaved || 0} saved</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{profile?.stats.followersCount || 0} followers</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    value={isEditing ? (formData.fullName || '') : (profile?.fullName || '')}
                    onChange={(e) => updateFormData('fullName', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    value={isEditing ? (formData.username || '') : (profile?.username || '')}
                    onChange={(e) => updateFormData('username', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={isEditing ? (formData.email || '') : (profile?.email || '')}
                    onChange={(e) => updateFormData('email', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={isEditing ? (formData.location || '') : (profile?.location || '')}
                    onChange={(e) => updateFormData('location', e.target.value)}
                    disabled={!isEditing}
                    placeholder="City, Country"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={isEditing ? (formData.bio || '') : (profile?.bio || '')}
                  onChange={(e) => updateFormData('bio', e.target.value)}
                  disabled={!isEditing}
                  placeholder="Tell us about your style..."
                  rows={3}
                />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-black/10">
                <div className="text-center">
                  <p className="text-2xl font-semibold">{profile?.stats.itemsSaved || 0}</p>
                  <p className="text-sm text-gray-600">Items Saved</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-semibold">{profile?.stats.itemsPurchased || 0}</p>
                  <p className="text-sm text-gray-600">Items Purchased</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-semibold">${profile?.stats.moneySpent || 0}</p>
                  <p className="text-sm text-gray-600">Total Spent</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-semibold">${profile?.stats.moneySaved || 0}</p>
                  <p className="text-sm text-gray-600">Money Saved</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences" className="space-y-6">
          <Card className="bg-white border border-black/10">
            <CardHeader>
              <CardTitle className="flex items-center text-lg font-medium">
                <Settings className="h-5 w-5 mr-2" />
                Style Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Style Preferences */}
              <div className="space-y-3">
                <Label className="flex items-center text-sm font-medium">
                  <Palette className="h-4 w-4 mr-2" />
                  Style Categories
                </Label>
                <div className="flex flex-wrap gap-2">
                  {STYLE_PREFERENCES.map((style) => {
                    const isSelected = isEditing 
                      ? formData.preferences?.style?.includes(style)
                      : profile?.preferences.style?.includes(style);
                    
                    return (
                      <Badge
                        key={style}
                        variant={isSelected ? "default" : "outline"}
                        className={`cursor-pointer transition-colors ${
                          isSelected 
                            ? "bg-black text-white hover:bg-gray-800" 
                            : "hover:bg-gray-100"
                        } ${!isEditing ? 'cursor-default' : ''}`}
                        onClick={() => {
                          if (!isEditing) return;
                          const currentStyles = formData.preferences?.style || [];
                          const newStyles = currentStyles.includes(style)
                            ? currentStyles.filter(s => s !== style)
                            : [...currentStyles, style];
                          updateNestedFormData(['preferences', 'style'], newStyles);
                        }}
                      >
                        {style}
                      </Badge>
                    );
                  })}
                </div>
              </div>

              {/* Price Range */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Preferred Price Range</Label>
                <div className="px-3">
                  <Slider
                    value={isEditing 
                      ? (formData.preferences?.priceRange || [0, 1000])
                      : (profile?.preferences.priceRange || [0, 1000])
                    }
                    onValueChange={(value) => updateNestedFormData(['preferences', 'priceRange'], value)}
                    max={5000}
                    min={0}
                    step={50}
                    className="w-full"
                    disabled={!isEditing}
                  />
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>${isEditing 
                      ? (formData.preferences?.priceRange?.[0] || 0)
                      : (profile?.preferences.priceRange?.[0] || 0)
                    }</span>
                    <span>${isEditing 
                      ? (formData.preferences?.priceRange?.[1] || 1000)
                      : (profile?.preferences.priceRange?.[1] || 1000)
                    }</span>
                  </div>
                </div>
              </div>

              {/* Sizes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="clothingSize">Clothing Size</Label>
                  <Select 
                    value={isEditing 
                      ? (formData.preferences?.sizes?.clothing || '')
                      : (profile?.preferences.sizes?.clothing || '')
                    }
                    onValueChange={(value) => updateNestedFormData(['preferences', 'sizes', 'clothing'], value)}
                    disabled={!isEditing}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select clothing size" />
                    </SelectTrigger>
                    <SelectContent>
                      {CLOTHING_SIZES.map((size) => (
                        <SelectItem key={size} value={size}>{size}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="shoeSize">Shoe Size</Label>
                  <Select 
                    value={isEditing 
                      ? (formData.preferences?.sizes?.shoes || '')
                      : (profile?.preferences.sizes?.shoes || '')
                    }
                    onValueChange={(value) => updateNestedFormData(['preferences', 'sizes', 'shoes'], value)}
                    disabled={!isEditing}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select shoe size" />
                    </SelectTrigger>
                    <SelectContent>
                      {SHOE_SIZES.map((size) => (
                        <SelectItem key={size} value={size}>{size}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Color Preferences */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Preferred Colors</Label>
                <div className="flex flex-wrap gap-2">
                  {COLOR_PREFERENCES.map((color) => {
                    const isSelected = isEditing 
                      ? formData.preferences?.colors?.includes(color)
                      : profile?.preferences.colors?.includes(color);
                    
                    return (
                      <Badge
                        key={color}
                        variant={isSelected ? "default" : "outline"}
                        className={`cursor-pointer transition-colors ${
                          isSelected 
                            ? "bg-black text-white hover:bg-gray-800" 
                            : "hover:bg-gray-100"
                        } ${!isEditing ? 'cursor-default' : ''}`}
                        onClick={() => {
                          if (!isEditing) return;
                          const currentColors = formData.preferences?.colors || [];
                          const newColors = currentColors.includes(color)
                            ? currentColors.filter(c => c !== color)
                            : [...currentColors, color];
                          updateNestedFormData(['preferences', 'colors'], newColors);
                        }}
                      >
                        {color}
                      </Badge>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="bg-white border border-black/10">
            <CardHeader>
              <CardTitle className="flex items-center text-lg font-medium">
                <Bell className="h-5 w-5 mr-2" />
                Notification Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {Object.entries({
                priceAlerts: "Price alerts and deals",
                newArrivals: "New arrivals from favorite brands",
                sales: "Sales and special offers",
                wishlistUpdates: "Wishlist item updates",
                recommendations: "Personalized recommendations"
              }).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{label}</p>
                    <p className="text-sm text-gray-600">Get notified about {label.toLowerCase()}</p>
                  </div>
                  <Switch
                    checked={isEditing 
                      ? (formData.preferences?.notifications?.[key] || false)
                      : (profile?.preferences.notifications?.[key] || false)
                    }
                    onCheckedChange={(checked) => updateNestedFormData(['preferences', 'notifications', key], checked)}
                    disabled={!isEditing}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Privacy Tab */}
        <TabsContent value="privacy" className="space-y-6">
          <Card className="bg-white border border-black/10">
            <CardHeader>
              <CardTitle className="flex items-center text-lg font-medium">
                <Shield className="h-5 w-5 mr-2" />
                Privacy Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="profileVisibility">Profile Visibility</Label>
                <Select 
                  value={isEditing 
                    ? (formData.preferences?.privacy?.profileVisibility || 'public')
                    : (profile?.preferences.privacy?.profileVisibility || 'public')
                  }
                  onValueChange={(value) => updateNestedFormData(['preferences', 'privacy', 'profileVisibility'], value)}
                  disabled={!isEditing}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public - Anyone can see</SelectItem>
                    <SelectItem value="friends">Friends only</SelectItem>
                    <SelectItem value="private">Private - Only me</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {Object.entries({
                showPurchases: "Show my purchases",
                showWishlists: "Show my wishlists",
                allowRecommendations: "Allow personalized recommendations"
              }).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{label}</p>
                    <p className="text-sm text-gray-600">Control who can see this information</p>
                  </div>
                  <Switch
                    checked={isEditing 
                      ? (formData.preferences?.privacy?.[key] || false)
                      : (profile?.preferences.privacy?.[key] || false)
                    }
                    onCheckedChange={(checked) => updateNestedFormData(['preferences', 'privacy', key], checked)}
                    disabled={!isEditing}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}