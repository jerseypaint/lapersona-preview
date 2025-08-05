import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Heart, Bell, ShoppingBag, User, Menu, ChevronDown, Crown, LogOut } from "lucide-react";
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
    "AI & Tech": [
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
      { name: "My Profile", path: "/user-profile" },
      { name: "My Creator Profile", path: "/my-creator-profile" },
      { name: "Creator Profiles", path: "/creator-directory" },
      { name: "PERSONA Membership", path: "/membership" },
      { name: "Wishlist Manager", path: "/wishlist-manager" },

      { name: "Style Preferences", path: "/user-profile/preferences" },
      { name: "Creator Hub", path: "/ultimate-fashion" },
      { name: "Revenue Dashboard", path: "/revenue-dashboard" },
      { name: "Platform Guide", path: "/guide" },
    ],
    "Fashion Tools": [
      { name: "Creative Director Portfolio", path: "/creative-director-portfolio" },
      { name: "Virtual Closet", path: "/virtual-closet" },
      { name: "3D Studio", path: "/3d-fashion-studio" },
      { name: "Blockchain Auth", path: "/blockchain-auth" },
      { name: "Live Shows", path: "/live-fashion-shows" },
      { name: "Cultural Trends", path: "/cultural-trends" },
      { name: "AI Lab", path: "/fashion-ai-lab" },
      { name: "Metaverse", path: "/metaverse-fashion" },
      { name: "Social Impact", path: "/social-impact-fashion" },
      { name: "Fashion Authority", path: "/fashion-authority" },
    ],
    "Social & Community": [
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
    "Business Tools": [
      { name: "Creator Studio", path: "/creator-upload" },
      { name: "Fashion Creator Marketplace", path: "/fashion-creator-marketplace" },
      { name: "Product Gifting", path: "/product-gifting" },
      { name: "Fashion Jobs", path: "/fashion-jobs" },
      { name: "Model Agency", path: "/model-agency" },
      { name: "Creator Exchange", path: "/brand-creator-marketplace" },
      { name: "Creator Rewards", path: "/creator-rewards-platform" },
      { name: "Wholesale Ordering", path: "/wholesale-ordering" },
      { name: "Market Intelligence", path: "/market-intelligence" },
      { name: "Ad Dashboard", path: "/advertising-dashboard" },
      { name: "Revenue Optimization", path: "/revenue-optimization" },
    ],
    "Editorial & Media": [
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
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/entry" className="flex items-center group space-x-3">
              <div className="relative">
                <h1 className="text-3xl font-bold text-white tracking-[0.3em]" style={{ 
                  fontFamily: '"Bodoni Moda", "Bodoni MT", "Didot", "Times New Roman", serif'
                }}>
                  PERSONA
                </h1>
              </div>
              <Badge className="bg-white text-white font-medium text-xs px-3 py-1 border border-gray-300">
                PREMIUM
              </Badge>
            </Link>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-lg mx-8">
              <form onSubmit={handleSearch} className="w-full">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white h-5 w-5" />
                  <Input
                    type="text"
                    placeholder="Search luxury products, designer brands..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 pr-4 py-3 w-full border border-gray-300 focus:border-white focus:ring-1 focus:ring-white transition-all duration-200 bg-white text-white placeholder-white"
                  />
                </div>
              </form>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-2">
              {isAuthenticated ? (
                <>
                  <Button variant="ghost" size="sm" className="relative text-white hover:text-gray-300">
                    <Bell className="h-5 w-5" />
                    <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                      3
                    </Badge>
                  </Button>

                  <Button variant="ghost" size="sm" className="relative text-white hover:text-gray-300" asChild>
                    <Link href="/wishlist">
                      <Heart className="h-5 w-5" />
                      <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                        12
                      </Badge>
                    </Link>
                  </Button>

                  <Button variant="ghost" size="sm" className="relative text-white hover:text-gray-300">
                    <ShoppingBag className="h-5 w-5" />
                    <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center">
                      2
                    </Badge>
                  </Button>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="flex items-center space-x-2 text-white hover:text-gray-300">
                        <User className="h-5 w-5" />
                        <span className="hidden lg:inline text-sm">
                          Account
                        </span>
                        <ChevronDown className="h-4 w-4 hidden lg:inline" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuItem asChild>
                        <Link href="/profile" className="flex items-center w-full cursor-pointer">
                          <User className="mr-2 h-4 w-4" />
                          <span>Profile Settings</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/membership" className="flex items-center w-full cursor-pointer">
                          <Crown className="mr-2 h-4 w-4 text-yellow-600" />
                          <span>Exclusive Membership</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        className="cursor-pointer text-red-600 focus:text-red-600"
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
                  <Button variant="ghost" size="sm" className="text-white hover:text-gray-300" asChild>
                    <a href="/api/login">Sign In</a>
                  </Button>
                  <Button size="sm" className="bg-white text-white border border-gray-300 hover:bg-gray-100" asChild>
                    <a href="/api/login">Sign Up</a>
                  </Button>
                </div>
              )}

              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden text-white hover:text-gray-300"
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
            <Link href="/" className="text-sm font-medium text-gray-700 hover:text-black transition-colors duration-200 tracking-wide">
              HOME
            </Link>
            
            {/* Luxury Marketplace Button */}
            <Link href="/luxury-marketplace" className="relative">
              <Button 
                size="sm" 
                className="bg-black text-white hover:bg-gray-900 font-medium text-xs px-4 py-2 tracking-wide uppercase"
              >
                <span className="flex items-center gap-2">
                  <Crown className="h-4 w-4 text-yellow-400" />
                  LUXURY MARKETPLACE
                  <Badge className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 ml-1">NEW</Badge>
                </span>
              </Button>
            </Link>
            
            {/* Unified Luxury Collections & Designer Categories Dropdown */}
            <UnifiedLuxuryDropdown />
            
            {Object.entries(navigationCategories).map(([category, items]) => (
              <DropdownMenu key={category}>
                <DropdownMenuTrigger className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-black focus:outline-none transition-colors duration-200 tracking-wide">
                  <span>{category.toUpperCase()}</span>
                  <ChevronDown className="h-3 w-3" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-white border border-black/10 shadow-lg">
                  {items.map((item) => (
                    <DropdownMenuItem 
                      key={item.path} 
                      className="hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                      onClick={() => window.location.href = item.path}
                    >
                      <span className="w-full text-gray-700 hover:text-black font-medium">
                        {item.name}
                      </span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
            

            
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-black focus:outline-none transition-colors duration-200 tracking-wide">
                <span>FASHION EDUCATION</span>
                <ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 bg-white border border-black/10 shadow-lg">
                <DropdownMenuItem 
                  className="hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                  onClick={() => window.location.href = '/fashion-education'}
                >
                  <span className="w-full text-gray-700 hover:text-black font-medium">
                    Education Hub
                  </span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  className="hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                  onClick={() => window.location.href = '/fashion-education?category=brand-creation'}
                >
                  <span className="w-full text-gray-700 hover:text-black font-medium">
                    Brand Creation Masterclass
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                  onClick={() => window.location.href = '/fashion-education?category=design-fundamentals'}
                >
                  <span className="w-full text-gray-700 hover:text-black font-medium">
                    Design & Sketching
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                  onClick={() => window.location.href = '/fashion-education?category=monetization'}
                >
                  <span className="w-full text-gray-700 hover:text-black font-medium">
                    Brand Monetization
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                  onClick={() => window.location.href = '/fashion-education?category=modeling'}
                >
                  <span className="w-full text-gray-700 hover:text-black font-medium">
                    Modeling Career
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                  onClick={() => window.location.href = '/fashion-education?category=marketing'}
                >
                  <span className="w-full text-gray-700 hover:text-black font-medium">
                    Marketing & Hype Creation
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                  onClick={() => window.location.href = '/fashion-education?category=technical-skills'}
                >
                  <span className="w-full text-gray-700 hover:text-black font-medium">
                    Cutting, Sewing & Production
                  </span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  className="hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                  onClick={() => window.location.href = '/fashion-education?tab=games'}
                >
                  <span className="w-full text-gray-700 hover:text-black font-medium">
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
              <a className="block px-3 py-2 rounded-lg transition-colors text-gray-700 hover:bg-gray-100" onClick={() => setIsMenuOpen(false)}>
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
                      className={`block px-6 py-2 rounded-lg transition-colors ${
                        isActivePath(item.path)
                          ? "bg-purple-100 text-purple-700"
                          : "text-gray-600 hover:bg-gray-100"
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
    </>
  );
}