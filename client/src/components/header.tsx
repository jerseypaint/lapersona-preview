import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Heart, Bell, ShoppingBag, User, Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
    "Luxury Categories": [
      { name: "Handbags", path: "/products?categorySlug=luxury-handbags" },
      { name: "Shoes", path: "/products?categorySlug=designer-shoes" },
      { name: "Clothing", path: "/products?categorySlug=luxury-clothing" },
      { name: "Jewelry", path: "/products?categorySlug=fine-jewelry" },
      { name: "Sunglasses", path: "/products?categorySlug=designer-sunglasses" },
      { name: "Watches", path: "/products?categorySlug=luxury-watches" },
    ],
    "Designer Collections": [
      { name: "Women's", path: "/products?categorySlug=womens-luxury" },
      { name: "Men's", path: "/products?categorySlug=mens-luxury" },
      { name: "Accessories", path: "/products?categorySlug=luxury-accessories" },
      { name: "Beauty", path: "/products?categorySlug=beauty-cosmetics" },
      { name: "All Products", path: "/products" },
    ],
    "AI & Tech": [
      { name: "AI Styling Assistant", path: "/ai-styling" },
      { name: "Fashion Crystal Ball", path: "/fashion-crystal-ball" },
      { name: "Story Commerce", path: "/story-commerce" },
      { name: "Social Analysis", path: "/celebrity-social-analysis" },
      { name: "Celebrity Scanner", path: "/celebrity-outfit-scanner" },
      { name: "Price Tracker", path: "/price-tracker" },
      { name: "Virtual Try-On", path: "/virtual-tryon" },
      { name: "Visual Search", path: "/visual-search" },
    ],
    "Personal": [
      { name: "My Profile", path: "/user-profile" },
      { name: "Wishlist Manager", path: "/wishlist-manager" },
      { name: "Price Alerts", path: "/price-tracker" },
      { name: "Style Preferences", path: "/user-profile/preferences" },
      { name: "Creator Hub", path: "/ultimate-fashion" },
      { name: "Revenue Dashboard", path: "/revenue-dashboard" },
    ],
    "Fashion Tools": [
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
      { name: "Chat Rooms", path: "/chat-rooms" },
      { name: "Live Streams", path: "/live-streams" },
      { name: "Designer Showcase", path: "/designer-showcase" },
      { name: "Challenges", path: "/social-fashion-challenges" },
      { name: "Price Alerts", path: "/price-alerts" },
      { name: "Wishlist", path: "/wishlist" },
    ],
    "Business Tools": [
      { name: "Creator Studio", path: "/creator-upload" },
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
      <header className="sticky top-0 z-50 bg-white border-b border-black/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/entry" className="flex items-center group space-x-4">
              <div className="relative group-hover:scale-105 transition-transform duration-300">
                {/* Main Logo */}
                <div className="relative">
                  <h1 className="text-3xl font-black tracking-[0.25em] text-black transform -skew-x-12" style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}>
                    PERSONA
                  </h1>
                  {/* Accent overlay */}
                  <div className="absolute inset-0 text-3xl font-black tracking-[0.25em] text-white opacity-20 transform -skew-x-12 translate-x-1" style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}>
                    PERSONA
                  </div>
                </div>
                
                {/* Geometric accent elements */}
                <div className="absolute -top-2 -left-2 w-2 h-2 bg-black transform rotate-45"></div>
                <div className="absolute -bottom-2 -right-2 w-2 h-2 bg-black transform rotate-45"></div>
                
                {/* Dynamic underline */}
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-500"></div>
              </div>
              
              <div className="flex flex-col items-start">
                <Badge className="bg-black text-white font-bold text-xs px-2 py-1 shadow-lg transform rotate-3">
                  PREMIUM
                </Badge>
                <div className="text-[8px] text-gray-500 mt-1 font-mono tracking-wider">
                  EST. 2024
                </div>
              </div>
            </Link>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-lg mx-8">
              <form onSubmit={handleSearch} className="w-full">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <Input
                    type="text"
                    placeholder="Search luxury products, designer brands..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 pr-4 py-3 w-full border border-black/15 focus:border-black focus:ring-1 focus:ring-black transition-all duration-200"
                  />
                </div>
              </form>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-2">
              {isAuthenticated ? (
                <>
                  <Link href="/price-alerts">
                    <Button variant="ghost" size="sm" className="relative">
                      <Bell className="h-5 w-5" />
                      <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                        3
                      </Badge>
                    </Button>
                  </Link>

                  <Button variant="ghost" size="sm" className="relative" asChild>
                    <Link href="/wishlist">
                      <Heart className="h-5 w-5" />
                      <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                        12
                      </Badge>
                    </Link>
                  </Button>

                  <Button variant="ghost" size="sm" className="relative">
                    <ShoppingBag className="h-5 w-5" />
                    <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center">
                      2
                    </Badge>
                  </Button>

                  <Button variant="ghost" size="sm" className="flex items-center space-x-2" asChild>
                    <Link href="/profile">
                      <User className="h-5 w-5" />
                      <span className="hidden lg:inline text-sm">
                        Account
                      </span>
                    </Link>
                  </Button>
                </>
              ) : (
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" asChild>
                    <a href="/api/login">Sign In</a>
                  </Button>
                  <Button size="sm" asChild>
                    <a href="/api/login">Sign Up</a>
                  </Button>
                </div>
              )}

              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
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
            
            <Link href="/guide" className="text-sm font-medium text-purple-600 hover:text-purple-800 transition-colors duration-200 tracking-wide border border-purple-200 px-3 py-1 rounded-md hover:bg-purple-50">
              PLATFORM GUIDE
            </Link>
            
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