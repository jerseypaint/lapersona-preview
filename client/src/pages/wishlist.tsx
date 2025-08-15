import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { 
  Heart, Trash2, ExternalLink, Search, Filter, Share2, TrendingUp, Calendar, Star, 
  ShoppingBag, Users, BarChart3, Eye, Clock, Target, Gift, Settings, Download, 
  Bookmark, Tag, ArrowUpDown, Grid, List, PieChart, Activity, Zap, Crown, 
  Sparkles, Bell, Shield, Truck, Plus, Edit, Copy, Move, Archive, AlertTriangle, 
  CheckCircle, XCircle, Mail, Smartphone, MessageCircle, Instagram, Twitter, 
  Facebook, Link as LinkIcon, Calendar as CalendarIcon, DollarSign, Percent, 
  TrendingDown, Package, Flame, Gem, Award, Globe, Folder, FolderPlus, Image, 
  Save, RefreshCw, Layers, Brain, Palette, Scissors, Ruler, Droplets, Upload,
  MoreHorizontal, MapPin, CreditCard, ShoppingCart, AlertCircle, Info,
  Minus, ArrowRight, ArrowLeft, ChevronDown, ChevronUp, X, Building2,
  Timer, Repeat, Shuffle, SortAsc, SortDesc, FileText, Calculator
} from "lucide-react";

import { Link } from "wouter";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useState, useMemo } from "react";

interface WishlistItem {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  imageUrl: string;
  category: string;
  collection: string;
  inStock: boolean;
  priceDropAlert: boolean;
  addedDate: string;
  priority: 'low' | 'medium' | 'high';
  notes: string;
  availability: string;
  retailer: string;
  color: string;
  size: string;
  priceHistory: Array<{ date: string; price: number }>;
  stylingTips: string[];
  sustainability: string;
  craftmanship: string;
  resaleValue: number;
  investmentScore: number;
  trendScore: number;
  occasionTags: string[];
  seasonTags: string[];
  coordinates: string[];
  variants?: Array<{ color: string; size: string; price: number; available: boolean }>;
  similarItems?: Array<{ name: string; brand: string; price: number; imageUrl: string }>;
}

interface Collection {
  id: number;
  name: string;
  description: string;
  itemCount: number;
  totalValue: number;
  color: string;
  tags: string[];
  createdDate: string;
  lastUpdated: string;
  isPublic: boolean;
  collaborators: string[];
}

