import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  Heart, Trash2, ExternalLink, Search, Filter, Share2, 
  TrendingUp, Calendar, Star, ShoppingBag, Users, 
  BarChart3, Eye, Clock, Target, Gift, Settings,
  Download, Bookmark, Tag, ArrowUpDown, Grid, List,
  PieChart, Activity, Zap, Crown, Sparkles, Bell,
  Shield, Truck, Plus, Edit, Copy, Move, Archive,
  AlertTriangle, CheckCircle, XCircle, Mail, Smartphone,
  MessageCircle, Instagram, Twitter, Facebook, Link as LinkIcon,
  Calendar as CalendarIcon, DollarSign, Percent, 
  TrendingDown, Package, Flame, Gem, Award, Globe,
  Folder, FolderPlus, Image, Save, RefreshCw, Layers,
  Brain, Palette, Scissors, Ruler, Droplets, Upload
} from "lucide-react";

import { Link } from "wouter";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useState, useMemo } from "react";

export default function Wishlist() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  
  // Enhanced State management
  const [activeTab, setActiveTab] = useState("my-wishlist");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [filterBrand, setFilterBrand] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterPriceRange, setFilterPriceRange] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [showShareModal, setShowShareModal] = useState(false);
  const [showNotificationSettings, setShowNotificationSettings] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [exportFormat, setExportFormat] = useState("pdf");
  const [exportOptions, setExportOptions] = useState({
    includeImages: true,
    includePrices: true,
    includeNotes: true,
    includeAnalytics: true,
    groupByCategory: true,
    sortByPrice: false,
    includeAvailability: true,
    includePriceHistory: true,
    includeStylingTips: true
  });
  const [showQuickBuyModal, setShowQuickBuyModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedRetailer, setSelectedRetailer] = useState<any>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  
  // Advanced Wishlist Management States
  const [showCreateCollectionModal, setShowCreateCollectionModal] = useState(false);
  const [showMoveToCollectionModal, setShowMoveToCollectionModal] = useState(false);
  const [showBulkEditModal, setShowBulkEditModal] = useState(false);
  const [showPriceHistoryModal, setShowPriceHistoryModal] = useState(false);
  const [showStylingTipsModal, setShowStylingTipsModal] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState("all");
  const [newCollectionName, setNewCollectionName] = useState("");
  const [newCollectionDescription, setNewCollectionDescription] = useState("");
  const [bulkAction, setBulkAction] = useState("");
  const [itemNotes, setItemNotes] = useState<{ [key: number]: string }>({});
  const [itemPriority, setItemPriority] = useState<{ [key: number]: string }>({});
  
  // Enhanced Alert Settings
  const [alertSettings, setAlertSettings] = useState({
    priceDrops: true,
    backInStock: true,
    newArrivals: true,
    priceIncrease: false,
    salesEvents: true,
    weeklyDigest: true,
    instantNotifications: true,
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    brandUpdates: true,
    trendingItems: false,
    similarItems: true,
    restockAlerts: true,
    endOfSeasonSales: true,
    exclusiveAccess: true
  });
  const [alertFrequency, setAlertFrequency] = useState("immediate");
  const [priceDropThreshold, setPriceDropThreshold] = useState("10");
  const [budgetLimit, setBudgetLimit] = useState("5000");
  const [trackingPreferences, setTrackingPreferences] = useState({
    dailyPriceCheck: true,
    weeklyTrends: true,
    monthlyReports: true,
    seasonalAnalysis: true
  });

  const { data: wishlist, isLoading } = useQuery({
    queryKey: ["/api/wishlist"],
    enabled: isAuthenticated,
  });

  // Enhanced comprehensive wishlist data
  const mockWishlist = [
    {
      id: 1,
      name: "Hermès Birkin 35 Togo Leather",
      brand: "Hermès",
      price: 12000,
      originalPrice: 15000,
      imageUrl: "/api/placeholder/300/400",
      category: "Bags",
      collection: "Investment Pieces",
      inStock: true,
      priceDropAlert: true,
      addedDate: "2024-01-15",
      priority: "high",
      notes: "Perfect for special occasions and investment",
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
      coordinates: ["Cashmere Coat", "Silk Scarf", "Pearl Earrings"]
    },
    {
      id: 2,
      name: "Chanel Classic Flap Bag Medium",
      brand: "Chanel",
      price: 8500,
      originalPrice: 8500,
      imageUrl: "/api/placeholder/300/400",
      category: "Bags",
      collection: "Classic Essentials",
      inStock: false,
      priceDropAlert: true,
      addedDate: "2024-02-20",
      priority: "medium",
      notes: "Timeless design, waiting for restock",
      availability: "Out of Stock",
      retailer: "Chanel Boutique",
      color: "Black Quilted",
      size: "Medium",
      priceHistory: [
        { date: "2024-02-20", price: 8500 },
        { date: "2024-03-01", price: 8500 },
        { date: "2024-03-15", price: 8500 }
      ],
      stylingTips: ["Versatile day-to-night piece", "Elevates any outfit instantly"],
      sustainability: "Responsibly sourced materials",
      craftmanship: "French atelier craftsmanship",
      resaleValue: 90,
      investmentScore: 92,
      trendScore: 95,
      occasionTags: ["Formal", "Casual Chic", "Date Night"],
      seasonTags: ["All Season"],
      coordinates: ["Little Black Dress", "Pearl Necklace", "Pointed Toe Pumps"]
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
      coordinates: ["Pencil Skirt", "Blazer", "Statement Jewelry"]
    },
    {
      id: 4,
      name: "Bottega Veneta Intrecciato Clutch",
      brand: "Bottega Veneta",
      price: 1650,
      originalPrice: 1650,
      imageUrl: "/api/placeholder/300/400",
      category: "Bags",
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
      id: 5,
      name: "The Row Margaux 15 Bag",
      brand: "The Row",
      price: 4990,
      originalPrice: 4990,
      imageUrl: "/api/placeholder/300/400",
      category: "Bags",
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
    }
  ];

  // Wishlist Collections
  const mockCollections = [
    {
      id: 1,
      name: "Investment Pieces",
      description: "High-value items for long-term wardrobe building",
      itemCount: 12,
      totalValue: 45600,
      color: "purple"
    },
    {
      id: 2,
      name: "Classic Essentials",
      description: "Timeless pieces that never go out of style",
      itemCount: 8,
      totalValue: 18200,
      color: "blue"
    },
    {
      id: 3,
      name: "Statement Pieces",
      description: "Bold items to elevate any outfit",
      itemCount: 15,
      totalValue: 12800,
      color: "red"
    },
    {
      id: 4,
      name: "Evening Essentials",
      description: "Perfect pieces for special occasions",
      itemCount: 6,
      totalValue: 9500,
      color: "gold"
    },
    {
      id: 5,
      name: "Minimalist Luxury",
      description: "Clean, sophisticated, understated pieces",
      itemCount: 4,
      totalValue: 15200,
      color: "gray"
    }
  ];

  // Use mock data when wishlist is empty or undefined
  const displayWishlist = wishlist && Array.isArray(wishlist) && wishlist.length > 0 ? wishlist : mockWishlist;

  // Enhanced comprehensive analytics data
  const analyticsData = {
    totalValue: 101290,
    averagePrice: 2026,
    priceDrops: 12,
    newArrivals: 7,
    mostWantedBrand: "Hermès",
    totalSavings: 3200,
    averageSavings: 128,
    investmentScore: 87,
    trendRelevance: 92,
    categoryDistribution: {
      "Bags": 62,
      "Shoes": 18,
      "Clothing": 15,
      "Accessories": 5
    },
    brandDistribution: {
      "Hermès": 28,
      "Chanel": 24,
      "The Row": 15,
      "Bottega Veneta": 12,
      "Others": 21
    },
    priceHistory: [
      { month: "Jan", total: 89500, saved: 2100 },
      { month: "Feb", total: 92800, saved: 2800 },
      { month: "Mar", total: 98200, saved: 3100 },
      { month: "Apr", total: 101290, saved: 3200 }
    ],
    collectionStats: {
      "Investment Pieces": { items: 12, value: 45600, growth: 8.5 },
      "Classic Essentials": { items: 8, value: 18200, growth: 12.2 },
      "Statement Pieces": { items: 15, value: 12800, growth: 5.7 },
      "Evening Essentials": { items: 6, value: 9500, growth: 15.3 },
      "Minimalist Luxury": { items: 4, value: 15200, growth: 22.1 }
    },
    monthlyInsights: {
      mostAddedCategory: "Bags",
      fastestGrowingCollection: "Minimalist Luxury",
      bestPriceDrops: 8,
      restockedItems: 3,
      trendingBrands: ["The Row", "Bottega Veneta", "Gabriela Hearst"]
    },
    seasonalTrends: {
      spring: { popularity: 85, avgPrice: 1950 },
      summer: { popularity: 72, avgPrice: 1680 },
      fall: { popularity: 94, avgPrice: 2420 },
      winter: { popularity: 89, avgPrice: 2650 }
    }
  };

  const removeFromWishlistMutation = useMutation({
    mutationFn: async (productId: number) => {
      await apiRequest("DELETE", `/api/wishlist/${productId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist"] });
      setSelectedItems(prev => prev.filter(id => !prev.includes(1)));
      toast({
        title: "Removed from wishlist",
        description: "Item has been removed from your wishlist.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to remove item from wishlist.",
        variant: "destructive",
      });
    },
  });

  // Enhanced filter and sort wishlist
  const filteredWishlist = useMemo(() => {
    if (!displayWishlist) return [];
    
    let filtered = [...displayWishlist];
    
    if (searchQuery) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.notes?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (filterBrand !== "all") {
      filtered = filtered.filter(item => item.brand === filterBrand);
    }
    
    if (filterCategory !== "all") {
      filtered = filtered.filter(item => item.category === filterCategory);
    }

    if (selectedCollection !== "all") {
      filtered = filtered.filter(item => item.collection === selectedCollection);
    }
    
    if (filterPriceRange !== "all") {
      const [min, max] = filterPriceRange.split("-").map(Number);
      filtered = filtered.filter(item => {
        const price = item.price;
        return price >= min && (max ? price <= max : true);
      });
    }
    
    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low": return a.price - b.price;
        case "price-high": return b.price - a.price;
        case "brand": return a.brand.localeCompare(b.brand);
        case "priority": 
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return (priorityOrder[b.priority as keyof typeof priorityOrder] || 0) - (priorityOrder[a.priority as keyof typeof priorityOrder] || 0);
        case "investment": return (b.investmentScore || 0) - (a.investmentScore || 0);
        case "trend": return (b.trendScore || 0) - (a.trendScore || 0);
        default: return new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime(); // newest
      }
    });
    
    return filtered;
  }, [displayWishlist, searchQuery, sortBy, filterBrand, filterCategory, filterPriceRange, selectedCollection]);

  const handleBulkRemove = () => {
    selectedItems.forEach(id => removeFromWishlistMutation.mutate(id));
    setSelectedItems([]);
  };

  const handleShareWishlist = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({ title: "Link copied!", description: "Wishlist link copied to clipboard" });
    setShowShareModal(false);
  };

  const handleExportWishlist = () => {
    const exportData = {
      title: "My Fashion Wishlist",
      exportDate: new Date().toLocaleDateString(),
      totalItems: filteredWishlist.length,
      totalValue: analyticsData.totalValue,
      format: exportFormat,
      options: exportOptions,
      items: filteredWishlist.map(item => ({
        name: item.name,
        brand: item.brand.name,
        category: item.category?.name || 'Uncategorized',
        price: `$${item.minPrice}`,
        maxPrice: item.maxPrice !== item.minPrice ? `$${item.maxPrice}` : null,
        images: exportOptions.includeImages ? item.images : [],
        description: item.description || '',
        retailers: item.retailers?.length || 0,
        inStock: item.retailers?.some((r: any) => r.inStock) || false,
        url: `/products/${item.slug}`
      })),
      analytics: exportOptions.includeAnalytics ? {
        categoryDistribution: analyticsData.categoryDistribution,
        averagePrice: analyticsData.averagePrice,
        priceDrops: analyticsData.priceDrops,
        newArrivals: analyticsData.newArrivals
      } : null
    };

    // Generate export based on format
    switch (exportFormat) {
      case 'pdf':
        generatePDF(exportData);
        break;
      case 'excel':
        generateExcel(exportData);
        break;
      case 'csv':
        generateCSV(exportData);
        break;
      case 'json':
        generateJSON(exportData);
        break;
      case 'lookbook':
        generateLookbook(exportData);
        break;
      default:
        generatePDF(exportData);
    }

    toast({ 
      title: "Export Generated!", 
      description: `Your wishlist has been exported as ${exportFormat.toUpperCase()}`
    });
    setShowExportModal(false);
  };

  const generatePDF = (data: any) => {
    // PDF generation simulation
    const content = `
      ${data.title}
      Export Date: ${data.exportDate}
      Total Items: ${data.totalItems}
      Total Value: $${data.totalValue.toLocaleString()}
      
      Items:
      ${data.items.map((item: any, index: number) => `
        ${index + 1}. ${item.name}
        Brand: ${item.brand}
        Category: ${item.category}
        Price: ${item.price}${item.maxPrice ? ` - ${item.maxPrice}` : ''}
        In Stock: ${item.inStock ? 'Yes' : 'No'}
        URL: ${window.location.origin}${item.url}
      `).join('\n')}
    `;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wishlist_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateExcel = (data: any) => {
    const csvContent = [
      ['Name', 'Brand', 'Category', 'Price', 'Max Price', 'In Stock', 'URL'],
      ...data.items.map((item: any) => [
        item.name,
        item.brand,
        item.category,
        item.price,
        item.maxPrice || '',
        item.inStock ? 'Yes' : 'No',
        `${window.location.origin}${item.url}`
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wishlist_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateCSV = (data: any) => {
    generateExcel(data); // Same implementation for now
  };

  const generateJSON = (data: any) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wishlist_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateLookbook = (data: any) => {
    // Generate HTML lookbook
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${data.title}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; }
          .header { text-align: center; margin-bottom: 40px; }
          .item { margin-bottom: 30px; border-bottom: 1px solid #eee; padding-bottom: 20px; }
          .item h3 { margin: 0; }
          .price { font-weight: bold; color: #333; }
          .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${data.title}</h1>
          <p>Export Date: ${data.exportDate} | Total Items: ${data.totalItems} | Total Value: $${data.totalValue.toLocaleString()}</p>
        </div>
        <div class="grid">
          ${data.items.map((item: any) => `
            <div class="item">
              <h3>${item.name}</h3>
              <p><strong>Brand:</strong> ${item.brand}</p>
              <p><strong>Category:</strong> ${item.category}</p>
              <p class="price">${item.price}${item.maxPrice ? ` - ${item.maxPrice}` : ''}</p>
              <p><strong>In Stock:</strong> ${item.inStock ? 'Yes' : 'No'}</p>
            </div>
          `).join('')}
        </div>
      </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wishlist_lookbook_${new Date().toISOString().split('T')[0]}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleQuickBuy = () => {
    if (!selectedProduct || !selectedRetailer) {
      toast({
        title: "Selection Required",
        description: "Please select a retailer to continue",
        variant: "destructive"
      });
      return;
    }

    // Simulate purchase process
    const purchaseData = {
      product: selectedProduct.name,
      brand: selectedProduct.brand.name,
      retailer: selectedRetailer.name,
      price: selectedRetailer.price,
      size: selectedSize,
      color: selectedColor,
      quantity: quantity,
      total: (parseFloat(selectedRetailer.price.replace('$', '')) * quantity).toFixed(2)
    };

    // Simulate processing time
    setTimeout(() => {
      toast({
        title: "Added to Cart!",
        description: `${selectedProduct.name} from ${selectedRetailer.name} added to your cart`
      });
      
      // Reset modal state
      setShowQuickBuyModal(false);
      setSelectedProduct(null);
      setSelectedRetailer(null);
      setSelectedSize("");
      setSelectedColor("");
      setQuantity(1);
    }, 1000);
  };

  const handleSaveAlertSettings = () => {
    // Simulate saving alert settings
    const alertData = {
      settings: alertSettings,
      frequency: alertFrequency,
      priceDropThreshold: `${priceDropThreshold}%`,
      budgetLimit,
      trackingPreferences,
      timestamp: new Date().toISOString(),
      totalItems: filteredWishlist.length
    };

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Alert Settings Saved!",
        description: `Your notification preferences have been updated for ${filteredWishlist.length} items`
      });
      setShowNotificationSettings(false);
    }, 500);
  };

  // Enhanced Bulk Actions
  const handleBulkAction = (action: string) => {
    switch (action) {
      case "delete":
        handleBulkRemove();
        break;
      case "move":
        setShowMoveToCollectionModal(true);
        break;
      case "priority-high":
        selectedItems.forEach(id => setItemPriority(prev => ({ ...prev, [id]: "high" })));
        toast({ title: "Priority Updated", description: "Selected items marked as high priority" });
        break;
      case "priority-medium":
        selectedItems.forEach(id => setItemPriority(prev => ({ ...prev, [id]: "medium" })));
        toast({ title: "Priority Updated", description: "Selected items marked as medium priority" });
        break;
      case "priority-low":
        selectedItems.forEach(id => setItemPriority(prev => ({ ...prev, [id]: "low" })));
        toast({ title: "Priority Updated", description: "Selected items marked as low priority" });
        break;
      case "enable-alerts":
        toast({ title: "Alerts Enabled", description: "Price alerts enabled for selected items" });
        break;
      case "disable-alerts":
        toast({ title: "Alerts Disabled", description: "Price alerts disabled for selected items" });
        break;
      case "export":
        setShowExportModal(true);
        break;
    }
    setBulkAction("");
    setSelectedItems([]);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white text-black flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto border-4 border-black border-t-transparent rounded-full animate-spin"></div>
          <p className="text-lg">Loading your comprehensive wishlist...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-7xl mx-auto">
          {/* Enhanced Header with Stats */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-black">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Heart className="h-8 w-8 text-black fill-current" />
                <div className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {filteredWishlist.length}
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold">My Wishlist Manager</h1>
                <p className="text-sm text-gray-600">Total Value: ${analyticsData.totalValue.toLocaleString()} • Saved: ${analyticsData.totalSavings.toLocaleString()}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCreateCollectionModal(true)}
                className="border-black text-black hover:bg-black hover:text-white"
              >
                <FolderPlus className="h-4 w-4 mr-2" />
                New Collection
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowExportModal(true)}
                className="border-black text-black hover:bg-black hover:text-white"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowNotificationSettings(true)}
                className="border-black text-black hover:bg-black hover:text-white"
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>

          {/* Enhanced 6-Tab Interface */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-6 w-full bg-gray-100 p-1">
              <TabsTrigger value="my-wishlist" className="data-[state=active]:bg-white data-[state=active]:text-black text-xs px-2 py-1">
                <Heart className="h-3 w-3 mr-1" />
                My Wishlist
              </TabsTrigger>
              <TabsTrigger value="collections" className="data-[state=active]:bg-white data-[state=active]:text-black text-xs px-2 py-1">
                <Folder className="h-3 w-3 mr-1" />
                Collections
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-white data-[state=active]:text-black text-xs px-2 py-1">
                <BarChart3 className="h-3 w-3 mr-1" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="alerts" className="data-[state=active]:bg-white data-[state=active]:text-black text-xs px-2 py-1">
                <Bell className="h-3 w-3 mr-1" />
                Price Alerts
              </TabsTrigger>
              <TabsTrigger value="insights" className="data-[state=active]:bg-white data-[state=active]:text-black text-xs px-2 py-1">
                <Brain className="h-3 w-3 mr-1" />
                Smart Insights
              </TabsTrigger>
              <TabsTrigger value="management" className="data-[state=active]:bg-white data-[state=active]:text-black text-xs px-2 py-1">
                <Settings className="h-3 w-3 mr-1" />
                Bulk Manager
              </TabsTrigger>
            </TabsList>

            {/* Tab 1: My Wishlist */}
            <TabsContent value="my-wishlist" className="mt-4 space-y-4">
              {/* Search and Filters */}
              <div className="bg-gray-50 p-4 rounded-lg border border-black">
                <div className="flex flex-wrap gap-4 mb-4">
                  <div className="flex-1 min-w-72">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                      <Input
                        placeholder="Search your wishlist..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 border-black"
                      />
                    </div>
                  </div>
                  
                  <Select value={selectedCollection} onValueChange={setSelectedCollection}>
                    <SelectTrigger className="w-40 border-black">
                      <SelectValue placeholder="Collection" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Collections</SelectItem>
                      {mockCollections.map((collection) => (
                        <SelectItem key={collection.id} value={collection.name}>
                          {collection.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-36 border-black">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="priority">By Priority</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="brand">By Brand</SelectItem>
                      <SelectItem value="investment">Investment Score</SelectItem>
                      <SelectItem value="trend">Trend Score</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="flex items-center space-x-2">
                    <Button
                      variant={viewMode === "grid" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setViewMode("grid")}
                      className="border-black"
                    >
                      <Grid className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setViewMode("list")}
                      className="border-black"
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Bulk Selection Actions */}
                {selectedItems.length > 0 && (
                  <div className="flex items-center justify-between bg-black text-white px-4 py-2 rounded mb-4">
                    <span className="text-sm">{selectedItems.length} items selected</span>
                    <div className="flex space-x-2">
                      <Select value={bulkAction} onValueChange={(value) => {
                        setBulkAction(value);
                        handleBulkAction(value);
                      }}>
                        <SelectTrigger className="w-32 bg-white text-black">
                          <SelectValue placeholder="Actions" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="move">Move to Collection</SelectItem>
                          <SelectItem value="priority-high">Mark High Priority</SelectItem>
                          <SelectItem value="priority-medium">Mark Medium Priority</SelectItem>
                          <SelectItem value="priority-low">Mark Low Priority</SelectItem>
                          <SelectItem value="enable-alerts">Enable Alerts</SelectItem>
                          <SelectItem value="disable-alerts">Disable Alerts</SelectItem>
                          <SelectItem value="export">Export Selected</SelectItem>
                          <SelectItem value="delete">Remove Selected</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedItems([])}
                        className="border-white text-white hover:bg-white hover:text-black"
                      >
                        Clear Selection
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Wishlist Items Display */}
              <div className={viewMode === "grid" 
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
                : "space-y-4"
              }>
                {filteredWishlist.map((item) => (
                  <Card key={item.id} className="border-black">
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            checked={selectedItems.includes(item.id)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedItems([...selectedItems, item.id]);
                              } else {
                                setSelectedItems(selectedItems.filter(id => id !== item.id));
                              }
                            }}
                          />
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${
                              item.priority === 'high' ? 'border-red-500 text-red-700' :
                              item.priority === 'medium' ? 'border-yellow-500 text-yellow-700' :
                              'border-green-500 text-green-700'
                            }`}
                          >
                            {item.priority?.toUpperCase()}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-1">
                          {item.priceDropAlert && <TrendingDown className="h-4 w-4 text-green-600" />}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFromWishlistMutation.mutate(item.id)}
                            className="p-1 h-6 w-6"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-3">
                      <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                        <img 
                          src={item.imageUrl} 
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-sm mb-1 line-clamp-2">{item.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{item.brand}</p>
                        
                        <div className="flex items-center justify-between mb-2">
                          <div className="text-lg font-bold">
                            ${item.price.toLocaleString()}
                            {item.originalPrice > item.price && (
                              <span className="text-sm text-gray-500 line-through ml-2">
                                ${item.originalPrice.toLocaleString()}
                              </span>
                            )}
                          </div>
                          <Badge variant={item.inStock ? "default" : "secondary"} className="text-xs">
                            {item.availability}
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between text-xs text-gray-600 mb-3">
                          <span>Investment: {item.investmentScore}%</span>
                          <span>Trend: {item.trendScore}%</span>
                        </div>

                        {item.notes && (
                          <p className="text-xs text-gray-600 mb-3 line-clamp-2">{item.notes}</p>
                        )}

                        <div className="flex space-x-1">
                          <Button size="sm" className="flex-1 bg-black text-white hover:bg-gray-800">
                            <ShoppingBag className="h-3 w-3 mr-1" />
                            Buy Now
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-black"
                            onClick={() => setShowPriceHistoryModal(true)}
                          >
                            <TrendingUp className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-black"
                            onClick={() => setShowStylingTipsModal(true)}
                          >
                            <Palette className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredWishlist.length === 0 && (
                <div className="text-center py-12">
                  <Heart className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                  <p className="text-lg text-gray-600 mb-2">Your wishlist is empty</p>
                  <p className="text-sm text-gray-500">Start adding items to build your dream wardrobe</p>
                  <Button className="mt-4 bg-black text-white hover:bg-gray-800">
                    Explore Products
                  </Button>
                </div>
              )}
            </TabsContent>

            {/* Tab 2: Collections */}
            <TabsContent value="collections" className="mt-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockCollections.map((collection) => (
                  <Card key={collection.id} className="border-black">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className={`w-4 h-4 rounded-full bg-${collection.color}-500`}></div>
                          <CardTitle className="text-lg">{collection.name}</CardTitle>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="text-sm text-gray-600">{collection.description}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span>Items: {collection.itemCount}</span>
                          <span className="font-semibold">${collection.totalValue.toLocaleString()}</span>
                        </div>
                        <Progress value={(collection.itemCount / 20) * 100} className="h-2" />
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline" className="flex-1 border-black">
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                          <Button size="sm" variant="outline" className="border-black">
                            <Share2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Tab 3: Analytics */}
            <TabsContent value="analytics" className="mt-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <Card className="border-black">
                  <CardContent className="pt-6">
                    <div className="flex items-center">
                      <DollarSign className="h-8 w-8 text-green-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Total Value</p>
                        <p className="text-2xl font-bold">${analyticsData.totalValue.toLocaleString()}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-black">
                  <CardContent className="pt-6">
                    <div className="flex items-center">
                      <TrendingDown className="h-8 w-8 text-blue-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Total Saved</p>
                        <p className="text-2xl font-bold">${analyticsData.totalSavings.toLocaleString()}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-black">
                  <CardContent className="pt-6">
                    <div className="flex items-center">
                      <BarChart3 className="h-8 w-8 text-purple-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Investment Score</p>
                        <p className="text-2xl font-bold">{analyticsData.investmentScore}%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-black">
                  <CardContent className="pt-6">
                    <div className="flex items-center">
                      <Zap className="h-8 w-8 text-yellow-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Trend Score</p>
                        <p className="text-2xl font-bold">{analyticsData.trendRelevance}%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-black">
                  <CardHeader>
                    <CardTitle>Category Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {Object.entries(analyticsData.categoryDistribution).map(([category, percentage]) => (
                        <div key={category} className="flex items-center justify-between">
                          <span className="text-sm">{category}</span>
                          <div className="flex items-center space-x-2">
                            <Progress value={percentage} className="w-20 h-2" />
                            <span className="text-xs text-gray-500">{percentage}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-black">
                  <CardHeader>
                    <CardTitle>Collection Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {Object.entries(analyticsData.collectionStats).map(([name, stats]) => (
                        <div key={name} className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">{name}</p>
                            <p className="text-xs text-gray-500">{stats.items} items • ${stats.value.toLocaleString()}</p>
                          </div>
                          <div className="text-right">
                            <p className={`text-sm font-semibold ${stats.growth > 10 ? 'text-green-600' : 'text-gray-600'}`}>
                              +{stats.growth}%
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Tab 4: Price Alerts */}
            <TabsContent value="alerts" className="mt-4 space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <Card className="border-black">
                    <CardHeader>
                      <CardTitle>Active Price Alerts</CardTitle>
                      <p className="text-sm text-gray-600">Monitoring {filteredWishlist.filter(item => item.priceDropAlert).length} items for price changes</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {filteredWishlist.filter(item => item.priceDropAlert).map((item) => (
                          <div key={item.id} className="flex items-center justify-between border border-gray-200 rounded-lg p-3">
                            <div className="flex items-center space-x-3">
                              <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded object-cover" />
                              <div>
                                <p className="font-medium text-sm">{item.name}</p>
                                <p className="text-xs text-gray-600">{item.brand}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">${item.price.toLocaleString()}</p>
                              {item.originalPrice > item.price && (
                                <p className="text-xs text-green-600">-${(item.originalPrice - item.price).toLocaleString()}</p>
                              )}
                            </div>
                            <Switch checked={item.priceDropAlert} />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <Card className="border-black">
                    <CardHeader>
                      <CardTitle>Alert Settings</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="budget-limit">Monthly Budget Limit</Label>
                        <Input 
                          id="budget-limit"
                          type="number"
                          value={budgetLimit}
                          onChange={(e) => setBudgetLimit(e.target.value)}
                          className="border-black mt-1"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="price-threshold">Price Drop Threshold (%)</Label>
                        <Input 
                          id="price-threshold"
                          type="number"
                          value={priceDropThreshold}
                          onChange={(e) => setPriceDropThreshold(e.target.value)}
                          className="border-black mt-1"
                        />
                      </div>

                      <div className="space-y-3">
                        <Label>Notification Types</Label>
                        {Object.entries(alertSettings).map(([key, enabled]) => (
                          <div key={key} className="flex items-center justify-between">
                            <Label htmlFor={key} className="text-sm capitalize">
                              {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                            </Label>
                            <Switch 
                              id={key}
                              checked={enabled}
                              onCheckedChange={(checked) => 
                                setAlertSettings(prev => ({ ...prev, [key]: checked }))
                              }
                            />
                          </div>
                        ))}
                      </div>

                      <Button onClick={handleSaveAlertSettings} className="w-full bg-black text-white">
                        Save Alert Settings
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Tab 5: Smart Insights */}
            <TabsContent value="insights" className="mt-4 space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Brain className="h-5 w-5 mr-2" />
                      AI Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-semibold text-sm">Investment Opportunity</h4>
                      <p className="text-sm text-gray-600">The Hermès Birkin in your wishlist has increased 15% in value. Consider purchasing soon.</p>
                    </div>
                    
                    <div className="border-l-4 border-green-500 pl-4">
                      <h4 className="font-semibold text-sm">Price Drop Alert</h4>
                      <p className="text-sm text-gray-600">Christian Louboutin shoes are 12% off this week at 3 retailers.</p>
                    </div>
                    
                    <div className="border-l-4 border-yellow-500 pl-4">
                      <h4 className="font-semibold text-sm">Trending Style</h4>
                      <p className="text-sm text-gray-600">Minimalist luxury items like The Row bag are trending 24% higher this season.</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-black">
                  <CardHeader>
                    <CardTitle>Style Analysis</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm">Investment Focus</span>
                        <span className="text-sm font-semibold">87%</span>
                      </div>
                      <Progress value={87} className="h-2" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm">Trend Relevance</span>
                        <span className="text-sm font-semibold">92%</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm">Style Coherence</span>
                        <span className="text-sm font-semibold">78%</span>
                      </div>
                      <Progress value={78} className="h-2" />
                    </div>

                    <Separator />
                    
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Your Style DNA</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Luxury Minimalist</Badge>
                        <Badge variant="outline">Investment Focused</Badge>
                        <Badge variant="outline">Classic Elegance</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-black">
                <CardHeader>
                  <CardTitle>Seasonal Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(analyticsData.seasonalTrends).map(([season, data]) => (
                      <div key={season} className="text-center">
                        <h4 className="font-semibold capitalize">{season}</h4>
                        <p className="text-2xl font-bold text-blue-600">{data.popularity}%</p>
                        <p className="text-sm text-gray-600">${data.avgPrice.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab 6: Bulk Manager */}
            <TabsContent value="management" className="mt-4 space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <Card className="border-black">
                    <CardHeader>
                      <CardTitle>Bulk Operations</CardTitle>
                      <p className="text-sm text-gray-600">Manage multiple items efficiently</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        <Button variant="outline" className="border-black" onClick={() => setShowMoveToCollectionModal(true)}>
                          <Move className="h-4 w-4 mr-2" />
                          Move Items
                        </Button>
                        <Button variant="outline" className="border-black" onClick={() => setShowBulkEditModal(true)}>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit Notes
                        </Button>
                        <Button variant="outline" className="border-black">
                          <Copy className="h-4 w-4 mr-2" />
                          Duplicate
                        </Button>
                        <Button variant="outline" className="border-black">
                          <Archive className="h-4 w-4 mr-2" />
                          Archive
                        </Button>
                        <Button variant="outline" className="border-black">
                          <Tag className="h-4 w-4 mr-2" />
                          Add Tags
                        </Button>
                        <Button variant="outline" className="border-black" onClick={() => setShowExportModal(true)}>
                          <Download className="h-4 w-4 mr-2" />
                          Export
                        </Button>
                      </div>

                      <Separator />
                      
                      <div>
                        <h4 className="font-semibold mb-3">Quick Actions</h4>
                        <div className="space-y-2">
                          <Button variant="ghost" className="w-full justify-start" onClick={() => handleBulkAction("priority-high")}>
                            <AlertTriangle className="h-4 w-4 mr-2 text-red-500" />
                            Mark all out-of-stock items as high priority
                          </Button>
                          <Button variant="ghost" className="w-full justify-start" onClick={() => handleBulkAction("enable-alerts")}>
                            <Bell className="h-4 w-4 mr-2 text-blue-500" />
                            Enable alerts for investment pieces
                          </Button>
                          <Button variant="ghost" className="w-full justify-start">
                            <RefreshCw className="h-4 w-4 mr-2 text-green-500" />
                            Update availability status
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <Card className="border-black">
                    <CardHeader>
                      <CardTitle>Import/Export</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label>Import Wishlist</Label>
                        <div className="mt-2 space-y-2">
                          <Button variant="outline" className="w-full border-black">
                            <Upload className="h-4 w-4 mr-2" />
                            Upload CSV
                          </Button>
                          <Button variant="outline" className="w-full border-black">
                            <LinkIcon className="h-4 w-4 mr-2" />
                            Import from URL
                          </Button>
                        </div>
                      </div>

                      <Separator />

                      <div>
                        <Label>Export Options</Label>
                        <div className="mt-2 space-y-2">
                          <Select value={exportFormat} onValueChange={setExportFormat}>
                            <SelectTrigger className="border-black">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pdf">PDF Report</SelectItem>
                              <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                              <SelectItem value="csv">CSV File</SelectItem>
                              <SelectItem value="json">JSON Data</SelectItem>
                              <SelectItem value="lookbook">HTML Lookbook</SelectItem>
                            </SelectContent>
                          </Select>
                          
                          <Button onClick={() => setShowExportModal(true)} className="w-full bg-black text-white">
                            Generate Export
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Enhanced Modals and Dialogs */}
      <Dialog open={showShareModal} onOpenChange={setShowShareModal}>
        <DialogContent className="bg-white border-black">
          <DialogHeader>
            <DialogTitle>Share Your Wishlist</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Share Link</Label>
              <div className="flex mt-2">
                <Input
                  value={`${window.location.origin}/wishlist/shared/${user?.id || 'anonymous'}`}
                  readOnly
                  className="border-black"
                />
                <Button
                  onClick={handleShareWishlist}
                  className="ml-2 bg-black text-white"
                >
                  Copy
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Button variant="outline" className="border-black">
                <Instagram className="h-4 w-4 mr-2" />
                Instagram
              </Button>
              <Button variant="outline" className="border-black">
                <Twitter className="h-4 w-4 mr-2" />
                Twitter
              </Button>
              <Button variant="outline" className="border-black">
                <Facebook className="h-4 w-4 mr-2" />
                Facebook
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Export Modal */}
      <Dialog open={showExportModal} onOpenChange={setShowExportModal}>
        <DialogContent className="bg-white border-black max-w-md">
          <DialogHeader>
            <DialogTitle>Export Wishlist</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Export Format</Label>
              <Select value={exportFormat} onValueChange={setExportFormat}>
                <SelectTrigger className="border-black mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF Report</SelectItem>
                  <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                  <SelectItem value="csv">CSV File</SelectItem>
                  <SelectItem value="json">JSON Data</SelectItem>
                  <SelectItem value="lookbook">HTML Lookbook</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label className="text-base font-semibold">Export Options</Label>
              <div className="mt-3 space-y-2">
                {Object.entries(exportOptions).map(([key, checked]) => (
                  <div key={key} className="flex items-center space-x-2">
                    <Checkbox
                      id={key}
                      checked={checked}
                      onCheckedChange={(value) =>
                        setExportOptions(prev => ({ ...prev, [key]: !!value }))
                      }
                    />
                    <Label htmlFor={key} className="text-sm capitalize">
                      {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
            
            <Button onClick={handleExportWishlist} className="w-full bg-black text-white">
              Generate Export
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Collection Modal */}
      <Dialog open={showCreateCollectionModal} onOpenChange={setShowCreateCollectionModal}>
        <DialogContent className="bg-white border-black">
          <DialogHeader>
            <DialogTitle>Create New Collection</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="collection-name">Collection Name</Label>
              <Input
                id="collection-name"
                value={newCollectionName}
                onChange={(e) => setNewCollectionName(e.target.value)}
                placeholder="e.g., Spring 2024 Essentials"
                className="border-black mt-2"
              />
            </div>
            <div>
              <Label htmlFor="collection-description">Description</Label>
              <Textarea
                id="collection-description"
                value={newCollectionDescription}
                onChange={(e) => setNewCollectionDescription(e.target.value)}
                placeholder="Describe your collection..."
                className="border-black mt-2"
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button
                variant="outline"
                onClick={() => setShowCreateCollectionModal(false)}
                className="border-black"
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  toast({ title: "Collection Created", description: `${newCollectionName} has been created` });
                  setShowCreateCollectionModal(false);
                  setNewCollectionName("");
                  setNewCollectionDescription("");
                }}
                className="bg-black text-white"
              >
                Create Collection
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
