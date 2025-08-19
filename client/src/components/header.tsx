import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Heart, Bell, ShoppingBag, User, Menu, ChevronDown, Crown, LogOut, Mail, Lock, Eye, EyeOff, Facebook, Twitter, Instagram, Github, Chrome, Apple, Shield, CheckCircle, AlertCircle, Smartphone, Key, Settings, UserPlus, LogIn, Wallet, Link as LinkIcon, MapPin, Globe, Phone, Calendar, Camera, FileText, Star, Coins, Users, UserCheck, ShieldCheck } from "lucide-react";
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
import { useAppMode } from "@/contexts/AppModeContext";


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
  const { mode: appMode, setMode: setAppMode } = useAppMode();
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
      { name: "Mode Demo", path: "/mode-demo" },
      { name: "Creator Profile Modes", path: "/mode-aware-creator-profile" },
      { name: "Subscriber View Demo", path: "/subscriber-creator-profile" },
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

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case 'creator':
        return <User className="h-4 w-4" />;
      case 'subscriber':
        return <UserCheck className="h-4 w-4" />;
      case 'admin':
        return <ShieldCheck className="h-4 w-4" />;
      default:
        return <User className="h-4 w-4" />;
    }
  };

  const getModeLabel = (mode: string) => {
    switch (mode) {
      case 'creator':
        return 'Creator Mode';
      case 'subscriber':
        return 'Subscriber Mode';
      case 'admin':
        return 'Admin Mode';
      default:
        return 'Creator Mode';
    }
  };

  const getModeColor = (mode: string) => {
    switch (mode) {
      case 'creator':
        return 'bg-purple-600 text-white';
      case 'subscriber':
        return 'bg-blue-600 text-white';
      case 'admin':
        return 'bg-red-600 text-white';
      default:
        return 'bg-purple-600 text-white';
    }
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
              {/* Mode Switcher */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className={`${getModeColor(appMode)} border border-transparent hover:bg-opacity-90 font-medium text-xs px-3 py-2 tracking-wide uppercase`}
                  >
                    <span className="flex items-center gap-2">
                      {getModeIcon(appMode)}
                      <span className="hidden lg:inline">{getModeLabel(appMode)}</span>
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-white border border-black/10 shadow-lg">
                  <DropdownMenuItem 
                    className={`cursor-pointer flex items-center w-full hover:bg-transparent focus:bg-transparent data-[highlighted]:bg-transparent ${
                      appMode === 'creator' ? 'bg-purple-50' : ''
                    }`}
                    onClick={() => setAppMode('creator')}
                  >
                    <User className="mr-2 h-4 w-4 text-purple-600" />
                    <span className="font-medium">Creator Mode</span>
                    {appMode === 'creator' && <CheckCircle className="ml-auto h-4 w-4 text-purple-600" />}
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className={`cursor-pointer flex items-center w-full hover:bg-transparent focus:bg-transparent data-[highlighted]:bg-transparent ${
                      appMode === 'subscriber' ? 'bg-blue-50' : ''
                    }`}
                    onClick={() => setAppMode('subscriber')}
                  >
                    <UserCheck className="mr-2 h-4 w-4 text-blue-600" />
                    <span className="font-medium">Subscriber Mode</span>
                    {appMode === 'subscriber' && <CheckCircle className="ml-auto h-4 w-4 text-blue-600" />}
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className={`cursor-pointer flex items-center w-full hover:bg-transparent focus:bg-transparent data-[highlighted]:bg-transparent ${
                      appMode === 'admin' ? 'bg-red-50' : ''
                    }`}
                    onClick={() => setAppMode('admin')}
                  >
                    <ShieldCheck className="mr-2 h-4 w-4 text-red-600" />
                    <span className="font-medium">Admin Mode</span>
                    {appMode === 'admin' && <CheckCircle className="ml-auto h-4 w-4 text-red-600" />}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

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
                        {/* Wallet Connection Section */}
                        <div className="border border-gray-200 p-6">
                          <h4 className="font-medium text-black mb-4">Connect Your Wallets</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 px-4 justify-start shadow-lg border-0">
                              <div className="w-10 h-10 bg-white rounded-lg mr-4 flex items-center justify-center shadow-sm">
                                <svg className="w-6 h-6" viewBox="0 0 318.6 318.6" xmlns="http://www.w3.org/2000/svg">
                                  <polygon fill="#E2761B" stroke="#E2761B" strokeLinecap="round" strokeLinejoin="round" points="274.1,35.5 174.6,109.4 193,65.8"/>
                                  <polygon fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" points="44.4,35.5 143.1,110.1 125.6,65.8"/>
                                  <polygon fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" points="238.3,206.8 211.8,247.4 268.5,263 284.8,207.7"/>
                                  <polygon fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" points="33.9,207.7 50.1,263 106.8,247.4 80.3,206.8"/>
                                  <polygon fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" points="103.6,138.2 87.8,162.1 144.1,164.6 142.1,104.1"/>
                                  <polygon fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" points="215,138.2 175.9,103.4 174.6,164.6 230.8,162.1"/>
                                  <polygon fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" points="106.8,247.4 140.6,230.9 111.4,208.1"/>
                                  <polygon fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" points="177.9,230.9 211.8,247.4 207.1,208.1"/>
                                  <polygon fill="#D7C1B3" stroke="#D7C1B3" strokeLinecap="round" strokeLinejoin="round" points="211.8,247.4 177.9,230.9 180.6,253 180.3,262.3"/>
                                  <polygon fill="#D7C1B3" stroke="#D7C1B3" strokeLinecap="round" strokeLinejoin="round" points="106.8,247.4 138.3,262.3 138.1,253 140.6,230.9"/>
                                  <polygon fill="#233447" stroke="#233447" strokeLinecap="round" strokeLinejoin="round" points="138.8,193.5 110.6,185.2 130.5,176.1"/>
                                  <polygon fill="#233447" stroke="#233447" strokeLinecap="round" strokeLinejoin="round" points="179.7,193.5 188,176.1 208,185.2"/>
                                  <polygon fill="#CD6116" stroke="#CD6116" strokeLinecap="round" strokeLinejoin="round" points="106.8,247.4 111.6,206.8 80.3,207.7"/>
                                  <polygon fill="#CD6116" stroke="#CD6116" strokeLinecap="round" strokeLinejoin="round" points="207,206.8 211.8,247.4 238.3,207.7"/>
                                  <polygon fill="#E4751F" stroke="#E4751F" strokeLinecap="round" strokeLinejoin="round" points="230.8,162.1 174.6,164.6 179.8,193.5 188.1,176.1 208.1,185.2"/>
                                  <polygon fill="#E4751F" stroke="#E4751F" strokeLinecap="round" strokeLinejoin="round" points="110.6,185.2 130.6,176.1 138.8,193.5 144.1,164.6 87.8,162.1"/>
                                  <polygon fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round" points="87.8,162.1 111.4,208.1 110.6,185.2"/>
                                  <polygon fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round" points="208.1,185.2 207.1,208.1 230.8,162.1"/>
                                  <polygon fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round" points="144.1,164.6 138.8,193.5 145.4,227.6 146.9,182.7"/>
                                  <polygon fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round" points="174.6,164.6 171.9,182.6 173.1,227.6 179.8,193.5"/>
                                </svg>
                              </div>
                              <div className="text-left">
                                <div className="font-semibold text-lg">MetaMask</div>
                                <div className="text-sm opacity-90">Most popular wallet</div>
                              </div>
                            </Button>
                            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-4 justify-start shadow-lg border-0">
                              <div className="w-10 h-10 bg-white rounded-lg mr-4 flex items-center justify-center shadow-sm">
                                <svg className="w-7 h-7" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                                  <circle cx="512" cy="512" r="512" fill="#0052FF"/>
                                  <path d="M512 692c-99.4 0-180-80.6-180-180s80.6-180 180-180 180 80.6 180 180-80.6 180-180 180zm0-300c-66.2 0-120 53.8-120 120s53.8 120 120 120 120-53.8 120-120-53.8-120-120-120z" fill="white"/>
                                  <path d="M512 612c-55.2 0-100-44.8-100-100s44.8-100 100-100 100 44.8 100 100-44.8 100-100 100z" fill="#0052FF"/>
                                </svg>
                              </div>
                              <div className="text-left">
                                <div className="font-semibold text-lg">Coinbase Wallet</div>
                                <div className="text-sm opacity-90">Easy for beginners</div>
                              </div>
                            </Button>
                            <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 px-4 justify-start shadow-lg border-0">
                              <div className="w-10 h-10 bg-white rounded-lg mr-4 flex items-center justify-center shadow-sm">
                                <svg className="w-7 h-7" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                                  <rect width="400" height="400" fill="#3B99FC" rx="80"/>
                                  <path d="M102.7 145.7c49.9-48.8 130.8-48.8 180.7 0l6 5.9c2.5 2.4 2.5 6.3 0 8.7l-20.5 20c-1.2 1.2-3.2 1.2-4.4 0l-8.2-8c-34.8-34-91.1-34-125.9 0l-8.8 8.6c-1.2 1.2-3.2 1.2-4.4 0l-20.5-20c-2.5-2.4-2.5-6.3 0-8.7l7.5-7.3zm223.1 41.3l18.3 17.9c2.5 2.4 2.5 6.3 0 8.7L271.2 284c-2.5 2.4-6.4 2.4-8.8 0l-52.7-51.5c-.6-.6-1.6-.6-2.2 0l-52.7 51.5c-2.5 2.4-6.4 2.4-8.8 0L72.9 213.6c-2.5-2.4-2.5-6.3 0-8.7l18.3-17.9c2.5-2.4 6.4-2.4 8.8 0l52.7 51.5c.6.6 1.6.6 2.2 0l52.7-51.5c2.5-2.4 6.4-2.4 8.8 0l52.7 51.5c.6.6 1.6.6 2.2 0l52.7-51.5c2.4-2.4 6.3-2.4 8.8 0z" fill="white"/>
                                </svg>
                              </div>
                              <div className="text-left">
                                <div className="font-semibold text-lg">WalletConnect</div>
                                <div className="text-sm opacity-90">Mobile wallets</div>
                              </div>
                            </Button>
                            <Button className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-4 px-4 justify-start shadow-lg border-0">
                              <div className="w-10 h-10 bg-white rounded-lg mr-4 flex items-center justify-center shadow-sm">
                                <svg className="w-7 h-7" viewBox="0 0 336 336" xmlns="http://www.w3.org/2000/svg">
                                  <rect width="336" height="336" fill="url(#gradient)" rx="60"/>
                                  <defs>
                                    <linearGradient id="gradient" x1="0" y1="0" x2="1" y2="1">
                                      <stop offset="0%" stopColor="#0500FF"/>
                                      <stop offset="100%" stopColor="#0099FF"/>
                                    </linearGradient>
                                  </defs>
                                  <path d="M168 50L68 110v60c0 62.5 43.2 121 100 135 56.8-14 100-72.5 100-135v-60L168 50z" fill="white"/>
                                  <path d="M168 80l-60 36v45c0 40.5 27 78.5 60 87.5 33-9 60-47 60-87.5v-45l-60-36z" fill="url(#gradient)"/>
                                </svg>
                              </div>
                              <div className="text-left">
                                <div className="font-semibold text-lg">Trust Wallet</div>
                                <div className="text-sm opacity-90">Mobile first</div>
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
                                  <svg className="w-8 h-8" viewBox="0 0 318.6 318.6" xmlns="http://www.w3.org/2000/svg">
                                    <polygon fill="#E2761B" stroke="#E2761B" strokeLinecap="round" strokeLinejoin="round" points="274.1,35.5 174.6,109.4 193,65.8"/>
                                    <polygon fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" points="44.4,35.5 143.1,110.1 125.6,65.8"/>
                                    <polygon fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" points="238.3,206.8 211.8,247.4 268.5,263 284.8,207.7"/>
                                    <polygon fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" points="33.9,207.7 50.1,263 106.8,247.4 80.3,206.8"/>
                                    <polygon fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" points="103.6,138.2 87.8,162.1 144.1,164.6 142.1,104.1"/>
                                    <polygon fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" points="215,138.2 175.9,103.4 174.6,164.6 230.8,162.1"/>
                                    <polygon fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" points="106.8,247.4 140.6,230.9 111.4,208.1"/>
                                    <polygon fill="#E4761B" stroke="#E4761B" strokeLinecap="round" strokeLinejoin="round" points="177.9,230.9 211.8,247.4 207.1,208.1"/>
                                    <polygon fill="#D7C1B3" stroke="#D7C1B3" strokeLinecap="round" strokeLinejoin="round" points="211.8,247.4 177.9,230.9 180.6,253 180.3,262.3"/>
                                    <polygon fill="#D7C1B3" stroke="#D7C1B3" strokeLinecap="round" strokeLinejoin="round" points="106.8,247.4 138.3,262.3 138.1,253 140.6,230.9"/>
                                    <polygon fill="#233447" stroke="#233447" strokeLinecap="round" strokeLinejoin="round" points="138.8,193.5 110.6,185.2 130.5,176.1"/>
                                    <polygon fill="#233447" stroke="#233447" strokeLinecap="round" strokeLinejoin="round" points="179.7,193.5 188,176.1 208,185.2"/>
                                    <polygon fill="#CD6116" stroke="#CD6116" strokeLinecap="round" strokeLinejoin="round" points="106.8,247.4 111.6,206.8 80.3,207.7"/>
                                    <polygon fill="#CD6116" stroke="#CD6116" strokeLinecap="round" strokeLinejoin="round" points="207,206.8 211.8,247.4 238.3,207.7"/>
                                    <polygon fill="#E4751F" stroke="#E4751F" strokeLinecap="round" strokeLinejoin="round" points="230.8,162.1 174.6,164.6 179.8,193.5 188.1,176.1 208.1,185.2"/>
                                    <polygon fill="#E4751F" stroke="#E4751F" strokeLinecap="round" strokeLinejoin="round" points="110.6,185.2 130.6,176.1 138.8,193.5 144.1,164.6 87.8,162.1"/>
                                    <polygon fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round" points="87.8,162.1 111.4,208.1 110.6,185.2"/>
                                    <polygon fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round" points="208.1,185.2 207.1,208.1 230.8,162.1"/>
                                    <polygon fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round" points="144.1,164.6 138.8,193.5 145.4,227.6 146.9,182.7"/>
                                    <polygon fill="#F6851B" stroke="#F6851B" strokeLinecap="round" strokeLinejoin="round" points="174.6,164.6 171.9,182.6 173.1,227.6 179.8,193.5"/>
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
                                  <svg className="w-8 h-8" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="512" cy="512" r="512" fill="#0052FF"/>
                                    <path d="M512 692c-99.4 0-180-80.6-180-180s80.6-180 180-180 180 80.6 180 180-80.6 180-180 180zm0-300c-66.2 0-120 53.8-120 120s53.8 120 120 120 120-53.8 120-120-53.8-120-120-120z" fill="white"/>
                                    <path d="M512 612c-55.2 0-100-44.8-100-100s44.8-100 100-100 100 44.8 100 100-44.8 100-100 100z" fill="#0052FF"/>
                                  </svg>
                                </div>
                                <div>
                                  <h5 className="font-medium text-black">Coinbase Wallet</h5>
                                  <p className="text-sm text-gray-600">Not connected</p>
                                </div>
                              </div>
                              <Button className="bg-blue-600 text-white px-4 py-2 text-sm">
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