export default function AdvancedWishlist() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  
  // Core State Management
  const [activeTab, setActiveTab] = useState("my-collections");
  const [viewMode, setViewMode] = useState<"grid" | "list" | "table">("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [selectedCollection, setSelectedCollection] = useState<string>("all");
  
  // Filter States
  const [filters, setFilters] = useState({
    brand: "all",
    category: "all",
    priceRange: "all",
    availability: "all",
    priority: "all",
    inStock: "all",
    priceAlert: "all"
  });
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  
  // Modal States
  const [modals, setModals] = useState({
    createWishlist: false,
    createCollection: false,
    editCollection: false,
    moveItems: false,
    bulkEdit: false,
    priceHistory: false,
    stylingTips: false,
    shareWishlist: false,
    notifications: false,
    exportData: false,
    quickBuy: false,
    itemDetails: false,
    analytics: false,
    budgetTracker: false,
    trendAnalysis: false,
    aiRecommendations: false
  });
  
  // Form States
  const [newWishlist, setNewWishlist] = useState({
    name: "",
    description: "",
    category: "",
    brand: "",
    price: "",
    originalPrice: "",
    imageUrl: "",
    retailer: "",
    color: "",
    size: "",
    priority: "medium",
    notes: "",
    collection: "none",
    priceDropAlert: true,
    tags: [] as string[],
    occasionTags: [] as string[],
    seasonTags: [] as string[]
  });
  const [newCollection, setNewCollection] = useState({
    name: "",
    description: "",
    color: "blue",
    tags: [],
    isPublic: false
  });
  const [selectedProduct, setSelectedProduct] = useState<WishlistItem | null>(null);
  const [bulkEditData, setBulkEditData] = useState({
    action: "",
    collection: "none",
    priority: "",
    notes: ""
  });
  
  // Export Data Modal States
  const [exportDataStep, setExportDataStep] = useState(1);
  const [exportSettings, setExportSettings] = useState({
    format: "csv",
    includeImages: true,
    includeHistory: true,
    includeAnalytics: false,
    dateRange: "all",
    collections: "all",
    fields: {
      basic: true,
      pricing: true,
      details: true,
      tracking: true,
      analytics: false,
      personal: true
    },
    compression: false,
    password: "",
    emailDelivery: false,
    cloudBackup: false
  });
  
  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    priceDrops: true,
    backInStock: true,
    newArrivals: true,
    salesEvents: true,
    weeklyDigest: true,
    instantAlerts: true,
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    brandUpdates: true,
    trendingItems: false,
    similarItems: true,
    restockAlerts: true,
    exclusiveDeals: true
  });

  const { data: wishlistData, isLoading } = useQuery({
    queryKey: ["/api/wishlist"],
    enabled: isAuthenticated,
  });

  // Comprehensive Mock Data
  const mockWishlistItems: WishlistItem[] = [
    {
      id: 1,
      name: "Hermès Birkin 35 Togo Leather",
      brand: "Hermès",
      price: 12000,
      originalPrice: 15000,
      imageUrl: "/api/placeholder/300/400",
      category: "Handbags",
      collection: "Luxury Investments",
      inStock: true,
      priceDropAlert: true,
      addedDate: "2024-01-15",
      priority: "high",
      notes: "Perfect investment piece for special occasions",
      availability: "Limited Edition",
      retailer: "Hermès Boutique",
      color: "Étoupe",
      size: "35cm",
      priceHistory: [
        { date: "2024-01-15", price: 15000 },
        { date: "2024-02-01", price: 14200 },
        { date: "2024-02-15", price: 13500 },
        { date: "2024-03-01", price: 12000 }
      ],
      stylingTips: ["Pairs beautifully with neutral tones", "Perfect for day-to-evening looks"],
      sustainability: "Ethically sourced leather",
      craftmanship: "Handmade by master artisans",
      resaleValue: 85,
      investmentScore: 95,
      trendScore: 88,
      occasionTags: ["Business", "Evening", "Travel"],
      seasonTags: ["All Season"],
      coordinates: ["Cashmere Coat", "Silk Scarf", "Pearl Earrings"],
      variants: [
        { color: "Étoupe", size: "35cm", price: 12000, available: true },
        { color: "Black", size: "35cm", price: 12500, available: false },
        { color: "Gold", size: "30cm", price: 11000, available: true }
      ],
      similarItems: [
        { name: "Kelly 32", brand: "Hermès", price: 11500, imageUrl: "/api/placeholder/150/200" },
        { name: "Constance 24", brand: "Hermès", price: 9800, imageUrl: "/api/placeholder/150/200" }
      ]
    },
    {
      id: 2,
      name: "Chanel Classic Flap Bag Medium",
      brand: "Chanel",
      price: 8500,
      originalPrice: 8500,
      imageUrl: "/api/placeholder/300/400",
      category: "Handbags",
      collection: "Timeless Classics",
      inStock: false,
      priceDropAlert: true,
      addedDate: "2024-02-20",
      priority: "medium",
      notes: "Waiting for restock notification",
      availability: "Out of Stock",
      retailer: "Chanel Boutique",
      color: "Black Quilted",
      size: "Medium",
      priceHistory: [
        { date: "2024-02-20", price: 8500 }
      ],
      stylingTips: ["Versatile day-to-night piece", "Elevates any outfit instantly"],
      sustainability: "Responsibly sourced materials",
      craftmanship: "French atelier craftsmanship",
      resaleValue: 90,
      investmentScore: 92,
      trendScore: 95,
      occasionTags: ["Formal", "Casual Chic", "Date Night"],
      seasonTags: ["All Season"],
      coordinates: ["Little Black Dress", "Pearl Necklace", "Pointed Toe Pumps"],
      variants: [
        { color: "Black", size: "Medium", price: 8500, available: false },
        { color: "Navy", size: "Medium", price: 8500, available: true },
        { color: "Red", size: "Small", price: 7800, available: true }
      ]
    },
    {
      id: 3,
      name: "Christian Louboutin So Kate 120mm",
      brand: "Christian Louboutin",
      price: 795,
      originalPrice: 895,
      imageUrl: "/api/placeholder/300/400",
      category: "Shoes",
      collection: "Statement Pieces",
      inStock: true,
      priceDropAlert: true,
      addedDate: "2024-03-10",
      priority: "medium",
      notes: "Perfect red sole statement piece",
      availability: "In Stock",
      retailer: "Louboutin Boutique",
      color: "Black Patent",
      size: "38",
      priceHistory: [
        { date: "2024-03-10", price: 895 },
        { date: "2024-03-20", price: 850 },
        { date: "2024-04-01", price: 795 }
      ],
      stylingTips: ["Elongates legs beautifully", "Perfect with midi dresses"],
      sustainability: "Quality materials for longevity",
      craftmanship: "Italian handcrafted excellence",
      resaleValue: 75,
      investmentScore: 82,
      trendScore: 90,
      occasionTags: ["Evening", "Business", "Special Events"],
      seasonTags: ["Fall", "Winter", "Spring"],
      coordinates: ["Pencil Skirt", "Blazer", "Statement Jewelry"],
      variants: [
        { color: "Black Patent", size: "38", price: 795, available: true },
        { color: "Nude Patent", size: "38", price: 795, available: true },
        { color: "Red Patent", size: "38", price: 850, available: false }
      ]
    },
    {
      id: 4,
      name: "The Row Margaux 15 Bag",
      brand: "The Row",
      price: 4990,
      originalPrice: 4990,
      imageUrl: "/api/placeholder/300/400",
      category: "Handbags",
      collection: "Minimalist Luxury",
      inStock: true,
      priceDropAlert: false,
      addedDate: "2024-04-01",
      priority: "high",
      notes: "Ultimate minimalist luxury piece",
      availability: "Limited Stock",
      retailer: "The Row",
      color: "Black",
      size: "15",
      priceHistory: [
        { date: "2024-04-01", price: 4990 }
      ],
      stylingTips: ["Perfect for understated elegance", "Pairs with monochrome outfits"],
      sustainability: "Ethically sourced materials",
      craftmanship: "Minimalist perfection",
      resaleValue: 80,
      investmentScore: 88,
      trendScore: 92,
      occasionTags: ["Business", "Casual Luxury", "Travel"],
      seasonTags: ["All Season"],
      coordinates: ["Cashmere Sweater", "Tailored Trousers", "Minimal Jewelry"]
    },
    {
      id: 5,
      name: "Bottega Veneta Intrecciato Clutch",
      brand: "Bottega Veneta",
      price: 1650,
      originalPrice: 1650,
      imageUrl: "/api/placeholder/300/400",
      category: "Handbags",
      collection: "Evening Essentials",
      inStock: true,
      priceDropAlert: false,
      addedDate: "2024-03-25",
      priority: "low",
      notes: "For special evening events",
      availability: "In Stock",
      retailer: "Bottega Veneta",
      color: "Fondant",
      size: "Medium",
      priceHistory: [
        { date: "2024-03-25", price: 1650 }
      ],
      stylingTips: ["Perfect for cocktail events", "Pairs with minimalist jewelry"],
      sustainability: "Vegetable-tanned leather",
      craftmanship: "Signature intrecciato weave",
      resaleValue: 70,
      investmentScore: 78,
      trendScore: 85,
      occasionTags: ["Evening", "Cocktail", "Formal"],
      seasonTags: ["All Season"],
      coordinates: ["Silk Dress", "Strappy Heels", "Delicate Bracelet"]
    },
    {
      id: 6,
      name: "Cartier Love Bracelet",
      brand: "Cartier",
      price: 7350,
      originalPrice: 7350,
      imageUrl: "/api/placeholder/300/400",
      category: "Jewelry",
      collection: "Fine Jewelry",
      inStock: true,
      priceDropAlert: false,
      addedDate: "2024-04-15",
      priority: "high",
      notes: "Iconic investment jewelry piece",
      availability: "In Stock",
      retailer: "Cartier",
      color: "Yellow Gold",
      size: "17",
      priceHistory: [
        { date: "2024-04-15", price: 7350 }
      ],
      stylingTips: ["Stackable with other bracelets", "Perfect everyday luxury piece"],
      sustainability: "Responsibly sourced gold",
      craftmanship: "Swiss precision craftsmanship",
      resaleValue: 88,
      investmentScore: 94,
      trendScore: 87,
      occasionTags: ["Everyday", "Special Occasions", "Business"],
      seasonTags: ["All Season"],
      coordinates: ["Silk Blouse", "Tailored Blazer", "Diamond Studs"]
    }
  ];

  const mockCollections: Collection[] = [
    {
      id: 1,
      name: "Luxury Investments",
      description: "High-value pieces with strong resale value and timeless appeal",
      itemCount: 12,
      totalValue: 84500,
      color: "purple",
      tags: ["Investment", "Luxury", "Resale Value"],
      createdDate: "2024-01-10",
      lastUpdated: "2024-04-20",
      isPublic: false,
      collaborators: []
    },
    {
      id: 2,
      name: "Timeless Classics",
      description: "Pieces that never go out of style",
      itemCount: 8,
      totalValue: 32400,
      color: "blue",
      tags: ["Classic", "Timeless", "Versatile"],
      createdDate: "2024-01-15",
      lastUpdated: "2024-04-18",
      isPublic: true,
      collaborators: ["@fashionista", "@styleguide"]
    },
    {
      id: 3,
      name: "Statement Pieces",
      description: "Bold items that make an impact",
      itemCount: 15,
      totalValue: 18200,
      color: "red",
      tags: ["Statement", "Bold", "Trendy"],
      createdDate: "2024-02-01",
      lastUpdated: "2024-04-19",
      isPublic: false,
      collaborators: []
    },
    {
      id: 4,
      name: "Evening Essentials",
      description: "Perfect pieces for special occasions",
      itemCount: 6,
      totalValue: 12800,
      color: "gold",
      tags: ["Evening", "Formal", "Special Occasions"],
      createdDate: "2024-02-15",
      lastUpdated: "2024-04-17",
      isPublic: true,
      collaborators: []
    },
    {
      id: 5,
      name: "Minimalist Luxury",
      description: "Clean, sophisticated, understated pieces",
      itemCount: 4,
      totalValue: 19960,
      color: "gray",
      tags: ["Minimalist", "Sophisticated", "Clean Lines"],
      createdDate: "2024-03-01",
      lastUpdated: "2024-04-16",
      isPublic: false,
      collaborators: ["@minimalist_style"]
    },
    {
      id: 6,
      name: "Fine Jewelry",
      description: "Investment jewelry and precious pieces",
      itemCount: 7,
      totalValue: 28500,
      color: "yellow",
      tags: ["Jewelry", "Investment", "Precious"],
      createdDate: "2024-03-15",
      lastUpdated: "2024-04-20",
      isPublic: false,
      collaborators: []
    }
  ];

  // Utility Functions
  const openModal = (modalName: string) => {
    setModals(prev => ({ ...prev, [modalName]: true }));
  };

  const closeModal = (modalName: string) => {
    setModals(prev => ({ ...prev, [modalName]: false }));
  };

  const handleCreateWishlist = () => {
    if (newWishlist.name.trim() && newWishlist.brand.trim()) {
      toast({
        title: "Item Added to Wishlist",
        description: `"${newWishlist.name}" by ${newWishlist.brand} has been added to your wishlist.`,
      });
      setNewWishlist({
        name: "",
        description: "",
        category: "",
        brand: "",
        price: "",
        originalPrice: "",
        imageUrl: "",
        retailer: "",
        color: "",
        size: "",
        priority: "medium",
        notes: "",
        collection: "none",
        priceDropAlert: true,
        tags: [] as string[],
        occasionTags: [] as string[],
        seasonTags: [] as string[]
      });
      closeModal('createWishlist');
    }
  };

  const handleCreateCollection = () => {
    if (newCollection.name.trim()) {
      toast({
        title: "Collection Created",
        description: `"${newCollection.name}" has been created successfully.`,
      });
      setNewCollection({ name: "", description: "", color: "blue", tags: [], isPublic: false });
      closeModal('createCollection');
    }
  };

  const handleBulkAction = () => {
    if (selectedItems.length > 0 && bulkEditData.action) {
      toast({
        title: "Bulk Action Applied",
        description: `Applied ${bulkEditData.action} to ${selectedItems.length} items.`,
      });
      setSelectedItems([]);
      setBulkEditData({ action: "", collection: "none", priority: "", notes: "" });
      closeModal('bulkEdit');
    }
  };

  const handleItemAction = (action: string, itemId: number) => {
    const item = mockWishlistItems.find(item => item.id === itemId);
    switch (action) {
      case 'remove':
        toast({
          title: "Item Removed",
          description: `"${item?.name}" has been removed from your wishlist.`,
        });
        break;
      case 'move':
        openModal('moveItems');
        setSelectedItems([itemId]);
        break;
      case 'quickBuy':
        setSelectedProduct(item || null);
        openModal('quickBuy');
        break;
      case 'details':
        setSelectedProduct(item || null);
        openModal('itemDetails');
        break;
    }
  };

  const filteredItems = mockWishlistItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCollection = selectedCollection === 'all' || item.collection === selectedCollection;
    const matchesBrand = filters.brand === 'all' || item.brand === filters.brand;
    const matchesCategory = filters.category === 'all' || item.category === filters.category;
    const matchesAvailability = filters.availability === 'all' || 
      (filters.availability === 'inStock' && item.inStock) ||
      (filters.availability === 'outOfStock' && !item.inStock);
    const matchesPriority = filters.priority === 'all' || item.priority === filters.priority;
    
    return matchesSearch && matchesCollection && matchesBrand && matchesCategory && matchesAvailability && matchesPriority;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime();
      case 'oldest':
        return new Date(a.addedDate).getTime() - new Date(b.addedDate).getTime();
      case 'priceHigh':
        return b.price - a.price;
      case 'priceLow':
        return a.price - b.price;
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      case 'brand':
        return a.brand.localeCompare(b.brand);
      default:
        return 0;
    }
  });

  const totalValue = filteredItems.reduce((sum, item) => sum + item.price, 0);
  const avgPrice = filteredItems.length > 0 ? totalValue / filteredItems.length : 0;

  return (
    <div className="min-h-screen bg-white">
      {/* Premium Header */}
      <div className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Badge className="bg-black text-white px-4 py-2 text-sm font-medium">
                  Premium Wishlist
                </Badge>
                <Badge variant="outline" className="border-black text-black">
                  {mockCollections.length} Collections
                </Badge>
                <Badge variant="outline" className="border-black text-black">
                  {mockWishlistItems.length} Items
                </Badge>
              </div>
              <div>
                <h1 className="text-5xl font-bold text-black leading-tight">
                  Advanced Wishlist Manager
                </h1>
                <p className="text-xl text-gray-600 mt-2 max-w-3xl">
                  Organize, track, and manage your fashion desires with intelligent collections, 
                  price monitoring, and smart recommendations.
                </p>
              </div>
            </div>

            <div className="text-right space-y-3">
              <div className="text-3xl font-bold text-black">
                ${totalValue.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Total Wishlist Value</div>
              <div className="flex gap-2">
                <Button 
                  onClick={() => openModal('createWishlist')}
                  className="bg-black text-white hover:bg-gray-800"
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Create Wishlist
                </Button>
                <Button 
                  onClick={() => openModal('createCollection')}
                  className="bg-white text-black border border-black hover:bg-gray-50"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  New Collection
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => openModal('analytics')}
                  className="border-black text-black hover:bg-black hover:text-white"
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Analytics
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            {[
              { label: 'Average Item Value', value: `$${Math.round(avgPrice).toLocaleString()}`, icon: Calculator },
              { label: 'Price Alerts Active', value: mockWishlistItems.filter(i => i.priceDropAlert).length, icon: Bell },
              { label: 'Out of Stock Items', value: mockWishlistItems.filter(i => !i.inStock).length, icon: AlertTriangle },
              { label: 'Investment Score', value: `${Math.round(mockWishlistItems.reduce((sum, i) => sum + i.investmentScore, 0) / mockWishlistItems.length)}%`, icon: TrendingUp }
            ].map((stat, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 rounded-lg border">
                <div className="flex items-center justify-center mb-2">
                  <stat.icon className="h-6 w-6 text-black" />
                </div>
                <div className="text-2xl font-bold text-black">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Interface */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <div className="flex items-center justify-between">
            <TabsList className="grid w-auto grid-cols-6 bg-gray-50 p-1">
              <TabsTrigger 
                value="my-collections" 
                className="px-6 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                My Collections
              </TabsTrigger>
              <TabsTrigger 
                value="all-items" 
                className="px-6 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                All Items
              </TabsTrigger>
              <TabsTrigger 
                value="price-tracker" 
                className="px-6 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                Price Tracker
              </TabsTrigger>
              <TabsTrigger 
                value="trends" 
                className="px-6 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                Trends
              </TabsTrigger>
              <TabsTrigger 
                value="recommendations" 
                className="px-6 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                AI Suggestions
              </TabsTrigger>
              <TabsTrigger 
                value="settings" 
                className="px-6 py-3 data-[state=active]:bg-black data-[state=active]:text-white"
              >
                Settings
              </TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
              <div className="flex items-center border border-gray-300 rounded-md">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className={viewMode === 'grid' ? 'bg-black text-white' : ''}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className={viewMode === 'list' ? 'bg-black text-white' : ''}
                >
                  <List className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'table' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('table')}
                  className={viewMode === 'table' ? 'bg-black text-white' : ''}
                >
                  <FileText className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Advanced Search & Filters */}
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Primary Search */}
                <div className="flex items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                      placeholder="Search items, brands, collections..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 h-12 text-lg border-gray-300 focus:border-black"
                    />
                  </div>
                  <Select value={selectedCollection} onValueChange={setSelectedCollection}>
                    <SelectTrigger className="w-48 h-12 border-gray-300">
                      <SelectValue placeholder="All Collections" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Collections</SelectItem>
                      {mockCollections.map(collection => (
                        <SelectItem key={collection.id} value={collection.name}>
                          {collection.name} ({collection.itemCount})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40 h-12 border-gray-300">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="oldest">Oldest First</SelectItem>
                      <SelectItem value="priceHigh">Price: High to Low</SelectItem>
                      <SelectItem value="priceLow">Price: Low to High</SelectItem>
                      <SelectItem value="priority">Priority</SelectItem>
                      <SelectItem value="brand">Brand A-Z</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Advanced Filters */}
                {showAdvancedFilters && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg border">
                    <Select value={filters.brand} onValueChange={(value) => setFilters(prev => ({...prev, brand: value}))}>
                      <SelectTrigger className="border-gray-300">
                        <SelectValue placeholder="All Brands" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Brands</SelectItem>
                        <SelectItem value="Hermès">Hermès</SelectItem>
                        <SelectItem value="Chanel">Chanel</SelectItem>
                        <SelectItem value="Christian Louboutin">Christian Louboutin</SelectItem>
                        <SelectItem value="The Row">The Row</SelectItem>
                        <SelectItem value="Bottega Veneta">Bottega Veneta</SelectItem>
                        <SelectItem value="Cartier">Cartier</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={filters.category} onValueChange={(value) => setFilters(prev => ({...prev, category: value}))}>
                      <SelectTrigger className="border-gray-300">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="Handbags">Handbags</SelectItem>
                        <SelectItem value="Shoes">Shoes</SelectItem>
                        <SelectItem value="Jewelry">Jewelry</SelectItem>
                        <SelectItem value="Clothing">Clothing</SelectItem>
                        <SelectItem value="Accessories">Accessories</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={filters.priority} onValueChange={(value) => setFilters(prev => ({...prev, priority: value}))}>
                      <SelectTrigger className="border-gray-300">
                        <SelectValue placeholder="All Priorities" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Priorities</SelectItem>
                        <SelectItem value="high">High Priority</SelectItem>
                        <SelectItem value="medium">Medium Priority</SelectItem>
                        <SelectItem value="low">Low Priority</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={filters.availability} onValueChange={(value) => setFilters(prev => ({...prev, availability: value}))}>
                      <SelectTrigger className="border-gray-300">
                        <SelectValue placeholder="Availability" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Items</SelectItem>
                        <SelectItem value="inStock">In Stock</SelectItem>
                        <SelectItem value="outOfStock">Out of Stock</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Bulk Actions */}
                {selectedItems.length > 0 && (
                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={selectedItems.length === sortedItems.length}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedItems(sortedItems.map(item => item.id));
                          } else {
                            setSelectedItems([]);
                          }
                        }}
                      />
                      <span className="font-medium text-blue-900">
                        {selectedItems.length} item{selectedItems.length !== 1 ? 's' : ''} selected
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openModal('bulkEdit')}
                        className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                      >
                        <Edit className="h-3 w-3 mr-1" />
                        Bulk Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openModal('moveItems')}
                        className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                      >
                        <Move className="h-3 w-3 mr-1" />
                        Move
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedItems([])}
                        className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                      >
                        <X className="h-3 w-3 mr-1" />
                        Clear
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Collections Tab */}
          <TabsContent value="my-collections" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockCollections.map((collection) => (
                <Card key={collection.id} className="border-gray-200 hover:border-black transition-colors hover:shadow-lg">
                  <CardHeader className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full bg-${collection.color}-500`} />
                        <Badge variant={collection.isPublic ? "default" : "outline"} className="text-xs">
                          {collection.isPublic ? "Public" : "Private"}
                        </Badge>
                      </div>
                      <Button variant="ghost" size="sm" className="text-gray-500">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="space-y-2">
                      <CardTitle className="text-black text-xl">{collection.name}</CardTitle>
                      <CardDescription>{collection.description}</CardDescription>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Items</span>
                        <p className="font-semibold text-black text-lg">{collection.itemCount}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Total Value</span>
                        <p className="font-semibold text-black text-lg">${collection.totalValue.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Created</span>
                        <p className="text-black">{new Date(collection.createdDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Updated</span>
                        <p className="text-black">{new Date(collection.lastUpdated).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-medium text-black">Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        {collection.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs border-gray-300 text-gray-600">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {collection.collaborators.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="font-medium text-black">Collaborators</h4>
                        <div className="flex flex-wrap gap-2">
                          {collection.collaborators.map((collaborator) => (
                            <Badge key={collaborator} className="text-xs bg-green-100 text-green-800">
                              {collaborator}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        className="flex-1 bg-black text-white hover:bg-gray-800"
                        onClick={() => {
                          setSelectedCollection(collection.name);
                          setActiveTab('all-items');
                        }}
                      >
                        View Items
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
                      >
                        <Share2 className="h-3 w-3 mr-1" />
                        Share
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* All Items Tab */}
          <TabsContent value="all-items" className="space-y-6">
            <div className="text-sm text-gray-600 mb-4">
              Showing {sortedItems.length} of {mockWishlistItems.length} items
              {selectedCollection !== 'all' && (
                <span> from "{selectedCollection}"</span>
              )}
            </div>

            {viewMode === 'grid' && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sortedItems.map((item) => (
                  <Card 
                    key={item.id} 
                    className={`group overflow-hidden border-gray-200 hover:border-black transition-all duration-300 hover:shadow-xl ${
                      selectedItems.includes(item.id) ? 'ring-2 ring-black' : ''
                    }`}
                  >
                    {/* Image Section */}
                    <div className="relative overflow-hidden">
                      <img 
                        src={item.imageUrl} 
                        alt={item.name}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300" />
                      
                      {/* Overlay Elements */}
                      <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                        <div className="flex flex-col gap-2">
                          <Badge className={`${
                            item.priority === 'high' ? 'bg-red-100 text-red-800' :
                            item.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {item.priority.charAt(0).toUpperCase() + item.priority.slice(1)}
                          </Badge>
                          {item.priceDropAlert && (
                            <Badge className="bg-blue-100 text-blue-800">
                              <TrendingDown className="h-3 w-3 mr-1" />
                              Price Alert
                            </Badge>
                          )}
                          {!item.inStock && (
                            <Badge className="bg-gray-100 text-gray-800">
                              Out of Stock
                            </Badge>
                          )}
                        </div>
                        <Checkbox
                          checked={selectedItems.includes(item.id)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedItems(prev => [...prev, item.id]);
                            } else {
                              setSelectedItems(prev => prev.filter(id => id !== item.id));
                            }
                          }}
                          className="bg-white border-gray-300"
                        />
                      </div>

                      <div className="absolute bottom-4 right-4">
                        <div className="flex items-center gap-2 text-white text-sm">
                          <Eye className="h-4 w-4" />
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleItemAction('details', item.id)}
                            className="text-white hover:text-white hover:bg-white/20 p-1 h-auto"
                          >
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Content Section */}
                    <CardContent className="p-6 space-y-4">
                      {/* Brand & Title */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="border-black text-black text-xs">
                            {item.brand}
                          </Badge>
                          <span className="text-xs text-gray-500">{item.category}</span>
                        </div>
                        <h3 className="font-semibold text-black line-clamp-2 text-lg">
                          {item.name}
                        </h3>
                      </div>

                      {/* Price & Investment Info */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-2xl font-bold text-black">
                              ${item.price.toLocaleString()}
                            </div>
                            {item.originalPrice > item.price && (
                              <div className="text-sm text-gray-500 line-through">
                                ${item.originalPrice.toLocaleString()}
                              </div>
                            )}
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium text-green-600">
                              {item.investmentScore}% Investment
                            </div>
                            <div className="text-xs text-gray-500">
                              {item.resaleValue}% Resale Value
                            </div>
                          </div>
                        </div>

                        {/* Progress bars */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-600">Investment Score</span>
                            <span className="font-medium">{item.investmentScore}%</span>
                          </div>
                          <Progress value={item.investmentScore} className="h-2" />
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-600">Trend Score</span>
                            <span className="font-medium">{item.trendScore}%</span>
                          </div>
                          <Progress value={item.trendScore} className="h-2" />
                        </div>
                      </div>

                      {/* Tags & Occasions */}
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-1">
                          {item.occasionTags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs border-gray-300 text-gray-600">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Notes */}
                      {item.notes && (
                        <div className="text-sm text-gray-600 line-clamp-2">
                          {item.notes}
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex gap-2 pt-2">
                        <Button 
                          size="sm" 
                          className="flex-1 bg-black text-white hover:bg-gray-800"
                          onClick={() => handleItemAction('quickBuy', item.id)}
                          disabled={!item.inStock}
                        >
                          {item.inStock ? (
                            <>
                              <ShoppingCart className="h-3 w-3 mr-1" />
                              Quick Buy
                            </>
                          ) : (
                            <>
                              <Bell className="h-3 w-3 mr-1" />
                              Notify Me
                            </>
                          )}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleItemAction('move', item.id)}
                          className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
                        >
                          <Move className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleItemAction('remove', item.id)}
                          className="border-red-300 text-red-700 hover:border-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {viewMode === 'list' && (
              <div className="space-y-4">
                {sortedItems.map((item) => (
                  <Card 
                    key={item.id} 
                    className={`border-gray-200 hover:border-black transition-colors ${
                      selectedItems.includes(item.id) ? 'ring-2 ring-black' : ''
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center gap-6">
                        <Checkbox
                          checked={selectedItems.includes(item.id)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedItems(prev => [...prev, item.id]);
                            } else {
                              setSelectedItems(prev => prev.filter(id => id !== item.id));
                            }
                          }}
                        />
                        
                        <img 
                          src={item.imageUrl} 
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg border border-gray-200"
                        />
                        
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
                          <div className="md:col-span-2">
                            <h3 className="font-semibold text-black">{item.name}</h3>
                            <p className="text-gray-600">{item.brand}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">
                                {item.category}
                              </Badge>
                              <Badge className={`text-xs ${
                                item.priority === 'high' ? 'bg-red-100 text-red-800' :
                                item.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-green-100 text-green-800'
                              }`}>
                                {item.priority}
                              </Badge>
                            </div>
                          </div>
                          
                          <div>
                            <div className="font-bold text-black">${item.price.toLocaleString()}</div>
                            {item.originalPrice > item.price && (
                              <div className="text-sm text-gray-500 line-through">
                                ${item.originalPrice.toLocaleString()}
                              </div>
                            )}
                          </div>
                          
                          <div className="text-center">
                            <div className={`text-sm font-medium ${item.inStock ? 'text-green-600' : 'text-red-600'}`}>
                              {item.inStock ? 'In Stock' : 'Out of Stock'}
                            </div>
                            <div className="text-xs text-gray-500">{item.retailer}</div>
                          </div>
                          
                          <div className="text-center">
                            <div className="text-sm font-medium text-black">{item.investmentScore}%</div>
                            <div className="text-xs text-gray-500">Investment Score</div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              className="bg-black text-white hover:bg-gray-800"
                              onClick={() => handleItemAction('quickBuy', item.id)}
                              disabled={!item.inStock}
                            >
                              {item.inStock ? 'Buy' : 'Notify'}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleItemAction('details', item.id)}
                              className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
                            >
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleItemAction('remove', item.id)}
                              className="border-red-300 text-red-700 hover:border-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {viewMode === 'table' && (
              <Card className="border-gray-200">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b border-gray-200 bg-gray-50">
                        <tr>
                          <th className="text-left p-4">
                            <Checkbox
                              checked={selectedItems.length === sortedItems.length}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setSelectedItems(sortedItems.map(item => item.id));
                                } else {
                                  setSelectedItems([]);
                                }
                              }}
                            />
                          </th>
                          <th className="text-left p-4 font-semibold text-black">Item</th>
                          <th className="text-left p-4 font-semibold text-black">Brand</th>
                          <th className="text-left p-4 font-semibold text-black">Price</th>
                          <th className="text-left p-4 font-semibold text-black">Status</th>
                          <th className="text-left p-4 font-semibold text-black">Priority</th>
                          <th className="text-left p-4 font-semibold text-black">Investment</th>
                          <th className="text-left p-4 font-semibold text-black">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sortedItems.map((item) => (
                          <tr 
                            key={item.id} 
                            className={`border-b border-gray-100 hover:bg-gray-50 ${
                              selectedItems.includes(item.id) ? 'bg-blue-50' : ''
                            }`}
                          >
                            <td className="p-4">
                              <Checkbox
                                checked={selectedItems.includes(item.id)}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setSelectedItems(prev => [...prev, item.id]);
                                  } else {
                                    setSelectedItems(prev => prev.filter(id => id !== item.id));
                                  }
                                }}
                              />
                            </td>
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                <img 
                                  src={item.imageUrl} 
                                  alt={item.name}
                                  className="w-12 h-12 object-cover rounded border border-gray-200"
                                />
                                <div>
                                  <div className="font-medium text-black">{item.name}</div>
                                  <div className="text-sm text-gray-600">{item.category}</div>
                                </div>
                              </div>
                            </td>
                            <td className="p-4 font-medium text-black">{item.brand}</td>
                            <td className="p-4">
                              <div className="font-bold text-black">${item.price.toLocaleString()}</div>
                              {item.originalPrice > item.price && (
                                <div className="text-sm text-gray-500 line-through">
                                  ${item.originalPrice.toLocaleString()}
                                </div>
                              )}
                            </td>
                            <td className="p-4">
                              <Badge className={`${item.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {item.inStock ? 'In Stock' : 'Out of Stock'}
                              </Badge>
                            </td>
                            <td className="p-4">
                              <Badge className={`${
                                item.priority === 'high' ? 'bg-red-100 text-red-800' :
                                item.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-green-100 text-green-800'
                              }`}>
                                {item.priority}
                              </Badge>
                            </td>
                            <td className="p-4">
                              <div className="text-sm font-medium text-black">{item.investmentScore}%</div>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center gap-1">
                                <Button
                                  size="sm"
                                  className="bg-black text-white hover:bg-gray-800"
                                  onClick={() => handleItemAction('quickBuy', item.id)}
                                  disabled={!item.inStock}
                                >
                                  <ShoppingCart className="h-3 w-3" />
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleItemAction('details', item.id)}
                                  className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
                                >
                                  <Eye className="h-3 w-3" />
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleItemAction('remove', item.id)}
                                  className="border-red-300 text-red-700 hover:border-red-500 hover:text-red-700"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Price Tracker Tab */}
          <TabsContent value="price-tracker" className="space-y-6">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-black">Price Tracker & Alerts</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Monitor price changes, set alerts, and track investment performance across your wishlist.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Items Tracked', value: mockWishlistItems.filter(i => i.priceDropAlert).length, icon: Target, color: 'blue' },
                { label: 'Active Alerts', value: '12', icon: Bell, color: 'yellow' },
                { label: 'Price Drops This Week', value: '3', icon: TrendingDown, color: 'green' },
                { label: 'Avg. Savings', value: '15%', icon: DollarSign, color: 'purple' }
              ].map((stat, index) => (
                <Card key={index} className="border-gray-200 text-center">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-center mb-3">
                      <div className={`p-3 rounded-full bg-${stat.color}-100`}>
                        <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-black mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Price History Chart */}
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black">Price Trends</CardTitle>
                  <CardDescription>Track price movements across your wishlist items</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockWishlistItems.slice(0, 3).map((item) => (
                      <div key={item.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <img src={item.imageUrl} alt={item.name} className="w-10 h-10 object-cover rounded border" />
                            <div>
                              <div className="font-medium text-black text-sm">{item.name}</div>
                              <div className="text-xs text-gray-600">{item.brand}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-black">${item.price.toLocaleString()}</div>
                            {item.originalPrice > item.price && (
                              <div className="text-xs text-green-600">
                                -{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
                              </div>
                            )}
                          </div>
                        </div>
                        <Progress 
                          value={100 - ((item.price / item.originalPrice) * 100)} 
                          className="h-2" 
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Alerts */}
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black">Recent Alerts</CardTitle>
                  <CardDescription>Latest price drops and restock notifications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { item: 'Hermès Birkin 35', type: 'Price Drop', amount: '$3,000', time: '2 hours ago', color: 'green' },
                      { item: 'Chanel Classic Flap', type: 'Back in Stock', amount: '', time: '5 hours ago', color: 'blue' },
                      { item: 'Louboutin So Kate', type: 'Price Drop', amount: '$100', time: '1 day ago', color: 'green' },
                      { item: 'The Row Margaux', type: 'Limited Stock', amount: '3 left', time: '2 days ago', color: 'yellow' }
                    ].map((alert, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full bg-${alert.color}-500`} />
                          <div>
                            <div className="font-medium text-black text-sm">{alert.item}</div>
                            <div className="text-xs text-gray-600">{alert.type}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          {alert.amount && (
                            <div className={`font-medium text-sm text-${alert.color}-600`}>
                              {alert.amount}
                            </div>
                          )}
                          <div className="text-xs text-gray-500">{alert.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Trends Tab */}
          <TabsContent value="trends" className="space-y-6">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-black">Fashion Trends & Insights</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover trending items, seasonal recommendations, and investment insights.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Trending Now */}
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Flame className="h-5 w-5" />
                    Trending Now
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: 'Minimalist Bags', growth: '+45%', color: 'green' },
                      { name: 'Statement Jewelry', growth: '+32%', color: 'green' },
                      { name: 'Classic Heels', growth: '+28%', color: 'green' },
                      { name: 'Vintage Accessories', growth: '+15%', color: 'yellow' }
                    ].map((trend, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="font-medium text-black">{trend.name}</div>
                        <Badge className={`bg-${trend.color}-100 text-${trend.color}-800`}>
                          {trend.growth}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Investment Insights */}
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Investment Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { category: 'Luxury Handbags', score: 92, recommendation: 'Strong Buy' },
                      { category: 'Fine Jewelry', score: 88, recommendation: 'Buy' },
                      { category: 'Designer Shoes', score: 75, recommendation: 'Hold' },
                      { category: 'Statement Pieces', score: 68, recommendation: 'Watch' }
                    ].map((insight, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-black">{insight.category}</span>
                          <Badge variant="outline" className="border-black text-black">
                            {insight.recommendation}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={insight.score} className="flex-1 h-2" />
                          <span className="text-sm font-medium text-black">{insight.score}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Seasonal Recommendations */}
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Spring 2025 Picks
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { item: 'Pastel Mini Bags', match: '95%' },
                      { item: 'Floral Print Dresses', match: '88%' },
                      { item: 'Strappy Sandals', match: '82%' },
                      { item: 'Light Jewelry', match: '76%' }
                    ].map((pick, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="font-medium text-black">{pick.item}</div>
                        <div className="text-sm text-gray-600">{pick.match} match</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* AI Recommendations Tab */}
          <TabsContent value="recommendations" className="space-y-6">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-black">AI-Powered Recommendations</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Personalized suggestions based on your style preferences and wishlist patterns.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockWishlistItems.slice(0, 3).map((item, index) => (
                <Card key={index} className="border-gray-200 hover:border-black transition-colors">
                  <div className="relative">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name}
                      className="w-full h-48 object-cover"
                    />
                    <Badge className="absolute top-3 left-3 bg-purple-100 text-purple-800">
                      <Sparkles className="h-3 w-3 mr-1" />
                      AI Pick
                    </Badge>
                    <Badge className="absolute top-3 right-3 bg-white text-black">
                      {95 - index * 3}% Match
                    </Badge>
                  </div>
                  <CardContent className="p-4 space-y-3">
                    <div>
                      <h3 className="font-semibold text-black">{item.name}</h3>
                      <p className="text-gray-600">{item.brand}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-black">${item.price.toLocaleString()}</div>
                      <Badge className="bg-green-100 text-green-800">
                        {item.investmentScore}% Investment Score
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Recommended based on your preference for {item.category.toLowerCase()} and {item.brand} items.
                    </div>
                    <Button className="w-full bg-black text-white hover:bg-gray-800">
                      <Heart className="h-4 w-4 mr-2" />
                      Add to Wishlist
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-black">Wishlist Settings</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Customize your wishlist experience, notifications, and privacy settings.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Notification Settings */}
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black">Notification Preferences</CardTitle>
                  <CardDescription>Choose what alerts you want to receive</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(notificationSettings).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <Label htmlFor={key} className="text-black">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </Label>
                      <Switch
                        id={key}
                        checked={value}
                        onCheckedChange={(checked) => 
                          setNotificationSettings(prev => ({ ...prev, [key]: checked }))
                        }
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Privacy & Sharing */}
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black">Privacy & Sharing</CardTitle>
                  <CardDescription>Control who can see your wishlist</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-black">Public Profile</Label>
                      <Switch defaultChecked={false} />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="text-black">Share Collections</Label>
                      <Switch defaultChecked={true} />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="text-black">Allow Collaborations</Label>
                      <Switch defaultChecked={true} />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Export & Backup</h4>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        onClick={() => openModal('exportData')}
                        className="border-gray-300 text-gray-700 hover:border-black hover:text-black"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export Data
                      </Button>
                      <Button variant="outline" className="border-gray-300 text-gray-700 hover:border-black hover:text-black">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Sync Cloud
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Modals */}
      
      {/* Create Collection Modal */}
      <Dialog open={modals.createCollection} onOpenChange={() => closeModal('createCollection')}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-black">Create New Collection</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="collectionName" className="text-black">Collection Name</Label>
              <Input
                id="collectionName"
                value={newCollection.name}
                onChange={(e) => setNewCollection(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter collection name..."
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="collectionDescription" className="text-black">Description</Label>
              <Textarea
                id="collectionDescription"
                value={newCollection.description}
                onChange={(e) => setNewCollection(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe your collection..."
                className="mt-1"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-black">Color Theme</Label>
                <Select 
                  value={newCollection.color} 
                  onValueChange={(value) => setNewCollection(prev => ({ ...prev, color: value }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="blue">Blue</SelectItem>
                    <SelectItem value="purple">Purple</SelectItem>
                    <SelectItem value="red">Red</SelectItem>
                    <SelectItem value="green">Green</SelectItem>
                    <SelectItem value="yellow">Yellow</SelectItem>
                    <SelectItem value="gray">Gray</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="isPublic"
                    checked={newCollection.isPublic}
                    onCheckedChange={(checked) => setNewCollection(prev => ({ ...prev, isPublic: checked }))}
                  />
                  <Label htmlFor="isPublic" className="text-black">Public</Label>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button 
                variant="outline" 
                onClick={() => closeModal('createCollection')}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleCreateCollection}
                className="bg-black text-white hover:bg-gray-800"
              >
                Create Collection
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Bulk Edit Modal */}
      <Dialog open={modals.bulkEdit} onOpenChange={() => closeModal('bulkEdit')}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-black">
              Bulk Edit ({selectedItems.length} items)
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-black">Action</Label>
              <Select 
                value={bulkEditData.action} 
                onValueChange={(value) => setBulkEditData(prev => ({ ...prev, action: value }))}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Choose action..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="move">Move to Collection</SelectItem>
                  <SelectItem value="priority">Change Priority</SelectItem>
                  <SelectItem value="notes">Add Notes</SelectItem>
                  <SelectItem value="alerts">Toggle Price Alerts</SelectItem>
                  <SelectItem value="remove">Remove Items</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {bulkEditData.action === 'move' && (
              <div>
                <Label className="text-black">Target Collection</Label>
                <Select 
                  value={bulkEditData.collection} 
                  onValueChange={(value) => setBulkEditData(prev => ({ ...prev, collection: value }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select collection..." />
                  </SelectTrigger>
                  <SelectContent>
                    {mockCollections.map(collection => (
                      <SelectItem key={collection.id} value={collection.name}>
                        {collection.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            
            {bulkEditData.action === 'priority' && (
              <div>
                <Label className="text-black">New Priority</Label>
                <Select 
                  value={bulkEditData.priority} 
                  onValueChange={(value) => setBulkEditData(prev => ({ ...prev, priority: value }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select priority..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
            
            {bulkEditData.action === 'notes' && (
              <div>
                <Label className="text-black">Add Note</Label>
                <Textarea
                  value={bulkEditData.notes}
                  onChange={(e) => setBulkEditData(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Enter note for selected items..."
                  className="mt-1"
                  rows={3}
                />
              </div>
            )}
            
            <div className="flex justify-end gap-2">
              <Button 
                variant="outline" 
                onClick={() => closeModal('bulkEdit')}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleBulkAction}
                className="bg-black text-white hover:bg-gray-800"
              >
                Apply Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Wishlist Dialog */}
      <Dialog open={modals.createWishlist} onOpenChange={() => closeModal('createWishlist')}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-3xl max-h-[90vh] overflow-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center">
              <Heart className="h-6 w-6 mr-2 text-red-500" />
              Create New Wishlist Item
            </DialogTitle>
          </DialogHeader>
          
          <div className="mt-6 space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-base font-medium">Item Name*</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="e.g., Hermès Birkin 35 Togo Leather"
                  value={newWishlist.name}
                  onChange={(e) => setNewWishlist({...newWishlist, name: e.target.value})}
                />
              </div>
              <div>
                <Label className="text-base font-medium">Brand*</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="e.g., Hermès"
                  value={newWishlist.brand}
                  onChange={(e) => setNewWishlist({...newWishlist, brand: e.target.value})}
                />
              </div>
            </div>

            {/* Category and Price */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label className="text-base font-medium">Category</Label>
                <Select value={newWishlist.category} onValueChange={(value) => setNewWishlist({...newWishlist, category: value})}>
                  <SelectTrigger className="bg-white border-2 border-black mt-2">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="handbags">Handbags</SelectItem>
                    <SelectItem value="shoes">Shoes</SelectItem>
                    <SelectItem value="clothing">Clothing</SelectItem>
                    <SelectItem value="jewelry">Jewelry</SelectItem>
                    <SelectItem value="accessories">Accessories</SelectItem>
                    <SelectItem value="beauty">Beauty</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-base font-medium">Current Price</Label>
                <Input 
                  type="number"
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="0"
                  value={newWishlist.price}
                  onChange={(e) => setNewWishlist({...newWishlist, price: e.target.value})}
                />
              </div>
              <div>
                <Label className="text-base font-medium">Original Price</Label>
                <Input 
                  type="number"
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="0"
                  value={newWishlist.originalPrice}
                  onChange={(e) => setNewWishlist({...newWishlist, originalPrice: e.target.value})}
                />
              </div>
            </div>

            {/* Product Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label className="text-base font-medium">Retailer</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="e.g., Hermès Boutique"
                  value={newWishlist.retailer}
                  onChange={(e) => setNewWishlist({...newWishlist, retailer: e.target.value})}
                />
              </div>
              <div>
                <Label className="text-base font-medium">Color</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="e.g., Étoupe"
                  value={newWishlist.color}
                  onChange={(e) => setNewWishlist({...newWishlist, color: e.target.value})}
                />
              </div>
              <div>
                <Label className="text-base font-medium">Size</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="e.g., 35cm"
                  value={newWishlist.size}
                  onChange={(e) => setNewWishlist({...newWishlist, size: e.target.value})}
                />
              </div>
            </div>

            {/* Priority and Collection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-base font-medium">Priority Level</Label>
                <Select value={newWishlist.priority} onValueChange={(value) => setNewWishlist({...newWishlist, priority: value})}>
                  <SelectTrigger className="bg-white border-2 border-black mt-2">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High Priority</SelectItem>
                    <SelectItem value="medium">Medium Priority</SelectItem>
                    <SelectItem value="low">Low Priority</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-base font-medium">Add to Collection</Label>
                <Select value={newWishlist.collection} onValueChange={(value) => setNewWishlist({...newWishlist, collection: value})}>
                  <SelectTrigger className="bg-white border-2 border-black mt-2">
                    <SelectValue placeholder="Select collection" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Collection</SelectItem>
                    <SelectItem value="Luxury Investments">Luxury Investments</SelectItem>
                    <SelectItem value="Timeless Classics">Timeless Classics</SelectItem>
                    <SelectItem value="Seasonal Favorites">Seasonal Favorites</SelectItem>
                    <SelectItem value="Designer Shoes">Designer Shoes</SelectItem>
                    <SelectItem value="Statement Jewelry">Statement Jewelry</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Image URL and Description */}
            <div className="space-y-4">
              <div>
                <Label className="text-base font-medium">Image URL</Label>
                <Input 
                  className="bg-white border-2 border-black text-black mt-2" 
                  placeholder="https://example.com/product-image.jpg"
                  value={newWishlist.imageUrl}
                  onChange={(e) => setNewWishlist({...newWishlist, imageUrl: e.target.value})}
                />
              </div>
              <div>
                <Label className="text-base font-medium">Description & Notes</Label>
                <Textarea
                  placeholder="Add your personal notes, styling ideas, or special details about this item..."
                  className="bg-white border-2 border-black text-black mt-2"
                  rows={4}
                  value={newWishlist.notes}
                  onChange={(e) => setNewWishlist({...newWishlist, notes: e.target.value})}
                />
              </div>
            </div>

            {/* Occasions and Seasons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-base font-medium">Occasions</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {["Business", "Evening", "Travel", "Casual", "Formal", "Weekend"].map((occasion) => (
                    <div key={occasion} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`occasion-${occasion}`}
                        checked={newWishlist.occasionTags.includes(occasion)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setNewWishlist({...newWishlist, occasionTags: [...newWishlist.occasionTags, occasion]});
                          } else {
                            setNewWishlist({...newWishlist, occasionTags: newWishlist.occasionTags.filter(t => t !== occasion)});
                          }
                        }}
                      />
                      <Label htmlFor={`occasion-${occasion}`} className="text-sm">{occasion}</Label>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-base font-medium">Seasons</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {["Spring", "Summer", "Fall", "Winter", "All Season"].map((season) => (
                    <div key={season} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`season-${season}`}
                        checked={newWishlist.seasonTags.includes(season)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setNewWishlist({...newWishlist, seasonTags: [...newWishlist.seasonTags, season]});
                          } else {
                            setNewWishlist({...newWishlist, seasonTags: newWishlist.seasonTags.filter(t => t !== season)});
                          }
                        }}
                      />
                      <Label htmlFor={`season-${season}`} className="text-sm">{season}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h4 className="font-medium text-black mb-3">Notification Preferences</h4>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-black">Price Drop Alerts</p>
                  <p className="text-sm text-gray-600">Get notified when the price drops</p>
                </div>
                <Switch 
                  checked={newWishlist.priceDropAlert}
                  onCheckedChange={(checked) => setNewWishlist({...newWishlist, priceDropAlert: checked})}
                />
              </div>
            </div>

            {/* Preview */}
            {(newWishlist.name || newWishlist.brand) && (
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border-2 border-blue-200">
                <h4 className="font-medium text-blue-800 mb-2">Preview</h4>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                    {newWishlist.imageUrl ? (
                      <img src={newWishlist.imageUrl} alt="Preview" className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <Heart className="h-6 w-6 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-blue-900">{newWishlist.name || "Item Name"}</div>
                    <div className="text-sm text-blue-700">{newWishlist.brand || "Brand"}</div>
                    {newWishlist.price && (
                      <div className="text-sm font-bold text-blue-800">${parseFloat(newWishlist.price).toLocaleString()}</div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end gap-2 pt-4 border-t border-gray-200">
              <Button 
                variant="outline" 
                onClick={() => closeModal('createWishlist')} 
                className="border-2 border-black text-black hover:bg-gray-50"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleCreateWishlist}
                disabled={!newWishlist.name.trim() || !newWishlist.brand.trim()}
                className="bg-black hover:bg-gray-800 text-white"
              >
                <Heart className="h-4 w-4 mr-2" />
                Add to Wishlist
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Item Details Modal */}
      <Dialog open={modals.itemDetails} onOpenChange={() => closeModal('itemDetails')}>
        <DialogContent className="max-w-4xl">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="text-black">{selectedProduct.name}</DialogTitle>
              </DialogHeader>
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <img 
                    src={selectedProduct.imageUrl} 
                    alt={selectedProduct.name}
                    className="w-full h-96 object-cover rounded-lg border border-gray-200"
                  />
                  
                  {selectedProduct.variants && selectedProduct.variants.length > 1 && (
                    <div>
                      <h4 className="font-semibold text-black mb-2">Available Variants</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {selectedProduct.variants.map((variant, index) => (
                          <div 
                            key={index}
                            className={`p-2 border rounded-lg text-sm ${
                              variant.available ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                            }`}
                          >
                            <div className="font-medium">{variant.color} - {variant.size}</div>
                            <div>${variant.price.toLocaleString()}</div>
                            <div className={`text-xs ${variant.available ? 'text-green-600' : 'text-red-600'}`}>
                              {variant.available ? 'Available' : 'Out of Stock'}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-black mb-2">{selectedProduct.name}</h3>
                    <p className="text-xl text-gray-600 mb-4">{selectedProduct.brand}</p>
                    
                    <div className="flex items-center gap-4 mb-4">
                      <div className="text-3xl font-bold text-black">
                        ${selectedProduct.price.toLocaleString()}
                      </div>
                      {selectedProduct.originalPrice > selectedProduct.price && (
                        <div className="text-lg text-gray-500 line-through">
                          ${selectedProduct.originalPrice.toLocaleString()}
                        </div>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <span className="text-gray-500">Investment Score</span>
                        <div className="flex items-center gap-2">
                          <Progress value={selectedProduct.investmentScore} className="flex-1 h-2" />
                          <span className="font-bold text-black">{selectedProduct.investmentScore}%</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-500">Trend Score</span>
                        <div className="flex items-center gap-2">
                          <Progress value={selectedProduct.trendScore} className="flex-1 h-2" />
                          <span className="font-bold text-black">{selectedProduct.trendScore}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-black mb-2">Details</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Category:</span>
                          <p className="font-medium text-black">{selectedProduct.category}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Retailer:</span>
                          <p className="font-medium text-black">{selectedProduct.retailer}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Color:</span>
                          <p className="font-medium text-black">{selectedProduct.color}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Size:</span>
                          <p className="font-medium text-black">{selectedProduct.size}</p>
                        </div>
                      </div>
                    </div>
                    
                    {selectedProduct.stylingTips.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-black mb-2">Styling Tips</h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                          {selectedProduct.stylingTips.map((tip, index) => (
                            <li key={index}>• {tip}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    <div>
                      <h4 className="font-semibold text-black mb-2">Occasions</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.occasionTags.map((tag) => (
                          <Badge key={tag} variant="outline" className="border-gray-300 text-gray-600">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-black mb-2">Coordinates With</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.coordinates.map((item) => (
                          <Badge key={item} className="bg-blue-100 text-blue-800">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 pt-4">
                    <Button 
                      className="flex-1 bg-black text-white hover:bg-gray-800"
                      disabled={!selectedProduct.inStock}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      {selectedProduct.inStock ? 'Quick Buy' : 'Notify When Available'}
                    </Button>
                    <Button variant="outline" className="border-gray-300 text-gray-700 hover:border-black hover:text-black">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Visit Store
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Comprehensive Export Data Modal */}
      <Dialog open={modals.exportData} onOpenChange={() => closeModal('exportData')}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Download className="h-6 w-6" />
              Export Wishlist Data
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  exportDataStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <span className={`text-sm ${exportDataStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Data Selection
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${exportDataStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  exportDataStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <span className={`text-sm ${exportDataStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Format & Options
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${exportDataStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  exportDataStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  3
                </div>
                <span className={`text-sm ${exportDataStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Security & Delivery
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${exportDataStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  exportDataStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  4
                </div>
                <span className={`text-sm ${exportDataStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Generate & Download
                </span>
              </div>
            </div>

            {/* Export Overview Banner */}
            <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-black">Your Wishlist Data</h4>
                  <p className="text-sm text-gray-600">{mockWishlistItems.length} items • {mockCollections.length} collections • Complete export available</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-blue-100 text-blue-800">Premium Export</Badge>
                  <Badge variant="outline" className="border-gray-300 text-gray-600">Full Access</Badge>
                </div>
              </div>
            </div>

            {/* Step 1: Data Selection */}
            {exportDataStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Select Data to Export</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Data Categories</h4>
                    <div className="space-y-3">
                      {[
                        { name: "Basic Information", description: "Name, brand, price, category", count: mockWishlistItems.length, checked: exportSettings.fields.basic },
                        { name: "Pricing & History", description: "Price tracking, discounts, trends", count: mockWishlistItems.length, checked: exportSettings.fields.pricing },
                        { name: "Product Details", description: "Colors, sizes, specifications", count: mockWishlistItems.length, checked: exportSettings.fields.details },
                        { name: "Tracking Data", description: "Alerts, notifications, availability", count: mockWishlistItems.length, checked: exportSettings.fields.tracking },
                        { name: "Analytics", description: "View counts, engagement metrics", count: mockWishlistItems.length, checked: exportSettings.fields.analytics },
                        { name: "Personal Notes", description: "Your notes, tags, collections", count: mockWishlistItems.length, checked: exportSettings.fields.personal }
                      ].map((category, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={Object.values(exportSettings.fields)[index]}
                              onChange={(e) => {
                                const fieldKey = Object.keys(exportSettings.fields)[index];
                                setExportSettings(prev => ({
                                  ...prev,
                                  fields: { ...prev.fields, [fieldKey]: e.target.checked }
                                }));
                              }}
                              className="rounded border-gray-300"
                            />
                            <div>
                              <div className="font-medium text-black">{category.name}</div>
                              <div className="text-xs text-gray-600">{category.description}</div>
                            </div>
                          </div>
                          <Badge variant="outline" className="border-gray-300 text-gray-600">
                            {category.count} items
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Filter Options</h4>
                    
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Date Range</label>
                      <Select value={exportSettings.dateRange} onValueChange={(value) => setExportSettings(prev => ({ ...prev, dateRange: value }))}>
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Time</SelectItem>
                          <SelectItem value="last-year">Last 12 Months</SelectItem>
                          <SelectItem value="last-6-months">Last 6 Months</SelectItem>
                          <SelectItem value="last-3-months">Last 3 Months</SelectItem>
                          <SelectItem value="last-month">Last Month</SelectItem>
                          <SelectItem value="custom">Custom Range</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">Collections</label>
                      <Select value={exportSettings.collections} onValueChange={(value) => setExportSettings(prev => ({ ...prev, collections: value }))}>
                        <SelectTrigger className="border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Collections</SelectItem>
                          <SelectItem value="luxury">Luxury Investments</SelectItem>
                          <SelectItem value="timeless">Timeless Classics</SelectItem>
                          <SelectItem value="seasonal">Seasonal Favorites</SelectItem>
                          <SelectItem value="designer">Designer Shoes</SelectItem>
                          <SelectItem value="jewelry">Statement Jewelry</SelectItem>
                          <SelectItem value="none">No Collection Only</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Include Price History</span>
                        <input
                          type="checkbox"
                          checked={exportSettings.includeHistory}
                          onChange={(e) => setExportSettings(prev => ({ ...prev, includeHistory: e.target.checked }))}
                          className="rounded border-gray-300"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Include Product Images</span>
                        <input
                          type="checkbox"
                          checked={exportSettings.includeImages}
                          onChange={(e) => setExportSettings(prev => ({ ...prev, includeImages: e.target.checked }))}
                          className="rounded border-gray-300"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Include Analytics Data</span>
                        <input
                          type="checkbox"
                          checked={exportSettings.includeAnalytics}
                          onChange={(e) => setExportSettings(prev => ({ ...prev, includeAnalytics: e.target.checked }))}
                          className="rounded border-gray-300"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Export Preview */}
                <div>
                  <h4 className="font-semibold text-black mb-3">Export Preview</h4>
                  <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    <div className="grid md:grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-black">{mockWishlistItems.length}</div>
                        <div className="text-sm text-gray-600">Total Items</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-600">
                          {Object.values(exportSettings.fields).filter(Boolean).length}
                        </div>
                        <div className="text-sm text-gray-600">Data Categories</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600">~2.3MB</div>
                        <div className="text-sm text-gray-600">Estimated Size</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Format & Options */}
            {exportDataStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Export Format & Options</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">File Format</h4>
                    <div className="space-y-3">
                      {[
                        { 
                          value: "csv", 
                          name: "CSV (Comma Separated)", 
                          description: "Best for spreadsheets (Excel, Google Sheets)",
                          icon: FileText,
                          recommended: true
                        },
                        { 
                          value: "json", 
                          name: "JSON", 
                          description: "Structured data format for developers",
                          icon: FileText,
                          recommended: false
                        },
                        { 
                          value: "xlsx", 
                          name: "Excel (.xlsx)", 
                          description: "Native Excel format with formatting",
                          icon: FileText,
                          recommended: false
                        },
                        { 
                          value: "pdf", 
                          name: "PDF Report", 
                          description: "Formatted report for viewing/printing",
                          icon: FileText,
                          recommended: false
                        }
                      ].map((format, index) => (
                        <div key={index} className="relative">
                          <div 
                            className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                              exportSettings.format === format.value 
                                ? 'border-black bg-gray-50' 
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                            onClick={() => setExportSettings(prev => ({ ...prev, format: format.value }))}
                          >
                            <div className="flex items-start gap-3">
                              <format.icon className="h-5 w-5 text-gray-600 mt-0.5" />
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-black">{format.name}</span>
                                  {format.recommended && (
                                    <Badge className="bg-green-100 text-green-800 text-xs">Recommended</Badge>
                                  )}
                                </div>
                                <p className="text-sm text-gray-600 mt-1">{format.description}</p>
                              </div>
                              <input
                                type="radio"
                                checked={exportSettings.format === format.value}
                                onChange={() => setExportSettings(prev => ({ ...prev, format: format.value }))}
                                className="mt-1"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Advanced Options</h4>
                    
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">File Options</h5>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="text-sm font-medium text-black">Compress Files</span>
                              <p className="text-xs text-gray-600">Reduce file size with ZIP compression</p>
                            </div>
                            <input
                              type="checkbox"
                              checked={exportSettings.compression}
                              onChange={(e) => setExportSettings(prev => ({ ...prev, compression: e.target.checked }))}
                              className="rounded border-gray-300"
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="text-sm font-medium text-black">Include Images</span>
                              <p className="text-xs text-gray-600">Add product images to export</p>
                            </div>
                            <input
                              type="checkbox"
                              checked={exportSettings.includeImages}
                              onChange={(e) => setExportSettings(prev => ({ ...prev, includeImages: e.target.checked }))}
                              className="rounded border-gray-300"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">Data Quality</h5>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Data completeness</span>
                            <span className="font-medium text-green-600">98%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Missing images</span>
                            <span className="font-medium text-orange-600">3 items</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Price history depth</span>
                            <span className="font-medium text-blue-600">6 months avg</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-2">Format Recommendations</h5>
                        <div className="space-y-1 text-sm text-blue-700">
                          {exportSettings.format === 'csv' && (
                            <>
                              <div>• Perfect for data analysis and pivot tables</div>
                              <div>• Compatible with all spreadsheet applications</div>
                              <div>• Maintains data relationships and formulas</div>
                            </>
                          )}
                          {exportSettings.format === 'json' && (
                            <>
                              <div>• Best for developers and API integrations</div>
                              <div>• Preserves complex data structures</div>
                              <div>• Easily importable to other systems</div>
                            </>
                          )}
                          {exportSettings.format === 'xlsx' && (
                            <>
                              <div>• Native Excel format with full formatting</div>
                              <div>• Supports multiple worksheets and charts</div>
                              <div>• Ideal for presentations and reports</div>
                            </>
                          )}
                          {exportSettings.format === 'pdf' && (
                            <>
                              <div>• Professional report format</div>
                              <div>• Perfect for sharing and archiving</div>
                              <div>• Includes visualizations and summaries</div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* File Size Estimation */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-black mb-3">Estimated Export Size</h4>
                  <div className="grid md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-black">
                        {exportSettings.includeImages ? '2.3MB' : '0.8MB'}
                      </div>
                      <div className="text-xs text-gray-600">Main File</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-blue-600">
                        {exportSettings.includeImages ? '15MB' : '0MB'}
                      </div>
                      <div className="text-xs text-gray-600">Images</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-green-600">
                        {exportSettings.compression ? '60%' : '0%'}
                      </div>
                      <div className="text-xs text-gray-600">Compression</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-purple-600">
                        {exportSettings.compression ? 
                          (exportSettings.includeImages ? '7.1MB' : '0.5MB') : 
                          (exportSettings.includeImages ? '17.3MB' : '0.8MB')
                        }
                      </div>
                      <div className="text-xs text-gray-600">Total Size</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Security & Delivery */}
            {exportDataStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Security & Delivery Options</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Security Settings</h4>
                    
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <span className="text-sm font-medium text-black">Password Protection</span>
                          <p className="text-xs text-gray-600">Encrypt export with password</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={!!exportSettings.password}
                          onChange={(e) => {
                            if (!e.target.checked) {
                              setExportSettings(prev => ({ ...prev, password: "" }));
                            }
                          }}
                          className="rounded border-gray-300"
                        />
                      </div>
                      {exportSettings.password !== "" && (
                        <div>
                          <Input
                            type="password"
                            placeholder="Enter password for export file"
                            value={exportSettings.password}
                            onChange={(e) => setExportSettings(prev => ({ ...prev, password: e.target.value }))}
                            className="border-gray-300"
                          />
                          <p className="text-xs text-gray-500 mt-1">
                            Password must be at least 8 characters long
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <h5 className="font-medium text-yellow-800 mb-2">🔒 Privacy Notice</h5>
                      <div className="space-y-1 text-sm text-yellow-700">
                        <div>• Your data is encrypted during transfer</div>
                        <div>• Export files are deleted after 7 days</div>
                        <div>• No third-party access to your data</div>
                        <div>• GDPR compliant export process</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Delivery Method</h4>
                    
                    <div className="space-y-3">
                      <div 
                        className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                          !exportSettings.emailDelivery 
                            ? 'border-black bg-gray-50' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setExportSettings(prev => ({ ...prev, emailDelivery: false }))}
                      >
                        <div className="flex items-start gap-3">
                          <Download className="h-5 w-5 text-gray-600 mt-0.5" />
                          <div className="flex-1">
                            <div className="font-medium text-black">Direct Download</div>
                            <p className="text-sm text-gray-600 mt-1">Download immediately after generation</p>
                          </div>
                          <input
                            type="radio"
                            checked={!exportSettings.emailDelivery}
                            onChange={() => setExportSettings(prev => ({ ...prev, emailDelivery: false }))}
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div 
                        className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                          exportSettings.emailDelivery 
                            ? 'border-black bg-gray-50' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setExportSettings(prev => ({ ...prev, emailDelivery: true }))}
                      >
                        <div className="flex items-start gap-3">
                          <Mail className="h-5 w-5 text-gray-600 mt-0.5" />
                          <div className="flex-1">
                            <div className="font-medium text-black">Email Delivery</div>
                            <p className="text-sm text-gray-600 mt-1">Secure download link sent to your email</p>
                          </div>
                          <input
                            type="radio"
                            checked={exportSettings.emailDelivery}
                            onChange={() => setExportSettings(prev => ({ ...prev, emailDelivery: true }))}
                            className="mt-1"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-sm font-medium text-black">Cloud Backup</span>
                          <p className="text-xs text-gray-600">Save copy to your cloud storage</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={exportSettings.cloudBackup}
                          onChange={(e) => setExportSettings(prev => ({ ...prev, cloudBackup: e.target.checked }))}
                          className="rounded border-gray-300"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Security Features */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-3">🛡️ Security Features</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-green-700">
                        <CheckCircle className="h-4 w-4" />
                        <span>End-to-end encryption</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-green-700">
                        <CheckCircle className="h-4 w-4" />
                        <span>Secure download links</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-green-700">
                        <CheckCircle className="h-4 w-4" />
                        <span>Automatic file deletion</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-green-700">
                        <CheckCircle className="h-4 w-4" />
                        <span>Access audit logging</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-green-700">
                        <CheckCircle className="h-4 w-4" />
                        <span>GDPR compliance</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-green-700">
                        <CheckCircle className="h-4 w-4" />
                        <span>No data retention</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Export Schedule */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-3">📅 Export Schedule (Optional)</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-blue-800 mb-2">Frequency</label>
                      <Select defaultValue="none">
                        <SelectTrigger className="border-blue-300 bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">One-time export</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                          <SelectItem value="quarterly">Quarterly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-blue-700">
                        <Info className="h-4 w-4" />
                        <span>Automatic exports for backups</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-blue-700">
                        <Info className="h-4 w-4" />
                        <span>Email notifications included</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Generate & Download */}
            {exportDataStep === 4 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Generate & Download Export</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-black mb-3">Export Summary</h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-2">Data Selection</h5>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div>• {mockWishlistItems.length} wishlist items</div>
                          <div>• {Object.values(exportSettings.fields).filter(Boolean).length} data categories</div>
                          <div>• {exportSettings.dateRange === 'all' ? 'All time' : exportSettings.dateRange} date range</div>
                          <div>• {exportSettings.collections === 'all' ? 'All collections' : exportSettings.collections}</div>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-2">Format & Options</h5>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div>• {exportSettings.format.toUpperCase()} format</div>
                          <div>• {exportSettings.compression ? 'Compressed' : 'Uncompressed'}</div>
                          <div>• {exportSettings.includeImages ? 'Images included' : 'No images'}</div>
                          <div>• {exportSettings.password ? 'Password protected' : 'No password'}</div>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-2">Security & Delivery</h5>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div>• {exportSettings.emailDelivery ? 'Email delivery' : 'Direct download'}</div>
                          <div>• {exportSettings.cloudBackup ? 'Cloud backup enabled' : 'No cloud backup'}</div>
                          <div>• Encrypted transfer</div>
                          <div>• Auto-deletion after 7 days</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-black mb-3">Export Progress</h4>
                    
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <span className="font-medium text-green-800">Ready to Generate</span>
                        </div>
                        <p className="text-sm text-green-700">
                          All settings configured. Your export will be generated securely.
                        </p>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 rounded-lg">
                        <h5 className="font-medium text-black mb-3">File Information</h5>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">Estimated size</span>
                            <span className="font-medium text-black">
                              {exportSettings.compression ? 
                                (exportSettings.includeImages ? '7.1MB' : '0.5MB') : 
                                (exportSettings.includeImages ? '17.3MB' : '0.8MB')
                              }
                            </span>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">Format</span>
                            <span className="font-medium text-black">{exportSettings.format.toUpperCase()}</span>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">Compression</span>
                            <span className="font-medium text-black">{exportSettings.compression ? 'Yes' : 'No'}</span>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-600">Estimated time</span>
                            <span className="font-medium text-black">~30 seconds</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="font-medium text-blue-800 mb-2">💡 What's Next?</h5>
                        <div className="space-y-1 text-sm text-blue-700">
                          <div>1. Click "Generate Export" to start</div>
                          <div>2. Wait for processing to complete</div>
                          <div>3. {exportSettings.emailDelivery ? 'Check your email for download link' : 'Download will start automatically'}</div>
                          <div>4. {exportSettings.password ? 'Use your password to open the file' : 'Open and review your data'}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Final Analytics */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-black mb-3">Export Analytics</h4>
                  <div className="grid md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-xl font-bold text-black">{mockWishlistItems.length}</div>
                      <div className="text-xs text-gray-600">Items to Export</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-blue-600">
                        {Object.values(exportSettings.fields).filter(Boolean).length}/6
                      </div>
                      <div className="text-xs text-gray-600">Data Categories</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-green-600">
                        ${mockWishlistItems.reduce((sum, item) => sum + item.price, 0).toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-600">Total Value</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-purple-600">
                        {mockCollections.length}
                      </div>
                      <div className="text-xs text-gray-600">Collections</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {exportDataStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setExportDataStep(exportDataStep - 1)}
                    className="border-gray-300"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {exportDataStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to generate</div>
                    <div className="text-xl font-bold text-black">Complete Export</div>
                  </div>
                )}
                
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    if (exportDataStep < 4) {
                      setExportDataStep(exportDataStep + 1);
                    } else {
                      // Generate and download export
                      toast({
                        title: "Export Generated Successfully!",
                        description: exportSettings.emailDelivery 
                          ? "Download link has been sent to your email address."
                          : "Your export is ready for download.",
                      });
                      closeModal('exportData');
                      setExportDataStep(1);
                    }
                  }}
                >
                  {exportDataStep === 4 ? (
                    <>
                      <Download className="h-4 w-4 mr-2" />
                      Generate Export
                    </>
                  ) : (
                    <>
                      Next
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}