import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Heart, Bell, ShoppingBag, User, Menu, X, Camera, Zap, Shield, Palette, Eye, Sparkles, TrendingUp, Gamepad2, Users, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface HeaderProps {
  onSearch?: (query: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();
  const { user, isAuthenticated } = useAuth();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    } else {
      // Navigate to products page with search query
      window.location.href = `/products?query=${encodeURIComponent(searchQuery)}`;
    }
  };

  const featureNavigation = [
    { name: "Home", path: "/", icon: null },
    { name: "Products", path: "/products", icon: null },
    { name: "AI Stylist", path: "/ai-stylist", icon: Sparkles },
    { name: "Virtual Try-On", path: "/virtual-tryon", icon: Eye },
    { name: "Visual Search", path: "/visual-search", icon: Camera },
    { name: "Smart Scanner", path: "/smart-fabric-scanner", icon: Zap },
    { name: "Virtual Closet", path: "/virtual-closet", icon: Palette },
    { name: "3D Studio", path: "/3d-fashion-studio", icon: Star },
    { name: "Blockchain Auth", path: "/blockchain-auth", icon: Shield },
    { name: "Live Shows", path: "/live-fashion-shows", icon: Users },
    { name: "Social Feed", path: "/social-feed", icon: Users },
    { name: "Challenges", path: "/social-fashion-challenges", icon: Gamepad2 },
    { name: "Market Intel", path: "/market-intelligence", icon: TrendingUp },
    { name: "Ad Dashboard", path: "/advertising-dashboard", icon: TrendingUp },
    { name: "Revenue Ops", path: "/revenue-optimization", icon: TrendingUp },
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
                  {/* Price Alerts */}
                  <Link href="/price-alerts">
                    <Button variant="ghost" size="sm" className="relative">
                      <Bell className="h-5 w-5" />
                      <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                        3
                      </Badge>
                    </Button>
                  </Link>

                  {/* Wishlist */}
                  <Link href="/wishlist">
                    <Button variant="ghost" size="sm" className="relative">
                      <Heart className="h-5 w-5" />
                      <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                        12
                      </Badge>
                    </Button>
                  </Link>

                  {/* Shopping Bag */}
                  <Button variant="ghost" size="sm" className="relative">
                    <ShoppingBag className="h-5 w-5" />
                    <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center">
                      2
                    </Badge>
                  </Button>

                  {/* User Profile */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={user?.profileImageUrl} />
                          <AvatarFallback>
                            {user?.firstName?.[0] || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <span className="hidden lg:inline text-sm">
                          {user?.firstName || "Account"}
                        </span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem asChild>
                        <Link href="/profile">
                          <User className="mr-2 h-4 w-4" />
                          Profile
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/wishlist">
                          <Heart className="mr-2 h-4 w-4" />
                          Wishlist
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/price-alerts">
                          <Bell className="mr-2 h-4 w-4" />
                          Price Alerts
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <a href="/api/logout" className="flex items-center w-full">
                          Sign Out
                        </a>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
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

              {/* Mobile menu button */}
              <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="lg:hidden">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <div className="mt-6 space-y-6">
                    {/* Mobile Search */}
                    <form onSubmit={handleSearch}>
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

                    {/* Mobile Navigation */}
                    <nav className="space-y-2">
                      {featureNavigation.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link key={item.path} href={item.path}>
                            <a
                              className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                                isActivePath(item.path)
                                  ? "bg-purple-100 text-purple-700"
                                  : "text-gray-700 hover:bg-gray-100"
                              }`}
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {Icon && <Icon className="h-5 w-5" />}
                              <span className="font-medium">{item.name}</span>
                            </a>
                          </Link>
                        );
                      })}
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      {/* Feature Navigation Bar */}
      <div className="hidden lg:block bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-1 py-2 overflow-x-auto">
            {featureNavigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} href={item.path}>
                  <a className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    isActivePath(item.path)
                      ? "bg-purple-100 text-purple-700 shadow-sm"
                      : "text-gray-600 hover:text-purple-600 hover:bg-white"
                  }`}>
                    {Icon && <Icon className="h-4 w-4" />}
                    <span>{item.name}</span>
                  </a>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}