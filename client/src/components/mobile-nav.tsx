import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Home, Search, ShoppingBag, User, Menu, X, Heart, Crown, Plus, TrendingUp, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  onSearch?: () => void;
}

export function MobileNav({ onSearch }: MobileNavProps) {
  const [location] = useLocation();
  const { isAuthenticated } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("up");
  const [lastScrollY, setLastScrollY] = useState(0);

  // Auto-hide navbar on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setScrollDirection("down");
      } else {
        setScrollDirection("up");
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const bottomNavItems = [
    {
      icon: Home,
      label: "Home",
      path: "/entry",
      badge: null,
    },
    {
      icon: Search,
      label: "Search",
      path: "/products",
      action: onSearch,
      badge: null,
    },
    {
      icon: Plus,
      label: "Create",
      path: "/creator-upload",
      badge: null,
    },
    {
      icon: Heart,
      label: "Wishlist",
      path: "/wishlist",
      badge: "12",
    },
    {
      icon: ShoppingBag,
      label: "Cart",
      path: "/cart",
      badge: "3",
    },
  ];

  const mobileMenuCategories = {
    "Trending": [
      { name: "Live Streams", path: "/live-streams", icon: TrendingUp },
      { name: "Fashion Authority", path: "/fashion-authority-live", icon: Crown },
      { name: "Celebrity Scanner", path: "/celebrity-outfit-scanner", icon: Star },
    ],
    "AI Tools": [
      { name: "AI Styling", path: "/ai-styling", icon: Star },
      { name: "Visual Search", path: "/visual-search", icon: Search },
      { name: "Virtual Try-On", path: "/virtual-tryon", icon: User },
    ],
    "Social": [
      { name: "Social Feed", path: "/social-feed", icon: Home },
      { name: "Chat Rooms", path: "/chat-rooms", icon: Menu },
      { name: "Watch Parties", path: "/watch-parties", icon: TrendingUp },
    ],
    "Creator": [
      { name: "My Profile", path: "/creator/kerby-jean-raymond", icon: User },
      { name: "Creator Hub", path: "/ultimate-fashion", icon: Crown },
      { name: "Upload", path: "/creator-upload", icon: Plus },
    ],
  };

  const isActive = (path: string) => location === path;

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-black safe-area-inset">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/entry" className="flex items-center">
            <h1 className="text-2xl font-bold text-black tracking-[0.2em]">PERSONA</h1>
          </Link>
          
          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <Link href="/profile">
                <Button variant="ghost" size="sm" className="relative">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
            )}
            
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="relative">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[85vw] max-w-sm p-0">
                <SheetHeader className="border-b border-gray-200 p-4">
                  <SheetTitle className="text-xl font-bold">Menu</SheetTitle>
                </SheetHeader>
                
                <div className="overflow-y-auto h-[calc(100vh-80px)]">
                  {Object.entries(mobileMenuCategories).map(([category, items]) => (
                    <div key={category} className="border-b border-gray-100">
                      <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider px-4 py-3">
                        {category}
                      </h3>
                      <div className="pb-2">
                        {items.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.path}
                              href={item.path}
                              onClick={() => setIsOpen(false)}
                            >
                              <div className={cn(
                                "flex items-center gap-3 px-4 py-3 transition-colors",
                                isActive(item.path) 
                                  ? "bg-black text-white" 
                                  : "hover:bg-gray-50"
                              )}>
                                <Icon className="h-5 w-5" />
                                <span className="text-sm font-medium">{item.name}</span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                  
                  {!isAuthenticated && (
                    <div className="p-4 border-t border-gray-200">
                      <Button className="w-full bg-black text-white" asChild>
                        <Link href="/entry">Sign In / Sign Up</Link>
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className={cn(
        "md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-black safe-area-inset transition-transform duration-300",
        scrollDirection === "down" ? "translate-y-full" : "translate-y-0"
      )}>
        <div className="flex items-center justify-around py-2">
          {bottomNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.path}
                onClick={item.action}
              >
                <button
                  className={cn(
                    "flex flex-col items-center justify-center p-2 min-w-[64px] transition-colors relative",
                    isActive(item.path || "") ? "text-black" : "text-gray-500"
                  )}
                  data-testid={`mobile-nav-${item.label.toLowerCase()}`}
                >
                  <div className="relative">
                    <Icon className="h-5 w-5" />
                    {item.badge && (
                      <Badge className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-black text-white text-xs flex items-center justify-center p-0">
                        {item.badge}
                      </Badge>
                    )}
                  </div>
                  <span className="text-xs mt-1">{item.label}</span>
                </button>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Spacer for fixed bottom nav */}
      <div className="md:hidden h-16 safe-area-inset" />
    </>
  );
}