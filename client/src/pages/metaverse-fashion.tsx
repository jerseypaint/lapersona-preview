import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Globe2, 
  Gamepad2, 
  Headphones, 
  Zap, 
  Coins, 
  Trophy,
  Users,
  ShoppingBag,
  Palette,
  Sparkles,
  Monitor,
  Smartphone,
  Cpu,
  Download,
  Upload,
  Share2,
  Play,
  Star
} from "lucide-react";

export default function MetaverseFashion() {
  const [selectedWorld, setSelectedWorld] = useState("fashion-district");
  const [selectedAvatar, setSelectedAvatar] = useState(null);

  const metaverseWorlds = [
    {
      id: "fashion-district",
      name: "Fashion District VR",
      platform: "VRChat",
      users: "24.7K online",
      description: "Virtual fashion shows and boutique shopping",
      category: "Shopping",
      difficulty: "Beginner",
      thumbnail: "/api/placeholder/300/200",
      features: ["Virtual Runways", "Avatar Customization", "NFT Integration"]
    },
    {
      id: "style-sanctuary",
      name: "Style Sanctuary",
      platform: "Horizon Worlds",
      users: "18.3K online",
      description: "Collaborative fashion design and styling",
      category: "Creative",
      difficulty: "Intermediate",
      thumbnail: "/api/placeholder/300/200",
      features: ["Design Tools", "Social Events", "Brand Partnerships"]
    },
    {
      id: "digital-couture",
      name: "Digital Couture Hub",
      platform: "Roblox",
      users: "45.2K online",
      description: "High-fashion experiences and luxury brands",
      category: "Luxury",
      difficulty: "Advanced",
      thumbnail: "/api/placeholder/300/200",
      features: ["Luxury Brands", "Exclusive Drops", "Celebrity Events"]
    },
    {
      id: "streetwear-city",
      name: "Streetwear City",
      platform: "Fortnite Creative",
      users: "67.8K online",
      description: "Urban fashion culture and street style",
      category: "Streetwear",
      difficulty: "Beginner",
      thumbnail: "/api/placeholder/300/200",
      features: ["Street Culture", "Custom Skins", "Music Events"]
    }
  ];

  const digitalAssets = [
    {
      id: 1,
      name: "Cyberpunk Jacket NFT",
      brand: "Digital Couture",
      price: "0.5 ETH",
      rarity: "Legendary",
      platform: "Ethereum",
      thumbnail: "/api/placeholder/200/250",
      stats: { style: 95, rarity: 88, utility: 92 }
    },
    {
      id: 2,
      name: "Holographic Sneakers",
      brand: "MetaKicks",
      price: "0.2 ETH",
      rarity: "Epic",
      platform: "Polygon",
      thumbnail: "/api/placeholder/200/250",
      stats: { style: 87, rarity: 75, utility: 89 }
    },
    {
      id: 3,
      name: "Quantum Dress",
      brand: "FutureWear",
      price: "1.2 ETH",
      rarity: "Mythic",
      platform: "Ethereum",
      thumbnail: "/api/placeholder/200/250",
      stats: { style: 98, rarity: 95, utility: 94 }
    }
  ];

  const avatarCustomization = [
    {
      category: "Hairstyles",
      items: ["Cyber Punk", "Neon Waves", "Digital Dreads", "Hologram Bob"],
      colors: ["Electric Blue", "Neon Pink", "Laser Green", "Plasma Purple"]
    },
    {
      category: "Clothing",
      items: ["Tech Jacket", "Quantum Dress", "Cyber Pants", "Holo Shirt"],
      materials: ["Metallic", "Holographic", "Neon", "Crystalline"]
    },
    {
      category: "Accessories",
      items: ["AR Glasses", "Digital Watch", "Cyber Jewelry", "Light Gloves"],
      effects: ["Glow", "Particle", "Hologram", "Energy"]
    }
  ];

  const currentWorld = metaverseWorlds.find(world => world.id === selectedWorld);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Metaverse Fashion</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Enter the digital fashion universe. Design, trade, and showcase virtual clothing across multiple metaverse platforms.
          </p>
        </div>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <Globe2 className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <div className="text-2xl font-bold">127</div>
              <div className="text-sm text-gray-600">Virtual Worlds</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <div className="text-2xl font-bold">2.4M</div>
              <div className="text-sm text-gray-600">Active Users</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Coins className="h-8 w-8 mx-auto mb-2 text-yellow-600" />
              <div className="text-2xl font-bold">$45.7M</div>
              <div className="text-sm text-gray-600">NFT Volume</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Trophy className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <div className="text-2xl font-bold">8,934</div>
              <div className="text-sm text-gray-600">Digital Assets</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Metaverse Worlds */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe2 className="h-5 w-5 mr-2" />
                Virtual Worlds
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {metaverseWorlds.map((world) => (
                <div
                  key={world.id}
                  className={`cursor-pointer p-3 rounded-lg border transition-all ${
                    selectedWorld === world.id 
                      ? 'border-black bg-gray-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedWorld(world.id)}
                >
                  <img 
                    src={world.thumbnail} 
                    alt={world.name}
                    className="w-full h-20 object-cover rounded-md mb-2"
                  />
                  <h4 className="font-medium text-sm mb-1">{world.name}</h4>
                  <p className="text-xs text-gray-600 mb-2">{world.platform}</p>
                  <div className="flex items-center justify-between text-xs">
                    <Badge variant="outline" className="text-xs">
                      {world.category}
                    </Badge>
                    <span className="text-green-600 font-medium">{world.users}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Main Interface */}
          <Card className="lg:col-span-2">
            <CardContent className="p-0">
              {currentWorld && (
                <>
                  {/* World Preview */}
                  <div className="relative bg-gradient-to-br from-purple-900 to-blue-900 text-white">
                    <img 
                      src={currentWorld.thumbnail} 
                      alt={currentWorld.name}
                      className="w-full h-64 object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h2 className="text-2xl font-bold mb-2">{currentWorld.name}</h2>
                      <p className="text-white/90 mb-3">{currentWorld.description}</p>
                      <div className="flex items-center space-x-3">
                        <Badge className="bg-white/20 text-white">
                          {currentWorld.platform}
                        </Badge>
                        <div className="flex items-center text-sm">
                          <Users className="h-4 w-4 mr-1" />
                          {currentWorld.users}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* World Features */}
                  <div className="p-6">
                    <h3 className="font-semibold mb-3">World Features</h3>
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      {currentWorld.features.map((feature, index) => (
                        <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm font-medium">{feature}</div>
                        </div>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-3 mb-6">
                      <Button className="bg-black text-white flex-1">
                        <Play className="h-4 w-4 mr-2" />
                        Enter World
                      </Button>
                      <Button variant="outline">
                        <Gamepad2 className="h-4 w-4 mr-2" />
                        VR Mode
                      </Button>
                      <Button variant="outline">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div>

                    {/* Platform Requirements */}
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h4 className="font-medium mb-2">Platform Requirements</h4>
                      <div className="grid grid-cols-3 gap-3 text-sm">
                        <div className="flex items-center">
                          <Monitor className="h-4 w-4 mr-2 text-blue-600" />
                          Desktop
                        </div>
                        <div className="flex items-center">
                          <Headphones className="h-4 w-4 mr-2 text-blue-600" />
                          VR Headset
                        </div>
                        <div className="flex items-center">
                          <Smartphone className="h-4 w-4 mr-2 text-blue-600" />
                          Mobile
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Digital Assets */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Sparkles className="h-5 w-5 mr-2" />
                Digital Assets
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {digitalAssets.map((asset) => (
                <div key={asset.id} className="border rounded-lg p-3 hover:shadow-md transition-shadow">
                  <img 
                    src={asset.thumbnail} 
                    alt={asset.name}
                    className="w-full h-24 object-cover rounded-md mb-2"
                  />
                  <h4 className="font-medium text-sm mb-1">{asset.name}</h4>
                  <p className="text-xs text-gray-600 mb-2">{asset.brand}</p>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <Badge variant="outline" className="text-xs">
                      {asset.rarity}
                    </Badge>
                    <span className="font-medium">{asset.price}</span>
                  </div>
                  <div className="space-y-1 mb-3">
                    <div className="flex justify-between text-xs">
                      <span>Style</span>
                      <span>{asset.stats.style}/100</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1">
                      <div 
                        className="bg-blue-600 h-1 rounded-full" 
                        style={{ width: `${asset.stats.style}%` }}
                      ></div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full text-xs">
                    <ShoppingBag className="h-3 w-3 mr-1" />
                    Buy Now
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Avatar Customization */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Palette className="h-5 w-5 mr-2" />
              Avatar Customization Studio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Avatar Preview */}
              <div className="lg:col-span-1">
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-6 text-center">
                  <div className="w-32 h-40 bg-gradient-to-br from-purple-400 to-blue-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-16 w-16 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">Your Avatar</h3>
                  <p className="text-sm text-gray-600 mb-4">Customize your digital identity</p>
                  <Button className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Export Avatar
                  </Button>
                </div>
              </div>

              {/* Customization Options */}
              <div className="lg:col-span-3">
                <Tabs defaultValue="hairstyles" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="hairstyles">Hair & Face</TabsTrigger>
                    <TabsTrigger value="clothing">Clothing</TabsTrigger>
                    <TabsTrigger value="accessories">Accessories</TabsTrigger>
                  </TabsList>

                  {avatarCustomization.map((category, index) => (
                    <TabsContent key={index} value={category.category.toLowerCase()} className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-3">{category.category}</h4>
                        <div className="grid grid-cols-4 gap-3">
                          {category.items.map((item, itemIndex) => (
                            <div 
                              key={itemIndex}
                              className="border-2 border-gray-200 rounded-lg p-3 text-center cursor-pointer hover:border-black transition-colors"
                            >
                              <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg mx-auto mb-2 flex items-center justify-center">
                                <Sparkles className="h-6 w-6 text-purple-600" />
                              </div>
                              <p className="text-xs font-medium">{item}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {(category.colors || category.materials || category.effects) && (
                        <div>
                          <h4 className="font-medium mb-3">
                            {category.colors ? 'Colors' : category.materials ? 'Materials' : 'Effects'}
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {(category.colors || category.materials || category.effects || []).map((option, optionIndex) => (
                              <Badge 
                                key={optionIndex} 
                                variant="outline" 
                                className="cursor-pointer hover:bg-black hover:text-white transition-colors"
                              >
                                {option}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </TabsContent>
                  ))}
                </Tabs>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}