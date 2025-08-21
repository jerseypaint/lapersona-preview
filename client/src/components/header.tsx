import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Heart, Bell, ShoppingBag, User, Menu, ChevronDown, Crown, LogOut, Mail, Lock, Eye, EyeOff, Facebook, Twitter, Instagram, Github, Chrome, Apple, Shield, CheckCircle, AlertCircle, Smartphone, Key, Settings, UserPlus, LogIn, Wallet, Link as LinkIcon, MapPin, Globe, Phone, Calendar, Camera, FileText, Star, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { UnifiedLuxuryDropdown } from "@/components/unified-luxury-dropdown";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";


interface HeaderProps {
  onSearch?: (query: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authActiveTab, setAuthActiveTab] = useState('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [location] = useLocation();
  // Temporarily disable auth to fix infinite loop
  const user = null;
  const isAuthenticated = false;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    } else {
      window.location.href = `/products?query=${encodeURIComponent(searchQuery)}`;
    }
  };

  const navigationCategories = {
    "AI": [
      { name: "AI Styling Assistant", path: "/ai-styling" },
      { name: "Future Trends", path: "/future-trends" },
      { name: "Story Commerce", path: "/story-commerce" },
      { name: "Social Analysis", path: "/celebrity-social-analysis" },
      { name: "Celebrity Scanner", path: "/celebrity-outfit-scanner" },
      { name: "Price Tracker", path: "/price-tracker" },
      { name: "Virtual Try-On", path: "/virtual-tryon" },
      { name: "Visual Search", path: "/visual-search" },
    ],
    "Personal": [
      { name: "My Creator Profile", path: "/my-creator-profile" },
      { name: "Creator Profiles", path: "/creator-directory" },
      { name: "PERSONA Membership", path: "/membership" },


      { name: "Style Preferences", path: "/user-profile/preferences" },
      { name: "Creator Hub", path: "/ultimate-fashion" },
      { name: "Revenue Dashboard", path: "/revenue-dashboard" },
      { name: "Platform Guide", path: "/guide" },
    ],
    "Studio": [
      { name: "Creative Director Portfolio", path: "/creative-director-portfolio" },
      { name: "Virtual Try-On Studio", path: "/virtual-tryon-studio" },
      { name: "3D Studio", path: "/3d-fashion-studio" },
      { name: "Fashion Authority LIVE", path: "/fashion-authority-live" },
      { name: "Cultural Trends", path: "/cultural-trends" },
      { name: "Social Impact", path: "/social-impact-fashion" },
    ],
    "Social": [
      { name: "Social Feed", path: "/social-feed" },
      { name: "Talent Hub", path: "/talent-hub" },
      { name: "Celebrity Auctions", path: "/celebrity-auctions" },
      { name: "Fashion Moodboard", path: "/fashion-moodboard" },
      { name: "Videos & Documentaries", path: "/fashion-videos" },
      { name: "Fashion Podcasts", path: "/fashion-podcasts" },
      { name: "Live Panels", path: "/live-panels" },
      { name: "Watch Parties", path: "/watch-parties" },
      { name: "Fashion Confessions", path: "/fashion-confessions" },
      { name: "Celebrity Raffles", path: "/celebrity-raffles" },
      { name: "Prediction Market", path: "/fashion-prediction-market" },
      { name: "Chat Rooms", path: "/chat-rooms" },
      { name: "Live Streams", path: "/live-streams" },
      { name: "Designer Showcase", path: "/designer-showcase" },
      { name: "Challenges", path: "/social-fashion-challenges" },

      { name: "Wishlist", path: "/wishlist" },
    ],
    "Business": [
      { name: "Creator Studio", path: "/creator-upload" },
      { name: "Fashion Creator Marketplace", path: "/fashion-creator-marketplace" },
      { name: "Product Gifting", path: "/product-gifting" },
      { name: "Fashion Jobs", path: "/fashion-jobs" },
      { name: "Model Agency", path: "/model-agency" },
      { name: "Creator Exchange", path: "/brand-creator-marketplace" },
      { name: "Creator Rewards", path: "/creator-rewards-platform" },
      { name: "Wholesale Ordering", path: "/wholesale-ordering" },
      { name: "Ad Dashboard", path: "/advertising-dashboard" },
      { name: "Revenue Optimization", path: "/revenue-optimization" },
    ],
    "Media": [
      { name: "Fashion Editorial Hub", path: "/fashion-news-editorial" },
      { name: "News Dashboard", path: "/fashion-news-editorial?tab=dashboard" },
      { name: "Article Analytics", path: "/fashion-news-editorial?tab=analytics" },
      { name: "Writer Studio", path: "/fashion-news-editorial?tab=writer" },
      { name: "Beauty Reviews", path: "/fashion-news-editorial?category=beauty" },
      { name: "Runway Coverage", path: "/fashion-news-editorial?category=runway" },
    ]
  };

  const isActivePath = (path: string) => {
    return location === path;
  };

  return (
    <>
      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white text-black border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/entry" className="flex items-center group space-x-3">
              <div className="relative">
                <h1 className="text-3xl font-bold text-black tracking-[0.3em]" style={{ 
                  fontFamily: '"Bodoni Moda", "Bodoni MT", "Didot", "Times New Roman", serif'
                }}>
                  PERSONA
                </h1>
              </div>
              <Badge className="bg-black text-white font-medium text-xs px-3 py-1 border border-black">
                PREMIUM
              </Badge>
            </Link>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-lg mx-8">
              <form onSubmit={handleSearch} className="w-full">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 h-5 w-5" />
                  <Input
                    type="text"
                    placeholder="Search luxury products, designer brands..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 pr-4 py-3 w-full border border-gray-300 focus:border-black focus:ring-1 focus:ring-black bg-white text-black placeholder-gray-500"
                  />
                </div>
              </form>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-2">
              {isAuthenticated ? (
                <>
                  <Button variant="ghost" size="sm" className="relative text-black hover:bg-transparent">
                    <Bell className="h-5 w-5" />
                    <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-black text-white text-xs flex items-center justify-center">
                      3
                    </Badge>
                  </Button>

                  <Button variant="ghost" size="sm" className="relative text-black hover:bg-transparent" asChild>
                    <Link href="/wishlist">
                      <Heart className="h-5 w-5" />
                      <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-black text-white text-xs flex items-center justify-center">
                        12
                      </Badge>
                    </Link>
                  </Button>

                  <Button variant="ghost" size="sm" className="relative text-black hover:bg-transparent">
                    <ShoppingBag className="h-5 w-5" />
                    <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-black text-white text-xs flex items-center justify-center">
                      2
                    </Badge>
                  </Button>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="flex items-center space-x-2 text-black hover:bg-transparent data-[state=open]:bg-transparent focus:bg-transparent active:bg-transparent">
                        <User className="h-5 w-5" />
                        <span className="hidden lg:inline text-sm">
                          Account
                        </span>
                        <ChevronDown className="h-4 w-4 hidden lg:inline" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuItem asChild>
                        <Link href="/profile" className="flex items-center w-full cursor-pointer hover:bg-transparent focus:bg-transparent data-[highlighted]:bg-transparent">
                          <User className="mr-2 h-4 w-4" />
                          <span>Profile Settings</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/membership" className="flex items-center w-full cursor-pointer hover:bg-transparent focus:bg-transparent data-[highlighted]:bg-transparent">
                          <Crown className="mr-2 h-4 w-4 text-yellow-600" />
                          <span>Exclusive Membership</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        className="cursor-pointer text-red-600 focus:text-red-600 hover:bg-transparent focus:bg-transparent data-[highlighted]:bg-transparent"
                        onClick={() => window.location.href = '/api/logout'}
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Sign Out</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-black bg-white border-2 border-black font-medium hover:bg-transparent"
                    onClick={() => {
                      setAuthActiveTab('signin');
                      setShowAuthModal(true);
                    }}
                  >
                    Sign In
                  </Button>
                  <Button 
                    size="sm" 
                    className="bg-black text-white border border-black hover:bg-black"
                    onClick={() => {
                      setAuthActiveTab('signup');
                      setShowAuthModal(true);
                    }}
                  >
                    Sign Up
                  </Button>
                </div>
              )}

              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden text-black hover:bg-transparent"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Feature Navigation Bar */}
      <div className="bg-gray-50 border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-8 py-3">
            <Link href="/" className="text-sm font-medium text-gray-700 tracking-wide">
              HOME
            </Link>
            
            {/* Luxury Marketplace Button */}
            <Link href="/luxury-marketplace" className="relative">
              <Button 
                size="sm" 
                className="bg-black text-white font-medium text-xs px-4 py-2 tracking-wide uppercase"
              >
                <span className="flex items-center gap-2">
                  THE STORE
                  <Badge className="bg-white text-black text-[10px] px-1.5 py-0.5 ml-1 border border-black">NEW</Badge>
                </span>
              </Button>
            </Link>
            
            {/* Unified Luxury Collections & Designer Categories Dropdown */}
            <UnifiedLuxuryDropdown />
            
            {Object.entries(navigationCategories).map(([category, items]) => (
              <DropdownMenu key={category}>
                <DropdownMenuTrigger className="flex items-center space-x-1 text-sm font-medium text-gray-700 focus:outline-none tracking-wide hover:bg-transparent data-[state=open]:bg-transparent focus:bg-transparent active:bg-transparent">
                  <span>{category.toUpperCase()}</span>
                  <ChevronDown className="h-3 w-3" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-white border border-black/10 shadow-lg">
                  {items.map((item) => (
                    <DropdownMenuItem 
                      key={item.path} 
                      className="cursor-pointer hover:bg-transparent focus:bg-transparent data-[highlighted]:bg-transparent"
                      onClick={() => window.location.href = item.path}
                    >
                      <span className="w-full text-gray-700 font-medium">
                        {item.name}
                      </span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
            

            
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-sm font-medium text-gray-700 focus:outline-none tracking-wide hover:bg-transparent data-[state=open]:bg-transparent focus:bg-transparent active:bg-transparent">
                <span>FASHION EDU</span>
                <ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 bg-white border border-black/10 shadow-lg">
                <DropdownMenuItem 
                  className="cursor-pointer hover:bg-transparent focus:bg-transparent data-[highlighted]:bg-transparent"
                  onClick={() => window.location.href = '/fashion-education'}
                >
                  <span className="w-full text-gray-700 font-medium">
                    Education Hub
                  </span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  className="cursor-pointer hover:bg-transparent focus:bg-transparent data-[highlighted]:bg-transparent"
                  onClick={() => window.location.href = '/fashion-education?category=brand-creation'}
                >
                  <span className="w-full text-gray-700 font-medium">
                    Brand Creation Masterclass
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="cursor-pointer hover:bg-transparent focus:bg-transparent data-[highlighted]:bg-transparent"
                  onClick={() => window.location.href = '/fashion-education?category=design-fundamentals'}
                >
                  <span className="w-full text-gray-700 font-medium">
                    Design & Sketching
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="cursor-pointer hover:bg-transparent focus:bg-transparent data-[highlighted]:bg-transparent"
                  onClick={() => window.location.href = '/fashion-education?category=monetization'}
                >
                  <span className="w-full text-gray-700 font-medium">
                    Brand Monetization
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="cursor-pointer"
                  onClick={() => window.location.href = '/fashion-education?category=modeling'}
                >
                  <span className="w-full text-gray-700 font-medium">
                    Modeling Career
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="cursor-pointer"
                  onClick={() => window.location.href = '/fashion-education?category=marketing'}
                >
                  <span className="w-full text-gray-700 font-medium">
                    Marketing & Hype Creation
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="cursor-pointer"
                  onClick={() => window.location.href = '/fashion-education?category=technical-skills'}
                >
                  <span className="w-full text-gray-700 font-medium">
                    Cutting, Sewing & Production
                  </span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  className="cursor-pointer"
                  onClick={() => window.location.href = '/fashion-education?tab=games'}
                >
                  <span className="w-full text-gray-700 font-medium">
                    Educational Games
                  </span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200">
          <div className="px-4 py-2 space-y-1">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </form>

            <Link href="/">
              <a className="block px-3 py-2 rounded-lg text-gray-700" onClick={() => setIsMenuOpen(false)}>
                Home
              </a>
            </Link>

            {Object.entries(navigationCategories).map(([category, items]) => (
              <div key={category} className="space-y-1">
                <div className="px-3 py-2 text-sm font-semibold text-gray-800 bg-gray-50 rounded-lg">
                  {category}
                </div>
                {items.map((item) => (
                  <Link key={item.path} href={item.path}>
                    <a
                      className={`block px-6 py-2 rounded-lg ${
                        isActivePath(item.path)
                          ? "bg-black text-white"
                          : "text-gray-600"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Authentication Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white max-w-6xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
            <div className="border-b border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-black flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black tracking-tighter text-black">Secure Authentication</h2>
                    <p className="text-sm text-gray-600">Access your LAPERSONA fashion platform account</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowAuthModal(false)}
                  className="text-gray-500 p-2"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="flex">
              {/* Navigation Tabs */}
              <div className="w-64 border-r border-gray-200 bg-gray-50">
                <div className="p-4 space-y-2">
                  <button
                    onClick={() => setAuthActiveTab('signin')}
                    className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                      authActiveTab === 'signin' ? 'bg-black text-white' : 'bg-white text-black'
                    }`}
                  >
                    <LogIn className="w-4 h-4 inline mr-2" />
                    Sign In
                  </button>
                  <button
                    onClick={() => setAuthActiveTab('signup')}
                    className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                      authActiveTab === 'signup' ? 'bg-black text-white' : 'bg-white text-black'
                    }`}
                  >
                    <UserPlus className="w-4 h-4 inline mr-2" />
                    Sign Up
                  </button>
                  <button
                    onClick={() => setAuthActiveTab('social')}
                    className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                      authActiveTab === 'social' ? 'bg-black text-white' : 'bg-white text-black'
                    }`}
                  >
                    <User className="w-4 h-4 inline mr-2" />
                    Social Login
                  </button>
                  <button
                    onClick={() => setAuthActiveTab('security')}
                    className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                      authActiveTab === 'security' ? 'bg-black text-white' : 'bg-white text-black'
                    }`}
                  >
                    <Shield className="w-4 h-4 inline mr-2" />
                    Security Features
                  </button>
                  <button
                    onClick={() => setAuthActiveTab('recovery')}
                    className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                      authActiveTab === 'recovery' ? 'bg-black text-white' : 'bg-white text-black'
                    }`}
                  >
                    <Key className="w-4 h-4 inline mr-2" />
                    Account Recovery
                  </button>
                  <button
                    onClick={() => setAuthActiveTab('crypto')}
                    className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                      authActiveTab === 'crypto' ? 'bg-black text-white' : 'bg-white text-black'
                    }`}
                  >
                    <Wallet className="w-4 h-4 inline mr-2" />
                    Crypto Wallet
                  </button>
                  <button
                    onClick={() => setAuthActiveTab('settings')}
                    className={`w-full text-left px-3 py-2 text-sm border border-gray-300 ${
                      authActiveTab === 'settings' ? 'bg-black text-white' : 'bg-white text-black'
                    }`}
                  >
                    <Settings className="w-4 h-4 inline mr-2" />
                    Account Settings
                  </button>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 p-6">
                {authActiveTab === 'signin' && (
                  <div className="space-y-6">
                    <div className="border border-gray-300 p-6">
                      <h3 className="text-xl font-medium text-black mb-4">Sign In to LAPERSONA</h3>
                      <p className="text-gray-700 mb-6 leading-relaxed">
                        Access your personalized fashion dashboard, saved outfits, and exclusive creator features.
                      </p>
                      
                      <form className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Email Address</label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input 
                              type="email" 
                              className="w-full pl-10 pr-3 py-2 border border-gray-300 text-black bg-white" 
                              placeholder="your@email.com"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Password</label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input 
                              type={showPassword ? "text" : "password"}
                              className="w-full pl-10 pr-10 py-2 border border-gray-300 text-black bg-white" 
                              placeholder="Enter your password"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            >
                              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" className="border border-gray-300" />
                            <span className="text-sm text-black">Remember me</span>
                          </label>
                          <button type="button" className="text-sm text-blue-600 border-b border-blue-600">
                            Forgot password?
                          </button>
                        </div>

                        <Button className="w-full bg-black text-white py-3">
                          <LogIn className="w-4 h-4 mr-2" />
                          Sign In to Account
                        </Button>
                      </form>

                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <p className="text-center text-sm text-gray-600 mb-4">Quick Sign In Options</p>
                        <div className="grid grid-cols-2 gap-3">
                          <Button className="bg-blue-600 text-white">
                            <Facebook className="w-4 h-4 mr-2" />
                            Facebook
                          </Button>
                          <Button className="bg-red-600 text-white">
                            <Chrome className="w-4 h-4 mr-2" />
                            Google
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {authActiveTab === 'signup' && (
                  <div className="space-y-6">
                    <div className="border border-gray-300 p-6">
                      <h3 className="text-xl font-medium text-black mb-4">Create Your LAPERSONA Account</h3>
                      <p className="text-gray-700 mb-6 leading-relaxed">
                        Join the premier fashion platform and unlock exclusive creator tools, AI styling, and personalized recommendations.
                      </p>
                      
                      <form className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">First Name</label>
                            <input 
                              type="text" 
                              className="w-full px-3 py-2 border border-gray-300 text-black bg-white" 
                              placeholder="First name"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Last Name</label>
                            <input 
                              type="text" 
                              className="w-full px-3 py-2 border border-gray-300 text-black bg-white" 
                              placeholder="Last name"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Email Address</label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input 
                              type="email" 
                              className="w-full pl-10 pr-3 py-2 border border-gray-300 text-black bg-white" 
                              placeholder="your@email.com"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Password</label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input 
                              type={showPassword ? "text" : "password"}
                              className="w-full pl-10 pr-10 py-2 border border-gray-300 text-black bg-white" 
                              placeholder="Create a strong password"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            >
                              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Confirm Password</label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input 
                              type={showConfirmPassword ? "text" : "password"}
                              className="w-full pl-10 pr-10 py-2 border border-gray-300 text-black bg-white" 
                              placeholder="Confirm your password"
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            >
                              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Account Type</label>
                          <div className="grid grid-cols-3 gap-3">
                            <label className="flex items-center space-x-2 p-3 border border-gray-300 cursor-pointer">
                              <input type="radio" name="accountType" value="personal" className="border border-gray-300" defaultChecked />
                              <span className="text-sm text-black">Personal</span>
                            </label>
                            <label className="flex items-center space-x-2 p-3 border border-gray-300 cursor-pointer">
                              <input type="radio" name="accountType" value="creator" className="border border-gray-300" />
                              <span className="text-sm text-black">Creator</span>
                            </label>
                            <label className="flex items-center space-x-2 p-3 border border-gray-300 cursor-pointer">
                              <input type="radio" name="accountType" value="brand" className="border border-gray-300" />
                              <span className="text-sm text-black">Brand</span>
                            </label>
                          </div>
                        </div>

                        {/* Enhanced Profile Details */}
                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-4">Profile Details</h4>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Phone Number</label>
                                <div className="relative">
                                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                  <input 
                                    type="tel" 
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 text-black bg-white" 
                                    placeholder="+1 (555) 123-4567"
                                  />
                                </div>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Date of Birth</label>
                                <div className="relative">
                                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                  <input 
                                    type="date" 
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 text-black bg-white"
                                  />
                                </div>
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Location</label>
                              <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input 
                                  type="text" 
                                  className="w-full pl-10 pr-3 py-2 border border-gray-300 text-black bg-white" 
                                  placeholder="City, State/Country"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Fashion Style</label>
                              <div className="grid grid-cols-3 gap-2">
                                <label className="flex items-center space-x-2 p-2 border border-gray-300 cursor-pointer text-xs">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-black">Minimalist</span>
                                </label>
                                <label className="flex items-center space-x-2 p-2 border border-gray-300 cursor-pointer text-xs">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-black">Streetwear</span>
                                </label>
                                <label className="flex items-center space-x-2 p-2 border border-gray-300 cursor-pointer text-xs">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-black">Luxury</span>
                                </label>
                                <label className="flex items-center space-x-2 p-2 border border-gray-300 cursor-pointer text-xs">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-black">Bohemian</span>
                                </label>
                                <label className="flex items-center space-x-2 p-2 border border-gray-300 cursor-pointer text-xs">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-black">Classic</span>
                                </label>
                                <label className="flex items-center space-x-2 p-2 border border-gray-300 cursor-pointer text-xs">
                                  <input type="checkbox" className="border border-gray-300" />
                                  <span className="text-black">Avant-garde</span>
                                </label>
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Social Media Links</label>
                              <div className="space-y-2">
                                <div className="relative">
                                  <Instagram className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                  <input 
                                    type="url" 
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 text-black bg-white" 
                                    placeholder="Instagram profile URL"
                                  />
                                </div>
                                <div className="relative">
                                  <Twitter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                  <input 
                                    type="url" 
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 text-black bg-white" 
                                    placeholder="Twitter/X profile URL"
                                  />
                                </div>
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Bio</label>
                              <textarea 
                                className="w-full px-3 py-2 border border-gray-300 text-black bg-white" 
                                rows={3}
                                placeholder="Tell us about your fashion journey and interests..."
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Fashion Budget Range</label>
                              <div className="grid grid-cols-4 gap-2">
                                <label className="flex items-center space-x-2 p-2 border border-gray-300 cursor-pointer text-xs">
                                  <input type="radio" name="budgetRange" className="border border-gray-300" />
                                  <span className="text-black">Under $100</span>
                                </label>
                                <label className="flex items-center space-x-2 p-2 border border-gray-300 cursor-pointer text-xs">
                                  <input type="radio" name="budgetRange" className="border border-gray-300" />
                                  <span className="text-black">$100-$500</span>
                                </label>
                                <label className="flex items-center space-x-2 p-2 border border-gray-300 cursor-pointer text-xs">
                                  <input type="radio" name="budgetRange" className="border border-gray-300" />
                                  <span className="text-black">$500-$2K</span>
                                </label>
                                <label className="flex items-center space-x-2 p-2 border border-gray-300 cursor-pointer text-xs">
                                  <input type="radio" name="budgetRange" className="border border-gray-300" />
                                  <span className="text-black">$2K+</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Account Benefits</h4>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-black">AI-powered personal styling assistant</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-black">Celebrity outfit scanner and matching</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-black">Personalized fashion recommendations</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-black">Creator monetization tools</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" className="border border-gray-300" />
                            <span className="text-sm text-black">I agree to the Terms of Service and Privacy Policy</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" className="border border-gray-300" />
                            <span className="text-sm text-black">Subscribe to fashion updates and trend alerts</span>
                          </label>
                        </div>

                        <Button className="w-full bg-black text-white py-3">
                          <UserPlus className="w-4 h-4 mr-2" />
                          Create Account
                        </Button>
                      </form>
                    </div>
                  </div>
                )}

                {authActiveTab === 'social' && (
                  <div className="space-y-6">
                    <div className="border border-gray-300 p-6">
                      <h3 className="text-xl font-medium text-black mb-4">Social Login Options</h3>
                      <p className="text-gray-700 mb-6 leading-relaxed">
                        Connect with your existing social accounts for quick and secure access to LAPERSONA.
                      </p>
                      
                      <div className="space-y-4">
                        <Button className="w-full bg-blue-600 text-white py-3 justify-start">
                          <Facebook className="w-5 h-5 mr-3" />
                          Continue with Facebook
                        </Button>
                        <Button className="w-full bg-red-600 text-white py-3 justify-start">
                          <Chrome className="w-5 h-5 mr-3" />
                          Continue with Google
                        </Button>
                        <Button className="w-full bg-gray-800 text-white py-3 justify-start">
                          <Apple className="w-5 h-5 mr-3" />
                          Continue with Apple
                        </Button>
                        <Button className="w-full bg-gray-900 text-white py-3 justify-start">
                          <Github className="w-5 h-5 mr-3" />
                          Continue with GitHub
                        </Button>
                        <Button className="w-full bg-sky-500 text-white py-3 justify-start">
                          <Twitter className="w-5 h-5 mr-3" />
                          Continue with Twitter
                        </Button>
                        <Button className="w-full bg-pink-600 text-white py-3 justify-start">
                          <Instagram className="w-5 h-5 mr-3" />
                          Continue with Instagram
                        </Button>
                      </div>

                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <h4 className="font-medium text-black mb-3">Why Choose Social Login?</h4>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm text-black">Faster account setup and login</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm text-black">No need to remember passwords</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm text-black">Enhanced security with OAuth</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm text-black">Connect with fashion friends</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {authActiveTab === 'security' && (
                  <div className="space-y-6">
                    <div className="border border-gray-300 p-6">
                      <h3 className="text-xl font-medium text-black mb-4">Advanced Security Features</h3>
                      <p className="text-gray-700 mb-6 leading-relaxed">
                        LAPERSONA employs industry-leading security measures to protect your account and personal information.
                      </p>
                      
                      <div className="space-y-6">
                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Two-Factor Authentication (2FA)</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div className="flex items-center space-x-3">
                                <Smartphone className="w-5 h-5 text-blue-600" />
                                <div>
                                  <h5 className="font-medium text-black">SMS Authentication</h5>
                                  <p className="text-sm text-gray-600">Receive codes via text message</p>
                                </div>
                              </div>
                              <Button className="bg-blue-600 text-white px-4 py-2 text-sm">
                                Enable SMS
                              </Button>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div className="flex items-center space-x-3">
                                <Key className="w-5 h-5 text-green-600" />
                                <div>
                                  <h5 className="font-medium text-black">Authenticator App</h5>
                                  <p className="text-sm text-gray-600">Use Google Authenticator or similar</p>
                                </div>
                              </div>
                              <Button className="bg-green-600 text-white px-4 py-2 text-sm">
                                Setup App
                              </Button>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Security Monitoring</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <span className="text-black">Login notifications</span>
                              <span className="text-green-600 font-medium">Enabled</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <span className="text-black">Suspicious activity alerts</span>
                              <span className="text-green-600 font-medium">Enabled</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <span className="text-black">Device management</span>
                              <span className="text-green-600 font-medium">Active</span>
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Data Protection</h4>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-black">256-bit SSL encryption</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-black">GDPR compliant data handling</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-black">Regular security audits</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-black">Zero-knowledge architecture</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {authActiveTab === 'recovery' && (
                  <div className="space-y-6">
                    <div className="border border-gray-300 p-6">
                      <h3 className="text-xl font-medium text-black mb-4">Account Recovery Options</h3>
                      <p className="text-gray-700 mb-6 leading-relaxed">
                        Multiple recovery methods ensure you never lose access to your LAPERSONA account and fashion data.
                      </p>
                      
                      <div className="space-y-6">
                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Password Recovery</h4>
                          <form className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Enter your email address</label>
                              <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input 
                                  type="email" 
                                  className="w-full pl-10 pr-3 py-2 border border-gray-300 text-black bg-white" 
                                  placeholder="your@email.com"
                                />
                              </div>
                            </div>
                            <Button className="bg-blue-600 text-white px-6 py-2">
                              Send Recovery Email
                            </Button>
                          </form>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Security Questions</h4>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-sm text-black mb-1">What was your first fashion brand purchase?</label>
                              <input type="text" className="w-full px-3 py-2 border border-gray-300 text-black bg-white" placeholder="Enter your answer" />
                            </div>
                            <div>
                              <label className="block text-sm text-black mb-1">What's your favorite fashion designer?</label>
                              <input type="text" className="w-full px-3 py-2 border border-gray-300 text-black bg-white" placeholder="Enter your answer" />
                            </div>
                            <Button className="bg-green-600 text-white px-6 py-2">
                              Verify Answers
                            </Button>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Backup Codes</h4>
                          <p className="text-sm text-gray-600 mb-3">
                            Use these one-time backup codes if you lose access to your 2FA device.
                          </p>
                          <div className="grid grid-cols-2 gap-2 font-mono text-sm bg-gray-50 p-4 border border-gray-200">
                            <span className="text-black">1A2B-3C4D-5E6F</span>
                            <span className="text-black">7G8H-9I0J-1K2L</span>
                            <span className="text-black">3M4N-5O6P-7Q8R</span>
                            <span className="text-black">9S0T-1U2V-3W4X</span>
                          </div>
                          <Button className="bg-gray-600 text-white px-6 py-2 mt-3">
                            Generate New Codes
                          </Button>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Account Recovery Tips</h4>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <AlertCircle className="w-4 h-4 text-orange-600" />
                              <span className="text-sm text-black">Keep your recovery email updated</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <AlertCircle className="w-4 h-4 text-orange-600" />
                              <span className="text-sm text-black">Store backup codes securely</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <AlertCircle className="w-4 h-4 text-orange-600" />
                              <span className="text-sm text-black">Enable multiple 2FA methods</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {authActiveTab === 'crypto' && (
                  <div className="space-y-6">
                    <div className="border border-gray-300 p-6">
                      <h3 className="text-xl font-medium text-black mb-4">Crypto Wallet Integration</h3>
                      <p className="text-gray-700 mb-6 leading-relaxed">
                        Connect your crypto wallets to enable seamless NFT transactions, token rewards, and decentralized fashion commerce on LAPERSONA.
                      </p>
                      
                      <div className="space-y-6">
                        {/* Enhanced Wallet Connection Section */}
                        <div className="border border-gray-200 p-8 bg-gradient-to-br from-gray-50 to-white">
                          <div className="flex items-center justify-between mb-6">
                            <div>
                              <h4 className="font-bold text-black text-xl mb-2">Connect Your Crypto Wallets</h4>
                              <p className="text-gray-600 text-sm">Secure connection to manage your fashion NFTs, tokens, and payments</p>
                            </div>
                            <div className="flex items-center space-x-2 text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-200">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                              </svg>
                              <span className="text-xs font-medium">SSL Secured</span>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
                            {/* MetaMask - Enhanced */}
                            <Button className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white py-5 px-6 justify-between shadow-xl border-0 group transition-all duration-300">
                              <div className="flex items-center">
                                <div className="w-12 h-12 bg-white rounded-xl mr-4 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                  <svg className="w-7 h-7" viewBox="0 0 35 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M32.9582 1L19.0619 10.2923L21.7606 4.58033L32.9582 1Z" fill="#E2761B" stroke="#E2761B" strokeWidth="0.25"/>
                                    <path d="M2.66296 1L16.4973 10.3693L13.9181 4.58033L2.66296 1Z" fill="#E4361B" stroke="#E4361B" strokeWidth="0.25"/>
                                    <path d="M28.2359 23.522L24.8346 28.8491L32.3446 30.6483L34.2558 23.6865L28.2359 23.522Z" fill="#E4361B" stroke="#E4361B" strokeWidth="0.25"/>
                                    <path d="M1.27542 23.6865L3.17855 30.6483L10.6469 28.8491L5.27695 23.522L1.27542 23.6865Z" fill="#E4361B" stroke="#E4361B" strokeWidth="0.25"/>
                                    <path d="M10.3417 14.3365L8.10741 17.7005L15.5574 18L15.2272 10.0433L10.3417 14.3365Z" fill="#E4361B" stroke="#E4361B" strokeWidth="0.25"/>
                                    <path d="M25.2781 14.3365L20.3169 9.96646L20.039 18L27.5124 17.7005L25.2781 14.3365Z" fill="#E4361B" stroke="#E4361B" strokeWidth="0.25"/>
                                    <path d="M10.6469 28.8491L14.9234 26.7283L11.2048 23.7653L10.6469 28.8491Z" fill="#E4361B" stroke="#E4361B" strokeWidth="0.25"/>
                                    <path d="M20.6964 26.7283L24.8346 28.8491L24.415 23.7653L20.6964 26.7283Z" fill="#E4361B" stroke="#E4361B" strokeWidth="0.25"/>
                                    <path d="M24.8346 28.8491L20.6964 26.7283L21.0554 29.6993L21.0317 30.5703L24.8346 28.8491Z" fill="#D0CBB7" stroke="#D0CBB7" strokeWidth="0.25"/>
                                    <path d="M10.6469 28.8491L14.5489 30.5703L14.5374 29.6993L14.9234 26.7283L10.6469 28.8491Z" fill="#D0CBB7" stroke="#D0CBB7" strokeWidth="0.25"/>
                                    <path d="M14.674 21.6283L11.3317 20.4663L13.8007 19.2793L14.674 21.6283Z" fill="#233447" stroke="#233447" strokeWidth="0.25"/>
                                    <path d="M20.9461 21.6283L21.8194 19.2793L24.2884 20.4663L20.9461 21.6283Z" fill="#233447" stroke="#233447" strokeWidth="0.25"/>
                                    <path d="M10.6469 28.8491L1.1393 23.943L5.27695 23.522L10.6469 28.8491Z" fill="#CD6116" stroke="#CD6116" strokeWidth="0.25"/>
                                    <path d="M24.8346 28.8491L28.2359 23.522L30.3422 23.943L24.8346 28.8491Z" fill="#CD6116" stroke="#CD6116" strokeWidth="0.25"/>
                                    <path d="M27.5124 17.7005L20.039 18L20.9461 21.6283L21.8194 19.2793L24.2884 20.4663L27.5124 17.7005Z" fill="#E4751F" stroke="#E4751F" strokeWidth="0.25"/>
                                    <path d="M11.3317 20.4663L13.8007 19.2793L14.674 21.6283L15.5574 18L8.10741 17.7005L11.3317 20.4663Z" fill="#E4751F" stroke="#E4751F" strokeWidth="0.25"/>
                                    <path d="M8.10741 17.7005L11.2048 23.7653L11.3317 20.4663L8.10741 17.7005Z" fill="#F6851B" stroke="#F6851B" strokeWidth="0.25"/>
                                    <path d="M24.2884 20.4663L24.415 23.7653L27.5124 17.7005L24.2884 20.4663Z" fill="#F6851B" stroke="#F6851B" strokeWidth="0.25"/>
                                    <path d="M15.5574 18L14.674 21.6283L15.2272 26.3473L15.372 20.2993L15.5574 18Z" fill="#F6851B" stroke="#F6851B" strokeWidth="0.25"/>
                                    <path d="M20.039 18L20.2171 20.2683L20.3071 26.3473L20.9461 21.6283L20.039 18Z" fill="#F6851B" stroke="#F6851B" strokeWidth="0.25"/>
                                  </svg>
                                </div>
                                <div className="text-left">
                                  <div className="font-bold text-xl">MetaMask</div>
                                  <div className="text-sm opacity-90 flex items-center">
                                    <span className="mr-2">Most popular • 100M+ users</span>
                                    <span className="bg-orange-300 text-orange-800 px-2 py-0.5 rounded-full text-xs font-medium">Recommended</span>
                                  </div>
                                </div>
                              </div>
                              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                              </svg>
                            </Button>

                            {/* Coinbase Wallet - Enhanced */}
                            <Button className="w-full text-white py-5 px-6 justify-between shadow-xl border-0 group transition-all duration-300" style={{background: 'linear-gradient(135deg, #0052FF 0%, #0099FF 100%)'}}>
                              <div className="flex items-center">
                                <div className="w-12 h-12 bg-white rounded-xl mr-4 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                  <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="16" cy="16" r="16" fill="#0052FF"/>
                                    <path d="M10.6667 16C10.6667 13.0545 13.0545 10.6667 16 10.6667C18.9455 10.6667 21.3333 13.0545 21.3333 16C21.3333 18.9455 18.9455 21.3333 16 21.3333C13.0545 21.3333 10.6667 18.9455 10.6667 16Z" fill="white"/>
                                  </svg>
                                </div>
                                <div className="text-left">
                                  <div className="font-bold text-xl">Coinbase Wallet</div>
                                  <div className="text-sm opacity-90 flex items-center">
                                    <span className="mr-2">Beginner friendly • Web3 made easy</span>
                                    <span className="bg-blue-300 text-blue-800 px-2 py-0.5 rounded-full text-xs font-medium">Easy</span>
                                  </div>
                                </div>
                              </div>
                              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                              </svg>
                            </Button>

                            {/* WalletConnect - Enhanced */}
                            <Button className="w-full text-white py-5 px-6 justify-between shadow-xl border-0 group transition-all duration-300" style={{backgroundColor: '#3B99FC'}}>
                              <div className="flex items-center">
                                <div className="w-12 h-12 bg-white rounded-xl mr-4 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                  <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="32" height="32" rx="6" fill="#3B99FC"/>
                                    <path d="M9 13c3.5-3.4 9.2-3.4 12.7 0l.4.3c.3.2.3.5-.1.6l-1.5 1.4c-.2.2-.4.2-.6 0l-.6-.5c-2.4-2.3-6.3-2.3-8.7 0l-.6.5c-.2.2-.4.2-.6 0L7.7 14c-.3-.3-.3-.6 0-.6l.8-.4ZM25 15l1.2 1.2c.3.3.3.6 0 .9L21 22.6c-.3.3-.8.3-1 0-.1 0-.1-.1-.2-.2l-3.7-3.4c-.1-.1-.2-.1-.2-.1l-3.7 3.4c-.3.3-.8.3-1 0-.1 0-.1-.1-.2-.2L6.3 17.1c-.3-.3-.3-.6 0-.9L7.5 15c.3-.3.8-.3 1 0l.1.1l3.7 3.4c.1.1.2.1.2.1l3.7-3.4c.3-.3.8-.3 1-0l.1.1l3.7 3.4c.1.1.2.1.2.1l3.7-3.4c.3-.3.8-.3 1 0l.1.1Z" fill="white"/>
                                  </svg>
                                </div>
                                <div className="text-left">
                                  <div className="font-bold text-xl">WalletConnect</div>
                                  <div className="text-sm opacity-90 flex items-center">
                                    <span className="mr-2">Mobile wallets • QR scan</span>
                                    <span className="bg-blue-300 text-blue-800 px-2 py-0.5 rounded-full text-xs font-medium">Mobile</span>
                                  </div>
                                </div>
                              </div>
                              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                              </svg>
                            </Button>

                            {/* Trust Wallet - Enhanced */}
                            <Button className="w-full text-white py-5 px-6 justify-between shadow-xl border-0 group transition-all duration-300" style={{background: 'linear-gradient(135deg, #0500FF 0%, #0099FF 100%)'}}>
                              <div className="flex items-center">
                                <div className="w-12 h-12 bg-white rounded-xl mr-4 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                  <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <defs>
                                      <linearGradient id="trust-grad-main" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor="#0500FF"/>
                                        <stop offset="100%" stopColor="#0099FF"/>
                                      </linearGradient>
                                    </defs>
                                    <rect width="32" height="32" rx="6" fill="url(#trust-grad-main)"/>
                                    <path d="M16 6L8 11v6c0 5.2 3.6 10 8 11 4.4-1 8-5.8 8-11v-6L16 6Z" fill="white"/>
                                    <path d="M16 9l-5 3v3.7c0 3.4 2.3 6.6 5 7.3 2.7-.7 5-3.9 5-7.3V12l-5-3Z" fill="url(#trust-grad-main)"/>
                                  </svg>
                                </div>
                                <div className="text-left">
                                  <div className="font-bold text-xl">Trust Wallet</div>
                                  <div className="text-sm opacity-90 flex items-center">
                                    <span className="mr-2">Binance official • Multi-chain</span>
                                    <span className="bg-purple-300 text-purple-800 px-2 py-0.5 rounded-full text-xs font-medium">Secure</span>
                                  </div>
                                </div>
                              </div>
                              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                              </svg>
                            </Button>
                          </div>

                          {/* Additional Wallet Options */}
                          <div className="border-t border-gray-200 pt-6">
                            <div className="flex items-center justify-between mb-4">
                              <h5 className="font-semibold text-black">More Wallet Options</h5>
                              <Button className="text-blue-600 bg-blue-50 px-4 py-2 text-sm border border-blue-200">
                                View All Wallets
                              </Button>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                              {/* Additional wallet previews */}
                              <div className="flex items-center space-x-2 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                                  <span className="text-white text-xs font-bold">R</span>
                                </div>
                                <span className="text-sm font-medium text-black">Rainbow</span>
                              </div>
                              <div className="flex items-center space-x-2 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                                <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                                  <span className="text-white text-xs font-bold">P</span>
                                </div>
                                <span className="text-sm font-medium text-black">Phantom</span>
                              </div>
                              <div className="flex items-center space-x-2 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                                <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                                  <span className="text-white text-xs font-bold">L</span>
                                </div>
                                <span className="text-sm font-medium text-black">Ledger Live</span>
                              </div>
                              <div className="flex items-center space-x-2 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                                  <span className="text-white text-xs font-bold">+</span>
                                </div>
                                <span className="text-sm font-medium text-black">50+ More</span>
                              </div>
                            </div>
                          </div>

                          {/* Connection Benefits */}
                          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <h6 className="font-semibold text-black mb-2 flex items-center">
                              <svg className="w-5 h-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                              </svg>
                              Why Connect Your Wallet?
                            </h6>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                              <div className="flex items-start space-x-2">
                                <svg className="w-4 h-4 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                <span className="text-black">Earn FASHION tokens for content creation</span>
                              </div>
                              <div className="flex items-start space-x-2">
                                <svg className="w-4 h-4 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                <span className="text-black">Buy & sell exclusive fashion NFTs</span>
                              </div>
                              <div className="flex items-start space-x-2">
                                <svg className="w-4 h-4 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                <span className="text-black">Access premium features & creator tools</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Connected Wallets */}
                        <div className="border border-gray-200 p-6">
                          <h4 className="font-medium text-black mb-4">Connected Wallets</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm border border-gray-200">
                                  <svg className="w-8 h-8" viewBox="0 0 35 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M32.9582 1L19.0619 10.2923L21.7606 4.58033L32.9582 1Z" fill="#E2761B" stroke="#E2761B" strokeWidth="0.25"/>
                                    <path d="M2.66296 1L16.4973 10.3693L13.9181 4.58033L2.66296 1Z" fill="#E4361B" stroke="#E4361B" strokeWidth="0.25"/>
                                    <path d="M28.2359 23.522L24.8346 28.8491L32.3446 30.6483L34.2558 23.6865L28.2359 23.522Z" fill="#E4361B" stroke="#E4361B" strokeWidth="0.25"/>
                                    <path d="M1.27542 23.6865L3.17855 30.6483L10.6469 28.8491L5.27695 23.522L1.27542 23.6865Z" fill="#E4361B" stroke="#E4361B" strokeWidth="0.25"/>
                                    <path d="M10.3417 14.3365L8.10741 17.7005L15.5574 18L15.2272 10.0433L10.3417 14.3365Z" fill="#E4361B" stroke="#E4361B" strokeWidth="0.25"/>
                                    <path d="M25.2781 14.3365L20.3169 9.96646L20.039 18L27.5124 17.7005L25.2781 14.3365Z" fill="#E4361B" stroke="#E4361B" strokeWidth="0.25"/>
                                    <path d="M10.6469 28.8491L14.9234 26.7283L11.2048 23.7653L10.6469 28.8491Z" fill="#E4361B" stroke="#E4361B" strokeWidth="0.25"/>
                                    <path d="M20.6964 26.7283L24.8346 28.8491L24.415 23.7653L20.6964 26.7283Z" fill="#E4361B" stroke="#E4361B" strokeWidth="0.25"/>
                                    <path d="M24.8346 28.8491L20.6964 26.7283L21.0554 29.6993L21.0317 30.5703L24.8346 28.8491Z" fill="#D0CBB7" stroke="#D0CBB7" strokeWidth="0.25"/>
                                    <path d="M10.6469 28.8491L14.5489 30.5703L14.5374 29.6993L14.9234 26.7283L10.6469 28.8491Z" fill="#D0CBB7" stroke="#D0CBB7" strokeWidth="0.25"/>
                                    <path d="M14.674 21.6283L11.3317 20.4663L13.8007 19.2793L14.674 21.6283Z" fill="#233447" stroke="#233447" strokeWidth="0.25"/>
                                    <path d="M20.9461 21.6283L21.8194 19.2793L24.2884 20.4663L20.9461 21.6283Z" fill="#233447" stroke="#233447" strokeWidth="0.25"/>
                                    <path d="M10.6469 28.8491L1.1393 23.943L5.27695 23.522L10.6469 28.8491Z" fill="#CD6116" stroke="#CD6116" strokeWidth="0.25"/>
                                    <path d="M24.8346 28.8491L28.2359 23.522L30.3422 23.943L24.8346 28.8491Z" fill="#CD6116" stroke="#CD6116" strokeWidth="0.25"/>
                                    <path d="M27.5124 17.7005L20.039 18L20.9461 21.6283L21.8194 19.2793L24.2884 20.4663L27.5124 17.7005Z" fill="#E4751F" stroke="#E4751F" strokeWidth="0.25"/>
                                    <path d="M11.3317 20.4663L13.8007 19.2793L14.674 21.6283L15.5574 18L8.10741 17.7005L11.3317 20.4663Z" fill="#E4751F" stroke="#E4751F" strokeWidth="0.25"/>
                                    <path d="M8.10741 17.7005L11.2048 23.7653L11.3317 20.4663L8.10741 17.7005Z" fill="#F6851B" stroke="#F6851B" strokeWidth="0.25"/>
                                    <path d="M24.2884 20.4663L24.415 23.7653L27.5124 17.7005L24.2884 20.4663Z" fill="#F6851B" stroke="#F6851B" strokeWidth="0.25"/>
                                    <path d="M15.5574 18L14.674 21.6283L15.2272 26.3473L15.372 20.2993L15.5574 18Z" fill="#F6851B" stroke="#F6851B" strokeWidth="0.25"/>
                                    <path d="M20.039 18L20.2171 20.2683L20.3071 26.3473L20.9461 21.6283L20.039 18Z" fill="#F6851B" stroke="#F6851B" strokeWidth="0.25"/>
                                  </svg>
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">MetaMask Wallet</h5>
                                  <p className="text-sm text-gray-600">0x1234...89ab</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-green-600 font-medium text-sm">Connected</div>
                                <div className="text-xs text-gray-500">Primary wallet</div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm border border-gray-200">
                                  <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="16" cy="16" r="16" fill="#0052FF"/>
                                    <path d="M10.6667 16C10.6667 13.0545 13.0545 10.6667 16 10.6667C18.9455 10.6667 21.3333 13.0545 21.3333 16C21.3333 18.9455 18.9455 21.3333 16 21.3333C13.0545 21.3333 10.6667 18.9455 10.6667 16Z" fill="white"/>
                                  </svg>
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Coinbase Wallet</h5>
                                  <p className="text-sm text-gray-600">Not connected</p>
                                </div>
                              </div>
                              <Button className="text-white px-4 py-2 text-sm" style={{backgroundColor: '#0052FF'}}>
                                Connect
                              </Button>
                            </div>
                          </div>
                        </div>

                        {/* Crypto Features */}
                        <div className="border border-gray-200 p-6">
                          <h4 className="font-medium text-black mb-4">Crypto Features</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                              <div className="flex items-center space-x-3 p-3 bg-purple-50 border border-purple-200">
                                <div className="w-8 h-8 bg-purple-600 rounded flex items-center justify-center">
                                  <FileText className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Fashion NFTs</h5>
                                  <p className="text-xs text-gray-600">Create and trade fashion NFTs</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-yellow-50 border border-yellow-200">
                                <div className="w-8 h-8 bg-yellow-600 rounded flex items-center justify-center">
                                  <Coins className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Token Rewards</h5>
                                  <p className="text-xs text-gray-600">Earn FASHION tokens</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-green-50 border border-green-200">
                                <div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center">
                                  <Star className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Creator Coins</h5>
                                  <p className="text-xs text-gray-600">Launch your creator token</p>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-4">
                              <div className="flex items-center space-x-3 p-3 bg-blue-50 border border-blue-200">
                                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                                  <ShoppingBag className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Crypto Payments</h5>
                                  <p className="text-xs text-gray-600">Pay with crypto</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-pink-50 border border-pink-200">
                                <div className="w-8 h-8 bg-pink-600 rounded flex items-center justify-center">
                                  <Heart className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Charity Donations</h5>
                                  <p className="text-xs text-gray-600">Donate to fashion causes</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3 p-3 bg-teal-50 border border-teal-200">
                                <div className="w-8 h-8 bg-teal-600 rounded flex items-center justify-center">
                                  <Globe className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">DeFi Fashion</h5>
                                  <p className="text-xs text-gray-600">Decentralized fashion finance</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Wallet Balance */}
                        <div className="border border-gray-200 p-6">
                          <h4 className="font-medium text-black mb-4">Wallet Balance & Assets</h4>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200">
                              <div className="text-2xl font-light text-black mb-2">0.00</div>
                              <div className="text-sm text-gray-600">ETH</div>
                              <div className="text-xs text-gray-500">≈ $0.00 USD</div>
                            </div>
                            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
                              <div className="text-2xl font-light text-black mb-2">0</div>
                              <div className="text-sm text-gray-600">FASHION Tokens</div>
                              <div className="text-xs text-gray-500">≈ $0.00 USD</div>
                            </div>
                            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
                              <div className="text-2xl font-light text-black mb-2">0</div>
                              <div className="text-sm text-gray-600">Fashion NFTs</div>
                              <div className="text-xs text-gray-500">Collection items</div>
                            </div>
                          </div>
                        </div>

                        {/* Security Settings */}
                        <div className="border border-gray-200 p-6">
                          <h4 className="font-medium text-black mb-4">Crypto Security Settings</h4>
                          <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <h5 className="font-medium text-black">Transaction Confirmations</h5>
                                <p className="text-sm text-gray-600">Require confirmation for transactions above $100</p>
                              </div>
                              <Button className="bg-green-600 text-white px-4 py-2 text-sm">
                                Enabled
                              </Button>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <h5 className="font-medium text-black">Auto-Sign Limits</h5>
                                <p className="text-sm text-gray-600">Automatic signing for small transactions</p>
                              </div>
                              <Button className="bg-blue-600 text-white px-4 py-2 text-sm">
                                Configure
                              </Button>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200">
                              <div>
                                <h5 className="font-medium text-black">Wallet Notifications</h5>
                                <p className="text-sm text-gray-600">Get notified of wallet activity</p>
                              </div>
                              <Button className="bg-green-600 text-white px-4 py-2 text-sm">
                                Enabled
                              </Button>
                            </div>
                          </div>
                        </div>

                        {/* Getting Started */}
                        <div className="border border-blue-200 p-6 bg-blue-50">
                          <h4 className="font-medium text-black mb-4">Getting Started with Crypto</h4>
                          <div className="space-y-3">
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-blue-600" />
                              <span className="text-sm text-black">Install a crypto wallet (MetaMask recommended)</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-blue-600" />
                              <span className="text-sm text-black">Purchase some ETH for transaction fees</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-blue-600" />
                              <span className="text-sm text-black">Connect your wallet to LAPERSONA</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-blue-600" />
                              <span className="text-sm text-black">Start earning FASHION tokens by creating content</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-blue-600" />
                              <span className="text-sm text-black">Explore NFT fashion collections and marketplace</span>
                            </div>
                          </div>
                          <div className="mt-4 flex space-x-3">
                            <Button className="bg-blue-600 text-white px-6 py-2">
                              <LinkIcon className="w-4 h-4 mr-2" />
                              Learn More
                            </Button>
                            <Button className="bg-white text-black border border-gray-300 px-6 py-2">
                              <FileText className="w-4 h-4 mr-2" />
                              Crypto Guide
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {authActiveTab === 'settings' && (
                  <div className="space-y-6">
                    <div className="border border-gray-300 p-6">
                      <h3 className="text-xl font-medium text-black mb-4">Account Settings & Preferences</h3>
                      <p className="text-gray-700 mb-6 leading-relaxed">
                        Customize your LAPERSONA experience with personalized settings and privacy controls.
                      </p>
                      
                      <div className="space-y-6">
                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Personal Information</h4>
                          <form className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Display Name</label>
                                <input 
                                  type="text" 
                                  className="w-full px-3 py-2 border border-gray-300 text-black bg-white" 
                                  placeholder="Your display name"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Fashion Style</label>
                                <select className="w-full px-3 py-2 border border-gray-300 text-black bg-white">
                                  <option>Casual</option>
                                  <option>Business</option>
                                  <option>Streetwear</option>
                                  <option>Luxury</option>
                                  <option>Bohemian</option>
                                  <option>Minimalist</option>
                                </select>
                              </div>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-2">Bio</label>
                              <textarea 
                                rows={3} 
                                className="w-full px-3 py-2 border border-gray-300 text-black bg-white" 
                                placeholder="Tell us about your fashion journey..."
                              ></textarea>
                            </div>
                          </form>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Privacy Settings</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-black">Profile visibility</span>
                              <select className="px-3 py-1 border border-gray-300 text-black bg-white text-sm">
                                <option>Public</option>
                                <option>Friends Only</option>
                                <option>Private</option>
                              </select>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-black">Show outfit history</span>
                              <input type="checkbox" className="border border-gray-300" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-black">Allow outfit recommendations</span>
                              <input type="checkbox" className="border border-gray-300" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-black">Share analytics data</span>
                              <input type="checkbox" className="border border-gray-300" />
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">Notification Preferences</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-black">New outfit alerts</span>
                              <input type="checkbox" className="border border-gray-300" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-black">Trend notifications</span>
                              <input type="checkbox" className="border border-gray-300" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-black">Creator updates</span>
                              <input type="checkbox" className="border border-gray-300" />
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-black">Marketing emails</span>
                              <input type="checkbox" className="border border-gray-300" />
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 p-4">
                          <h4 className="font-medium text-black mb-3">AI Preferences</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-black">Personalized recommendations</span>
                              <input type="checkbox" className="border border-gray-300" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-black">Style analysis</span>
                              <input type="checkbox" className="border border-gray-300" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-black">Trend predictions</span>
                              <input type="checkbox" className="border border-gray-300" defaultChecked />
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-3">
                          <Button className="bg-black text-white px-6 py-3">
                            Save Settings
                          </Button>
                          <Button className="bg-white text-black border border-gray-300 px-6 py-3">
                            Reset to Defaults
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}