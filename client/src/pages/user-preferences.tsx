import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { 
  User, Bell, Heart, Eye, DollarSign, Palette, Globe, 
  Shield, Smartphone, Mail, MessageCircle, Settings,
  Save, RefreshCw, Trash2, Crown, Star
} from 'lucide-react';

export default function UserPreferences() {
  const { toast } = useToast();
  const [preferences, setPreferences] = useState({
    // Style Preferences
    preferredBrands: ['Gucci', 'Chanel', 'Louis Vuitton'],
    stylePersonality: 'luxury',
    priceRange: [500, 5000],
    sizes: {
      clothing: 'M',
      shoes: '8',
      accessories: 'One Size'
    },
    colorPreferences: ['Black', 'White', 'Navy', 'Beige'],
    
    // Notification Preferences
    notifications: {
      priceDrops: true,
      newArrivals: true,
      restockAlerts: true,
      saleNotifications: true,
      trendingItems: false,
      weeklyDigest: true,
      instantAlerts: false
    },
    
    // Privacy Settings
    privacy: {
      profileVisibility: 'public',
      showWishlist: true,
      showPurchases: false,
      shareActivity: true,
      dataCollection: true,
      marketingEmails: false
    },
    
    // Communication Preferences
    communication: {
      emailFrequency: 'weekly',
      pushNotifications: true,
      smsAlerts: false,
      language: 'en',
      timezone: 'America/New_York'
    }
  });

  const handleSavePreferences = () => {
    // Here you would typically save to backend
    toast({
      title: "Preferences Saved",
      description: "Your preferences have been updated successfully.",
    });
  };

  const handleResetPreferences = () => {
    // Reset to defaults
    toast({
      title: "Preferences Reset",
      description: "Your preferences have been reset to defaults.",
    });
  };

  const updatePreference = (section: string, key: string, value: any) => {
    setPreferences(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value
      }
    }));
  };

  const brandOptions = [
    'Gucci', 'Chanel', 'Louis Vuitton', 'Hermès', 'Prada', 'Dior', 
    'Versace', 'Burberry', 'Saint Laurent', 'Balenciaga', 'Bottega Veneta',
    'Céline', 'Fendi', 'Givenchy', 'Tom Ford', 'Valentino'
  ];

  const colorOptions = [
    'Black', 'White', 'Navy', 'Beige', 'Gray', 'Brown', 'Red', 'Pink',
    'Blue', 'Green', 'Purple', 'Yellow', 'Orange', 'Burgundy', 'Cream'
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Style Preferences
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Customize your fashion experience with personalized settings
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Style Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Style Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-sm font-medium mb-3 block">Style Personality</Label>
                  <Select value={preferences.stylePersonality} onValueChange={(value) => setPreferences(prev => ({ ...prev, stylePersonality: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="luxury">Luxury & High-End</SelectItem>
                      <SelectItem value="minimalist">Minimalist & Clean</SelectItem>
                      <SelectItem value="bohemian">Bohemian & Free-spirited</SelectItem>
                      <SelectItem value="classic">Classic & Timeless</SelectItem>
                      <SelectItem value="trendy">Trendy & Fashion-forward</SelectItem>
                      <SelectItem value="streetwear">Streetwear & Urban</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-3 block">
                    Price Range: ${preferences.priceRange[0]} - ${preferences.priceRange[1]}
                  </Label>
                  <Slider
                    value={preferences.priceRange}
                    onValueChange={(value) => setPreferences(prev => ({ ...prev, priceRange: value }))}
                    max={10000}
                    min={50}
                    step={50}
                    className="w-full"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium mb-3 block">Preferred Brands</Label>
                  <div className="flex flex-wrap gap-2">
                    {brandOptions.map((brand) => (
                      <Badge
                        key={brand}
                        variant={preferences.preferredBrands.includes(brand) ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => {
                          const isSelected = preferences.preferredBrands.includes(brand);
                          const newBrands = isSelected
                            ? preferences.preferredBrands.filter(b => b !== brand)
                            : [...preferences.preferredBrands, brand];
                          setPreferences(prev => ({ ...prev, preferredBrands: newBrands }));
                        }}
                      >
                        {brand}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-3 block">Color Preferences</Label>
                  <div className="flex flex-wrap gap-2">
                    {colorOptions.map((color) => (
                      <Badge
                        key={color}
                        variant={preferences.colorPreferences.includes(color) ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => {
                          const isSelected = preferences.colorPreferences.includes(color);
                          const newColors = isSelected
                            ? preferences.colorPreferences.filter(c => c !== color)
                            : [...preferences.colorPreferences, color];
                          setPreferences(prev => ({ ...prev, colorPreferences: newColors }));
                        }}
                      >
                        {color}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Clothing Size</Label>
                    <Select value={preferences.sizes.clothing} onValueChange={(value) => updatePreference('sizes', 'clothing', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="XS">XS</SelectItem>
                        <SelectItem value="S">S</SelectItem>
                        <SelectItem value="M">M</SelectItem>
                        <SelectItem value="L">L</SelectItem>
                        <SelectItem value="XL">XL</SelectItem>
                        <SelectItem value="XXL">XXL</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Shoe Size</Label>
                    <Select value={preferences.sizes.shoes} onValueChange={(value) => updatePreference('sizes', 'shoes', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 10 }, (_, i) => i + 5).map(size => (
                          <SelectItem key={size} value={size.toString()}>{size}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Accessories</Label>
                    <Select value={preferences.sizes.accessories} onValueChange={(value) => updatePreference('sizes', 'accessories', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="One Size">One Size</SelectItem>
                        <SelectItem value="Small">Small</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Large">Large</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notification Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(preferences.notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <Label className="text-sm font-medium capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </Label>
                    <Switch
                      checked={value}
                      onCheckedChange={(checked) => updatePreference('notifications', key, checked)}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Privacy Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Privacy & Security
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">Profile Visibility</Label>
                  <Select value={preferences.privacy.profileVisibility} onValueChange={(value) => updatePreference('privacy', 'profileVisibility', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="friends">Friends Only</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                {Object.entries(preferences.privacy).filter(([key]) => key !== 'profileVisibility').map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <Label className="text-sm font-medium capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </Label>
                    <Switch
                      checked={value as boolean}
                      onCheckedChange={(checked) => updatePreference('privacy', key, checked)}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Communication Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Communication
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">Email Frequency</Label>
                  <Select value={preferences.communication.emailFrequency} onValueChange={(value) => updatePreference('communication', 'emailFrequency', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="never">Never</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">Language</Label>
                  <Select value={preferences.communication.language} onValueChange={(value) => updatePreference('communication', 'language', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                      <SelectItem value="it">Italian</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">Timezone</Label>
                  <Select value={preferences.communication.timezone} onValueChange={(value) => updatePreference('communication', 'timezone', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="America/New_York">Eastern Time</SelectItem>
                      <SelectItem value="America/Chicago">Central Time</SelectItem>
                      <SelectItem value="America/Denver">Mountain Time</SelectItem>
                      <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                      <SelectItem value="Europe/London">London</SelectItem>
                      <SelectItem value="Europe/Paris">Paris</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Push Notifications</Label>
                  <Switch
                    checked={preferences.communication.pushNotifications}
                    onCheckedChange={(checked) => updatePreference('communication', 'pushNotifications', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">SMS Alerts</Label>
                  <Switch
                    checked={preferences.communication.smsAlerts}
                    onCheckedChange={(checked) => updatePreference('communication', 'smsAlerts', checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <Button
              variant="outline"
              onClick={handleResetPreferences}
              className="flex items-center gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Reset to Defaults
            </Button>

            <div className="flex gap-3">
              <Button variant="outline">
                Cancel
              </Button>
              <Button onClick={handleSavePreferences} className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Save Preferences
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}