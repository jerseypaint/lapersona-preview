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
      { name: "Social Analysis", path: "/celebrity-social-analysis" },
      { name: "Celebrity Scanner", path: "/celebrity-outfit-scanner" },
      { name: "Creator Hub", path: "/ultimate-fashion" },
      { name: "Virtual Try-On", path: "/virtual-tryon" },
      { name: "Visual Search", path: "/visual-search" },
      { name: "Revenue Dashboard", path: "/revenue-dashboard" },
    ],
    "Fashion Tools": [
      { name: "Virtual Closet", path: "/virtual-closet" },
      { name: "3D Studio", path: "/3d-fashion-studio" },
      { name: "Blockchain Auth", path: "/blockchain-auth" },
      { name: "Live Shows", path: "/live-fashion-shows" },
    ],
    "Social & Community": [
      { name: "Social Feed", path: "/social-feed" },
      { name: "Challenges", path: "/social-fashion-challenges" },
      { name: "Price Alerts", path: "/price-alerts" },
      { name: "Wishlist", path: "/wishlist" },
    ],
    "Business Tools": [
      { name: "Market Intelligence", path: "/market-intelligence" },
      { name: "Ad Dashboard", path: "/advertising-dashboard" },
      { name: "Revenue Optimization", path: "/revenue-optimization" },
    ]
  };

  const isActivePath = (path: string) => {
    return location === path;
  };

  return (
    <>
      {/* Main Header */}
      <header className="sticky top-0 z-50 glass-morphism border-b border-white/20 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-black/5 via-transparent to-black/5"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center group space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center liquid-morph group-hover:scale-110 transition-transform duration-300">
                <span className="text-white font-bold text-xl">F</span>
              </div>
              <h1 className="text-3xl font-extralight iridescent-text tracking-[0.2em] floating">
                FASHIONSENSE
              </h1>
              <Badge className="glass-card text-white font-semibold text-xs px-3 py-1 rounded-full shimmer">
                PREMIUM
              </Badge>
            </Link>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <form onSubmit={handleSearch} className="w-full">
                <div className="relative group">
                  <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-white/60 h-5 w-5 group-focus-within:text-white transition-colors duration-300" />
                  <Input
                    type="text"
                    placeholder="Search luxury products, designer brands..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-14 pr-6 py-4 w-full glass-card border-white/20 rounded-2xl focus:ring-2 focus:ring-purple-400/50 focus:border-white/40 text-white placeholder-white/60 backdrop-blur-xl shadow-2xl hover:shadow-purple-500/20 transition-all duration-300"
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-cyan-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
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

      {/* Feature Navigation Bar with Holographic Dropdowns */}
      <div className="glass-card border-b border-white/10 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 via-blue-900/5 to-cyan-900/10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center justify-center space-x-8 py-4">
            <Link href="/" className="text-sm font-medium text-white/80 hover:text-white transition-all duration-300 hover:scale-110 tracking-wide">
              HOME
            </Link>
            
            {Object.entries(navigationCategories).map(([category, items]) => (
              <DropdownMenu key={category}>
                <DropdownMenuTrigger className="flex items-center space-x-2 text-sm font-medium text-white/80 hover:text-white focus:outline-none transition-all duration-300 hover:scale-105 tracking-wide group">
                  <span className="iridescent-text">{category.toUpperCase()}</span>
                  <ChevronDown className="h-3 w-3 group-hover:rotate-180 transition-transform duration-300" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64 glass-morphism border-white/20 backdrop-blur-xl shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/10 to-cyan-900/20 rounded-lg"></div>
                  <div className="relative z-10">
                    {items.map((item, index) => (
                      <DropdownMenuItem key={item.path} asChild className="hover:bg-white/10 transition-all duration-300" style={{ animationDelay: `${index * 0.05}s` }}>
                        <Link href={item.path} className="w-full text-white/80 hover:text-white font-medium tracking-wide floating">
                          {item.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
            
            <Link href="/products" className="text-sm font-medium text-white/80 hover:text-white transition-all duration-300 hover:scale-110 tracking-wide">
              BROWSE ALL
            </Link>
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