import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Heart, Bell, ShoppingBag, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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

  const featureNavigation = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "AI Stylist", path: "/ai-stylist" },
    { name: "Virtual Try-On", path: "/virtual-tryon" },
    { name: "Visual Search", path: "/visual-search" },
    { name: "Smart Scanner", path: "/smart-fabric-scanner" },
    { name: "Virtual Closet", path: "/virtual-closet" },
    { name: "3D Studio", path: "/3d-fashion-studio" },
    { name: "Blockchain Auth", path: "/blockchain-auth" },
    { name: "Live Shows", path: "/live-fashion-shows" },
    { name: "Social Feed", path: "/social-feed" },
    { name: "Challenges", path: "/social-fashion-challenges" },
    { name: "Market Intel", path: "/market-intelligence" },
    { name: "Ad Dashboard", path: "/advertising-dashboard" },
    { name: "Revenue Ops", path: "/revenue-optimization" },
  ];

  const isActivePath = (path: string) => {
    return location === path;
  };

  return (
    <>
      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                FashionSense
              </h1>
              <Badge variant="secondary" className="ml-2 bg-purple-100 text-purple-700 text-xs">
                PREMIUM
              </Badge>
            </Link>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <form onSubmit={handleSearch} className="w-full">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Search products, brands..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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

                  <Link href="/wishlist">
                    <Button variant="ghost" size="sm" className="relative">
                      <Heart className="h-5 w-5" />
                      <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                        12
                      </Badge>
                    </Button>
                  </Link>

                  <Button variant="ghost" size="sm" className="relative">
                    <ShoppingBag className="h-5 w-5" />
                    <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center">
                      2
                    </Badge>
                  </Button>

                  <Link href="/profile">
                    <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                      <User className="h-5 w-5" />
                      <span className="hidden lg:inline text-sm">
                        {user?.firstName || "Account"}
                      </span>
                    </Button>
                  </Link>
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
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-1 py-2 overflow-x-auto">
            {featureNavigation.map((item) => (
              <Link key={item.path} href={item.path}>
                <a className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  isActivePath(item.path)
                    ? "bg-purple-100 text-purple-700 shadow-sm"
                    : "text-gray-600 hover:text-purple-600 hover:bg-white"
                }`}>
                  <span>{item.name}</span>
                </a>
              </Link>
            ))}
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

            {featureNavigation.map((item) => (
              <Link key={item.path} href={item.path}>
                <a
                  className={`block px-3 py-2 rounded-lg transition-colors ${
                    isActivePath(item.path)
                      ? "bg-purple-100 text-purple-700"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}