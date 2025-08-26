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
      { name: "Fashion News", path: "/fashion-news" },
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
                        {/* Minimalistic Wallet Connection */}
                        <div className="border border-gray-200 p-6 bg-white">
                          <h4 className="font-medium text-black mb-4">Connect Wallet</h4>
                          
                          <div className="space-y-3">
                            {/* MetaMask - Minimalistic */}
                            <Button className="w-full bg-white border border-gray-200 text-black py-4 px-4 justify-start hover:bg-gray-50 transition-colors">
                              <div className="flex items-center">
                                <div className="w-8 h-8 mr-3 flex items-center justify-center">
                                  <svg className="w-8 h-8" viewBox="0 0 256 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M250.066 0L140.219 81.279L160.716 37.532L250.066 0Z" fill="#E2761B"/>
                                    <path d="M5.934 0L115.781 81.279L95.284 37.532L5.934 0Z" fill="#E4361B"/>
                                    <path d="M202.863 174.331L177.085 215.825L245.949 233.435L264.074 176.331L202.863 174.331Z" fill="#E4361B"/>
                                    <path d="M-8.074 176.331L10.051 233.435L78.915 215.825L53.137 174.331L-8.074 176.331Z" fill="#E4361B"/>
                                    <path d="M76.784 103.365L59.548 128.5L127.506 131.832L124.965 57.497L76.784 103.365Z" fill="#E4361B"/>
                                    <path d="M179.216 103.365L204.035 57.497L201.494 131.832L196.452 128.5L179.216 103.365Z" fill="#E4361B"/>
                                    <path d="M78.915 215.825L111.596 200.176L83.306 176.831L78.915 215.825Z" fill="#E4361B"/>
                                    <path d="M144.404 200.176L177.085 215.825L172.694 176.831L144.404 200.176Z" fill="#E4361B"/>
                                    <path d="M177.085 215.825L144.404 200.176L146.945 221.176L146.652 232.835L177.085 215.825Z" fill="#D7C1B3"/>
                                    <path d="M78.915 215.825L109.348 232.835L109.055 221.176L111.596 200.176L78.915 215.825Z" fill="#D7C1B3"/>
                                    <path d="M109.794 164.497L82.712 157.164L102.209 148.33L109.794 164.497Z" fill="#233447"/>
                                    <path d="M146.206 164.497L153.791 148.33L173.288 157.164L146.206 164.497Z" fill="#233447"/>
                                    <path d="M78.915 215.825L83.598 174.331L53.137 175.331L78.915 215.825Z" fill="#CD6116"/>
                                    <path d="M172.402 174.331L177.085 215.825L202.863 175.331L172.402 174.331Z" fill="#CD6116"/>
                                    <path d="M196.452 128.5L201.494 131.832L146.206 164.497L153.791 148.33L173.288 157.164L196.452 128.5Z" fill="#E4751F"/>
                                    <path d="M82.712 157.164L102.209 148.33L109.794 164.497L127.506 131.832L59.548 128.5L82.712 157.164Z" fill="#E4751F"/>
                                    <path d="M59.548 128.5L83.306 176.831L82.712 157.164L59.548 128.5Z" fill="#F6851B"/>
                                    <path d="M173.288 157.164L172.694 176.831L196.452 128.5L173.288 157.164Z" fill="#F6851B"/>
                                    <path d="M127.506 131.832L109.794 164.497L111.888 199.676L112.473 156.664L127.506 131.832Z" fill="#F6851B"/>
                                    <path d="M201.494 131.832L143.527 156.664L144.112 199.676L146.206 164.497L201.494 131.832Z" fill="#F6851B"/>
                                  </svg>
                                </div>
                                <div>
                                  <div className="font-medium text-black">MetaMask</div>
                                  <div className="text-sm text-gray-600">Most popular wallet</div>
                                </div>
                              </div>
                            </Button>

                            {/* Coinbase Wallet - Detailed */}
                            <Button className="w-full bg-white border border-gray-200 text-black py-4 px-4 justify-start hover:bg-gray-50 transition-colors">
                              <div className="flex items-center">
                                <div className="w-8 h-8 mr-3 flex items-center justify-center">
                                  <svg className="w-8 h-8" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="512" cy="512" r="512" fill="#0052FF"/>
                                    <circle cx="512" cy="512" r="180" fill="white"/>
                                    <circle cx="512" cy="512" r="32" fill="#0052FF"/>
                                    <path d="M344 512h-32c0-110.457 89.543-200 200-200v32c-92.636 0-168 75.364-168 168z" fill="#0052FF"/>
                                    <path d="M512 712c-110.457 0-200-89.543-200-200h32c0 92.636 75.364 168 168 168v32z" fill="#0052FF"/>
                                    <path d="M680 512h32c0 110.457-89.543 200-200 200v-32c92.636 0 168-75.364 168-168z" fill="#0052FF"/>
                                    <path d="M512 312c110.457 0 200 89.543 200 200h-32c0-92.636-75.364-168-168-168v-32z" fill="#0052FF"/>
                                  </svg>
                                </div>
                                <div>
                                  <div className="font-medium text-black">Coinbase Wallet</div>
                                  <div className="text-sm text-gray-600">Easy for beginners</div>
                                </div>
                              </div>
                            </Button>

                            {/* WalletConnect - Detailed */}
                            <Button className="w-full bg-white border border-gray-200 text-black py-4 px-4 justify-start hover:bg-gray-50 transition-colors">
                              <div className="flex items-center">
                                <div className="w-8 h-8 mr-3 flex items-center justify-center">
                                  <svg className="w-8 h-8" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="512" height="512" rx="80" fill="#3B99FC"/>
                                    <path d="M158 199c55-53.8 144.1-53.8 199.1 0l6.6 6.4c2.8 2.7 2.8 7.1-0.1 9.6l-22.6 21.5c-1.4 1.3-3.6 1.3-5 0l-9.1-8.6c-38.3-36.6-100.4-36.6-138.7 0l-9.7 9.3c-1.4 1.3-3.6 1.3-5 0L151 216c-2.9-2.5-2.9-6.9 0-9.6L158 199zM381 247l20.2 19.2c2.9 2.5 2.9 6.9 0 9.6L326 355c-2.9 2.5-7.6 2.5-10.5 0l-0.8-0.8L251 293c-0.4-0.4-0.8-0.4-1.2-0.4s-0.8 0-1.2 0.4l-63.6 61.2-0.8 0.8c-2.9 2.5-7.6 2.5-10.5 0L98 276.8c-2.9-2.5-2.9-6.9 0-9.6L118 247c2.9-2.5 7.6-2.5 10.5 0l0.8 0.8L193 309c0.4 0.4 0.8 0.4 1.2 0.4s0.8 0 1.2-0.4l63.6-61.2c2.9-2.5 7.6-2.5 10.5 0l0.8 0.8l63.7 61.2c0.4 0.4 0.8 0.4 1.2 0.4s0.8 0 1.2-0.4l63.6-61.2l0.8-0.8c2.9-2.5 7.6-2.5 10.5 0z" fill="white"/>
                                  </svg>
                                </div>
                                <div>
                                  <div className="font-medium text-black">WalletConnect</div>
                                  <div className="text-sm text-gray-600">Mobile wallets</div>
                                </div>
                              </div>
                            </Button>

                            {/* Trust Wallet - Detailed */}
                            <Button className="w-full bg-white border border-gray-200 text-black py-4 px-4 justify-start hover:bg-gray-50 transition-colors">
                              <div className="flex items-center">
                                <div className="w-8 h-8 mr-3 flex items-center justify-center">
                                  <svg className="w-8 h-8" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <defs>
                                      <linearGradient id="trust-detailed" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor="#0500FF"/>
                                        <stop offset="50%" stopColor="#0066FF"/>
                                        <stop offset="100%" stopColor="#0099FF"/>
                                      </linearGradient>
                                      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                                        <feDropShadow dx="2" dy="2" stdDeviation="3" floodOpacity="0.2"/>
                                      </filter>
                                    </defs>
                                    <rect width="512" height="512" rx="96" fill="url(#trust-detailed)" filter="url(#shadow)"/>
                                    <path d="M256 96L128 176v96c0 83.2 57.6 160 128 176 70.4-16 128-92.8 128-176v-96L256 96z" fill="white"/>
                                    <path d="M256 144l-80 48v60c0 54.4 37.2 106.4 80 116.8 42.8-10.4 80-62.4 80-116.8v-60L256 144z" fill="url(#trust-detailed)"/>
                                    <circle cx="256" cy="208" r="16" fill="white"/>
                                    <path d="M256 232v40" stroke="white" strokeWidth="8" strokeLinecap="round"/>
                                  </svg>
                                </div>
                                <div>
                                  <div className="font-medium text-black">Trust Wallet</div>
                                  <div className="text-sm text-gray-600">Mobile first</div>
                                </div>
                              </div>
                            </Button>
                          </div>
                        </div>

                        {/* Connected Wallets */}
                        <div className="border border-gray-200 p-6">
                          <h4 className="font-medium text-black mb-4">Connected Wallets</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm border border-gray-200">
                                  <svg className="w-8 h-8" viewBox="0 0 256 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M250.066 0L140.219 81.279L160.716 37.532L250.066 0Z" fill="#E2761B"/>
                                    <path d="M5.934 0L115.781 81.279L95.284 37.532L5.934 0Z" fill="#E4361B"/>
                                    <path d="M202.863 174.331L177.085 215.825L245.949 233.435L264.074 176.331L202.863 174.331Z" fill="#E4361B"/>
                                    <path d="M-8.074 176.331L10.051 233.435L78.915 215.825L53.137 174.331L-8.074 176.331Z" fill="#E4361B"/>
                                    <path d="M76.784 103.365L59.548 128.5L127.506 131.832L124.965 57.497L76.784 103.365Z" fill="#E4361B"/>
                                    <path d="M179.216 103.365L204.035 57.497L201.494 131.832L196.452 128.5L179.216 103.365Z" fill="#E4361B"/>
                                    <path d="M78.915 215.825L111.596 200.176L83.306 176.831L78.915 215.825Z" fill="#E4361B"/>
                                    <path d="M144.404 200.176L177.085 215.825L172.694 176.831L144.404 200.176Z" fill="#E4361B"/>
                                    <path d="M177.085 215.825L144.404 200.176L146.945 221.176L146.652 232.835L177.085 215.825Z" fill="#D7C1B3"/>
                                    <path d="M78.915 215.825L109.348 232.835L109.055 221.176L111.596 200.176L78.915 215.825Z" fill="#D7C1B3"/>
                                    <path d="M109.794 164.497L82.712 157.164L102.209 148.33L109.794 164.497Z" fill="#233447"/>
                                    <path d="M146.206 164.497L153.791 148.33L173.288 157.164L146.206 164.497Z" fill="#233447"/>
                                    <path d="M78.915 215.825L83.598 174.331L53.137 175.331L78.915 215.825Z" fill="#CD6116"/>
                                    <path d="M172.402 174.331L177.085 215.825L202.863 175.331L172.402 174.331Z" fill="#CD6116"/>
                                    <path d="M196.452 128.5L201.494 131.832L146.206 164.497L153.791 148.33L173.288 157.164L196.452 128.5Z" fill="#E4751F"/>
                                    <path d="M82.712 157.164L102.209 148.33L109.794 164.497L127.506 131.832L59.548 128.5L82.712 157.164Z" fill="#E4751F"/>
                                    <path d="M59.548 128.5L83.306 176.831L82.712 157.164L59.548 128.5Z" fill="#F6851B"/>
                                    <path d="M173.288 157.164L172.694 176.831L196.452 128.5L173.288 157.164Z" fill="#F6851B"/>
                                    <path d="M127.506 131.832L109.794 164.497L111.888 199.676L112.473 156.664L127.506 131.832Z" fill="#F6851B"/>
                                    <path d="M201.494 131.832L143.527 156.664L144.112 199.676L146.206 164.497L201.494 131.832Z" fill="#F6851B"/>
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
                                  <svg className="w-8 h-8" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="512" cy="512" r="512" fill="#0052FF"/>
                                    <circle cx="512" cy="512" r="180" fill="white"/>
                                    <circle cx="512" cy="512" r="32" fill="#0052FF"/>
                                    <path d="M344 512h-32c0-110.457 89.543-200 200-200v32c-92.636 0-168 75.364-168 168z" fill="#0052FF"/>
                                    <path d="M512 712c-110.457 0-200-89.543-200-200h32c0 92.636 75.364 168 168 168v32z" fill="#0052FF"/>
                                    <path d="M680 512h32c0 110.457-89.543 200-200 200v-32c92.636 0 168-75.364 168-168z" fill="#0052FF"/>
                                    <path d="M512 312c110.457 0 200 89.543 200 200h-32c0-92.636-75.364-168-168-168v-32z" fill="#0052FF"/>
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