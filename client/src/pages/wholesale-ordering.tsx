import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { 
  ShoppingCart, Package, Building, TrendingUp, Calculator, Truck, CreditCard,
  Users, CheckCircle, AlertCircle, Plus, Minus, Search, Filter, FileText,
  Eye, Star, Calendar, MapPin, Phone, Mail, Globe, Award, Zap, Target,
  BarChart3, PieChart, Shield, Crown, Sparkles, Flame, Diamond, Gift,
  Heart, ThumbsUp, Clock, Bell, Settings, Edit, Copy, Download, Upload,
  Archive, Bookmark, ExternalLink, ChevronRight, RefreshCw, Brain, Cpu,
  Palette, Wand2, Store, Layers, Activity, LineChart, DollarSign,
  Wallet, Coins, Tag, Percent, Volume2, Megaphone, Handshake, Scale,
  Factory, Boxes, Gauge, Network, Workflow, Command, Database, Server, Send,
  Paperclip, Image, Smile, Share, Phone, Globe, Award, MapPin
} from 'lucide-react';
import { SiInstagram, SiTiktok, SiYoutube, SiTwitter, SiLinkedin } from "react-icons/si";

interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  category: string;
  country: string;
  foundedYear: number;
  isLuxury: boolean;
  isPremium: boolean;
  tier: 'emerging' | 'established' | 'premium' | 'luxury' | 'ultra-luxury';
  rating: number;
  certifications: string[];
  specialties: string[];
  minimumOrder: number;
  leadTime: string;
  shippingRegions: string[];
  paymentTerms: string[];
  activeProducts: number;
  monthlyVolume: number;
  trustScore: number;
  responseTime: string;
  description: string;
  website: string;
  socialMedia: {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
  };
  contactInfo: {
    email: string;
    phone: string;
    address: string;
  };
  features: string[];
  sustainabilityScore: number;
  complianceLevel: string;
}

interface Product {
  id: string;
  name: string;
  sku: string;
  brandId: string;
  category: string;
  subcategory: string;
  images: string[];
  description: string;
  materials: string[];
  colors: string[];
  sizes: string[];
  pricing: {
    retail: number;
    wholesale: number;
    discount: number;
    minQuantity: number;
    tierPricing: Array<{
      quantity: number;
      price: number;
      discount: number;
    }>;
  };
  availability: {
    inStock: number;
    reserved: number;
    incoming: number;
    nextRestock: string;
  };
  specifications: {
    weight: string;
    dimensions: string;
    careInstructions: string;
    origin: string;
  };
  sustainability: {
    ecoFriendly: boolean;
    certifications: string[];
    carbonFootprint: string;
  };
  performance: {
    rating: number;
    reviews: number;
    returnRate: number;
    popularityScore: number;
  };
  seasonality: string[];
  tags: string[];
  featured: boolean;
  trending: boolean;
}

interface WholesaleOrder {
  id: string;
  orderNumber: string;
  brandId: string;
  brandName: string;
  status: 'draft' | 'pending' | 'confirmed' | 'production' | 'shipping' | 'delivered' | 'cancelled';
  orderDate: string;
  expectedDelivery: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  taxes: number;
  total: number;
  quantity: number;
  paymentTerms: string;
  shippingAddress: Address;
  billingAddress: Address;
  notes: string;
  tracking?: {
    carrier: string;
    trackingNumber: string;
    estimatedDelivery: string;
  };
  timeline: Array<{
    status: string;
    date: string;
    description: string;
  }>;
}

interface OrderItem {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  size?: string;
  color?: string;
  customization?: string;
  image: string;
}

interface Address {
  company: string;
  contactName: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
  email: string;
}

interface Quote {
  id: string;
  brandId: string;
  brandName: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  taxes: number;
  total: number;
  quantity: number;
  validUntil: string;
  terms: string[];
  specialOffers: string[];
  createdAt: string;
  status: 'active' | 'expired' | 'converted';
}

interface Analytics {
  totalOrders: number;
  totalValue: number;
  avgOrderValue: number;
  topBrands: Array<{ name: string; orders: number; value: number }>;
  monthlyTrends: Array<{ month: string; orders: number; value: number }>;
  categoryBreakdown: Array<{ category: string; percentage: number; value: number }>;
  savingsGenerated: number;
  processingTime: string;
}

interface TradeOffer {
  id: string;
  originalOrderId: string;
  offererId: string;
  offererName: string;
  offererType: 'retail_store' | 'verified_user';
  offererRating: number;
  offererVerified: boolean;
  brandName: string;
  productName: string;
  productImage: string;
  sku: string;
  quantity: number;
  originalPrice: number;
  offerPrice: number;
  discount: number;
  condition: 'new' | 'like_new' | 'good';
  reason: 'sold_out' | 'backordered' | 'excess_inventory' | 'size_mismatch' | 'color_change';
  description: string;
  location: string;
  shippingOptions: string[];
  paymentTerms: string[];
  expiresAt: string;
  createdAt: string;
  status: 'active' | 'pending' | 'accepted' | 'expired' | 'cancelled';
  verificationDocuments: string[];
  tradeScore: number;
  rushDelivery: boolean;
  tags: string[];
}

interface TradeRequest {
  id: string;
  requesterId: string;
  requesterName: string;
  requesterType: 'retail_store' | 'verified_user';
  requesterRating: number;
  brandName: string;
  productName: string;
  sku: string;
  sizeRequested: string;
  colorRequested: string;
  quantityNeeded: number;
  maxPrice: number;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  deadline: string;
  location: string;
  paymentMethod: string;
  description: string;
  createdAt: string;
  status: 'open' | 'matched' | 'fulfilled' | 'expired';
  matchingOffers: string[];
}

interface VerifiedTrader {
  id: string;
  name: string;
  type: 'retail_store' | 'verified_user';
  avatar: string;
  rating: number;
  completedTrades: number;
  verificationLevel: 'basic' | 'premium' | 'elite';
  badges: string[];
  location: string;
  specialties: string[];
  responseTime: string;
  trustScore: number;
  memberSince: string;
  activeOffers: number;
  successRate: number;
  verificationDocuments: Array<{
    type: string;
    verified: boolean;
    date: string;
  }>;
}

export default function WholesaleOrdering() {
  const [activeTab, setActiveTab] = useState('brands');
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterTier, setFilterTier] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [showBrandModal, setShowBrandModal] = useState(false);
  const [showProductDetailsModal, setShowProductDetailsModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showQuoteDetailsModal, setShowQuoteDetailsModal] = useState(false);
  const [selectedQuoteDetails, setSelectedQuoteDetails] = useState<any>(null);
  const [showGenerateQuoteModal, setShowGenerateQuoteModal] = useState(false);
  const [showBrowseRequestsModal, setShowBrowseRequestsModal] = useState(false);
  const [showTradeAlertsModal, setShowTradeAlertsModal] = useState(false);
  const [showMessageTraderModal, setShowMessageTraderModal] = useState(false);
  const [selectedTraderId, setSelectedTraderId] = useState<string | null>(null);
  const [showFavoritesModal, setShowFavoritesModal] = useState(false);
  const [selectedOfferForFavorites, setSelectedOfferForFavorites] = useState<any>(null);
  const [showTraderProfileModal, setShowTraderProfileModal] = useState(false);
  const [selectedTraderProfile, setSelectedTraderProfile] = useState<any>(null);
  const [showNewQuoteRequestModal, setShowNewQuoteRequestModal] = useState(false);
  const [showExportQuotesModal, setShowExportQuotesModal] = useState(false);
  const [showApproveQuoteModal, setShowApproveQuoteModal] = useState(false);
  const [selectedQuoteForApproval, setSelectedQuoteForApproval] = useState<any>(null);
  const [showCalculateQuoteModal, setShowCalculateQuoteModal] = useState(false);
  const [showAddTrackingModal, setShowAddTrackingModal] = useState(false);
  const [showViewDetailsModal, setShowViewDetailsModal] = useState(false);
  const [selectedShipmentDetails, setSelectedShipmentDetails] = useState<any>(null);
  const [showBulkShipModal, setShowBulkShipModal] = useState(false);
  const [selectedOrdersForBulkShip, setSelectedOrdersForBulkShip] = useState<string[]>([]);
  const [showBrandProductsModal, setShowBrandProductsModal] = useState(false);
  const [selectedBrandForProducts, setSelectedBrandForProducts] = useState<any>(null);
  
  // Trading marketplace states
  const [selectedTradeOffer, setSelectedTradeOffer] = useState<TradeOffer | null>(null);
  const [showCreateTradeModal, setShowCreateTradeModal] = useState(false);
  const [showTradeDetailModal, setShowTradeDetailModal] = useState(false);
  const [tradeSearchTerm, setTradeSearchTerm] = useState('');
  const [tradeFilter, setTradeFilter] = useState('all');
  const [tradeSortBy, setTradeSortBy] = useState('newest');
  
  const { toast } = useToast();

  // Mock brands data
  const brands: Brand[] = [
    {
      id: '1',
      name: 'LUXE ATELIER',
      slug: 'luxe-atelier',
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop',
      category: 'Fashion',
      country: 'France',
      foundedYear: 2010,
      isLuxury: true,
      isPremium: true,
      tier: 'luxury',
      rating: 4.9,
      certifications: ['GOTS', 'Fair Trade', 'B-Corp'],
      specialties: ['Haute Couture', 'Sustainable Fashion', 'Custom Designs'],
      minimumOrder: 100,
      leadTime: '4-6 weeks',
      shippingRegions: ['North America', 'Europe', 'Asia Pacific'],
      paymentTerms: ['Net 30', 'Net 60', 'Letter of Credit'],
      activeProducts: 450,
      monthlyVolume: 25000,
      trustScore: 98,
      responseTime: '< 2 hours',
      description: 'Premium sustainable fashion brand specializing in luxury ready-to-wear and custom pieces.',
      website: 'https://luxeatelier.com',
      socialMedia: {
        instagram: '@luxeatelier',
        linkedin: 'luxe-atelier-official'
      },
      contactInfo: {
        email: 'wholesale@luxeatelier.com',
        phone: '+33 1 4234 5678',
        address: '123 Rue de la Mode, Paris, France'
      },
      features: ['Custom Sizing', 'Private Labeling', 'Dropshipping', 'Bulk Discounts'],
      sustainabilityScore: 95,
      complianceLevel: 'Premium'
    },
    {
      id: '2',
      name: 'URBAN COLLECTIVE',
      slug: 'urban-collective',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop',
      category: 'Streetwear',
      country: 'USA',
      foundedYear: 2015,
      isLuxury: false,
      isPremium: true,
      tier: 'premium',
      rating: 4.7,
      certifications: ['OEKO-TEX', 'Organic Cotton'],
      specialties: ['Streetwear', 'Limited Editions', 'Collaborations'],
      minimumOrder: 50,
      leadTime: '2-3 weeks',
      shippingRegions: ['Global'],
      paymentTerms: ['Net 15', 'Net 30', 'Credit Card'],
      activeProducts: 320,
      monthlyVolume: 18000,
      trustScore: 92,
      responseTime: '< 4 hours',
      description: 'Contemporary streetwear brand known for bold designs and urban aesthetics.',
      website: 'https://urbancollective.com',
      socialMedia: {
        instagram: '@urbancollective',
        linkedin: 'urban-collective-brand'
      },
      contactInfo: {
        email: 'orders@urbancollective.com',
        phone: '+1 555 0123',
        address: '456 Fashion Ave, New York, NY 10001'
      },
      features: ['Fast Shipping', 'Volume Discounts', 'Seasonal Collections'],
      sustainabilityScore: 78,
      complianceLevel: 'Standard'
    },
    {
      id: '3',
      name: 'ARTISAN WORKS',
      slug: 'artisan-works',
      logo: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=100&h=100&fit=crop',
      category: 'Accessories',
      country: 'Italy',
      foundedYear: 1985,
      isLuxury: true,
      isPremium: true,
      tier: 'ultra-luxury',
      rating: 4.8,
      certifications: ['Made in Italy', 'Leather Working Group'],
      specialties: ['Handcrafted Leather', 'Heritage Techniques', 'Luxury Accessories'],
      minimumOrder: 25,
      leadTime: '6-8 weeks',
      shippingRegions: ['Europe', 'North America', 'Asia'],
      paymentTerms: ['Net 45', 'Bank Transfer'],
      activeProducts: 180,
      monthlyVolume: 8500,
      trustScore: 96,
      responseTime: '< 6 hours',
      description: 'Heritage Italian leather goods manufacturer with traditional craftsmanship.',
      website: 'https://artisanworks.it',
      socialMedia: {
        instagram: '@artisanworks_official',
        linkedin: 'artisan-works-italia'
      },
      contactInfo: {
        email: 'vendite@artisanworks.it',
        phone: '+39 02 1234 5678',
        address: 'Via della Moda 789, Milano, Italy'
      },
      features: ['Handcrafted', 'Custom Embossing', 'Heritage Quality'],
      sustainabilityScore: 88,
      complianceLevel: 'Premium'
    }
  ];

  // Mock products data
  const products: Product[] = [
    {
      id: '1',
      name: 'Premium Cashmere Blazer',
      sku: 'LUX-BLZ-001',
      brandId: '1',
      category: 'Outerwear',
      subcategory: 'Blazers',
      images: [
        'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
      ],
      description: 'Luxurious cashmere blazer with impeccable tailoring and sustainable materials.',
      materials: ['100% Cashmere', 'Organic Cotton Lining'],
      colors: ['Navy', 'Charcoal', 'Camel', 'Black'],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      pricing: {
        retail: 890,
        wholesale: 445,
        discount: 50,
        minQuantity: 12,
        tierPricing: [
          { quantity: 12, price: 445, discount: 50 },
          { quantity: 24, price: 423, discount: 52.5 },
          { quantity: 50, price: 400, discount: 55 }
        ]
      },
      availability: {
        inStock: 150,
        reserved: 25,
        incoming: 75,
        nextRestock: '2024-08-15'
      },
      specifications: {
        weight: '0.8kg',
        dimensions: '40cm x 30cm x 5cm',
        careInstructions: 'Dry clean only',
        origin: 'Made in France'
      },
      sustainability: {
        ecoFriendly: true,
        certifications: ['GOTS', 'RWS'],
        carbonFootprint: 'Carbon Neutral'
      },
      performance: {
        rating: 4.8,
        reviews: 324,
        returnRate: 2.1,
        popularityScore: 92
      },
      seasonality: ['Fall', 'Winter', 'Spring'],
      tags: ['luxury', 'cashmere', 'sustainable', 'tailored'],
      featured: true,
      trending: false
    },
    {
      id: '2',
      name: 'Signature Leather Handbag',
      sku: 'ART-BAG-002',
      brandId: '3',
      category: 'Accessories',
      subcategory: 'Handbags',
      images: [
        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop'
      ],
      description: 'Handcrafted Italian leather handbag with timeless design and superior quality.',
      materials: ['Full Grain Leather', 'Suede Lining', 'Brass Hardware'],
      colors: ['Black', 'Brown', 'Tan', 'Red'],
      sizes: ['Small', 'Medium', 'Large'],
      pricing: {
        retail: 650,
        wholesale: 325,
        discount: 50,
        minQuantity: 6,
        tierPricing: [
          { quantity: 6, price: 325, discount: 50 },
          { quantity: 12, price: 293, discount: 55 },
          { quantity: 25, price: 260, discount: 60 }
        ]
      },
      availability: {
        inStock: 85,
        reserved: 12,
        incoming: 40,
        nextRestock: '2024-08-20'
      },
      specifications: {
        weight: '0.6kg',
        dimensions: '35cm x 25cm x 15cm',
        careInstructions: 'Leather conditioner recommended',
        origin: 'Made in Italy'
      },
      sustainability: {
        ecoFriendly: true,
        certifications: ['LWG Gold', 'Made in Italy'],
        carbonFootprint: 'Low Impact'
      },
      performance: {
        rating: 4.9,
        reviews: 567,
        returnRate: 1.5,
        popularityScore: 88
      },
      seasonality: ['All Year'],
      tags: ['leather', 'handcrafted', 'luxury', 'timeless'],
      featured: false,
      trending: true
    },
    {
      id: '3',
      name: 'Urban Streetwear Hoodie',
      sku: 'URB-HOD-003',
      brandId: '2',
      category: 'Apparel',
      subcategory: 'Hoodies',
      images: [
        'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop'
      ],
      description: 'Contemporary streetwear hoodie with premium cotton blend and urban aesthetic.',
      materials: ['80% Organic Cotton', '20% Recycled Polyester'],
      colors: ['Black', 'White', 'Gray', 'Navy', 'Olive'],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      pricing: {
        retail: 120,
        wholesale: 60,
        discount: 50,
        minQuantity: 24,
        tierPricing: [
          { quantity: 24, price: 60, discount: 50 },
          { quantity: 48, price: 54, discount: 55 },
          { quantity: 100, price: 48, discount: 60 }
        ]
      },
      availability: {
        inStock: 320,
        reserved: 45,
        incoming: 150,
        nextRestock: '2024-08-10'
      },
      specifications: {
        weight: '0.5kg',
        dimensions: '30cm x 25cm x 3cm',
        careInstructions: 'Machine wash cold',
        origin: 'Made in USA'
      },
      sustainability: {
        ecoFriendly: true,
        certifications: ['OEKO-TEX', 'Organic Cotton'],
        carbonFootprint: 'Reduced Impact'
      },
      performance: {
        rating: 4.6,
        reviews: 892,
        returnRate: 3.2,
        popularityScore: 85
      },
      seasonality: ['Fall', 'Winter', 'Spring'],
      tags: ['streetwear', 'organic', 'urban', 'comfortable'],
      featured: true,
      trending: true
    }
  ];

  // Mock orders data
  const orders: WholesaleOrder[] = [
    {
      id: '1',
      orderNumber: 'WO-2024-001',
      brandId: '1',
      brandName: 'LUXE ATELIER',
      status: 'production',
      orderDate: '2024-08-01',
      expectedDelivery: '2024-09-05',
      items: [
        {
          productId: '1',
          productName: 'Premium Cashmere Blazer',
          sku: 'LUX-BLZ-001',
          quantity: 24,
          unitPrice: 423,
          totalPrice: 10152,
          size: 'M',
          color: 'Navy',
          image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=100&h=100&fit=crop'
        }
      ],
      subtotal: 10152,
      discount: 508,
      shipping: 150,
      taxes: 0,
      total: 9794,
      quantity: 24,
      paymentTerms: 'Net 30',
      shippingAddress: {
        company: 'Fashion Forward Retail',
        contactName: 'Sarah Johnson',
        address1: '123 Retail Street',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
        phone: '+1 555 0123',
        email: 'sarah@fashionforward.com'
      },
      billingAddress: {
        company: 'Fashion Forward Retail',
        contactName: 'Sarah Johnson',
        address1: '123 Retail Street',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
        phone: '+1 555 0123',
        email: 'sarah@fashionforward.com'
      },
      notes: 'Rush order for fall collection launch',
      tracking: {
        carrier: 'DHL Express',
        trackingNumber: 'DHL123456789',
        estimatedDelivery: '2024-09-05'
      },
      timeline: [
        { status: 'confirmed', date: '2024-08-01', description: 'Order confirmed and payment processed' },
        { status: 'production', date: '2024-08-05', description: 'Items entered production queue' }
      ]
    }
  ];

  // Mock analytics data
  const analytics: Analytics = {
    totalOrders: 45,
    totalValue: 285000,
    avgOrderValue: 6333,
    topBrands: [
      { name: 'LUXE ATELIER', orders: 18, value: 125000 },
      { name: 'URBAN COLLECTIVE', orders: 15, value: 85000 },
      { name: 'ARTISAN WORKS', orders: 12, value: 75000 }
    ],
    monthlyTrends: [
      { month: 'Jan', orders: 32, value: 185000 },
      { month: 'Feb', orders: 28, value: 165000 },
      { month: 'Mar', orders: 35, value: 210000 },
      { month: 'Apr', orders: 42, value: 255000 },
      { month: 'May', orders: 38, value: 235000 },
      { month: 'Jun', orders: 45, value: 285000 }
    ],
    categoryBreakdown: [
      { category: 'Apparel', percentage: 60, value: 171000 },
      { category: 'Accessories', percentage: 25, value: 71250 },
      { category: 'Footwear', percentage: 15, value: 42750 }
    ],
    savingsGenerated: 142500,
    processingTime: '2.3 days'
  };

  // Mock trade offers data
  const tradeOffers: TradeOffer[] = [
    {
      id: 'trade-001',
      originalOrderId: 'WO-2024-001',
      offererId: 'trader-001',
      offererName: 'Luxury Boutique NYC',
      offererType: 'retail_store',
      offererRating: 4.8,
      offererVerified: true,
      brandName: 'LUXE ATELIER',
      productName: 'Premium Cashmere Blazer',
      productImage: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop',
      sku: 'LUX-BLZ-001',
      quantity: 12,
      originalPrice: 564,
      offerPrice: 485,
      discount: 14,
      condition: 'new',
      reason: 'sold_out',
      description: 'Our fall collection sold out faster than expected. Looking to trade excess inventory from different size run.',
      location: 'New York, NY',
      shippingOptions: ['Standard (5-7 days)', 'Express (2-3 days)', 'Rush (24-48 hours)'],
      paymentTerms: ['Net 15', 'Net 30', 'COD'],
      expiresAt: '2024-08-20',
      createdAt: '2024-08-05',
      status: 'active',
      verificationDocuments: ['business_license', 'tax_certificate', 'brand_authorization'],
      tradeScore: 95,
      rushDelivery: true,
      tags: ['luxury', 'blazer', 'cashmere', 'fall-collection']
    },
    {
      id: 'trade-002',
      originalOrderId: 'WO-2024-002',
      offererId: 'trader-002',
      offererName: 'Fashion Forward Store',
      offererType: 'retail_store',
      offererRating: 4.6,
      offererVerified: true,
      brandName: 'URBAN COLLECTIVE',
      productName: 'Organic Cotton Hoodie',
      productImage: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop',
      sku: 'URB-HOD-002',
      quantity: 25,
      originalPrice: 89,
      offerPrice: 75,
      discount: 16,
      condition: 'new',
      reason: 'backordered',
      description: 'Supplier delayed shipment by 6 weeks. Need to fulfill customer pre-orders urgently.',
      location: 'Los Angeles, CA',
      shippingOptions: ['Standard (3-5 days)', 'Express (1-2 days)'],
      paymentTerms: ['Net 15', 'Credit Card'],
      expiresAt: '2024-08-15',
      createdAt: '2024-08-03',
      status: 'active',
      verificationDocuments: ['business_license', 'supplier_agreement'],
      tradeScore: 88,
      rushDelivery: true,
      tags: ['streetwear', 'hoodie', 'organic', 'urban']
    },
    {
      id: 'trade-003',
      originalOrderId: 'WO-2024-003',
      offererId: 'trader-003',
      offererName: 'Elite Fashion Buyer',
      offererType: 'verified_user',
      offererRating: 4.9,
      offererVerified: true,
      brandName: 'ARTISAN WORKS',
      productName: 'Handcrafted Leather Tote',
      productImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop',
      sku: 'ART-TOT-003',
      quantity: 8,
      originalPrice: 245,
      offerPrice: 220,
      discount: 10,
      condition: 'new',
      reason: 'excess_inventory',
      description: 'Ordered extra pieces for exclusive client but they reduced their order. Genuine leather, handcrafted quality.',
      location: 'Miami, FL',
      shippingOptions: ['Standard (4-6 days)', 'Express (2-3 days)'],
      paymentTerms: ['PayPal', 'Wire Transfer'],
      expiresAt: '2024-08-25',
      createdAt: '2024-08-04',
      status: 'active',
      verificationDocuments: ['identity_verification', 'purchase_history'],
      tradeScore: 92,
      rushDelivery: false,
      tags: ['luxury', 'leather', 'handcrafted', 'tote']
    }
  ];

  // Mock verified traders data
  const verifiedTraders: VerifiedTrader[] = [
    {
      id: 'trader-001',
      name: 'Luxury Boutique NYC',
      type: 'retail_store',
      avatar: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=60&h=60&fit=crop',
      rating: 4.8,
      completedTrades: 147,
      verificationLevel: 'elite',
      badges: ['Top Trader', 'Luxury Specialist', 'Fast Shipping', 'Premium Member'],
      location: 'New York, NY',
      specialties: ['Luxury Fashion', 'Designer Brands', 'Premium Accessories'],
      responseTime: '< 2 hours',
      trustScore: 95,
      memberSince: '2022-03-15',
      activeOffers: 8,
      successRate: 98.5,
      verificationDocuments: [
        { type: 'Business License', verified: true, date: '2024-01-15' },
        { type: 'Tax Certificate', verified: true, date: '2024-01-15' },
        { type: 'Brand Authorization', verified: true, date: '2024-02-01' }
      ]
    },
    {
      id: 'trader-002',
      name: 'Fashion Forward Store',
      type: 'retail_store',
      avatar: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=60&h=60&fit=crop',
      rating: 4.6,
      completedTrades: 89,
      verificationLevel: 'premium',
      badges: ['Reliable Trader', 'Fast Response', 'Quality Assured'],
      location: 'Los Angeles, CA',
      specialties: ['Streetwear', 'Contemporary Fashion', 'Sustainable Brands'],
      responseTime: '< 4 hours',
      trustScore: 88,
      memberSince: '2022-07-20',
      activeOffers: 5,
      successRate: 94.2,
      verificationDocuments: [
        { type: 'Business License', verified: true, date: '2024-01-10' },
        { type: 'Supplier Agreement', verified: true, date: '2024-01-20' }
      ]
    },
    {
      id: 'trader-003',
      name: 'Elite Fashion Buyer',
      type: 'verified_user',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616c26ef89e?w=60&h=60&fit=crop',
      rating: 4.9,
      completedTrades: 73,
      verificationLevel: 'premium',
      badges: ['Trusted Buyer', 'Luxury Expert', 'Quick Payment'],
      location: 'Miami, FL',
      specialties: ['Luxury Goods', 'Designer Accessories', 'Vintage Pieces'],
      responseTime: '< 1 hour',
      trustScore: 92,
      memberSince: '2023-01-05',
      activeOffers: 3,
      successRate: 96.8,
      verificationDocuments: [
        { type: 'Identity Verification', verified: true, date: '2024-01-05' },
        { type: 'Purchase History', verified: true, date: '2024-01-05' }
      ]
    }
  ];

  const addToCart = (product: Product, quantity: number, size?: string, color?: string) => {
    const tierPrice = product.pricing.tierPricing.find(tier => 
      quantity >= tier.quantity
    ) || product.pricing.tierPricing[0];

    const newItem: OrderItem = {
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      quantity,
      unitPrice: tierPrice.price,
      totalPrice: tierPrice.price * quantity,
      size,
      color,
      image: product.images[0]
    };

    setCart(prev => {
      const existingIndex = prev.findIndex(item => 
        item.productId === product.id && 
        item.size === size && 
        item.color === color
      );

      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        updated[existingIndex].totalPrice = updated[existingIndex].unitPrice * updated[existingIndex].quantity;
        return updated;
      }

      return [...prev, newItem];
    });

    toast({
      title: "Added to Cart",
      description: `${quantity}x ${product.name} added to your wholesale cart`,
    });
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  // Trading marketplace functions
  const handleCreateTradeOffer = () => {
    setShowCreateTradeModal(true);
  };

  const handleViewTradeOffer = (offer: TradeOffer) => {
    setSelectedTradeOffer(offer);
    setShowTradeDetailModal(true);
  };

  const handleAcceptTradeOffer = (offerId: string) => {
    toast({
      title: "Trade Offer Accepted",
      description: "Initiating secure transaction process. You'll receive payment details shortly.",
    });
  };

  const handleRejectTradeOffer = (offerId: string) => {
    toast({
      title: "Trade Offer Declined",
      description: "The offer has been declined. The trader will be notified.",
      variant: "destructive"
    });
  };

  const handleMessageTrader = (traderId: string) => {
    setSelectedTraderId(traderId);
    setShowMessageTraderModal(true);
  };

  const handleAddToFavorites = (offer: any) => {
    setSelectedOfferForFavorites(offer);
    setShowFavoritesModal(true);
  };

  const handleViewTraderProfile = (trader: any) => {
    setSelectedTraderProfile(trader);
    setShowTraderProfileModal(true);
  };

  const generateQuote = () => {
    if (cart.length === 0) {
      toast({
        title: "Cart is Empty",
        description: "Please add items to your cart before generating a quote",
        variant: "destructive"
      });
      return;
    }

    setShowGenerateQuoteModal(true);
  };

  const filteredBrands = brands.filter(brand => {
    const matchesSearch = brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         brand.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTier = filterTier === 'all' || brand.tier === filterTier;
    return matchesSearch && matchesTier;
  });

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
    const matchesBrand = !selectedBrand || product.brandId === selectedBrand.id;
    return matchesSearch && matchesCategory && matchesBrand;
  });

  return (
    <div className="min-h-screen bg-white text-black">
      {/* LAPERSONA Header */}
      <div className="border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-black text-white px-6 py-3 rounded-lg">
                LAPERSONA Wholesale Ordering
              </h1>
              <p className="text-gray-600 text-lg mt-2">
                Connect with premium brands and place bulk orders with exclusive wholesale pricing
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-green-100 text-green-700 px-4 py-2">
                <DollarSign className="h-4 w-4 mr-2" />
                ${analytics.savingsGenerated.toLocaleString()} Saved
              </Badge>
              <Badge className="bg-blue-100 text-blue-700 px-4 py-2">
                <Package className="h-4 w-4 mr-2" />
                {analytics.totalOrders} Orders
              </Badge>
              <Badge className="bg-purple-100 text-purple-700 px-4 py-2">
                <ShoppingCart className="h-4 w-4 mr-2" />
                {cart.length} Items in Cart
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          {/* Enhanced Navigation */}
          <TabsList className="grid w-full grid-cols-9 bg-gray-100 border border-gray-200 rounded-xl p-2">
            <TabsTrigger value="brands" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Building className="h-4 w-4 mr-2" />
              Brands
            </TabsTrigger>
            <TabsTrigger value="products" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Package className="h-4 w-4 mr-2" />
              Products
            </TabsTrigger>
            <TabsTrigger value="cart" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Cart
            </TabsTrigger>
            <TabsTrigger value="trading" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Handshake className="h-4 w-4 mr-2" />
              Trading
            </TabsTrigger>
            <TabsTrigger value="quotes" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Calculator className="h-4 w-4 mr-2" />
              Quotes
            </TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <FileText className="h-4 w-4 mr-2" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="tracking" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Truck className="h-4 w-4 mr-2" />
              Tracking
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="directory" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Network className="h-4 w-4 mr-2" />
              Directory
            </TabsTrigger>
          </TabsList>

          {/* Brands Tab */}
          <TabsContent value="brands" className="space-y-6">
            {/* Search and Filters */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search brands..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white border-gray-300"
                    />
                  </div>
                  <Select value={filterTier} onValueChange={setFilterTier}>
                    <SelectTrigger className="w-48 bg-white border-gray-300">
                      <SelectValue placeholder="Filter by tier" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-gray-300">
                      <SelectItem value="all">All Tiers</SelectItem>
                      <SelectItem value="emerging">Emerging</SelectItem>
                      <SelectItem value="established">Established</SelectItem>
                      <SelectItem value="premium">Premium</SelectItem>
                      <SelectItem value="luxury">Luxury</SelectItem>
                      <SelectItem value="ultra-luxury">Ultra Luxury</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="border-gray-700"
                  >
                    Grid
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="border-gray-700"
                  >
                    List
                  </Button>
                </div>

                <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                  {filteredBrands.map((brand) => (
                    <Card key={brand.id} className="bg-white border-gray-200 hover:border-blue-500/50 transition-all duration-300 cursor-pointer shadow-sm"
                          onClick={() => setSelectedBrand(brand)}>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <img 
                            src={brand.logo} 
                            alt={brand.name}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-black font-semibold text-lg">{brand.name}</h3>
                              {brand.isLuxury && (
                                <Crown className="h-4 w-4 text-yellow-400" />
                              )}
                              <Badge className={`text-xs ${
                                brand.tier === 'ultra-luxury' ? 'bg-purple-500/20 text-purple-400' :
                                brand.tier === 'luxury' ? 'bg-yellow-500/20 text-yellow-400' :
                                brand.tier === 'premium' ? 'bg-blue-500/20 text-blue-400' :
                                'bg-green-500/20 text-green-400'
                              }`}>
                                {brand.tier.charAt(0).toUpperCase() + brand.tier.slice(1)}
                              </Badge>
                            </div>

                            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                              {brand.description}
                            </p>

                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Category</span>
                                <span className="text-black">{brand.category}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Min Order</span>
                                <span className="text-black">{brand.minimumOrder} units</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Lead Time</span>
                                <span className="text-black">{brand.leadTime}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Trust Score</span>
                                <div className="flex items-center gap-1">
                                  <span className="text-green-600 font-semibold">{brand.trustScore}%</span>
                                  <Shield className="h-3 w-3 text-green-600" />
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 mt-4">
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 text-yellow-500 fill-current" />
                                <span className="text-black text-sm">{brand.rating}</span>
                              </div>
                              <span className="text-gray-600 text-sm">•</span>
                              <span className="text-gray-600 text-sm">{brand.activeProducts} products</span>
                              <span className="text-gray-600 text-sm">•</span>
                              <span className="text-gray-600 text-sm">{brand.country}</span>
                            </div>

                            <div className="flex flex-wrap gap-1 mt-3">
                              {brand.features.slice(0, 3).map((feature) => (
                                <Badge key={feature} variant="secondary" className="text-xs bg-gray-100 text-gray-700">
                                  {feature}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Package className="h-6 w-6 mr-2 text-blue-600" />
                  Wholesale Product Catalog
                  {selectedBrand && (
                    <Badge className="ml-3 bg-blue-100 text-blue-700">
                      {selectedBrand.name}
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search products..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white border-gray-300"
                    />
                  </div>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger className="w-48 bg-white border-gray-300">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-gray-300">
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Apparel">Apparel</SelectItem>
                      <SelectItem value="Accessories">Accessories</SelectItem>
                      <SelectItem value="Outerwear">Outerwear</SelectItem>
                      <SelectItem value="Footwear">Footwear</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <Card key={product.id} className="bg-white border-gray-200 hover:border-blue-500/50 transition-all duration-300 shadow-sm">
                      <CardContent className="p-6">
                        <div className="relative mb-4">
                          <img 
                            src={product.images[0]} 
                            alt={product.name}
                            className="w-full h-48 object-cover rounded-lg"
                          />
                          {product.featured && (
                            <Badge className="absolute top-2 left-2 bg-yellow-100 text-yellow-700">
                              <Star className="h-3 w-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                          {product.trending && (
                            <Badge className="absolute top-2 right-2 bg-red-100 text-red-700">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              Trending
                            </Badge>
                          )}
                        </div>

                        <div className="space-y-3">
                          <div>
                            <h3 className="text-black font-semibold">{product.name}</h3>
                            <p className="text-gray-600 text-sm">{product.sku}</p>
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-green-600 font-bold text-lg">
                                ${product.pricing.wholesale}
                              </div>
                              <div className="text-gray-600 text-sm line-through">
                                ${product.pricing.retail}
                              </div>
                            </div>
                            <Badge className="bg-green-100 text-green-700">
                              {product.pricing.discount}% OFF
                            </Badge>
                          </div>

                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Min Quantity</span>
                              <span className="text-black">{product.pricing.minQuantity}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">In Stock</span>
                              <span className="text-black">{product.availability.inStock}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Rating</span>
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 text-yellow-500 fill-current" />
                                <span className="text-black">{product.performance.rating}</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label className="text-gray-600">Colors</Label>
                            <div className="flex flex-wrap gap-1">
                              {product.colors.slice(0, 4).map((color) => (
                                <Badge key={color} variant="secondary" className="text-xs bg-gray-100 text-gray-700">
                                  {color}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label className="text-gray-600">Sizes</Label>
                            <div className="flex flex-wrap gap-1">
                              {product.sizes.slice(0, 6).map((size) => (
                                <Badge key={size} variant="secondary" className="text-xs bg-gray-100 text-gray-700">
                                  {size}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="flex gap-2 pt-4">
                            <Button
                              size="sm"
                              className="flex-1 bg-black hover:bg-gray-800"
                              onClick={() => addToCart(product, product.pricing.minQuantity)}
                            >
                              <Plus className="h-4 w-4 mr-2" />
                              Add to Cart
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-gray-300"
                              onClick={() => {
                                setSelectedProduct(product);
                                setShowProductDetailsModal(true);
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Cart Tab */}
          <TabsContent value="cart" className="space-y-6">
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center justify-between">
                  <div className="flex items-center">
                    <ShoppingCart className="h-6 w-6 mr-2 text-blue-600" />
                    Wholesale Cart ({cart.length} items)
                  </div>
                  {cart.length > 0 && (
                    <Button
                      onClick={generateQuote}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Calculator className="h-4 w-4 mr-2" />
                      Generate Quote
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-400 mb-2">Your cart is empty</h3>
                    <p className="text-gray-500">Add products from the catalog to start building your wholesale order</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item, index) => (
                      <Card key={index} className="bg-white border-gray-200 shadow-sm">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-4">
                            <img 
                              src={item.image} 
                              alt={item.productName}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="text-black font-semibold">{item.productName}</h4>
                              <p className="text-gray-600 text-sm">{item.sku}</p>
                              {item.size && (
                                <Badge className="bg-gray-100 text-gray-700 text-xs mt-1">
                                  Size: {item.size}
                                </Badge>
                              )}
                              {item.color && (
                                <Badge className="bg-gray-100 text-gray-700 text-xs mt-1 ml-2">
                                  Color: {item.color}
                                </Badge>
                              )}
                            </div>
                            <div className="text-center">
                              <div className="text-black font-semibold">Qty: {item.quantity}</div>
                              <div className="text-gray-600 text-sm">${item.unitPrice} each</div>
                            </div>
                            <div className="text-center">
                              <div className="text-green-600 font-bold text-lg">
                                ${item.totalPrice.toLocaleString()}
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => removeFromCart(index)}
                              className="border-red-500 text-red-500 hover:bg-red-50"
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}

                    <Separator className="border-gray-200" />

                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-black font-semibold mb-4">Order Summary</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Subtotal</span>
                          <span className="text-black font-semibold">
                            ${cart.reduce((sum, item) => sum + item.totalPrice, 0).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Total Items</span>
                          <span className="text-black font-semibold">
                            {cart.reduce((sum, item) => sum + item.quantity, 0)} units
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Estimated Shipping</span>
                          <span className="text-black font-semibold">
                            {cart.reduce((sum, item) => sum + item.totalPrice, 0) > 5000 ? 'FREE' : '$150'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Quotes Tab */}
          <TabsContent value="quotes" className="space-y-6">
            {/* Quote Management Header */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center justify-between">
                  <div className="flex items-center">
                    <Calculator className="h-6 w-6 mr-2 text-black" />
                    Wholesale Quote Management
                  </div>
                  <div className="flex gap-3">
                    <Button
                      className="bg-black text-white"
                      onClick={() => setShowNewQuoteRequestModal(true)}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      New Quote Request
                    </Button>
                    <Button 
                      variant="outline" 
                      className="border-gray-300 text-black bg-white"
                      onClick={() => setShowExportQuotesModal(true)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export Quotes
                    </Button>
                  </div>
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Generate, manage, and track wholesale pricing quotes for bulk orders
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Quote Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-black rounded-lg">
                      <Calculator className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-black">24</p>
                      <p className="text-gray-600 text-sm">Active Quotes</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-black rounded-lg">
                      <DollarSign className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-black">$1.2M</p>
                      <p className="text-gray-600 text-sm">Quote Value</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-black rounded-lg">
                      <TrendingUp className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-black">68%</p>
                      <p className="text-gray-600 text-sm">Conversion Rate</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-black rounded-lg">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-black">2.4h</p>
                      <p className="text-gray-600 text-sm">Avg Response</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Search and Filters */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search quotes by company, product, or quote ID..."
                      className="pl-10 bg-white border-gray-300 text-black"
                    />
                  </div>
                  <Select>
                    <SelectTrigger className="w-48 bg-white border-gray-300">
                      <SelectValue placeholder="Quote Status" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-gray-300">
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                      <SelectItem value="expired">Expired</SelectItem>
                      <SelectItem value="converted">Converted</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-48 bg-white border-gray-300">
                      <SelectValue placeholder="Date Range" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-gray-300">
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                      <SelectItem value="quarter">This Quarter</SelectItem>
                      <SelectItem value="custom">Custom Range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Quotes List */}
            <div className="space-y-4">
              {[
                {
                  id: 'QT-2024-001',
                  company: 'Fashion Forward Boutique',
                  contactName: 'Sarah Chen',
                  email: 'sarah@fashionforward.com',
                  requestDate: '2024-03-15',
                  validUntil: '2024-04-15',
                  status: 'pending',
                  totalValue: 45000,
                  discount: 25,
                  items: 8,
                  products: ['Designer Dresses', 'Luxury Handbags', 'Premium Footwear'],
                  priority: 'high',
                  lastActivity: '2 hours ago'
                },
                {
                  id: 'QT-2024-002',
                  company: 'Metro Style Collective',
                  contactName: 'James Rodriguez',
                  email: 'james@metrostyle.com',
                  requestDate: '2024-03-14',
                  validUntil: '2024-04-14',
                  status: 'approved',
                  totalValue: 78000,
                  discount: 30,
                  items: 12,
                  products: ['Winter Collection', 'Accessories', 'Seasonal Items'],
                  priority: 'medium',
                  lastActivity: '5 hours ago'
                },
                {
                  id: 'QT-2024-003',
                  company: 'Luxury Retail Partners',
                  contactName: 'Emma Thompson',
                  email: 'emma@luxuryretail.com',
                  requestDate: '2024-03-13',
                  validUntil: '2024-04-13',
                  status: 'converted',
                  totalValue: 125000,
                  discount: 35,
                  items: 20,
                  products: ['High-End Fashion', 'Designer Accessories', 'Luxury Footwear'],
                  priority: 'high',
                  lastActivity: '1 day ago'
                },
                {
                  id: 'QT-2024-004',
                  company: 'Urban Trends Store',
                  contactName: 'Michael Park',
                  email: 'michael@urbantrends.com',
                  requestDate: '2024-03-12',
                  validUntil: '2024-04-12',
                  status: 'rejected',
                  totalValue: 32000,
                  discount: 20,
                  items: 6,
                  products: ['Casual Wear', 'Street Fashion', 'Accessories'],
                  priority: 'low',
                  lastActivity: '2 days ago'
                }
              ].map((quote) => (
                <Card key={quote.id} className="bg-white border-gray-200 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-black font-semibold text-lg">{quote.id}</h3>
                          <Badge className={`text-xs ${
                            quote.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            quote.status === 'approved' ? 'bg-green-100 text-green-700' :
                            quote.status === 'converted' ? 'bg-blue-100 text-blue-700' :
                            quote.status === 'rejected' ? 'bg-red-100 text-red-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {quote.status.toUpperCase()}
                          </Badge>
                          <Badge className={`text-xs ${
                            quote.priority === 'high' ? 'bg-red-100 text-red-700' :
                            quote.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {quote.priority.toUpperCase()} PRIORITY
                          </Badge>
                        </div>
                        <h4 className="text-black font-medium">{quote.company}</h4>
                        <p className="text-gray-600 text-sm">Contact: {quote.contactName} • {quote.email}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">${quote.totalValue.toLocaleString()}</div>
                        <p className="text-gray-600 text-sm">{quote.discount}% wholesale discount</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-gray-600 text-sm">Request Date</p>
                        <p className="text-black font-semibold">{new Date(quote.requestDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Valid Until</p>
                        <p className="text-black font-semibold">{new Date(quote.validUntil).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Total Items</p>
                        <p className="text-black font-semibold">{quote.items} products</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Last Activity</p>
                        <p className="text-gray-600">{quote.lastActivity}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-gray-600 text-sm mb-2">Requested Products</p>
                      <div className="flex flex-wrap gap-2">
                        {quote.products.map((product, index) => (
                          <Badge key={index} variant="secondary" className="bg-gray-100 text-gray-700">
                            {product}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button 
                        className="bg-black text-white"
                        onClick={() => {
                          setSelectedQuoteDetails(quote);
                          setShowQuoteDetailsModal(true);
                        }}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      {quote.status === 'pending' && (
                        <>
                          <Button 
                            className="bg-green-600 text-white"
                            onClick={() => {
                              setSelectedQuoteForApproval(quote);
                              setShowApproveQuoteModal(true);
                            }}
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Approve Quote
                          </Button>
                          <Button 
                            variant="outline"
                            className="border-gray-300 text-black bg-white"
                            onClick={() => {}}
                          >
                            <Edit className="h-4 w-4 mr-2" />
                            Modify Quote
                          </Button>
                        </>
                      )}
                      <Button 
                        variant="outline"
                        className="border-gray-300 text-black bg-white"
                        onClick={() => {}}
                      >
                        <Mail className="h-4 w-4 mr-2" />
                        Contact
                      </Button>
                      <Button 
                        variant="outline"
                        className="border-gray-300 text-black bg-white"
                        onClick={() => {}}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Quote Calculator */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Calculator className="h-5 w-5 mr-2 text-black" />
                  Quick Quote Calculator
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Generate instant wholesale pricing estimates for clients
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label className="text-black">Order Value</Label>
                    <Input 
                      placeholder="$50,000"
                      className="bg-white border-gray-300"
                    />
                  </div>
                  <div>
                    <Label className="text-black">Quantity</Label>
                    <Input 
                      placeholder="100 units"
                      className="bg-white border-gray-300"
                    />
                  </div>
                  <div>
                    <Label className="text-black">Product Category</Label>
                    <Select>
                      <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-gray-300">
                        <SelectItem value="luxury">Luxury Items</SelectItem>
                        <SelectItem value="premium">Premium Fashion</SelectItem>
                        <SelectItem value="accessories">Accessories</SelectItem>
                        <SelectItem value="footwear">Footwear</SelectItem>
                        <SelectItem value="seasonal">Seasonal Items</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="text-black font-semibold mb-4">Estimated Wholesale Pricing</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-gray-600 text-sm">Base Discount</p>
                      <p className="text-2xl font-bold text-black">25%</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Volume Bonus</p>
                      <p className="text-2xl font-bold text-green-600">+5%</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Final Price</p>
                      <p className="text-2xl font-bold text-green-600">$35,000</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setShowCalculateQuoteModal(true)}
                  >
                    <Calculator className="h-4 w-4 mr-2" />
                    Calculate Quote
                  </Button>
                  <Button variant="outline" className="border-gray-300 text-black bg-white">
                    <Send className="h-4 w-4 mr-2" />
                    Send to Client
                  </Button>
                  <Button variant="outline" className="border-gray-300 text-black bg-white">
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Pricing
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <FileText className="h-6 w-6 mr-2 text-black" />
                  Wholesale Orders
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  {orders.map((order) => (
                    <Card key={order.id} className="bg-white border-gray-200 shadow-sm">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-black font-semibold text-lg">{order.orderNumber}</h3>
                            <p className="text-gray-600">{order.brandName}</p>
                          </div>
                          <Badge className={`${
                            order.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                            order.status === 'production' ? 'bg-blue-100 text-blue-700' :
                            order.status === 'shipping' ? 'bg-yellow-100 text-yellow-700' :
                            order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <p className="text-gray-600 text-sm">Order Date</p>
                            <p className="text-black font-semibold">{order.orderDate}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-sm">Expected Delivery</p>
                            <p className="text-black font-semibold">{order.expectedDelivery}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-sm">Total Value</p>
                            <p className="text-green-600 font-bold">${order.total.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-sm">Quantity</p>
                            <p className="text-black font-semibold">{order.quantity} units</p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="text-black font-semibold">Order Items</h4>
                          {order.items.map((item, index) => (
                            <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                              <img 
                                src={item.image} 
                                alt={item.productName}
                                className="w-12 h-12 rounded object-cover"
                              />
                              <div className="flex-1">
                                <p className="text-black font-medium">{item.productName}</p>
                                <p className="text-gray-600 text-sm">{item.sku}</p>
                              </div>
                              <div className="text-center">
                                <p className="text-black">Qty: {item.quantity}</p>
                                <p className="text-gray-600 text-sm">${item.unitPrice} each</p>
                              </div>
                              <div className="text-green-600 font-bold">
                                ${item.totalPrice.toLocaleString()}
                              </div>
                            </div>
                          ))}
                        </div>

                        {order.tracking && (
                          <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                            <h5 className="text-black font-semibold mb-2">Tracking Information</h5>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                              <div>
                                <p className="text-gray-600">Carrier</p>
                                <p className="text-black">{order.tracking.carrier}</p>
                              </div>
                              <div>
                                <p className="text-gray-600">Tracking Number</p>
                                <p className="text-black font-mono">{order.tracking.trackingNumber}</p>
                              </div>
                              <div>
                                <p className="text-gray-600">Est. Delivery</p>
                                <p className="text-black">{order.tracking.estimatedDelivery}</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tracking Tab */}
          <TabsContent value="tracking" className="space-y-6">
            {/* Tracking Management Header */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center justify-between">
                  <div className="flex items-center">
                    <Truck className="h-6 w-6 mr-2 text-black" />
                    Order Tracking & Logistics
                  </div>
                  <div className="flex gap-3">
                    <Button
                      className="bg-black text-white"
                      onClick={() => setShowAddTrackingModal(true)}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Tracking Info
                    </Button>
                    <Button variant="outline" className="border-gray-300 text-black bg-white">
                      <Download className="h-4 w-4 mr-2" />
                      Export Report
                    </Button>
                  </div>
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Monitor shipments, track deliveries, and manage logistics for wholesale orders
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Tracking Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-black rounded-lg">
                      <Truck className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-black">18</p>
                      <p className="text-gray-600 text-sm">Active Shipments</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-black rounded-lg">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-black">3.2</p>
                      <p className="text-gray-600 text-sm">Avg Transit Days</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-black rounded-lg">
                      <CheckCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-black">96%</p>
                      <p className="text-gray-600 text-sm">On-Time Delivery</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-black rounded-lg">
                      <AlertCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-black">2</p>
                      <p className="text-gray-600 text-sm">Delayed Orders</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Search and Filters */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search by order number, tracking number, or carrier..."
                      className="pl-10 bg-white border-gray-300 text-black"
                    />
                  </div>
                  <Select>
                    <SelectTrigger className="w-48 bg-white border-gray-300">
                      <SelectValue placeholder="Shipment Status" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-gray-300">
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="preparing">Preparing</SelectItem>
                      <SelectItem value="shipped">Shipped</SelectItem>
                      <SelectItem value="in-transit">In Transit</SelectItem>
                      <SelectItem value="out-for-delivery">Out for Delivery</SelectItem>
                      <SelectItem value="delivered">Delivered</SelectItem>
                      <SelectItem value="delayed">Delayed</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-48 bg-white border-gray-300">
                      <SelectValue placeholder="Carrier" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-gray-300">
                      <SelectItem value="all">All Carriers</SelectItem>
                      <SelectItem value="fedex">FedEx</SelectItem>
                      <SelectItem value="ups">UPS</SelectItem>
                      <SelectItem value="dhl">DHL</SelectItem>
                      <SelectItem value="usps">USPS</SelectItem>
                      <SelectItem value="freight">Freight</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Tracking List */}
            <div className="space-y-4">
              {[
                {
                  orderNumber: 'WO-2024-1247',
                  trackingNumber: 'FDX7839265847',
                  carrier: 'FedEx Express',
                  status: 'in-transit',
                  origin: 'New York, NY',
                  destination: 'Los Angeles, CA',
                  shipDate: '2024-03-15',
                  estimatedDelivery: '2024-03-17',
                  currentLocation: 'Phoenix, AZ',
                  lastUpdate: '2 hours ago',
                  value: 45000,
                  weight: '125 lbs',
                  packages: 3,
                  priority: 'high',
                  brand: 'Luxury Fashion Co.',
                  timeline: [
                    { status: 'Order Confirmed', location: 'New York, NY', time: '2024-03-14 09:00 AM', completed: true },
                    { status: 'Package Prepared', location: 'New York, NY', time: '2024-03-15 08:30 AM', completed: true },
                    { status: 'Picked Up', location: 'New York, NY', time: '2024-03-15 02:00 PM', completed: true },
                    { status: 'In Transit', location: 'Phoenix, AZ', time: '2024-03-16 11:45 AM', completed: true },
                    { status: 'Out for Delivery', location: 'Los Angeles, CA', time: '2024-03-17 08:00 AM', completed: false },
                    { status: 'Delivered', location: 'Los Angeles, CA', time: '2024-03-17 05:00 PM', completed: false }
                  ]
                },
                {
                  orderNumber: 'WO-2024-1248',
                  trackingNumber: 'UPS8392847563',
                  carrier: 'UPS Ground',
                  status: 'out-for-delivery',
                  origin: 'Chicago, IL',
                  destination: 'Miami, FL',
                  shipDate: '2024-03-14',
                  estimatedDelivery: '2024-03-16',
                  currentLocation: 'Miami, FL',
                  lastUpdate: '45 minutes ago',
                  value: 78000,
                  weight: '200 lbs',
                  packages: 5,
                  priority: 'medium',
                  brand: 'Urban Style Brands',
                  timeline: [
                    { status: 'Order Confirmed', location: 'Chicago, IL', time: '2024-03-13 10:30 AM', completed: true },
                    { status: 'Package Prepared', location: 'Chicago, IL', time: '2024-03-14 07:45 AM', completed: true },
                    { status: 'Picked Up', location: 'Chicago, IL', time: '2024-03-14 01:30 PM', completed: true },
                    { status: 'In Transit', location: 'Atlanta, GA', time: '2024-03-15 06:20 PM', completed: true },
                    { status: 'Out for Delivery', location: 'Miami, FL', time: '2024-03-16 08:30 AM', completed: true },
                    { status: 'Delivered', location: 'Miami, FL', time: '2024-03-16 04:00 PM', completed: false }
                  ]
                },
                {
                  orderNumber: 'WO-2024-1249',
                  trackingNumber: 'DHL9847562013',
                  carrier: 'DHL Express',
                  status: 'delivered',
                  origin: 'San Francisco, CA',
                  destination: 'Seattle, WA',
                  shipDate: '2024-03-13',
                  estimatedDelivery: '2024-03-15',
                  currentLocation: 'Seattle, WA',
                  lastUpdate: '1 day ago',
                  value: 32000,
                  weight: '85 lbs',
                  packages: 2,
                  priority: 'low',
                  brand: 'Contemporary Fashion',
                  timeline: [
                    { status: 'Order Confirmed', location: 'San Francisco, CA', time: '2024-03-12 11:15 AM', completed: true },
                    { status: 'Package Prepared', location: 'San Francisco, CA', time: '2024-03-13 09:00 AM', completed: true },
                    { status: 'Picked Up', location: 'San Francisco, CA', time: '2024-03-13 03:45 PM', completed: true },
                    { status: 'In Transit', location: 'Portland, OR', time: '2024-03-14 08:30 AM', completed: true },
                    { status: 'Out for Delivery', location: 'Seattle, WA', time: '2024-03-15 09:15 AM', completed: true },
                    { status: 'Delivered', location: 'Seattle, WA', time: '2024-03-15 02:30 PM', completed: true }
                  ]
                },
                {
                  orderNumber: 'WO-2024-1250',
                  trackingNumber: 'FRT4728936512',
                  carrier: 'Freight Express',
                  status: 'delayed',
                  origin: 'Dallas, TX',
                  destination: 'Denver, CO',
                  shipDate: '2024-03-14',
                  estimatedDelivery: '2024-03-18',
                  currentLocation: 'Dallas, TX',
                  lastUpdate: '6 hours ago',
                  value: 125000,
                  weight: '850 lbs',
                  packages: 12,
                  priority: 'high',
                  brand: 'Premium Wholesale Group',
                  timeline: [
                    { status: 'Order Confirmed', location: 'Dallas, TX', time: '2024-03-13 02:00 PM', completed: true },
                    { status: 'Package Prepared', location: 'Dallas, TX', time: '2024-03-14 10:30 AM', completed: true },
                    { status: 'Pickup Scheduled', location: 'Dallas, TX', time: '2024-03-14 04:00 PM', completed: false },
                    { status: 'In Transit', location: 'Dallas, TX', time: 'Pending', completed: false },
                    { status: 'Out for Delivery', location: 'Denver, CO', time: 'Pending', completed: false },
                    { status: 'Delivered', location: 'Denver, CO', time: 'Pending', completed: false }
                  ]
                }
              ].map((shipment) => (
                <Card key={shipment.orderNumber} className="bg-white border-gray-200 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-black font-semibold text-lg">{shipment.orderNumber}</h3>
                          <Badge className={`text-xs ${
                            shipment.status === 'delivered' ? 'bg-green-100 text-green-700' :
                            shipment.status === 'out-for-delivery' ? 'bg-blue-100 text-blue-700' :
                            shipment.status === 'in-transit' ? 'bg-yellow-100 text-yellow-700' :
                            shipment.status === 'delayed' ? 'bg-red-100 text-red-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {shipment.status.replace('-', ' ').toUpperCase()}
                          </Badge>
                          <Badge className={`text-xs ${
                            shipment.priority === 'high' ? 'bg-red-100 text-red-700' :
                            shipment.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {shipment.priority.toUpperCase()} PRIORITY
                          </Badge>
                        </div>
                        <h4 className="text-black font-medium">{shipment.brand}</h4>
                        <p className="text-gray-600 text-sm">Tracking: {shipment.trackingNumber} • {shipment.carrier}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">${shipment.value.toLocaleString()}</div>
                        <p className="text-gray-600 text-sm">{shipment.packages} packages • {shipment.weight}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-gray-600 text-sm">Origin</p>
                        <p className="text-black font-semibold">{shipment.origin}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Destination</p>
                        <p className="text-black font-semibold">{shipment.destination}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Ship Date</p>
                        <p className="text-black font-semibold">{new Date(shipment.shipDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Est. Delivery</p>
                        <p className="text-black font-semibold">{new Date(shipment.estimatedDelivery).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-gray-600 text-sm mb-2">Current Location</p>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-blue-600" />
                        <span className="text-black font-medium">{shipment.currentLocation}</span>
                        <span className="text-gray-600 text-sm">• Updated {shipment.lastUpdate}</span>
                      </div>
                    </div>

                    {/* Tracking Timeline */}
                    <div className="mb-4">
                      <p className="text-gray-600 text-sm mb-3">Tracking Timeline</p>
                      <div className="space-y-3">
                        {shipment.timeline.map((event, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <div className={`w-3 h-3 rounded-full mt-1 ${
                              event.completed ? 'bg-green-600' : 'bg-gray-300'
                            }`} />
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <p className={`font-medium ${event.completed ? 'text-black' : 'text-gray-400'}`}>
                                  {event.status}
                                </p>
                                {event.completed && (
                                  <CheckCircle className="h-4 w-4 text-green-600" />
                                )}
                              </div>
                              <p className={`text-sm ${event.completed ? 'text-gray-600' : 'text-gray-400'}`}>
                                {event.location} • {event.time}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button 
                        className="bg-black text-white"
                        onClick={() => {
                          setSelectedShipmentDetails(shipment);
                          setShowViewDetailsModal(true);
                        }}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      <Button 
                        variant="outline"
                        className="border-gray-300 text-black bg-white"
                        onClick={() => {}}
                      >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Update Status
                      </Button>
                      <Button 
                        variant="outline"
                        className="border-gray-300 text-black bg-white"
                        onClick={() => {}}
                      >
                        <Mail className="h-4 w-4 mr-2" />
                        Notify Customer
                      </Button>
                      <Button 
                        variant="outline"
                        className="border-gray-300 text-black bg-white"
                        onClick={() => {}}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Track on Carrier
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Logistics Management Tools */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Network className="h-5 w-5 mr-2 text-black" />
                  Logistics Management
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Tools for managing carriers, shipping rates, and delivery optimization
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Carrier Performance */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-black font-semibold mb-3">Carrier Performance</h4>
                    <div className="space-y-2">
                      {[
                        { carrier: 'FedEx Express', rating: 98, orders: 45, avgTime: '2.1 days' },
                        { carrier: 'UPS Ground', rating: 95, orders: 32, avgTime: '3.2 days' },
                        { carrier: 'DHL Express', rating: 94, orders: 28, avgTime: '2.8 days' },
                        { carrier: 'USPS Priority', rating: 89, orders: 15, avgTime: '4.1 days' }
                      ].map((carrier, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-white rounded">
                          <div>
                            <p className="text-black font-medium text-sm">{carrier.carrier}</p>
                            <p className="text-gray-600 text-xs">{carrier.orders} orders • {carrier.avgTime}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-green-600 font-semibold text-sm">{carrier.rating}%</p>
                            <div className="w-8 h-1 bg-gray-200 rounded">
                              <div 
                                className="h-full bg-green-600 rounded" 
                                style={{ width: `${carrier.rating}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping Zones */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-black font-semibold mb-3">Shipping Zones</h4>
                    <div className="space-y-2">
                      {[
                        { zone: 'Zone 1 (Local)', rate: '$12.50', time: '1-2 days', volume: 45 },
                        { zone: 'Zone 2 (Regional)', rate: '$18.75', time: '2-3 days', volume: 32 },
                        { zone: 'Zone 3 (National)', rate: '$24.99', time: '3-5 days', volume: 28 },
                        { zone: 'Zone 4 (Express)', rate: '$45.00', time: '1 day', volume: 8 }
                      ].map((zone, index) => (
                        <div key={index} className="p-2 bg-white rounded">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-black font-medium text-sm">{zone.zone}</p>
                              <p className="text-gray-600 text-xs">{zone.time} • {zone.volume} orders</p>
                            </div>
                            <p className="text-black font-semibold text-sm">{zone.rate}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-black font-semibold mb-3">Quick Actions</h4>
                    <div className="space-y-2">
                      <Button 
                        className="w-full bg-black text-white justify-start"
                        onClick={() => setShowBulkShipModal(true)}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Bulk Ship Orders
                      </Button>
                      <Button 
                        variant="outline"
                        className="w-full border-gray-300 text-black bg-white justify-start"
                        onClick={() => {}}
                      >
                        <Calculator className="h-4 w-4 mr-2" />
                        Rate Calculator
                      </Button>
                      <Button 
                        variant="outline"
                        className="w-full border-gray-300 text-black bg-white justify-start"
                        onClick={() => {}}
                      >
                        <Calendar className="h-4 w-4 mr-2" />
                        Schedule Pickup
                      </Button>
                      <Button 
                        variant="outline"
                        className="w-full border-gray-300 text-black bg-white justify-start"
                        onClick={() => {}}
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        Print Labels
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Total Orders</p>
                      <p className="text-3xl font-bold text-black">{analytics.totalOrders}</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">+12% this month</span>
                      </div>
                    </div>
                    <div className="p-3 bg-black rounded-lg">
                      <FileText className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Total Value</p>
                      <p className="text-3xl font-bold text-black">${(analytics.totalValue / 1000).toFixed(0)}K</p>
                      <div className="flex items-center mt-2">
                        <DollarSign className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">Revenue generated</span>
                      </div>
                    </div>
                    <div className="p-3 bg-black rounded-lg">
                      <DollarSign className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Avg Order Value</p>
                      <p className="text-3xl font-bold text-black">${(analytics.avgOrderValue / 1000).toFixed(1)}K</p>
                      <div className="flex items-center mt-2">
                        <Calculator className="h-3 w-3 text-gray-600 mr-1" />
                        <span className="text-xs text-gray-600">Per order</span>
                      </div>
                    </div>
                    <div className="p-3 bg-black rounded-lg">
                      <Calculator className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Savings Generated</p>
                      <p className="text-3xl font-bold text-black">${(analytics.savingsGenerated / 1000).toFixed(0)}K</p>
                      <div className="flex items-center mt-2">
                        <Percent className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">Wholesale discounts</span>
                      </div>
                    </div>
                    <div className="p-3 bg-black rounded-lg">
                      <Percent className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-black">Top Performing Brands</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {analytics.topBrands.map((brand, index) => (
                    <div key={brand.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                          index === 0 ? 'bg-yellow-500' :
                          index === 1 ? 'bg-gray-400' : 'bg-amber-600'
                        }`}>
                          {index + 1}
                        </div>
                        <div>
                          <p className="text-black font-semibold">{brand.name}</p>
                          <p className="text-gray-600 text-sm">{brand.orders} orders</p>
                        </div>
                      </div>
                      <div className="text-green-600 font-bold">
                        ${brand.value.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-black">Category Breakdown</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {analytics.categoryBreakdown.map((category) => (
                    <div key={category.category} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-black">{category.category}</span>
                        <span className="text-gray-600">{category.percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-black h-2 rounded-full transition-all duration-500"
                          style={{ width: `${category.percentage}%` }}
                        />
                      </div>
                      <div className="text-right">
                        <span className="text-green-600 font-semibold text-sm">
                          ${category.value.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Directory Tab */}
          <TabsContent value="directory" className="space-y-6">
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center text-2xl">
                  <Network className="h-8 w-8 mr-3 text-black" />
                  Wholesale Brand Directory
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  Comprehensive database of verified wholesale partners and suppliers
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6 text-center border border-gray-200">
                    <div className="text-3xl font-bold text-black mb-2">{brands.length}</div>
                    <div className="text-gray-600 text-sm">Verified Brands</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 text-center border border-gray-200">
                    <div className="text-3xl font-bold text-black mb-2">67</div>
                    <div className="text-gray-600 text-sm">Countries</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 text-center border border-gray-200">
                    <div className="text-3xl font-bold text-black mb-2">15K+</div>
                    <div className="text-gray-600 text-sm">Products Available</div>
                  </div>
                </div>

                <div className="space-y-4">
                  {brands.map((brand) => (
                    <Card key={brand.id} className="bg-white border-gray-200 hover:border-black/50 transition-all duration-300 shadow-sm">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-6">
                          <img 
                            src={brand.logo} 
                            alt={brand.name}
                            className="w-20 h-20 rounded-xl object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-black font-bold text-xl">{brand.name}</h3>
                              <Badge className={`${
                                brand.tier === 'ultra-luxury' ? 'bg-purple-100 text-purple-700' :
                                brand.tier === 'luxury' ? 'bg-yellow-100 text-yellow-700' :
                                brand.tier === 'premium' ? 'bg-blue-100 text-blue-700' :
                                'bg-green-100 text-green-700'
                              }`}>
                                {brand.tier.charAt(0).toUpperCase() + brand.tier.slice(1)}
                              </Badge>
                              {brand.isLuxury && (
                                <Crown className="h-5 w-5 text-yellow-500" />
                              )}
                            </div>

                            <p className="text-gray-600 mb-4 leading-relaxed">{brand.description}</p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                              <div>
                                <p className="text-gray-600 text-sm">Founded</p>
                                <p className="text-black font-semibold">{brand.foundedYear}</p>
                              </div>
                              <div>
                                <p className="text-gray-600 text-sm">Location</p>
                                <p className="text-black font-semibold">{brand.country}</p>
                              </div>
                              <div>
                                <p className="text-gray-600 text-sm">Products</p>
                                <p className="text-black font-semibold">{brand.activeProducts}</p>
                              </div>
                              <div>
                                <p className="text-gray-600 text-sm">Rating</p>
                                <div className="flex items-center gap-1">
                                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                  <span className="text-black font-semibold">{brand.rating}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                              {brand.specialties.map((specialty) => (
                                <Badge key={specialty} className="bg-gray-100 text-gray-700">
                                  {specialty}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span>Min Order: {brand.minimumOrder} units</span>
                                <span>•</span>
                                <span>Lead Time: {brand.leadTime}</span>
                                <span>•</span>
                                <span>Trust Score: {brand.trustScore}%</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button size="sm" variant="outline" className="border-gray-300 text-black bg-white">
                                  <Mail className="h-4 w-4 mr-2" />
                                  Contact
                                </Button>
                                <Button 
                                  size="sm" 
                                  className="bg-black text-white"
                                  onClick={() => {
                                    setSelectedBrandForProducts(brand);
                                    setShowBrandProductsModal(true);
                                  }}
                                >
                                  View Products
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Trading Marketplace Tab */}
          <TabsContent value="trading" className="space-y-6">
            {/* Trading Header with Stats */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Handshake className="h-6 w-6 mr-3 text-black" />
                  Verified Wholesale Trading Marketplace
                  <Badge className="ml-3 bg-gray-100 text-black border border-gray-200">
                    <Shield className="h-3 w-3 mr-1" />
                    Verified Only
                  </Badge>
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Trade sold out and backordered wholesale orders with verified retail stores and premium users
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-black rounded-lg">
                        <TrendingUp className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-black">{tradeOffers.length}</p>
                        <p className="text-gray-600 text-sm">Active Offers</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-black rounded-lg">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-black">{verifiedTraders.length}</p>
                        <p className="text-gray-600 text-sm">Verified Traders</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-black rounded-lg">
                        <DollarSign className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-black">$2.4M</p>
                        <p className="text-gray-600 text-sm">Total Trade Volume</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-black rounded-lg">
                        <Clock className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-black">4.2h</p>
                        <p className="text-gray-600 text-sm">Avg Response Time</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex gap-4">
                  <Button 
                    className="bg-black hover:bg-gray-800 text-white"
                    onClick={handleCreateTradeOffer}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Create Trade Offer
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-gray-300 text-black bg-white"
                    onClick={() => setShowBrowseRequestsModal(true)}
                  >
                    <Search className="h-4 w-4 mr-2" />
                    Browse Requests
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-gray-300 text-black bg-white"
                    onClick={() => setShowTradeAlertsModal(true)}
                  >
                    <Bell className="h-4 w-4 mr-2" />
                    Trade Alerts
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Search and Filters */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search by brand, product, or trader..."
                      value={tradeSearchTerm}
                      onChange={(e) => setTradeSearchTerm(e.target.value)}
                      className="pl-10 bg-white border-gray-300 text-black"
                    />
                  </div>
                  <Select value={tradeFilter} onValueChange={setTradeFilter}>
                    <SelectTrigger className="w-48 bg-white border-gray-300">
                      <SelectValue placeholder="Filter offers" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-gray-300">
                      <SelectItem value="all">All Offers</SelectItem>
                      <SelectItem value="sold_out">Sold Out</SelectItem>
                      <SelectItem value="backordered">Backordered</SelectItem>
                      <SelectItem value="excess_inventory">Excess Inventory</SelectItem>
                      <SelectItem value="luxury">Luxury Items</SelectItem>
                      <SelectItem value="rush_delivery">Rush Delivery</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={tradeSortBy} onValueChange={setTradeSortBy}>
                    <SelectTrigger className="w-48 bg-white border-gray-300">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-gray-300">
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="price_low">Price: Low to High</SelectItem>
                      <SelectItem value="price_high">Price: High to Low</SelectItem>
                      <SelectItem value="discount">Best Discount</SelectItem>
                      <SelectItem value="rating">Top Rated Traders</SelectItem>
                      <SelectItem value="expiring">Expiring Soon</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Trade Offers Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {tradeOffers.map((offer) => (
                <Card key={offer.id} className="bg-white border-gray-200 border-black cursor-pointer shadow-sm">
                  <CardContent className="p-6">
                    {/* Offer Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={verifiedTraders.find(t => t.id === offer.offererId)?.avatar} />
                          <AvatarFallback>{offer.offererName.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-black font-semibold text-sm">{offer.offererName}</h4>
                            {offer.offererVerified && (
                              <Shield className="h-3 w-3 text-green-600" />
                            )}
                          </div>
                          <p className="text-gray-600 text-xs">{offer.offererType === 'retail_store' ? 'Retail Store' : 'Verified User'}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <Badge className={`text-xs ${
                          offer.reason === 'sold_out' ? 'bg-red-100 text-red-700' :
                          offer.reason === 'backordered' ? 'bg-orange-100 text-orange-700' :
                          offer.reason === 'excess_inventory' ? 'bg-green-100 text-green-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {offer.reason.replace('_', ' ').toUpperCase()}
                        </Badge>
                        {offer.rushDelivery && (
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">
                            <Zap className="h-2 w-2 mr-1" />
                            RUSH
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="flex gap-3 mb-4">
                      <img 
                        src={offer.productImage} 
                        alt={offer.productName}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="text-black font-semibold text-sm">
                          {offer.productName}
                        </h3>
                        <p className="text-gray-600 text-xs">{offer.brandName}</p>
                        <p className="text-gray-500 text-xs">SKU: {offer.sku}</p>
                      </div>
                    </div>

                    {/* Pricing */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold text-green-600">${offer.offerPrice}</span>
                          <span className="text-gray-400 line-through text-sm">${offer.originalPrice}</span>
                        </div>
                        <p className="text-green-600 text-xs font-semibold">{offer.discount}% OFF</p>
                      </div>
                      <div className="text-right">
                        <p className="text-black font-semibold">{offer.quantity} units</p>
                        <p className="text-gray-600 text-xs">Available</p>
                      </div>
                    </div>

                    {/* Trade Score & Rating */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-3 w-3 ${i < Math.floor(offer.offererRating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                        <span className="text-gray-600 text-xs">{offer.offererRating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Gauge className="h-3 w-3 text-black" />
                        <span className="text-black text-xs font-semibold">{offer.tradeScore}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-xs mb-4 line-clamp-2">{offer.description}</p>

                    {/* Location & Expiry */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-gray-400" />
                          <span className="text-gray-600">{offer.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3 text-gray-400" />
                          <span className="text-gray-600">Expires {new Date(offer.expiresAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Button 
                        className="flex-1 bg-black text-white text-xs"
                        onClick={() => handleViewTradeOffer(offer)}
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        View Details
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-gray-300 text-black bg-white text-xs"
                        onClick={() => handleMessageTrader(offer.offererId)}
                      >
                        <Mail className="h-3 w-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-gray-300 text-black bg-white text-xs"
                        onClick={() => handleAddToFavorites(offer)}
                      >
                        <Heart className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Verified Traders Section */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Users className="h-5 w-5 mr-2 text-black" />
                  Top Verified Traders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {verifiedTraders.map((trader) => (
                    <Card key={trader.id} className="bg-gray-50 border-gray-300">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={trader.avatar} />
                            <AvatarFallback>{trader.name.slice(0, 2)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="text-black font-semibold text-sm">{trader.name}</h4>
                              <Badge className={`text-xs ${
                                trader.verificationLevel === 'elite' ? 'bg-purple-100 text-purple-700' :
                                trader.verificationLevel === 'premium' ? 'bg-blue-100 text-blue-700' :
                                'bg-green-100 text-green-700'
                              }`}>
                                {trader.verificationLevel.toUpperCase()}
                              </Badge>
                            </div>
                            <p className="text-gray-600 text-xs">{trader.type === 'retail_store' ? 'Retail Store' : 'Verified User'}</p>
                          </div>
                        </div>

                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Rating</span>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 text-yellow-500 fill-current" />
                              <span className="text-black">{trader.rating}</span>
                            </div>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Completed Trades</span>
                            <span className="text-black">{trader.completedTrades}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Success Rate</span>
                            <span className="text-green-600">{trader.successRate}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Response Time</span>
                            <span className="text-black">{trader.responseTime}</span>
                          </div>
                        </div>

                        <div className="mt-3">
                          <div className="flex flex-wrap gap-1 mb-3">
                            {trader.badges.slice(0, 2).map((badge, index) => (
                              <Badge key={index} className="bg-yellow-100 text-yellow-700 text-xs">
                                {badge}
                              </Badge>
                            ))}
                          </div>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="w-full border-gray-300 text-black bg-white text-xs"
                            onClick={() => handleViewTraderProfile(trader)}
                          >
                            View Profile
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Quote Modal */}
      {showQuoteModal && currentQuote && (
        <Dialog open={showQuoteModal} onOpenChange={setShowQuoteModal}>
          <DialogContent className="bg-white border-black text-black max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black">
                <Calculator className="h-6 w-6 text-black" />
                Wholesale Quote
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                Review your wholesale quote details before placing the order
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600 text-sm">Quote ID</p>
                  <p className="text-black font-semibold">{currentQuote.id}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Valid Until</p>
                  <p className="text-black font-semibold">
                    {new Date(currentQuote.validUntil).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-black font-semibold">Items</h4>
                {currentQuote.items.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-black font-medium">{item.productName}</p>
                      <p className="text-gray-600 text-sm">Qty: {item.quantity}</p>
                    </div>
                    <div className="text-green-600 font-bold">
                      ${item.totalPrice.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="border-gray-300" />

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-black">${currentQuote.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Discount</span>
                  <span className="text-green-600">-${currentQuote.discount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-black">
                    {currentQuote.shipping === 0 ? 'FREE' : `$${currentQuote.shipping}`}
                  </span>
                </div>
                <Separator className="border-gray-300" />
                <div className="flex justify-between text-lg">
                  <span className="text-black font-semibold">Total</span>
                  <span className="text-green-600 font-bold">${currentQuote.total.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-black font-semibold">Terms & Conditions</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  {currentQuote.terms.map((term, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="h-3 w-3 mr-2 text-green-600 flex-shrink-0" />
                      {term}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowQuoteModal(false)}
                  className="flex-1 border-black text-black bg-white"
                >
                  Close
                </Button>
                <Button
                  className="flex-1 bg-black text-white"
                  onClick={() => {
                    setShowQuoteModal(false);
                    setShowOrderModal(true);
                  }}
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Place Order
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Trade Detail Modal */}
      {showTradeDetailModal && selectedTradeOffer && (
        <Dialog open={showTradeDetailModal} onOpenChange={setShowTradeDetailModal}>
          <DialogContent className="bg-white border-black text-black max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold flex items-center gap-3 text-black">
                <Handshake className="h-6 w-6 text-black" />
                Trade Offer Details
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                Review complete trade offer information and trader verification
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Trader Info */}
              <Card className="bg-gray-50 border-gray-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={verifiedTraders.find(t => t.id === selectedTradeOffer.offererId)?.avatar} />
                      <AvatarFallback>{selectedTradeOffer.offererName.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-black font-bold text-lg">{selectedTradeOffer.offererName}</h3>
                        {selectedTradeOffer.offererVerified && (
                          <Badge className="bg-green-100 text-green-700">
                            <Shield className="h-3 w-3 mr-1" />
                            Verified Trader
                          </Badge>
                        )}
                        <Badge className="bg-blue-100 text-blue-700">
                          {selectedTradeOffer.offererType === 'retail_store' ? 'Retail Store' : 'Verified User'}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Rating</p>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="text-black font-semibold">{selectedTradeOffer.offererRating}</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-gray-600">Trade Score</p>
                          <p className="text-blue-600 font-semibold">{selectedTradeOffer.tradeScore}/100</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Location</p>
                          <p className="text-black">{selectedTradeOffer.location}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Response Time</p>
                          <p className="text-green-600">{verifiedTraders.find(t => t.id === selectedTradeOffer.offererId)?.responseTime}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Product Details */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black">Product Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-6">
                    <img 
                      src={selectedTradeOffer.productImage} 
                      alt={selectedTradeOffer.productName}
                      className="w-32 h-32 rounded-lg object-cover"
                    />
                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="text-black font-bold text-xl">{selectedTradeOffer.productName}</h3>
                        <p className="text-gray-600">{selectedTradeOffer.brandName}</p>
                        <p className="text-gray-500 text-sm">SKU: {selectedTradeOffer.sku}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-gray-600 text-sm">Condition</p>
                          <Badge className="bg-green-100 text-green-700 text-sm">
                            {selectedTradeOffer.condition.toUpperCase()}
                          </Badge>
                        </div>
                        <div>
                          <p className="text-gray-600 text-sm">Quantity Available</p>
                          <p className="text-black font-semibold">{selectedTradeOffer.quantity} units</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-black font-semibold mb-2">Trade Reason</h4>
                    <p className="text-gray-600 text-sm">{selectedTradeOffer.description}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Pricing & Terms */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-gray-50 border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black">Pricing</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Original Price</span>
                      <span className="text-gray-600 line-through">${selectedTradeOffer.originalPrice}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Offer Price</span>
                      <span className="text-3xl font-bold text-green-600">${selectedTradeOffer.offerPrice}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Discount</span>
                      <span className="text-green-600 font-semibold">{selectedTradeOffer.discount}% OFF</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Total Value</span>
                      <span className="text-black font-bold">${(selectedTradeOffer.offerPrice * selectedTradeOffer.quantity).toLocaleString()}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-50 border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black">Terms & Delivery</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-gray-600 text-sm mb-2">Payment Terms</p>
                      <div className="space-y-1">
                        {selectedTradeOffer.paymentTerms.map((term, index) => (
                          <Badge key={index} className="bg-blue-100 text-blue-700 mr-2">
                            {term}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm mb-2">Shipping Options</p>
                      <div className="space-y-1">
                        {selectedTradeOffer.shippingOptions.map((option, index) => (
                          <div key={index} className="text-gray-600 text-sm flex items-center gap-2">
                            <Truck className="h-3 w-3" />
                            {option}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Expires</p>
                      <p className="text-black">{new Date(selectedTradeOffer.expiresAt).toLocaleDateString()}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button 
                  className="flex-1 bg-black text-white"
                  onClick={() => handleAcceptTradeOffer(selectedTradeOffer.id)}
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Accept Trade Offer
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black bg-white"
                  onClick={() => handleMessageTrader(selectedTradeOffer.offererId)}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Message Trader
                </Button>
                <Button 
                  variant="outline" 
                  className="border-red-600 text-red-600 bg-white"
                  onClick={() => handleRejectTradeOffer(selectedTradeOffer.id)}
                >
                  <AlertCircle className="h-4 w-4 mr-2" />
                  Decline
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Product Details Modal */}
      {showProductDetailsModal && selectedProduct && (
        <Dialog open={showProductDetailsModal} onOpenChange={setShowProductDetailsModal}>
          <DialogContent className="bg-white border-black text-black max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Package className="h-8 w-8 text-black" />
                {selectedProduct.name}
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                SKU: {selectedProduct.sku} • {selectedProduct.category} • {selectedProduct.subcategory}
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Product Images */}
              <div className="space-y-4">
                <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                  <img 
                    src={selectedProduct.images[0]} 
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {selectedProduct.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {selectedProduct.images.slice(1, 5).map((image, index) => (
                      <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                        <img 
                          src={image} 
                          alt={`${selectedProduct.name} ${index + 2}`}
                          className="w-full h-full object-cover cursor-pointer"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Information */}
              <div className="space-y-6">
                {/* Pricing Information */}
                <Card className="bg-gray-50 border-gray-300">
                  <CardContent className="p-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-600 text-sm">Retail Price</p>
                        <p className="text-2xl font-bold text-gray-400 line-through">${selectedProduct.pricing.retail}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Wholesale Price</p>
                        <p className="text-2xl font-bold text-green-600">${selectedProduct.pricing.wholesale}</p>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-300">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Wholesale Discount</span>
                        <span className="text-green-600 font-bold">{selectedProduct.pricing.discount}% OFF</span>
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-gray-600">Minimum Order</span>
                        <span className="text-black font-semibold">{selectedProduct.pricing.minQuantity} units</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Tier Pricing */}
                {selectedProduct.pricing.tierPricing.length > 0 && (
                  <div>
                    <h4 className="text-black font-semibold mb-3">Volume Pricing</h4>
                    <div className="space-y-2">
                      {selectedProduct.pricing.tierPricing.map((tier, index) => (
                        <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-black">{tier.quantity}+ units</span>
                          <div className="text-right">
                            <span className="text-green-600 font-bold">${tier.price}</span>
                            <span className="text-gray-600 text-sm ml-2">({tier.discount}% off)</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Availability */}
                <Card className="bg-gray-50 border-gray-300">
                  <CardContent className="p-4">
                    <h4 className="text-black font-semibold mb-3">Availability</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">In Stock:</span>
                        <span className="text-black font-semibold ml-2">{selectedProduct.availability.inStock}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Reserved:</span>
                        <span className="text-black font-semibold ml-2">{selectedProduct.availability.reserved}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Incoming:</span>
                        <span className="text-black font-semibold ml-2">{selectedProduct.availability.incoming}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Next Restock:</span>
                        <span className="text-black font-semibold ml-2">{selectedProduct.availability.nextRestock}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Add to Cart Section */}
                <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-black font-semibold">Quantity</Label>
                      <Input
                        type="number"
                        placeholder={`Min: ${selectedProduct.pricing.minQuantity}`}
                        min={selectedProduct.pricing.minQuantity}
                        className="bg-white border-black mt-1"
                      />
                    </div>
                    {selectedProduct.sizes.length > 0 && (
                      <div>
                        <Label className="text-black font-semibold">Size</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select size" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            {selectedProduct.sizes.map((size) => (
                              <SelectItem key={size} value={size}>{size}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                    {selectedProduct.colors.length > 0 && (
                      <div>
                        <Label className="text-black font-semibold">Color</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select color" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            {selectedProduct.colors.map((color) => (
                              <SelectItem key={color} value={color}>{color}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>
                  <Button 
                    className="w-full bg-black text-white"
                    onClick={() => {
                      addToCart(selectedProduct, selectedProduct.pricing.minQuantity);
                      setShowProductDetailsModal(false);
                      toast({
                        title: "Added to Cart",
                        description: `${selectedProduct.name} has been added to your wholesale cart.`,
                      });
                    }}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add to Wholesale Cart
                  </Button>
                </div>
              </div>
            </div>

            {/* Detailed Information Tabs */}
            <Tabs defaultValue="description" className="mt-8">
              <TabsList className="grid w-full grid-cols-5 bg-gray-100">
                <TabsTrigger value="description" className="data-[state=active]:bg-white data-[state=active]:text-black">Description</TabsTrigger>
                <TabsTrigger value="specifications" className="data-[state=active]:bg-white data-[state=active]:text-black">Specifications</TabsTrigger>
                <TabsTrigger value="materials" className="data-[state=active]:bg-white data-[state=active]:text-black">Materials</TabsTrigger>
                <TabsTrigger value="sustainability" className="data-[state=active]:bg-white data-[state=active]:text-black">Sustainability</TabsTrigger>
                <TabsTrigger value="performance" className="data-[state=active]:bg-white data-[state=active]:text-black">Performance</TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="mt-6">
                <div className="space-y-4">
                  <p className="text-black leading-relaxed">{selectedProduct.description}</p>
                  {selectedProduct.tags.length > 0 && (
                    <div>
                      <h5 className="text-black font-semibold mb-2">Tags</h5>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.tags.map((tag, index) => (
                          <Badge key={index} className="bg-gray-100 text-gray-700 border border-gray-300">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  {selectedProduct.seasonality.length > 0 && (
                    <div>
                      <h5 className="text-black font-semibold mb-2">Seasonality</h5>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.seasonality.map((season, index) => (
                          <Badge key={index} className="bg-blue-100 text-blue-700 border border-blue-300">
                            {season}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="specifications" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="text-black font-semibold mb-3">Product Specifications</h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Weight:</span>
                        <span className="text-black font-medium">{selectedProduct.specifications.weight}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Dimensions:</span>
                        <span className="text-black font-medium">{selectedProduct.specifications.dimensions}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Origin:</span>
                        <span className="text-black font-medium">{selectedProduct.specifications.origin}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h5 className="text-black font-semibold mb-3">Care Instructions</h5>
                    <p className="text-black">{selectedProduct.specifications.careInstructions}</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="materials" className="mt-6">
                <div>
                  <h5 className="text-black font-semibold mb-3">Material Composition</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedProduct.materials.map((material, index) => (
                      <div key={index} className="p-3 bg-gray-50 rounded-lg">
                        <span className="text-black font-medium">{material}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="sustainability" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-black font-semibold">Eco-Friendly:</span>
                    <Badge className={selectedProduct.sustainability.ecoFriendly ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}>
                      {selectedProduct.sustainability.ecoFriendly ? 'Yes' : 'No'}
                    </Badge>
                  </div>
                  {selectedProduct.sustainability.certifications.length > 0 && (
                    <div>
                      <h6 className="text-black font-semibold mb-2">Certifications</h6>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.sustainability.certifications.map((cert, index) => (
                          <Badge key={index} className="bg-green-100 text-green-700 border border-green-300">
                            {cert}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  <div>
                    <span className="text-gray-600">Carbon Footprint: </span>
                    <span className="text-black font-medium">{selectedProduct.sustainability.carbonFootprint}</span>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="performance" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Customer Rating:</span>
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-4 w-4 ${i < selectedProduct.performance.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                        <span className="text-black font-semibold">{selectedProduct.performance.rating}</span>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Reviews:</span>
                      <span className="text-black font-semibold">{selectedProduct.performance.reviews}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Return Rate:</span>
                      <span className="text-black font-semibold">{selectedProduct.performance.returnRate}%</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Popularity Score:</span>
                      <span className="text-black font-semibold">{selectedProduct.performance.popularityScore}/100</span>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-600">Popularity</span>
                        <span className="text-black font-semibold">{selectedProduct.performance.popularityScore}%</span>
                      </div>
                      <Progress value={selectedProduct.performance.popularityScore} className="h-2" />
                    </div>
                    {selectedProduct.featured && (
                      <Badge className="bg-yellow-100 text-yellow-700 border border-yellow-300">
                        <Crown className="h-3 w-3 mr-1" />
                        Featured Product
                      </Badge>
                    )}
                    {selectedProduct.trending && (
                      <Badge className="bg-red-100 text-red-700 border border-red-300">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        Trending
                      </Badge>
                    )}
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-gray-300">
              <Button
                variant="outline"
                onClick={() => setShowProductDetailsModal(false)}
                className="flex-1 border-black text-black bg-white"
              >
                Close
              </Button>
              <Button
                onClick={() => {
                  // Add to cart with minimum quantity
                  addToCart(selectedProduct, selectedProduct.pricing.minQuantity);
                  setShowProductDetailsModal(false);
                  toast({
                    title: "Added to Cart",
                    description: `${selectedProduct.name} has been added to your wholesale cart.`,
                  });
                }}
                className="flex-2 bg-black text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Quote Details Modal */}
      {showQuoteDetailsModal && selectedQuoteDetails && (
        <Dialog open={showQuoteDetailsModal} onOpenChange={setShowQuoteDetailsModal}>
          <DialogContent className="bg-white border-black text-black max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Calculator className="h-8 w-8 text-black" />
                Quote Details: {selectedQuoteDetails.id}
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                {selectedQuoteDetails.company} • {selectedQuoteDetails.contactName} • ${selectedQuoteDetails.totalValue.toLocaleString()} Quote
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-8">
              {/* Quote Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Client Information */}
                <Card className="bg-gray-50 border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Building className="h-5 w-5" />
                      Client Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-gray-600">Company Name</Label>
                      <p className="text-black font-semibold text-lg">{selectedQuoteDetails.company}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-gray-600">Contact Person</Label>
                        <p className="text-black font-medium">{selectedQuoteDetails.contactName}</p>
                      </div>
                      <div>
                        <Label className="text-gray-600">Email Address</Label>
                        <p className="text-black font-medium">{selectedQuoteDetails.email}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-gray-600">Quote Priority</Label>
                        <Badge className={`${
                          selectedQuoteDetails.priority === 'high' ? 'bg-red-100 text-red-700' :
                          selectedQuoteDetails.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                          'bg-gray-100 text-gray-700'
                        } mt-1`}>
                          {selectedQuoteDetails.priority.toUpperCase()} PRIORITY
                        </Badge>
                      </div>
                      <div>
                        <Label className="text-gray-600">Last Activity</Label>
                        <p className="text-black font-medium">{selectedQuoteDetails.lastActivity}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quote Summary */}
                <Card className="bg-gray-50 border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <DollarSign className="h-5 w-5" />
                      Quote Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <p className="text-gray-600 text-sm">Total Quote Value</p>
                      <p className="text-4xl font-bold text-green-600">${selectedQuoteDetails.totalValue.toLocaleString()}</p>
                    </div>
                    <Separator className="border-gray-300" />
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <p className="text-gray-600 text-sm">Wholesale Discount</p>
                        <p className="text-2xl font-bold text-black">{selectedQuoteDetails.discount}%</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Total Items</p>
                        <p className="text-2xl font-bold text-black">{selectedQuoteDetails.items}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-gray-600">Request Date</Label>
                        <p className="text-black font-semibold">{new Date(selectedQuoteDetails.requestDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <Label className="text-gray-600">Valid Until</Label>
                        <p className="text-black font-semibold">{new Date(selectedQuoteDetails.validUntil).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quote Status */}
              <Card className="bg-gray-50 border-gray-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <span className="text-black font-semibold">Current Status:</span>
                        <Badge className={`text-sm ${
                          selectedQuoteDetails.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          selectedQuoteDetails.status === 'approved' ? 'bg-green-100 text-green-700' :
                          selectedQuoteDetails.status === 'converted' ? 'bg-blue-100 text-blue-700' :
                          selectedQuoteDetails.status === 'rejected' ? 'bg-red-100 text-red-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {selectedQuoteDetails.status.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      {selectedQuoteDetails.status === 'pending' && (
                        <>
                          <Button className="bg-green-600 text-white">
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Approve Quote
                          </Button>
                          <Button variant="outline" className="border-black">
                            <Edit className="h-4 w-4 mr-2" />
                            Modify Quote
                          </Button>
                        </>
                      )}
                      <Button variant="outline" className="border-black">
                        <Mail className="h-4 w-4 mr-2" />
                        Contact Client
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Requested Products */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Requested Products ({selectedQuoteDetails.items} items)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {selectedQuoteDetails.products.map((product, index) => (
                      <Card key={index} className="bg-gray-50 border-gray-300">
                        <CardContent className="p-4">
                          <div className="aspect-square bg-gray-200 rounded-lg mb-3 flex items-center justify-center">
                            <Package className="h-12 w-12 text-gray-400" />
                          </div>
                          <h4 className="text-black font-semibold text-sm mb-2">{product}</h4>
                          <div className="space-y-2 text-xs">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Quantity:</span>
                              <span className="text-black font-medium">{Math.floor(Math.random() * 50) + 10} units</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Unit Price:</span>
                              <span className="text-green-600 font-semibold">${Math.floor(Math.random() * 200) + 50}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Total:</span>
                              <span className="text-black font-bold">${(Math.floor(Math.random() * 200) + 50) * (Math.floor(Math.random() * 50) + 10)}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Pricing Breakdown */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Calculator className="h-5 w-5" />
                    Pricing Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Subtotal (Before Discount)</span>
                          <span className="text-black font-semibold">${Math.floor(selectedQuoteDetails.totalValue / (1 - selectedQuoteDetails.discount / 100)).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Wholesale Discount ({selectedQuoteDetails.discount}%)</span>
                          <span className="text-red-600 font-semibold">-${Math.floor(selectedQuoteDetails.totalValue / (1 - selectedQuoteDetails.discount / 100) * selectedQuoteDetails.discount / 100).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Volume Bonus (5%)</span>
                          <span className="text-green-600 font-semibold">-${Math.floor(selectedQuoteDetails.totalValue * 0.05).toLocaleString()}</span>
                        </div>
                        <Separator className="border-gray-300" />
                        <div className="flex justify-between text-lg">
                          <span className="text-black font-bold">Total Quote Value</span>
                          <span className="text-green-600 font-bold">${selectedQuoteDetails.totalValue.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="text-black font-semibold mb-3">Savings Summary</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">You Save:</span>
                            <span className="text-green-600 font-bold">${Math.floor(selectedQuoteDetails.totalValue * 0.4).toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Compared to Retail:</span>
                            <span className="text-green-600 font-bold">{Math.floor(selectedQuoteDetails.discount + 15)}% OFF</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Estimated ROI:</span>
                            <span className="text-green-600 font-bold">45-60%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Terms & Conditions */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Terms & Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="text-black font-semibold mb-3">Payment Terms</h5>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• Net 30 payment terms</li>
                        <li>• 2% discount for payment within 10 days</li>
                        <li>• Wire transfer or ACH preferred</li>
                        <li>• Credit terms available for qualified buyers</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="text-black font-semibold mb-3">Shipping & Delivery</h5>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• Free shipping on orders over $5,000</li>
                        <li>• 2-3 weeks standard delivery</li>
                        <li>• Express shipping available</li>
                        <li>• International shipping supported</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="text-black font-semibold mb-3">Return Policy</h5>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• 14-day return window</li>
                        <li>• Items must be in original condition</li>
                        <li>• Return shipping at buyer's expense</li>
                        <li>• Restocking fee may apply</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="text-black font-semibold mb-3">Special Conditions</h5>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• Minimum order quantities apply</li>
                        <li>• Seasonal items non-returnable</li>
                        <li>• Customized items final sale</li>
                        <li>• Quality guarantee included</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Communication History */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Mail className="h-5 w-5" />
                    Communication History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        date: '2024-03-15 10:30 AM',
                        type: 'email',
                        from: 'Sarah Chen',
                        subject: 'Initial quote request submitted',
                        message: 'Submitted wholesale quote request for spring collection items.'
                      },
                      {
                        date: '2024-03-15 2:15 PM',
                        type: 'system',
                        from: 'LAPERSONA System',
                        subject: 'Quote automatically generated',
                        message: 'Quote QT-2024-001 generated with 25% wholesale discount.'
                      },
                      {
                        date: '2024-03-16 9:45 AM',
                        type: 'email',
                        from: 'Sales Team',
                        subject: 'Quote review and additional discount applied',
                        message: 'Reviewed client history and applied additional 5% volume discount.'
                      }
                    ].map((comm, index) => (
                      <div key={index} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0">
                          {comm.type === 'email' ? (
                            <Mail className="h-5 w-5 text-blue-600 mt-1" />
                          ) : (
                            <Settings className="h-5 w-5 text-gray-600 mt-1" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-1">
                            <h6 className="text-black font-semibold text-sm">{comm.subject}</h6>
                            <span className="text-gray-500 text-xs">{comm.date}</span>
                          </div>
                          <p className="text-gray-600 text-sm mb-1">From: {comm.from}</p>
                          <p className="text-black text-sm">{comm.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-gray-300">
                <Button
                  variant="outline"
                  onClick={() => setShowQuoteDetailsModal(false)}
                  className="flex-1 border-black text-black bg-white"
                >
                  Close
                </Button>
                <Button
                  onClick={() => {
                    setShowQuoteDetailsModal(false);
                    toast({
                      title: "Quote Exported",
                      description: `Quote ${selectedQuoteDetails.id} has been exported as PDF.`,
                    });
                  }}
                  variant="outline"
                  className="border-black text-black bg-white"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export PDF
                </Button>
                {selectedQuoteDetails.status === 'pending' && (
                  <Button
                    onClick={() => {
                      setShowQuoteDetailsModal(false);
                      toast({
                        title: "Quote Approved",
                        description: `Quote ${selectedQuoteDetails.id} has been approved and sent to client.`,
                      });
                    }}
                    className="bg-green-600 text-white"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve Quote
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Generate Quote Modal */}
      {showGenerateQuoteModal && (
        <Dialog open={showGenerateQuoteModal} onOpenChange={setShowGenerateQuoteModal}>
          <DialogContent className="bg-white border-black text-black max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Calculator className="h-8 w-8 text-black" />
                Generate Wholesale Quote
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Create a comprehensive wholesale quote for {cart.length} items • Total Value: ${cart.reduce((sum, item) => sum + item.totalPrice, 0).toLocaleString()}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-8">
              {/* Quote Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Client Information Form */}
                <Card className="bg-gray-50 border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Building className="h-5 w-5" />
                      Client Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-black font-semibold">Company Name *</Label>
                        <Input
                          placeholder="Fashion Forward Boutique"
                          className="bg-white border-black mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Contact Person *</Label>
                        <Input
                          placeholder="Sarah Chen"
                          className="bg-white border-black mt-1"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-black font-semibold">Email Address *</Label>
                        <Input
                          type="email"
                          placeholder="sarah@fashionforward.com"
                          className="bg-white border-black mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Phone Number</Label>
                        <Input
                          placeholder="+1 (555) 123-4567"
                          className="bg-white border-black mt-1"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Business Address</Label>
                      <textarea
                        placeholder="123 Fashion Street, New York, NY 10001"
                        className="w-full p-3 bg-white border border-black rounded-md mt-1 text-black"
                        rows={2}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-black font-semibold">Quote Priority</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select priority" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="low">Low Priority</SelectItem>
                            <SelectItem value="medium">Medium Priority</SelectItem>
                            <SelectItem value="high">High Priority</SelectItem>
                            <SelectItem value="urgent">Urgent</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Valid Until</Label>
                        <Input
                          type="date"
                          defaultValue={new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                          className="bg-white border-black mt-1"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quote Summary */}
                <Card className="bg-gray-50 border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <DollarSign className="h-5 w-5" />
                      Quote Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                        <span className="text-black font-semibold">${cart.reduce((sum, item) => sum + item.totalPrice, 0).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Wholesale Discount (25%)</span>
                        <span className="text-green-600 font-semibold">-${Math.floor(cart.reduce((sum, item) => sum + item.totalPrice, 0) * 0.25).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Volume Bonus (5%)</span>
                        <span className="text-green-600 font-semibold">-${Math.floor(cart.reduce((sum, item) => sum + item.totalPrice, 0) * 0.05).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Shipping</span>
                        <span className="text-black font-semibold">
                          {cart.reduce((sum, item) => sum + item.totalPrice, 0) > 5000 ? 'FREE' : '$150'}
                        </span>
                      </div>
                      <Separator className="border-gray-300" />
                      <div className="flex justify-between text-lg">
                        <span className="text-black font-bold">Total Quote Value</span>
                        <span className="text-green-600 font-bold">
                          ${Math.floor(cart.reduce((sum, item) => sum + item.totalPrice, 0) * 0.7 + (cart.reduce((sum, item) => sum + item.totalPrice, 0) > 5000 ? 0 : 150)).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 mt-4">
                      <h4 className="text-black font-semibold mb-3">Savings Breakdown</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Total Savings:</span>
                          <span className="text-green-600 font-bold">
                            ${Math.floor(cart.reduce((sum, item) => sum + item.totalPrice, 0) * 0.3).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Discount Percentage:</span>
                          <span className="text-green-600 font-bold">30% OFF</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Products in Quote */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Products in Quote ({cart.length} items)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {cart.map((item, index) => (
                      <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                        <img 
                          src={item.image} 
                          alt={item.productName}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="text-black font-semibold">{item.productName}</h4>
                          <p className="text-gray-600 text-sm">SKU: {item.sku}</p>
                          <div className="flex gap-2 mt-1">
                            {item.size && (
                              <Badge className="bg-gray-100 text-gray-700 text-xs">
                                Size: {item.size}
                              </Badge>
                            )}
                            {item.color && (
                              <Badge className="bg-gray-100 text-gray-700 text-xs">
                                Color: {item.color}
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-black font-semibold">Qty: {item.quantity}</div>
                          <div className="text-gray-600 text-sm">${item.unitPrice} each</div>
                        </div>
                        <div className="text-center">
                          <div className="text-gray-400 line-through text-sm">${item.totalPrice}</div>
                          <div className="text-green-600 font-bold text-lg">
                            ${Math.floor(item.totalPrice * 0.7).toLocaleString()}
                          </div>
                          <div className="text-green-600 text-xs">30% off</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quote Settings */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Quote Settings & Terms
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="text-black font-semibold mb-3">Payment Terms</h5>
                      <div className="space-y-2">
                        {[
                          'Net 30 payment terms',
                          '2% discount for payment within 10 days',
                          'Wire transfer or ACH preferred',
                          'Credit terms available for qualified buyers'
                        ].map((term, index) => (
                          <label key={index} className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked className="rounded" />
                            <span className="text-gray-600 text-sm">{term}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="text-black font-semibold mb-3">Shipping & Delivery</h5>
                      <div className="space-y-2">
                        {[
                          'Free shipping on orders over $5,000',
                          '2-3 weeks standard delivery',
                          'Express shipping available',
                          'International shipping supported'
                        ].map((term, index) => (
                          <label key={index} className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked className="rounded" />
                            <span className="text-gray-600 text-sm">{term}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="text-black font-semibold mb-3">Return Policy</h5>
                      <div className="space-y-2">
                        {[
                          '14-day return window',
                          'Items must be in original condition',
                          'Return shipping at buyer expense',
                          'Restocking fee may apply'
                        ].map((term, index) => (
                          <label key={index} className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked className="rounded" />
                            <span className="text-gray-600 text-sm">{term}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="text-black font-semibold mb-3">Special Offers</h5>
                      <div className="space-y-2">
                        {[
                          'Volume discounts for repeat orders',
                          'Seasonal promotional pricing',
                          'Early access to new collections',
                          'Dedicated account management'
                        ].map((term, index) => (
                          <label key={index} className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked className="rounded" />
                            <span className="text-gray-600 text-sm">{term}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <Label className="text-black font-semibold">Additional Notes</Label>
                    <textarea
                      placeholder="Add any special instructions, custom requirements, or additional information for this quote..."
                      className="w-full p-3 bg-white border border-black rounded-md mt-2 text-black"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-gray-300">
                <Button
                  variant="outline"
                  onClick={() => setShowGenerateQuoteModal(false)}
                  className="flex-1 border-black text-black bg-white"
                >
                  Cancel
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    toast({
                      title: "Quote Saved as Draft",
                      description: "Quote has been saved and can be completed later.",
                    });
                  }}
                  className="border-black text-black bg-white"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Draft
                </Button>
                <Button
                  onClick={() => {
                    const quoteId = `QT-2024-${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}`;
                    const totalValue = Math.floor(cart.reduce((sum, item) => sum + item.totalPrice, 0) * 0.7);
                    
                    // Clear cart after generating quote
                    setCart([]);
                    setShowGenerateQuoteModal(false);
                    
                    toast({
                      title: "Quote Generated Successfully!",
                      description: `Quote ${quoteId} created for $${totalValue.toLocaleString()}. It has been sent to the client and saved to your quotes dashboard.`,
                    });
                  }}
                  className="bg-green-600 text-white"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Generate & Send Quote
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Browse Requests Modal */}
      {showBrowseRequestsModal && (
        <Dialog open={showBrowseRequestsModal} onOpenChange={setShowBrowseRequestsModal}>
          <DialogContent className="bg-white border-black text-black max-w-7xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Search className="h-8 w-8 text-black" />
                Browse Trade Requests
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Discover wholesale trade requests from verified buyers looking for specific products
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Search and Filters */}
              <Card className="bg-gray-50 border-gray-300">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="md:col-span-2">
                      <Label className="text-black font-semibold">Search Requests</Label>
                      <div className="relative mt-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          placeholder="Search by product, brand, or request type..."
                          className="pl-10 bg-white border-black"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Request Type</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="All Types" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="all">All Requests</SelectItem>
                          <SelectItem value="urgent">Urgent Requests</SelectItem>
                          <SelectItem value="bulk">Bulk Orders</SelectItem>
                          <SelectItem value="seasonal">Seasonal Items</SelectItem>
                          <SelectItem value="luxury">Luxury Products</SelectItem>
                          <SelectItem value="discontinued">Discontinued Items</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Budget Range</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Any Budget" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="all">Any Budget</SelectItem>
                          <SelectItem value="under_5k">Under $5,000</SelectItem>
                          <SelectItem value="5k_25k">$5,000 - $25,000</SelectItem>
                          <SelectItem value="25k_100k">$25,000 - $100,000</SelectItem>
                          <SelectItem value="over_100k">Over $100,000</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    <div>
                      <Label className="text-black font-semibold">Location</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="All Locations" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="all">All Locations</SelectItem>
                          <SelectItem value="us">United States</SelectItem>
                          <SelectItem value="ca">Canada</SelectItem>
                          <SelectItem value="eu">Europe</SelectItem>
                          <SelectItem value="asia">Asia Pacific</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Urgency</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Any Urgency" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="all">Any Urgency</SelectItem>
                          <SelectItem value="asap">ASAP (1-3 days)</SelectItem>
                          <SelectItem value="urgent">Urgent (1 week)</SelectItem>
                          <SelectItem value="normal">Normal (2-4 weeks)</SelectItem>
                          <SelectItem value="flexible">Flexible Timeline</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Sort By</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Latest First" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="latest">Latest First</SelectItem>
                          <SelectItem value="budget_high">Highest Budget</SelectItem>
                          <SelectItem value="urgent">Most Urgent</SelectItem>
                          <SelectItem value="rating">Best Buyer Rating</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Request Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-black rounded-lg">
                        <Search className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xl font-bold text-black">247</p>
                        <p className="text-gray-600 text-sm">Active Requests</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-black rounded-lg">
                        <DollarSign className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xl font-bold text-black">$2.8M</p>
                        <p className="text-gray-600 text-sm">Total Value</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-black rounded-lg">
                        <Clock className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xl font-bold text-black">32</p>
                        <p className="text-gray-600 text-sm">Urgent Requests</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-black rounded-lg">
                        <TrendingUp className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xl font-bold text-black">89%</p>
                        <p className="text-gray-600 text-sm">Match Rate</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Trade Requests Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {[
                  {
                    id: 'TR-2024-001',
                    buyerName: 'Metro Fashion Collective',
                    buyerType: 'retail_chain',
                    buyerRating: 4.8,
                    buyerVerified: true,
                    requestTitle: 'Urgent: Designer Evening Dresses for Spring Collection',
                    description: 'Looking for 200+ high-end evening dresses from premium designers for our spring collection launch. Need variety in sizes 2-16, prefer European designers.',
                    productCategory: 'Dresses',
                    brandPreferences: ['Valentino', 'Dior', 'Chanel', 'Giorgio Armani'],
                    budget: 125000,
                    quantity: 200,
                    urgency: 'urgent',
                    timeline: '7 days',
                    location: 'New York, NY',
                    specifications: {
                      sizes: '2-16',
                      colors: 'Black, Navy, Burgundy, Emerald',
                      occasion: 'Evening/Formal',
                      season: 'Spring 2024'
                    },
                    requirements: [
                      'Authentic designer pieces only',
                      'Original tags and packaging',
                      'Certificates of authenticity',
                      'Wholesale pricing required'
                    ],
                    postedDate: '2024-03-15',
                    responses: 12,
                    status: 'active'
                  },
                  {
                    id: 'TR-2024-002',
                    buyerName: 'Luxury Boutique Partners',
                    buyerType: 'boutique_network',
                    buyerRating: 4.9,
                    buyerVerified: true,
                    requestTitle: 'Premium Handbag Collection for Multiple Locations',
                    description: 'Seeking luxury handbags for our 15 boutique locations. Focus on Italian leather goods and contemporary designers. Flexible on brands but quality is paramount.',
                    productCategory: 'Handbags',
                    brandPreferences: ['Bottega Veneta', 'Celine', 'Loewe', 'Jacquemus'],
                    budget: 85000,
                    quantity: 150,
                    urgency: 'normal',
                    timeline: '3 weeks',
                    location: 'Los Angeles, CA',
                    specifications: {
                      materials: 'Genuine leather preferred',
                      styles: 'Totes, crossbody, clutches',
                      colors: 'Neutral tones, black, brown',
                      price_range: '$300-$800 retail'
                    },
                    requirements: [
                      'Bulk discount expected',
                      'Flexible payment terms',
                      'Drop shipping available',
                      'Returns policy required'
                    ],
                    postedDate: '2024-03-14',
                    responses: 8,
                    status: 'active'
                  },
                  {
                    id: 'TR-2024-003',
                    buyerName: 'Fashion Forward Inc',
                    buyerType: 'department_store',
                    buyerRating: 4.7,
                    buyerVerified: true,
                    requestTitle: 'Seasonal Footwear Collection - High Volume Order',
                    description: 'Department store chain seeking diverse footwear collection for upcoming season. Need 500+ pairs across multiple categories and price points.',
                    productCategory: 'Footwear',
                    brandPreferences: ['Jimmy Choo', 'Manolo Blahnik', 'Christian Louboutin', 'Stuart Weitzman'],
                    budget: 200000,
                    quantity: 500,
                    urgency: 'normal',
                    timeline: '4 weeks',
                    location: 'Chicago, IL',
                    specifications: {
                      types: 'Heels, flats, boots, sneakers',
                      sizes: '5-11 full size range',
                      seasons: 'Spring/Summer transition',
                      demographics: 'Women 25-55'
                    },
                    requirements: [
                      'Volume pricing essential',
                      'Staged delivery acceptable',
                      'Marketing support preferred',
                      'Exclusive territory rights'
                    ],
                    postedDate: '2024-03-13',
                    responses: 15,
                    status: 'active'
                  },
                  {
                    id: 'TR-2024-004',
                    buyerName: 'Elite Fashion Group',
                    buyerType: 'luxury_retailer',
                    buyerRating: 5.0,
                    buyerVerified: true,
                    requestTitle: 'Exclusive Designer Accessories Package',
                    description: 'High-end retailer seeking exclusive designer accessories for VIP clientele. Looking for limited edition and rare pieces with authentication.',
                    productCategory: 'Accessories',
                    brandPreferences: ['Hermès', 'Cartier', 'Van Cleef & Arpels', 'Bulgari'],
                    budget: 350000,
                    quantity: 75,
                    urgency: 'flexible',
                    timeline: '6 weeks',
                    location: 'Miami, FL',
                    specifications: {
                      types: 'Jewelry, watches, scarves, belts',
                      authenticity: 'Certificates required',
                      condition: 'New or like-new only',
                      exclusivity: 'Limited or special editions preferred'
                    },
                    requirements: [
                      'Authentication guarantees',
                      'Insurance coverage',
                      'White glove delivery',
                      'Consignment options available'
                    ],
                    postedDate: '2024-03-12',
                    responses: 6,
                    status: 'active'
                  }
                ].map((request) => (
                  <Card key={request.id} className="bg-white border-gray-300 shadow-sm">
                    <CardContent className="p-6">
                      {/* Request Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-12 w-12">
                            <AvatarFallback className="bg-black text-white">
                              {request.buyerName.slice(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-black font-semibold">{request.buyerName}</h4>
                              {request.buyerVerified && (
                                <Shield className="h-4 w-4 text-green-600" />
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <p className="text-gray-600 text-sm capitalize">
                                {request.buyerType.replace('_', ' ')}
                              </p>
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 text-yellow-500 fill-current" />
                                <span className="text-gray-600 text-sm">{request.buyerRating}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <Badge className={`text-xs ${
                            request.urgency === 'urgent' ? 'bg-red-100 text-red-700' :
                            request.urgency === 'asap' ? 'bg-orange-100 text-orange-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {request.urgency.toUpperCase()}
                          </Badge>
                          <span className="text-gray-500 text-xs">{request.timeline}</span>
                        </div>
                      </div>

                      {/* Request Title and Description */}
                      <div className="mb-4">
                        <h3 className="text-black font-semibold text-lg mb-2">{request.requestTitle}</h3>
                        <p className="text-gray-600 text-sm line-clamp-3">{request.description}</p>
                      </div>

                      {/* Budget and Quantity */}
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="bg-gray-50 rounded-lg p-3">
                          <p className="text-gray-600 text-sm">Total Budget</p>
                          <p className="text-green-600 font-bold text-xl">${request.budget.toLocaleString()}</p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-3">
                          <p className="text-gray-600 text-sm">Quantity Needed</p>
                          <p className="text-black font-bold text-xl">{request.quantity} items</p>
                        </div>
                      </div>

                      {/* Brand Preferences */}
                      <div className="mb-4">
                        <p className="text-gray-600 text-sm mb-2">Preferred Brands</p>
                        <div className="flex flex-wrap gap-2">
                          {request.brandPreferences.slice(0, 3).map((brand, index) => (
                            <Badge key={index} variant="secondary" className="bg-gray-100 text-gray-700 text-xs">
                              {brand}
                            </Badge>
                          ))}
                          {request.brandPreferences.length > 3 && (
                            <Badge variant="secondary" className="bg-gray-100 text-gray-700 text-xs">
                              +{request.brandPreferences.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Location and Responses */}
                      <div className="flex items-center justify-between mb-4 text-sm">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">{request.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Mail className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600">{request.responses} responses</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <Button 
                          className="flex-1 bg-green-600 text-white"
                          onClick={() => {
                            toast({
                              title: "Response Submitted",
                              description: `Your response to ${request.buyerName} has been sent. They'll review and contact you if interested.`,
                            });
                          }}
                        >
                          <Send className="h-4 w-4 mr-2" />
                          Submit Response
                        </Button>
                        <Button 
                          variant="outline"
                          className="border-black text-black bg-white"
                          onClick={() => {
                            toast({
                              title: "Request Details",
                              description: "Opening detailed request information...",
                            });
                          }}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                        <Button 
                          size="sm"
                          variant="outline"
                          className="border-gray-300 text-black bg-white"
                        >
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-gray-300">
                <Button
                  variant="outline"
                  onClick={() => setShowBrowseRequestsModal(false)}
                  className="flex-1 border-black text-black bg-white"
                >
                  Close
                </Button>
                <Button
                  variant="outline"
                  className="border-black text-black bg-white"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced Filters
                </Button>
                <Button
                  className="bg-black text-white"
                  onClick={() => {
                    toast({
                      title: "Alert Set",
                      description: "You'll be notified when new requests match your criteria.",
                    });
                  }}
                >
                  <Bell className="h-4 w-4 mr-2" />
                  Set Alert
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Trade Alerts Modal */}
      {showTradeAlertsModal && (
        <Dialog open={showTradeAlertsModal} onOpenChange={setShowTradeAlertsModal}>
          <DialogContent className="bg-white border-black text-black max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Bell className="h-8 w-8 text-black" />
                Trade Alert Management
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Configure and manage your wholesale trade alerts for opportunities, price changes, and market updates
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Alert Overview Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-black rounded-lg">
                        <Bell className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xl font-bold text-black">12</p>
                        <p className="text-gray-600 text-sm">Active Alerts</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-black rounded-lg">
                        <TrendingUp className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xl font-bold text-black">47</p>
                        <p className="text-gray-600 text-sm">Recent Triggers</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-black rounded-lg">
                        <Target className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xl font-bold text-black">89%</p>
                        <p className="text-gray-600 text-sm">Success Rate</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-black rounded-lg">
                        <DollarSign className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xl font-bold text-black">$2.4M</p>
                        <p className="text-gray-600 text-sm">Alert Value</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Create New Alert */}
              <Card className="bg-gray-50 border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Create New Trade Alert
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-black font-semibold">Alert Type</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Select alert type" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="price_drop">Price Drop Alert</SelectItem>
                          <SelectItem value="new_listing">New Listing Alert</SelectItem>
                          <SelectItem value="brand_alert">Brand Alert</SelectItem>
                          <SelectItem value="category_alert">Category Alert</SelectItem>
                          <SelectItem value="trader_alert">Trader Alert</SelectItem>
                          <SelectItem value="inventory_alert">Inventory Alert</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Product/Brand</Label>
                      <Input
                        placeholder="e.g., Chanel, Luxury Handbags"
                        className="bg-white border-black mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Price Threshold</Label>
                      <Input
                        placeholder="$1,000"
                        className="bg-white border-black mt-1"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <Label className="text-black font-semibold">Notification Method</Label>
                      <div className="flex gap-4 mt-2">
                        <label className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-gray-600 text-sm">Email</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-gray-600 text-sm">SMS</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-gray-600 text-sm">Push</span>
                        </label>
                      </div>
                    </div>
                    <div className="flex items-end">
                      <Button className="bg-green-600 text-white">
                        <Plus className="h-4 w-4 mr-2" />
                        Create Alert
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Active Alerts */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Active Alerts (12)
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" className="border-black text-black bg-white">
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                      </Button>
                      <Button variant="outline" className="border-black text-black bg-white">
                        <Settings className="h-4 w-4 mr-2" />
                        Manage All
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        id: 'TA-001',
                        type: 'price_drop',
                        title: 'Chanel Classic Flap Bag Price Drop',
                        description: 'Alert when Chanel Classic Flap Bag drops below $4,500',
                        currentPrice: '$5,200',
                        targetPrice: '$4,500',
                        status: 'active',
                        created: '2024-03-15',
                        lastTriggered: null,
                        triggers: 0,
                        category: 'Luxury Handbags',
                        brand: 'Chanel'
                      },
                      {
                        id: 'TA-002',
                        type: 'new_listing',
                        title: 'New Hermès Birkin Listings',
                        description: 'Notify when new Hermès Birkin bags are listed',
                        currentPrice: 'N/A',
                        targetPrice: 'Any',
                        status: 'active',
                        created: '2024-03-14',
                        lastTriggered: '2024-03-16',
                        triggers: 3,
                        category: 'Luxury Handbags',
                        brand: 'Hermès'
                      },
                      {
                        id: 'TA-003',
                        type: 'trader_alert',
                        title: 'Elite Luxury Trader New Offers',
                        description: 'Alert when Elite Luxury posts new wholesale offers',
                        currentPrice: 'N/A',
                        targetPrice: 'N/A',
                        status: 'active',
                        created: '2024-03-13',
                        lastTriggered: '2024-03-15',
                        triggers: 5,
                        category: 'All Categories',
                        brand: 'Multiple'
                      },
                      {
                        id: 'TA-004',
                        type: 'inventory_alert',
                        title: 'High-End Shoes Back in Stock',
                        description: 'Alert when Christian Louboutin or Jimmy Choo shoes are restocked',
                        currentPrice: 'Variable',
                        targetPrice: 'N/A',
                        status: 'paused',
                        created: '2024-03-12',
                        lastTriggered: '2024-03-14',
                        triggers: 2,
                        category: 'Designer Footwear',
                        brand: 'Multiple'
                      },
                      {
                        id: 'TA-005',
                        type: 'brand_alert',
                        title: 'Bottega Veneta Wholesale Opportunities',
                        description: 'Monitor all Bottega Veneta wholesale trade opportunities',
                        currentPrice: 'Variable',
                        targetPrice: 'Under $2,000',
                        status: 'active',
                        created: '2024-03-11',
                        lastTriggered: '2024-03-16',
                        triggers: 7,
                        category: 'All Categories',
                        brand: 'Bottega Veneta'
                      }
                    ].map((alert) => (
                      <Card key={alert.id} className="bg-gray-50 border-gray-300">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h4 className="text-black font-semibold">{alert.title}</h4>
                                <Badge className={`text-xs ${
                                  alert.type === 'price_drop' ? 'bg-green-100 text-green-700' :
                                  alert.type === 'new_listing' ? 'bg-blue-100 text-blue-700' :
                                  alert.type === 'trader_alert' ? 'bg-purple-100 text-purple-700' :
                                  alert.type === 'inventory_alert' ? 'bg-orange-100 text-orange-700' :
                                  'bg-gray-100 text-gray-700'
                                }`}>
                                  {alert.type.replace('_', ' ').toUpperCase()}
                                </Badge>
                                <Badge className={`text-xs ${
                                  alert.status === 'active' ? 'bg-green-100 text-green-700' :
                                  'bg-gray-100 text-gray-700'
                                }`}>
                                  {alert.status.toUpperCase()}
                                </Badge>
                              </div>
                              <p className="text-gray-600 text-sm mb-2">{alert.description}</p>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                                <div>
                                  <span className="text-gray-500">Brand:</span>
                                  <span className="text-black ml-1">{alert.brand}</span>
                                </div>
                                <div>
                                  <span className="text-gray-500">Category:</span>
                                  <span className="text-black ml-1">{alert.category}</span>
                                </div>
                                <div>
                                  <span className="text-gray-500">Target Price:</span>
                                  <span className="text-black ml-1">{alert.targetPrice}</span>
                                </div>
                                <div>
                                  <span className="text-gray-500">Triggers:</span>
                                  <span className="text-green-600 font-semibold ml-1">{alert.triggers}</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-gray-600 text-xs">Created</p>
                              <p className="text-black text-sm font-semibold">{new Date(alert.created).toLocaleDateString()}</p>
                              {alert.lastTriggered && (
                                <>
                                  <p className="text-gray-600 text-xs mt-1">Last Triggered</p>
                                  <p className="text-green-600 text-sm">{new Date(alert.lastTriggered).toLocaleDateString()}</p>
                                </>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button 
                              size="sm"
                              variant="outline"
                              className="border-black text-black bg-white"
                              onClick={() => {
                                toast({
                                  title: "Alert Details",
                                  description: `Viewing detailed settings for ${alert.title}`,
                                });
                              }}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Button 
                              size="sm"
                              variant="outline"
                              className="border-gray-300 text-black bg-white"
                              onClick={() => {
                                toast({
                                  title: "Alert Settings",
                                  description: `Opening settings for ${alert.title}`,
                                });
                              }}
                            >
                              <Settings className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                            <Button 
                              size="sm"
                              variant="outline"
                              className={`${
                                alert.status === 'active' 
                                  ? 'border-orange-300 text-orange-600 bg-white' 
                                  : 'border-green-300 text-green-600 bg-white'
                              }`}
                              onClick={() => {
                                toast({
                                  title: alert.status === 'active' ? "Alert Paused" : "Alert Activated",
                                  description: `${alert.title} has been ${alert.status === 'active' ? 'paused' : 'activated'}.`,
                                });
                              }}
                            >
                              {alert.status === 'active' ? (
                                <>
                                  <Pause className="h-4 w-4 mr-1" />
                                  Pause
                                </>
                              ) : (
                                <>
                                  <Play className="h-4 w-4 mr-1" />
                                  Activate
                                </>
                              )}
                            </Button>
                            <Button 
                              size="sm"
                              variant="outline"
                              className="border-red-300 text-red-600 bg-white"
                              onClick={() => {
                                toast({
                                  title: "Alert Deleted",
                                  description: `${alert.title} has been permanently deleted.`,
                                  variant: "destructive"
                                });
                              }}
                            >
                              <Trash className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Alert Activity */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Recent Alert Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      {
                        time: '2 hours ago',
                        type: 'triggered',
                        message: 'New Hermès Birkin Listings alert triggered - 3 new listings found',
                        alertId: 'TA-002',
                        value: '$12,500 - $18,900'
                      },
                      {
                        time: '5 hours ago',
                        type: 'triggered',
                        message: 'Bottega Veneta Wholesale Opportunities - New trader offer available',
                        alertId: 'TA-005',
                        value: '$1,850'
                      },
                      {
                        time: '1 day ago',
                        type: 'created',
                        message: 'New alert created: High-End Shoes Back in Stock',
                        alertId: 'TA-004',
                        value: 'N/A'
                      },
                      {
                        time: '2 days ago',
                        type: 'triggered',
                        message: 'Elite Luxury Trader New Offers - 2 new wholesale offers posted',
                        alertId: 'TA-003',
                        value: '$8,400'
                      },
                      {
                        time: '3 days ago',
                        type: 'paused',
                        message: 'Alert paused: High-End Shoes Back in Stock (user action)',
                        alertId: 'TA-004',
                        value: 'N/A'
                      }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                        <div className={`p-2 rounded-full ${
                          activity.type === 'triggered' ? 'bg-green-100' :
                          activity.type === 'created' ? 'bg-blue-100' :
                          'bg-gray-100'
                        }`}>
                          {activity.type === 'triggered' ? (
                            <Bell className="h-4 w-4 text-green-600" />
                          ) : activity.type === 'created' ? (
                            <Plus className="h-4 w-4 text-blue-600" />
                          ) : (
                            <Pause className="h-4 w-4 text-gray-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-black text-sm font-medium">{activity.message}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-600 mt-1">
                            <span>Alert ID: {activity.alertId}</span>
                            <span>{activity.time}</span>
                            {activity.value !== 'N/A' && <span>Value: {activity.value}</span>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-gray-300">
                <Button
                  variant="outline"
                  onClick={() => setShowTradeAlertsModal(false)}
                  className="flex-1 border-black text-black bg-white"
                >
                  Close
                </Button>
                <Button
                  variant="outline"
                  className="border-black text-black bg-white"
                  onClick={() => {
                    toast({
                      title: "Alert Settings Exported",
                      description: "Your alert configuration has been exported to CSV.",
                    });
                  }}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export Settings
                </Button>
                <Button
                  className="bg-black text-white"
                  onClick={() => {
                    toast({
                      title: "Global Alert Settings",
                      description: "Opening advanced alert configuration panel.",
                    });
                  }}
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Advanced Settings
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Message Trader Modal */}
      {showMessageTraderModal && selectedTraderId && (
        <Dialog open={showMessageTraderModal} onOpenChange={setShowMessageTraderModal}>
          <DialogContent className="bg-white border-black text-black max-w-4xl max-h-[85vh] overflow-hidden">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-xl">
                <Mail className="h-6 w-6 text-black" />
                Message Trader
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                Communicate with verified wholesale traders about product inquiries and trade opportunities
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[70vh]">
              {/* Trader Profile Sidebar */}
              <div className="lg:col-span-1 border-r border-gray-300 pr-6">
                <Card className="bg-gray-50 border-gray-300">
                  <CardContent className="p-4">
                    {(() => {
                      const trader = verifiedTraders.find(t => t.id === selectedTraderId);
                      return trader ? (
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-16 w-16">
                              <AvatarImage src={trader.avatar} />
                              <AvatarFallback>{trader.name.slice(0, 2)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="text-black font-bold">{trader.name}</h3>
                              <p className="text-gray-600 text-sm">{trader.type === 'retail_store' ? 'Retail Store' : 'Verified User'}</p>
                              <div className="flex items-center gap-1 mt-1">
                                <Star className="h-3 w-3 text-yellow-500 fill-current" />
                                <span className="text-black text-sm font-semibold">{trader.rating}</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Verification Level</span>
                              <Badge className={`text-xs ${
                                trader.verificationLevel === 'elite' ? 'bg-purple-100 text-purple-700' :
                                trader.verificationLevel === 'premium' ? 'bg-blue-100 text-blue-700' :
                                'bg-green-100 text-green-700'
                              }`}>
                                {trader.verificationLevel.toUpperCase()}
                              </Badge>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Response Time</span>
                              <span className="text-green-600 font-semibold">{trader.responseTime}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Success Rate</span>
                              <span className="text-black">{trader.successRate}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Completed Trades</span>
                              <span className="text-black">{trader.completedTrades}</span>
                            </div>
                          </div>

                          <div className="pt-3 border-t border-gray-300">
                            <p className="text-gray-600 text-xs mb-2">Specializations</p>
                            <div className="flex flex-wrap gap-1">
                              {trader.badges.slice(0, 3).map((badge, index) => (
                                <Badge key={index} className="bg-yellow-100 text-yellow-700 text-xs">
                                  {badge}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="pt-3 border-t border-gray-300">
                            <div className="flex items-center gap-2 text-sm">
                              <div className={`w-2 h-2 rounded-full ${Math.random() > 0.5 ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                              <span className="text-gray-600">
                                {Math.random() > 0.5 ? 'Online now' : 'Last seen 2 hours ago'}
                              </span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-gray-600">Trader not found</div>
                      );
                    })()}
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <div className="mt-4 space-y-2">
                  <Button className="w-full bg-black text-white text-sm" size="sm">
                    <Phone className="h-3 w-3 mr-2" />
                    Request Call
                  </Button>
                  <Button variant="outline" className="w-full border-black text-black bg-white text-sm" size="sm">
                    <Eye className="h-3 w-3 mr-2" />
                    View Full Profile
                  </Button>
                  <Button variant="outline" className="w-full border-black text-black bg-white text-sm" size="sm">
                    <AlertTriangle className="h-3 w-3 mr-2" />
                    Report Trader
                  </Button>
                </div>
              </div>

              {/* Message Area */}
              <div className="lg:col-span-2 flex flex-col">
                {/* Chat History */}
                <div className="flex-1 overflow-y-auto border border-gray-300 rounded-lg p-4 bg-gray-50 mb-4">
                  <div className="space-y-4">
                    {/* Previous Messages */}
                    <div className="flex items-start gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={verifiedTraders.find(t => t.id === selectedTraderId)?.avatar} />
                        <AvatarFallback>TR</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="bg-white border border-gray-300 rounded-lg p-3 max-w-md">
                          <p className="text-black text-sm">
                            Hi! I saw your inquiry about wholesale Hermès bags. We have several models available with excellent wholesale pricing. What specific pieces are you looking for?
                          </p>
                        </div>
                        <p className="text-gray-500 text-xs mt-1">Yesterday, 2:30 PM</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 justify-end">
                      <div className="flex-1 flex justify-end">
                        <div className="bg-black text-white rounded-lg p-3 max-w-md">
                          <p className="text-white text-sm">
                            I'm interested in Birkin and Kelly bags, preferably in Togo leather. Can you share your current inventory and pricing tiers?
                          </p>
                        </div>
                      </div>
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>You</AvatarFallback>
                      </Avatar>
                    </div>

                    <div className="flex items-start gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={verifiedTraders.find(t => t.id === selectedTraderId)?.avatar} />
                        <AvatarFallback>TR</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="bg-white border border-gray-300 rounded-lg p-3 max-w-md">
                          <p className="text-black text-sm">
                            Great! I have 3 Birkin 30cm in Togo leather and 2 Kelly 28cm available. Wholesale pricing starts at $8,500 for verified buyers. I can send you detailed photos and authenticity certificates.
                          </p>
                          <div className="mt-2 pt-2 border-t border-gray-200">
                            <div className="flex items-center gap-2">
                              <Paperclip className="h-3 w-3 text-gray-500" />
                              <span className="text-gray-600 text-xs">inventory_list.pdf (2.1 MB)</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-500 text-xs mt-1">Yesterday, 3:45 PM</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 justify-end">
                      <div className="flex-1 flex justify-end">
                        <div className="bg-black text-white rounded-lg p-3 max-w-md">
                          <p className="text-white text-sm">
                            Perfect! Please send the photos and certificates. Also, what are your payment terms and minimum order requirements?
                          </p>
                        </div>
                      </div>
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>You</AvatarFallback>
                      </Avatar>
                    </div>

                    <div className="flex items-center justify-center">
                      <div className="bg-gray-200 rounded-full px-3 py-1">
                        <p className="text-gray-600 text-xs">Today</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={verifiedTraders.find(t => t.id === selectedTraderId)?.avatar} />
                        <AvatarFallback>TR</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="bg-white border border-gray-300 rounded-lg p-3 max-w-md">
                          <p className="text-black text-sm">
                            <span className="flex items-center gap-1">
                              <div className="flex space-x-1">
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0.1s'}}></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                              </div>
                              <span className="text-gray-500 text-xs ml-2">Typing...</span>
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Message Composition */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Trader is online and typically responds within {verifiedTraders.find(t => t.id === selectedTraderId)?.responseTime}</span>
                  </div>
                  
                  <div className="border border-gray-300 rounded-lg p-3 bg-white">
                    <textarea
                      placeholder="Type your message..."
                      className="w-full h-20 resize-none border-none outline-none text-black placeholder-gray-500 text-sm"
                    />
                    
                    <div className="flex items-center justify-between pt-3 border-t border-gray-200 mt-2">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="text-gray-600 p-1">
                          <Paperclip className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-600 p-1">
                          <Image className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-600 p-1">
                          <Smile className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">Press Enter to send</span>
                        <Button 
                          size="sm" 
                          className="bg-black text-white"
                          onClick={() => {
                            toast({
                              title: "Message Sent",
                              description: "Your message has been sent to the trader successfully.",
                            });
                          }}
                        >
                          <Send className="h-3 w-3 mr-1" />
                          Send
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Quick Message Templates */}
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" className="text-xs border-gray-300 text-black bg-white">
                      Request Pricing
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs border-gray-300 text-black bg-white">
                      Ask About Authenticity
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs border-gray-300 text-black bg-white">
                      Schedule Call
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs border-gray-300 text-black bg-white">
                      Request Samples
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-300">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="h-4 w-4" />
                <span>All conversations are encrypted and monitored for quality assurance</span>
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowMessageTraderModal(false)}
                  className="border-black text-black bg-white"
                >
                  Close Chat
                </Button>
                <Button
                  className="bg-red-600 text-white"
                  onClick={() => {
                    toast({
                      title: "Conversation Archived",
                      description: "This conversation has been moved to your archived messages.",
                    });
                    setShowMessageTraderModal(false);
                  }}
                >
                  <Archive className="h-4 w-4 mr-2" />
                  Archive
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Favorites/Wishlist Modal */}
      {showFavoritesModal && selectedOfferForFavorites && (
        <Dialog open={showFavoritesModal} onOpenChange={setShowFavoritesModal}>
          <DialogContent className="bg-white border-black text-black max-w-5xl max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-xl">
                <Heart className="h-6 w-6 text-red-500 fill-current" />
                Add to Favorites & Wishlist
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                Save this offer to your wishlist, set price alerts, and manage your favorite wholesale opportunities
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Selected Offer Details */}
              <div className="lg:col-span-2 space-y-6">
                {/* Offer Summary */}
                <Card className="bg-gray-50 border-gray-300">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <img 
                        src={selectedOfferForFavorites.productImage} 
                        alt={selectedOfferForFavorites.productName}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-black font-bold text-lg">{selectedOfferForFavorites.productName}</h3>
                            <p className="text-gray-600">{selectedOfferForFavorites.brandName}</p>
                            <p className="text-gray-500 text-sm">SKU: {selectedOfferForFavorites.sku}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-green-600">${selectedOfferForFavorites.offerPrice}</p>
                            <p className="text-gray-400 line-through text-sm">${selectedOfferForFavorites.originalPrice}</p>
                            <Badge className="bg-green-100 text-green-700">
                              {selectedOfferForFavorites.discount}% OFF
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="mt-3 flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3 text-gray-500" />
                            <span className="text-gray-600">{selectedOfferForFavorites.offererName}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Package className="h-3 w-3 text-gray-500" />
                            <span className="text-gray-600">{selectedOfferForFavorites.quantity} units</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-gray-500" />
                            <span className="text-gray-600">Expires {new Date(selectedOfferForFavorites.expiresAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Wishlist Collections */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Bookmark className="h-5 w-5" />
                      Save to Collection
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { name: 'High Priority Deals', count: 23, color: 'bg-red-100 text-red-700' },
                        { name: 'Luxury Handbags', count: 45, color: 'bg-purple-100 text-purple-700' },
                        { name: 'Price Watch', count: 18, color: 'bg-yellow-100 text-yellow-700' },
                        { name: 'Summer Collection', count: 32, color: 'bg-blue-100 text-blue-700' },
                        { name: 'Resale Opportunities', count: 67, color: 'bg-green-100 text-green-700' },
                        { name: 'Investment Pieces', count: 12, color: 'bg-orange-100 text-orange-700' }
                      ].map((collection, index) => (
                        <div key={index} className="flex items-center p-3 border border-gray-300 rounded-lg cursor-pointer bg-gray-50">
                          <div className="flex-1">
                            <p className="text-black font-medium text-sm">{collection.name}</p>
                            <p className="text-gray-600 text-xs">{collection.count} items</p>
                          </div>
                          <Badge className={`${collection.color} text-xs`}>
                            {collection.count}
                          </Badge>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex gap-2 pt-2 border-t border-gray-300">
                      <Input 
                        placeholder="Create new collection..." 
                        className="flex-1 text-black placeholder-gray-500"
                      />
                      <Button size="sm" className="bg-black text-white">
                        <Plus className="h-3 w-3 mr-1" />
                        Create
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Price Alert Settings */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Price Alert Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-black text-sm">Alert when price drops below</Label>
                        <div className="flex items-center gap-2 mt-1">
                          <Input 
                            type="number" 
                            defaultValue={selectedOfferForFavorites.offerPrice * 0.9}
                            className="text-black"
                          />
                          <span className="text-gray-600">USD</span>
                        </div>
                      </div>
                      <div>
                        <Label className="text-black text-sm">Alert frequency</Label>
                        <Select defaultValue="instant">
                          <SelectTrigger className="mt-1 text-black">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="instant">Instant</SelectItem>
                            <SelectItem value="daily">Daily digest</SelectItem>
                            <SelectItem value="weekly">Weekly summary</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label className="text-black text-sm">Email notifications</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="text-black text-sm">SMS alerts</Label>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="text-black text-sm">Push notifications</Label>
                        <Switch defaultChecked />
                      </div>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-black font-medium text-sm mb-2">Smart Alert Features</p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Track similar offers</span>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Competition monitoring</span>
                          <Switch />
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Expiry reminders</span>
                          <Switch defaultChecked />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Wishlist Analytics Sidebar */}
              <div className="space-y-6">
                {/* Wishlist Stats */}
                <Card className="bg-gray-50 border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black text-lg">Your Wishlist</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="text-center p-3 bg-white rounded-lg">
                        <p className="text-2xl font-bold text-black">247</p>
                        <p className="text-gray-600 text-xs">Total Items</p>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg">
                        <p className="text-2xl font-bold text-green-600">$45K</p>
                        <p className="text-gray-600 text-xs">Total Value</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 text-sm">Active Alerts</span>
                        <span className="text-black font-semibold">23</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 text-sm">Price Drops</span>
                        <span className="text-green-600 font-semibold">7</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 text-sm">Expiring Soon</span>
                        <span className="text-orange-600 font-semibold">12</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Similar Offers */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black text-sm">Similar Offers</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { name: 'Hermès Kelly 28cm Black', price: 8900, discount: 15 },
                      { name: 'Chanel Classic Flap Medium', price: 4200, discount: 12 },
                      { name: 'Louis Vuitton Neverfull MM', price: 1850, discount: 20 }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 bg-gray-200 rounded"></div>
                        <div className="flex-1">
                          <p className="text-black font-medium text-xs">{item.name}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-green-600 font-bold text-sm">${item.price}</span>
                            <Badge className="bg-green-100 text-green-700 text-xs">
                              {item.discount}% OFF
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    <Button variant="outline" size="sm" className="w-full border-black text-black bg-white text-xs">
                      View All Similar
                    </Button>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black text-sm">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button size="sm" className="w-full bg-black text-white text-xs">
                      <Eye className="h-3 w-3 mr-2" />
                      View All Favorites
                    </Button>
                    <Button variant="outline" size="sm" className="w-full border-black text-black bg-white text-xs">
                      <BarChart3 className="h-3 w-3 mr-2" />
                      Price History
                    </Button>
                    <Button variant="outline" size="sm" className="w-full border-black text-black bg-white text-xs">
                      <Share className="h-3 w-3 mr-2" />
                      Share Collection
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-between items-center pt-6 border-t border-gray-300">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Heart className="h-4 w-4 text-red-500" />
                <span>This offer will be saved to your favorites and watchlist</span>
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowFavoritesModal(false)}
                  className="border-black text-black bg-white"
                >
                  Cancel
                </Button>
                <Button
                  className="bg-black text-white"
                  onClick={() => {
                    toast({
                      title: "Added to Favorites",
                      description: `${selectedOfferForFavorites.productName} has been added to your wishlist with price alerts enabled.`,
                    });
                    setShowFavoritesModal(false);
                  }}
                >
                  <Heart className="h-4 w-4 mr-2 fill-current" />
                  Add to Favorites
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Trader Profile Modal */}
      {showTraderProfileModal && selectedTraderProfile && (
        <Dialog open={showTraderProfileModal} onOpenChange={setShowTraderProfileModal}>
          <DialogContent className="bg-white border-black text-black max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Users className="h-8 w-8 text-black" />
                Trader Profile
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                Complete professional trader verification and portfolio overview
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Profile Information */}
              <div className="lg:col-span-2 space-y-6">
                {/* Header Profile Card */}
                <Card className="bg-gray-50 border-gray-300">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-6">
                      <Avatar className="h-24 w-24">
                        <AvatarImage src={selectedTraderProfile.avatar} />
                        <AvatarFallback className="text-2xl font-bold">{selectedTraderProfile.name.slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h2 className="text-black font-bold text-2xl">{selectedTraderProfile.name}</h2>
                          <Badge className={`${
                            selectedTraderProfile.verificationLevel === 'elite' ? 'bg-purple-100 text-purple-700' :
                            selectedTraderProfile.verificationLevel === 'premium' ? 'bg-blue-100 text-blue-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            <Shield className="h-3 w-3 mr-1" />
                            {selectedTraderProfile.verificationLevel.toUpperCase()} VERIFIED
                          </Badge>
                          <Badge className="bg-yellow-100 text-yellow-700">
                            {selectedTraderProfile.type === 'retail_store' ? 'Retail Store' : 'Individual Trader'}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          <div className="text-center p-3 bg-white rounded-lg">
                            <div className="flex items-center justify-center gap-1 mb-1">
                              <Star className="h-4 w-4 text-yellow-500 fill-current" />
                              <span className="text-2xl font-bold text-black">{selectedTraderProfile.rating}</span>
                            </div>
                            <p className="text-gray-600 text-xs">Rating</p>
                          </div>
                          <div className="text-center p-3 bg-white rounded-lg">
                            <p className="text-2xl font-bold text-green-600">{selectedTraderProfile.completedTrades}</p>
                            <p className="text-gray-600 text-xs">Completed</p>
                          </div>
                          <div className="text-center p-3 bg-white rounded-lg">
                            <p className="text-2xl font-bold text-blue-600">{selectedTraderProfile.successRate}%</p>
                            <p className="text-gray-600 text-xs">Success Rate</p>
                          </div>
                          <div className="text-center p-3 bg-white rounded-lg">
                            <p className="text-2xl font-bold text-purple-600">{selectedTraderProfile.responseTime}</p>
                            <p className="text-gray-600 text-xs">Response</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {selectedTraderProfile.badges.map((badge, index) => (
                            <Badge key={index} className="bg-yellow-100 text-yellow-700 text-xs">
                              {badge}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 pt-4 border-t border-gray-300">
                      <p className="text-gray-600 text-sm mb-2">Professional Bio</p>
                      <p className="text-black">
                        Experienced luxury fashion trader specializing in authenticated designer pieces. 
                        Over 5 years in the wholesale market with extensive connections to premium retailers 
                        and brands worldwide. Verified member since 2019 with perfect authentication record.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Trading Statistics */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Trading Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="text-black font-semibold mb-3">Monthly Volume</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-600 text-sm">This Month</span>
                            <span className="text-black font-bold">$2.4M</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 text-sm">Last Month</span>
                            <span className="text-gray-500">$2.1M</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 text-sm">3 Months Avg</span>
                            <span className="text-gray-500">$1.9M</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="text-black font-semibold mb-3">Category Breakdown</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-600 text-sm">Handbags</span>
                            <span className="text-black font-bold">45%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 text-sm">Clothing</span>
                            <span className="text-black font-bold">30%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 text-sm">Accessories</span>
                            <span className="text-black font-bold">25%</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="text-black font-semibold mb-3">Quality Metrics</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-600 text-sm">Authentication Rate</span>
                            <span className="text-green-600 font-bold">100%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 text-sm">Return Rate</span>
                            <span className="text-green-600 font-bold">0.2%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 text-sm">Dispute Rate</span>
                            <span className="text-green-600 font-bold">0.1%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="text-black font-semibold mb-3">Recent Trading Activity</h4>
                      <div className="space-y-3">
                        {[
                          { date: '2024-08-05', item: 'Hermès Birkin 30cm', value: 24500, status: 'completed' },
                          { date: '2024-08-04', item: 'Chanel Classic Flap Medium', value: 8900, status: 'completed' },
                          { date: '2024-08-03', item: 'Louis Vuitton Capucines MM', value: 6200, status: 'in_progress' },
                          { date: '2024-08-02', item: 'Bottega Veneta Cassette', value: 3400, status: 'completed' },
                          { date: '2024-08-01', item: 'Gucci Jackie 1961', value: 4100, status: 'completed' }
                        ].map((trade, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg">
                            <div className="flex-1">
                              <p className="text-black font-medium text-sm">{trade.item}</p>
                              <p className="text-gray-600 text-xs">{trade.date}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-green-600 font-bold">${trade.value.toLocaleString()}</p>
                              <Badge className={`text-xs ${
                                trade.status === 'completed' ? 'bg-green-100 text-green-700' :
                                trade.status === 'in_progress' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-gray-100 text-gray-700'
                              }`}>
                                {trade.status.replace('_', ' ').toUpperCase()}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Professional Credentials */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      Professional Credentials
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-black font-semibold mb-3">Certifications</h4>
                        <div className="space-y-2">
                          {[
                            { name: 'Certified Luxury Authentication Specialist', issuer: 'LuxCert Institute', year: '2023' },
                            { name: 'Professional Fashion Trading License', issuer: 'Fashion Trade Board', year: '2022' },
                            { name: 'Wholesale Business Certification', issuer: 'Commerce Authority', year: '2021' }
                          ].map((cert, index) => (
                            <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                              <Award className="h-4 w-4 text-yellow-500" />
                              <div className="flex-1">
                                <p className="text-black font-medium text-sm">{cert.name}</p>
                                <p className="text-gray-600 text-xs">{cert.issuer} • {cert.year}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="text-black font-semibold mb-3">Business Information</h4>
                        <div className="space-y-3">
                          <div>
                            <p className="text-gray-600 text-sm">Business License</p>
                            <p className="text-black font-semibold">LLC-2019-FT-8847</p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-sm">Tax Registration</p>
                            <p className="text-black font-semibold">Verified ✓</p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-sm">Insurance Coverage</p>
                            <p className="text-black font-semibold">$5M Commercial Policy</p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-sm">Member Since</p>
                            <p className="text-black font-semibold">January 2019</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar - Quick Actions & Stats */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <Card className="bg-gray-50 border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black text-lg">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button 
                      className="w-full bg-black text-white"
                      onClick={() => handleMessageTrader(selectedTraderProfile.id)}
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black bg-white">
                      <Phone className="h-4 w-4 mr-2" />
                      Schedule Call
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black bg-white">
                      <Heart className="h-4 w-4 mr-2" />
                      Add to Favorites
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black bg-white">
                      <Share className="h-4 w-4 mr-2" />
                      Share Profile
                    </Button>
                  </CardContent>
                </Card>

                {/* Trust & Safety */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black text-sm">Trust & Safety</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 text-sm">Identity Verified</span>
                        <div className="flex items-center gap-1">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-green-600 font-semibold text-sm">Yes</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 text-sm">Background Check</span>
                        <div className="flex items-center gap-1">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-green-600 font-semibold text-sm">Passed</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 text-sm">Financial Verified</span>
                        <div className="flex items-center gap-1">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-green-600 font-semibold text-sm">Yes</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 text-sm">Insurance Coverage</span>
                        <div className="flex items-center gap-1">
                          <Shield className="h-4 w-4 text-blue-500" />
                          <span className="text-blue-600 font-semibold text-sm">Protected</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact Information */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black text-sm">Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-black font-medium text-sm">Location</p>
                        <p className="text-gray-600 text-xs">New York, NY</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-black font-medium text-sm">Business Hours</p>
                        <p className="text-gray-600 text-xs">Mon-Fri, 9AM-6PM EST</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Globe className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-black font-medium text-sm">Languages</p>
                        <p className="text-gray-600 text-xs">English, Spanish, French</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Reviews */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black text-sm">Recent Reviews</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { rating: 5, text: "Excellent trader, authentic products, fast shipping!", author: "Sarah M." },
                      { rating: 5, text: "Professional service and great communication throughout.", author: "Mike R." },
                      { rating: 5, text: "Highly recommend for luxury wholesale purchases.", author: "Emma L." }
                    ].map((review, index) => (
                      <div key={index} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="h-3 w-3 text-yellow-500 fill-current" />
                            ))}
                          </div>
                          <span className="text-gray-600 text-xs">{review.author}</span>
                        </div>
                        <p className="text-black text-xs">{review.text}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-between items-center pt-6 border-t border-gray-300">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="h-4 w-4 text-green-500" />
                <span>Verified Professional Trader • Member since 2019</span>
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowTraderProfileModal(false)}
                  className="border-black text-black bg-white"
                >
                  Close
                </Button>
                <Button
                  className="bg-black text-white"
                  onClick={() => {
                    setShowTraderProfileModal(false);
                    handleMessageTrader(selectedTraderProfile.id);
                  }}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Start Conversation
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* New Quote Request Modal */}
      {showNewQuoteRequestModal && (
        <Dialog open={showNewQuoteRequestModal} onOpenChange={setShowNewQuoteRequestModal}>
          <DialogContent className="bg-white border-black text-black max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Calculator className="h-8 w-8 text-black" />
                Create New Quote Request
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Generate a comprehensive wholesale quote request for your clients with detailed product specifications and pricing
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Client Information Section */}
              <Card className="bg-gray-50 border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Building className="h-5 w-5" />
                    Client Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-black font-semibold">Company Name *</Label>
                      <Input
                        placeholder="Fashion Forward Boutique"
                        className="bg-white border-black mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Contact Person *</Label>
                      <Input
                        placeholder="Sarah Chen"
                        className="bg-white border-black mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Email Address *</Label>
                      <Input
                        type="email"
                        placeholder="sarah@fashionforward.com"
                        className="bg-white border-black mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Phone Number</Label>
                      <Input
                        placeholder="+1 (555) 123-4567"
                        className="bg-white border-black mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Business Type</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Select business type" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="retail">Retail Store</SelectItem>
                          <SelectItem value="boutique">Fashion Boutique</SelectItem>
                          <SelectItem value="online">Online Store</SelectItem>
                          <SelectItem value="department">Department Store</SelectItem>
                          <SelectItem value="distributor">Distributor</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Location</Label>
                      <Input
                        placeholder="New York, NY"
                        className="bg-white border-black mt-1"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quote Details Section */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Quote Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-black font-semibold">Quote ID</Label>
                      <Input
                        value="QT-2024-" + Math.floor(Math.random() * 999).toString().padStart(3, '0')
                        disabled
                        className="bg-gray-100 border-gray-300 mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Valid Until *</Label>
                      <Input
                        type="date"
                        className="bg-white border-black mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Priority Level</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="low">Low Priority</SelectItem>
                          <SelectItem value="medium">Medium Priority</SelectItem>
                          <SelectItem value="high">High Priority</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-black font-semibold">Special Requirements</Label>
                    <textarea
                      placeholder="Describe any special requirements, customizations, or notes for this quote..."
                      className="w-full p-3 border border-black rounded-lg bg-white text-black mt-1 min-h-[100px]"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Product Selection Section */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Product Selection
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4 mb-4">
                    <Button
                      className="bg-black text-white"
                      onClick={() => {}}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Product
                    </Button>
                    <Button
                      variant="outline"
                      className="border-black text-black bg-white"
                      onClick={() => {}}
                    >
                      <Search className="h-4 w-4 mr-2" />
                      Browse Catalog
                    </Button>
                    <Button
                      variant="outline"
                      className="border-black text-black bg-white"
                      onClick={() => {}}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Import CSV
                    </Button>
                  </div>

                  {/* Sample Products Table */}
                  <div className="border border-gray-300 rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="text-left p-3 text-black font-semibold">Product</th>
                          <th className="text-left p-3 text-black font-semibold">SKU</th>
                          <th className="text-left p-3 text-black font-semibold">Quantity</th>
                          <th className="text-left p-3 text-black font-semibold">Unit Price</th>
                          <th className="text-left p-3 text-black font-semibold">Total</th>
                          <th className="text-left p-3 text-black font-semibold">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { name: "Designer Evening Dress", sku: "DED-001", qty: 12, price: 450, total: 5400 },
                          { name: "Luxury Handbag Collection", sku: "LHC-002", qty: 8, price: 320, total: 2560 },
                          { name: "Premium Footwear Set", sku: "PFS-003", qty: 15, price: 280, total: 4200 }
                        ].map((item, index) => (
                          <tr key={index} className="border-t border-gray-200">
                            <td className="p-3 text-black">{item.name}</td>
                            <td className="p-3 text-gray-600">{item.sku}</td>
                            <td className="p-3">
                              <Input
                                type="number"
                                value={item.qty}
                                className="w-20 bg-white border-gray-300"
                              />
                            </td>
                            <td className="p-3 text-green-600 font-semibold">${item.price}</td>
                            <td className="p-3 text-black font-bold">${item.total.toLocaleString()}</td>
                            <td className="p-3">
                              <Button
                                variant="outline"
                                size="sm"
                                className="border-red-600 text-red-600 bg-white"
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Pricing Configuration */}
              <Card className="bg-gray-50 border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Pricing Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-black font-semibold">Base Discount %</Label>
                      <Input
                        type="number"
                        placeholder="25"
                        className="bg-white border-black mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Volume Bonus %</Label>
                      <Input
                        type="number"
                        placeholder="5"
                        className="bg-white border-black mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Payment Terms</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Select terms" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="net15">Net 15</SelectItem>
                          <SelectItem value="net30">Net 30</SelectItem>
                          <SelectItem value="net45">Net 45</SelectItem>
                          <SelectItem value="cod">Cash on Delivery</SelectItem>
                          <SelectItem value="prepaid">Prepaid</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Pricing Summary */}
                  <div className="bg-white rounded-lg p-4 border border-gray-300">
                    <h4 className="text-black font-semibold mb-3">Quote Summary</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="text-black font-semibold">$12,160</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Base Discount (25%)</span>
                        <span className="text-green-600">-$3,040</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Volume Bonus (5%)</span>
                        <span className="text-green-600">-$608</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Shipping & Handling</span>
                        <span className="text-black">$250</span>
                      </div>
                      <Separator className="border-gray-300 my-2" />
                      <div className="flex justify-between text-lg">
                        <span className="text-black font-bold">Total Quote Value</span>
                        <span className="text-green-600 font-bold">$8,762</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Terms & Conditions */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Terms & Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-black font-semibold">Shipping Method</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Select shipping" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="standard">Standard Shipping (5-7 days)</SelectItem>
                          <SelectItem value="express">Express Shipping (2-3 days)</SelectItem>
                          <SelectItem value="overnight">Overnight Delivery</SelectItem>
                          <SelectItem value="freight">Freight Shipping</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Return Policy</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Select policy" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="30days">30 Day Returns</SelectItem>
                          <SelectItem value="60days">60 Day Returns</SelectItem>
                          <SelectItem value="90days">90 Day Returns</SelectItem>
                          <SelectItem value="no-returns">Final Sale - No Returns</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label className="text-black font-semibold">Additional Terms</Label>
                    <textarea
                      placeholder="Add any additional terms, conditions, or special arrangements..."
                      className="w-full p-3 border border-black rounded-lg bg-white text-black mt-1 min-h-[80px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-black font-semibold">Standard Terms Include:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {[
                        "Wholesale pricing valid for minimum order quantities",
                        "Quality guarantee on all merchandise",
                        "Professional packaging and handling",
                        "Dedicated account manager support",
                        "Flexible payment terms available",
                        "Bulk shipping discounts included"
                      ].map((term, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                          <span className="text-gray-600 text-sm">{term}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowNewQuoteRequestModal(false)}
                  className="border-black text-black bg-white"
                >
                  Cancel
                </Button>
                <Button
                  variant="outline"
                  className="border-black text-black bg-white"
                  onClick={() => {}}
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Save as Draft
                </Button>
                <Button
                  variant="outline"
                  className="border-black text-black bg-white"
                  onClick={() => {}}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Quote
                </Button>
                <Button
                  className="bg-black text-white flex-1"
                  onClick={() => {
                    setShowNewQuoteRequestModal(false);
                    toast({
                      title: "Quote Request Created",
                      description: "Your comprehensive quote request has been generated and sent to the client.",
                    });
                  }}
                >
                  <Send className="h-4 w-4 mr-2" />
                  Generate & Send Quote
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Export Quotes Modal */}
      {showExportQuotesModal && (
        <Dialog open={showExportQuotesModal} onOpenChange={setShowExportQuotesModal}>
          <DialogContent className="bg-white border-black text-black max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Download className="h-8 w-8 text-black" />
                Export Quote Data
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Export comprehensive quote reports with advanced filtering and customizable data fields
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Export Configuration */}
              <Card className="bg-gray-50 border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Export Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-black font-semibold">Export Format</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Select format" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                          <SelectItem value="csv">CSV (.csv)</SelectItem>
                          <SelectItem value="pdf">PDF Report</SelectItem>
                          <SelectItem value="json">JSON Data</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Date Range</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Select range" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="today">Today</SelectItem>
                          <SelectItem value="week">This Week</SelectItem>
                          <SelectItem value="month">This Month</SelectItem>
                          <SelectItem value="quarter">This Quarter</SelectItem>
                          <SelectItem value="year">This Year</SelectItem>
                          <SelectItem value="custom">Custom Range</SelectItem>
                          <SelectItem value="all">All Time</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Quote Status</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Filter by status" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="all">All Statuses</SelectItem>
                          <SelectItem value="pending">Pending Only</SelectItem>
                          <SelectItem value="approved">Approved Only</SelectItem>
                          <SelectItem value="converted">Converted Only</SelectItem>
                          <SelectItem value="rejected">Rejected Only</SelectItem>
                          <SelectItem value="expired">Expired Only</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-black font-semibold">From Date</Label>
                      <Input
                        type="date"
                        className="bg-white border-black mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-black font-semibold">To Date</Label>
                      <Input
                        type="date"
                        className="bg-white border-black mt-1"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Data Fields Selection */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <CheckCircle className="h-5 w-5" />
                    Select Data Fields
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-3">
                      <h4 className="text-black font-semibold">Basic Information</h4>
                      {[
                        { id: 'quote_id', label: 'Quote ID', checked: true },
                        { id: 'company_name', label: 'Company Name', checked: true },
                        { id: 'contact_person', label: 'Contact Person', checked: true },
                        { id: 'email', label: 'Email Address', checked: true },
                        { id: 'phone', label: 'Phone Number', checked: false },
                        { id: 'business_type', label: 'Business Type', checked: false }
                      ].map((field) => (
                        <div key={field.id} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={field.id}
                            defaultChecked={field.checked}
                            className="w-4 h-4 text-black border-gray-300 rounded"
                          />
                          <Label htmlFor={field.id} className="text-black text-sm">
                            {field.label}
                          </Label>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-black font-semibold">Quote Details</h4>
                      {[
                        { id: 'status', label: 'Quote Status', checked: true },
                        { id: 'priority', label: 'Priority Level', checked: true },
                        { id: 'request_date', label: 'Request Date', checked: true },
                        { id: 'valid_until', label: 'Valid Until', checked: true },
                        { id: 'total_value', label: 'Total Value', checked: true },
                        { id: 'discount_percent', label: 'Discount %', checked: true }
                      ].map((field) => (
                        <div key={field.id} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={field.id}
                            defaultChecked={field.checked}
                            className="w-4 h-4 text-black border-gray-300 rounded"
                          />
                          <Label htmlFor={field.id} className="text-black text-sm">
                            {field.label}
                          </Label>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-black font-semibold">Product & Analytics</h4>
                      {[
                        { id: 'product_list', label: 'Product List', checked: true },
                        { id: 'item_count', label: 'Item Count', checked: true },
                        { id: 'last_activity', label: 'Last Activity', checked: false },
                        { id: 'payment_terms', label: 'Payment Terms', checked: false },
                        { id: 'shipping_method', label: 'Shipping Method', checked: false },
                        { id: 'notes', label: 'Special Notes', checked: false }
                      ].map((field) => (
                        <div key={field.id} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={field.id}
                            defaultChecked={field.checked}
                            className="w-4 h-4 text-black border-gray-300 rounded"
                          />
                          <Label htmlFor={field.id} className="text-black text-sm">
                            {field.label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button
                      variant="outline"
                      className="border-black text-black bg-white"
                      onClick={() => {}}
                    >
                      Select All
                    </Button>
                    <Button
                      variant="outline"
                      className="border-black text-black bg-white"
                      onClick={() => {}}
                    >
                      Clear All
                    </Button>
                    <Button
                      variant="outline"
                      className="border-black text-black bg-white"
                      onClick={() => {}}
                    >
                      Default Selection
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Export Preview */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Export Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-black">24</div>
                        <div className="text-gray-600 text-sm">Total Quotes</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">$1.2M</div>
                        <div className="text-gray-600 text-sm">Combined Value</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">16</div>
                        <div className="text-gray-600 text-sm">Data Fields</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">2.4MB</div>
                        <div className="text-gray-600 text-sm">Est. File Size</div>
                      </div>
                    </div>

                    <div className="border border-gray-300 rounded-lg overflow-hidden">
                      <div className="bg-white p-3 border-b border-gray-300">
                        <h4 className="text-black font-semibold text-sm">Sample Export Data</h4>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead className="bg-gray-100">
                            <tr>
                              <th className="text-left p-2 text-black font-semibold">Quote ID</th>
                              <th className="text-left p-2 text-black font-semibold">Company</th>
                              <th className="text-left p-2 text-black font-semibold">Status</th>
                              <th className="text-left p-2 text-black font-semibold">Value</th>
                              <th className="text-left p-2 text-black font-semibold">Date</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              { id: 'QT-2024-001', company: 'Fashion Forward Boutique', status: 'Pending', value: '$45,000', date: '2024-03-15' },
                              { id: 'QT-2024-002', company: 'Metro Style Collective', status: 'Approved', value: '$78,000', date: '2024-03-14' },
                              { id: 'QT-2024-003', company: 'Luxury Retail Partners', status: 'Converted', value: '$125,000', date: '2024-03-13' }
                            ].map((row, index) => (
                              <tr key={index} className="border-t border-gray-200">
                                <td className="p-2 text-black font-medium">{row.id}</td>
                                <td className="p-2 text-black">{row.company}</td>
                                <td className="p-2">
                                  <Badge className={`text-xs ${
                                    row.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                    row.status === 'Approved' ? 'bg-green-100 text-green-700' :
                                    'bg-blue-100 text-blue-700'
                                  }`}>
                                    {row.status}
                                  </Badge>
                                </td>
                                <td className="p-2 text-green-600 font-semibold">{row.value}</td>
                                <td className="p-2 text-gray-600">{row.date}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Advanced Options */}
              <Card className="bg-gray-50 border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Advanced Export Options
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <h4 className="text-black font-semibold">File Options</h4>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id="include_summary"
                            defaultChecked={true}
                            className="w-4 h-4 text-black border-gray-300 rounded"
                          />
                          <Label htmlFor="include_summary" className="text-black text-sm">
                            Include Executive Summary
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id="include_charts"
                            defaultChecked={true}
                            className="w-4 h-4 text-black border-gray-300 rounded"
                          />
                          <Label htmlFor="include_charts" className="text-black text-sm">
                            Include Charts & Analytics
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id="separate_sheets"
                            defaultChecked={false}
                            className="w-4 h-4 text-black border-gray-300 rounded"
                          />
                          <Label htmlFor="separate_sheets" className="text-black text-sm">
                            Separate Sheets by Status
                          </Label>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-black font-semibold">Delivery Options</h4>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <input
                            type="radio"
                            id="download_now"
                            name="delivery"
                            defaultChecked={true}
                            className="w-4 h-4 text-black border-gray-300"
                          />
                          <Label htmlFor="download_now" className="text-black text-sm">
                            Download Immediately
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input
                            type="radio"
                            id="email_report"
                            name="delivery"
                            className="w-4 h-4 text-black border-gray-300"
                          />
                          <Label htmlFor="email_report" className="text-black text-sm">
                            Email Report
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input
                            type="radio"
                            id="schedule_export"
                            name="delivery"
                            className="w-4 h-4 text-black border-gray-300"
                          />
                          <Label htmlFor="schedule_export" className="text-black text-sm">
                            Schedule Regular Export
                          </Label>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="text-black font-semibold">Export File Name</Label>
                    <Input
                      placeholder="wholesale_quotes_export_2024-03-15"
                      className="bg-white border-black mt-1"
                    />
                  </div>

                  <div>
                    <Label className="text-black font-semibold">Additional Notes</Label>
                    <textarea
                      placeholder="Add any special notes or requirements for this export..."
                      className="w-full p-3 border border-black rounded-lg bg-white text-black mt-1 min-h-[80px]"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowExportQuotesModal(false)}
                  className="border-black text-black bg-white"
                >
                  Cancel
                </Button>
                <Button
                  variant="outline"
                  className="border-black text-black bg-white"
                  onClick={() => {}}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Export
                </Button>
                <Button
                  variant="outline"
                  className="border-black text-black bg-white"
                  onClick={() => {}}
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Template
                </Button>
                <Button
                  className="bg-black text-white flex-1"
                  onClick={() => {
                    setShowExportQuotesModal(false);
                    toast({
                      title: "Export Started",
                      description: "Your quote export is being generated. You'll receive a download link shortly.",
                    });
                  }}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Generate Export
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Approve Quote Modal */}
      {showApproveQuoteModal && selectedQuoteForApproval && (
        <Dialog open={showApproveQuoteModal} onOpenChange={setShowApproveQuoteModal}>
          <DialogContent className="bg-white border-black text-black max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <CheckCircle className="h-8 w-8 text-green-600" />
                Approve Quote Request
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Review and approve wholesale quote {selectedQuoteForApproval.id} for {selectedQuoteForApproval.company}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Quote Summary */}
              <Card className="bg-green-50 border-green-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Quote Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-black font-semibold">Quote ID</Label>
                      <div className="text-lg font-bold text-black mt-1">{selectedQuoteForApproval.id}</div>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Total Value</Label>
                      <div className="text-2xl font-bold text-green-600 mt-1">
                        ${selectedQuoteForApproval.totalValue.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Discount Applied</Label>
                      <div className="text-lg font-bold text-black mt-1">{selectedQuoteForApproval.discount}%</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-black font-semibold">Company</Label>
                      <div className="text-black mt-1">{selectedQuoteForApproval.company}</div>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Contact Person</Label>
                      <div className="text-black mt-1">{selectedQuoteForApproval.contactName}</div>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Valid Until</Label>
                      <div className="text-black mt-1">{new Date(selectedQuoteForApproval.validUntil).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Items Count</Label>
                      <div className="text-black mt-1">{selectedQuoteForApproval.items} products</div>
                    </div>
                  </div>

                  <div>
                    <Label className="text-black font-semibold">Requested Products</Label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {selectedQuoteForApproval.products.map((product: string, index: number) => (
                        <Badge key={index} className="bg-white text-black border border-gray-300">
                          {product}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Final Pricing Review */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Final Pricing Review
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-black font-semibold">Adjust Base Discount %</Label>
                      <Input
                        type="number"
                        defaultValue={selectedQuoteForApproval.discount}
                        className="bg-white border-black mt-1"
                        min="0"
                        max="50"
                      />
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Additional Volume Bonus %</Label>
                      <Input
                        type="number"
                        placeholder="5"
                        className="bg-white border-black mt-1"
                        min="0"
                        max="15"
                      />
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-black font-semibold mb-3">Updated Pricing Breakdown</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Original Quote Value</span>
                        <span className="text-black font-semibold">${(selectedQuoteForApproval.totalValue / (1 - selectedQuoteForApproval.discount / 100)).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Base Discount ({selectedQuoteForApproval.discount}%)</span>
                        <span className="text-green-600">-${((selectedQuoteForApproval.totalValue / (1 - selectedQuoteForApproval.discount / 100)) * selectedQuoteForApproval.discount / 100).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Volume Bonus (5%)</span>
                        <span className="text-green-600">-${(selectedQuoteForApproval.totalValue * 0.05).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Processing Fee</span>
                        <span className="text-black">$500</span>
                      </div>
                      <Separator className="border-gray-300 my-2" />
                      <div className="flex justify-between text-lg">
                        <span className="text-black font-bold">Final Approved Amount</span>
                        <span className="text-green-600 font-bold">${(selectedQuoteForApproval.totalValue - (selectedQuoteForApproval.totalValue * 0.05) + 500).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Approval Terms & Conditions */}
              <Card className="bg-white border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Approval Terms & Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-black font-semibold">Payment Terms</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Select payment terms" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="net15">Net 15 Days</SelectItem>
                          <SelectItem value="net30">Net 30 Days</SelectItem>
                          <SelectItem value="net45">Net 45 Days</SelectItem>
                          <SelectItem value="cod">Cash on Delivery</SelectItem>
                          <SelectItem value="prepaid">50% Prepaid, 50% on Delivery</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Shipping Terms</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Select shipping terms" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="fob">FOB Origin</SelectItem>
                          <SelectItem value="fob-destination">FOB Destination</SelectItem>
                          <SelectItem value="freight-included">Freight Included</SelectItem>
                          <SelectItem value="customer-collect">Customer Collect</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Delivery Timeline</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="7-10">7-10 Business Days</SelectItem>
                          <SelectItem value="10-14">10-14 Business Days</SelectItem>
                          <SelectItem value="14-21">14-21 Business Days</SelectItem>
                          <SelectItem value="21-30">21-30 Business Days</SelectItem>
                          <SelectItem value="custom">Custom Timeline</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Return Policy</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Select return policy" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="30-days">30 Day Returns</SelectItem>
                          <SelectItem value="60-days">60 Day Returns</SelectItem>
                          <SelectItem value="90-days">90 Day Returns</SelectItem>
                          <SelectItem value="final-sale">Final Sale - No Returns</SelectItem>
                          <SelectItem value="defective-only">Defective Items Only</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label className="text-black font-semibold">Special Conditions & Notes</Label>
                    <textarea
                      placeholder="Add any special conditions, requirements, or notes for this approved quote..."
                      className="w-full p-3 border border-black rounded-lg bg-white text-black mt-1 min-h-[100px]"
                    />
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-black font-semibold">Standard Approval Terms:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {[
                        "All products subject to availability at time of order",
                        "Prices valid for the specified quote period only",
                        "Minimum order quantities may apply to certain items",
                        "Quality guarantee on all wholesale merchandise",
                        "Professional packaging and handling included",
                        "Dedicated wholesale account support provided",
                        "Bulk shipping discounts automatically applied",
                        "Product authenticity and quality certification"
                      ].map((term, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                          <span className="text-gray-600 text-sm">{term}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Internal Approval Workflow */}
              <Card className="bg-gray-50 border-gray-300">
                <CardHeader>
                  <CardTitle className="text-black flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Internal Approval Workflow
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-black font-semibold">Approving Manager</Label>
                      <Input
                        defaultValue="Sarah Johnson"
                        disabled
                        className="bg-gray-100 border-gray-300 mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Department</Label>
                      <Input
                        defaultValue="Wholesale Sales"
                        disabled
                        className="bg-gray-100 border-gray-300 mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Approval Date</Label>
                      <Input
                        type="date"
                        defaultValue={new Date().toISOString().split('T')[0]}
                        className="bg-white border-black mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-black font-semibold">Priority Level</Label>
                      <Select defaultValue={selectedQuoteForApproval.priority}>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="low">Low Priority</SelectItem>
                          <SelectItem value="medium">Medium Priority</SelectItem>
                          <SelectItem value="high">High Priority</SelectItem>
                          <SelectItem value="urgent">Urgent Processing</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-black font-semibold">Required Approvals</Label>
                    <div className="space-y-2">
                      {[
                        { name: "Credit Check Approval", status: "completed", approver: "Finance Team" },
                        { name: "Inventory Verification", status: "completed", approver: "Warehouse Manager" },
                        { name: "Pricing Authorization", status: "pending", approver: "Sales Director" },
                        { name: "Terms & Conditions Review", status: "pending", approver: "Legal Department" }
                      ].map((approval, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-300">
                          <div className="flex items-center gap-3">
                            {approval.status === 'completed' ? (
                              <CheckCircle className="h-5 w-5 text-green-600" />
                            ) : (
                              <Clock className="h-5 w-5 text-yellow-600" />
                            )}
                            <div>
                              <p className="text-black font-medium">{approval.name}</p>
                              <p className="text-gray-600 text-sm">{approval.approver}</p>
                            </div>
                          </div>
                          <Badge className={`${
                            approval.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {approval.status === 'completed' ? 'Approved' : 'Pending'}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowApproveQuoteModal(false)}
                  className="border-black text-black bg-white"
                >
                  Cancel
                </Button>
                <Button
                  variant="outline"
                  className="border-black text-black bg-white"
                  onClick={() => {}}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Approval
                </Button>
                <Button
                  variant="outline"
                  className="border-black text-black bg-white"
                  onClick={() => {}}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Request Additional Approval
                </Button>
                <Button
                  className="bg-green-600 text-white flex-1"
                  onClick={() => {
                    setShowApproveQuoteModal(false);
                    toast({
                      title: "Quote Approved Successfully",
                      description: `Quote ${selectedQuoteForApproval.id} has been approved and the client has been notified.`,
                    });
                  }}
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Approve Quote & Notify Client
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Calculate Quote Modal */}
      {showCalculateQuoteModal && (
        <Dialog open={showCalculateQuoteModal} onOpenChange={setShowCalculateQuoteModal}>
          <DialogContent className="bg-white border-black text-black max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Calculator className="h-8 w-8 text-black" />
                Advanced Quote Calculator
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Generate comprehensive wholesale quotes with real-time pricing, product selection, and professional documentation
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Product Selection & Configuration */}
              <div className="lg:col-span-2 space-y-6">
                {/* Client Information */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Client Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-black font-semibold">Company Name</Label>
                        <Input
                          placeholder="Enter company name"
                          className="bg-white border-black mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Contact Person</Label>
                        <Input
                          placeholder="Contact person name"
                          className="bg-white border-black mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Email</Label>
                        <Input
                          type="email"
                          placeholder="contact@company.com"
                          className="bg-white border-black mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Phone</Label>
                        <Input
                          placeholder="+1 (555) 123-4567"
                          className="bg-white border-black mt-1"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Product Selection */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Package className="h-5 w-5" />
                      Product Selection
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label className="text-black font-semibold">Product Category</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="luxury-handbags">Luxury Handbags</SelectItem>
                            <SelectItem value="designer-clothing">Designer Clothing</SelectItem>
                            <SelectItem value="luxury-shoes">Luxury Shoes</SelectItem>
                            <SelectItem value="jewelry">Fine Jewelry</SelectItem>
                            <SelectItem value="accessories">Fashion Accessories</SelectItem>
                            <SelectItem value="watches">Luxury Watches</SelectItem>
                            <SelectItem value="sunglasses">Designer Sunglasses</SelectItem>
                            <SelectItem value="seasonal">Seasonal Collections</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Brand Tier</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select brand tier" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="ultra-luxury">Ultra Luxury (Hermès, Chanel)</SelectItem>
                            <SelectItem value="luxury">Luxury (Gucci, Louis Vuitton)</SelectItem>
                            <SelectItem value="premium">Premium (Coach, Kate Spade)</SelectItem>
                            <SelectItem value="contemporary">Contemporary (Marc Jacobs)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Season</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select season" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="spring-2024">Spring 2024</SelectItem>
                            <SelectItem value="summer-2024">Summer 2024</SelectItem>
                            <SelectItem value="fall-2024">Fall 2024</SelectItem>
                            <SelectItem value="winter-2024">Winter 2024</SelectItem>
                            <SelectItem value="pre-fall-2024">Pre-Fall 2024</SelectItem>
                            <SelectItem value="resort-2025">Resort 2025</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Selected Products Table */}
                    <div className="mt-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-black font-semibold">Selected Products</h4>
                        <Button className="bg-black text-white">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Product
                        </Button>
                      </div>
                      
                      <div className="border border-gray-300 rounded-lg overflow-hidden">
                        <table className="w-full">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="text-left p-3 text-black font-semibold">Product</th>
                              <th className="text-left p-3 text-black font-semibold">SKU</th>
                              <th className="text-left p-3 text-black font-semibold">Retail Price</th>
                              <th className="text-left p-3 text-black font-semibold">Qty</th>
                              <th className="text-left p-3 text-black font-semibold">Wholesale Price</th>
                              <th className="text-left p-3 text-black font-semibold">Total</th>
                              <th className="text-left p-3 text-black font-semibold">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              {
                                product: "Chanel Classic Flap Bag Medium",
                                sku: "CF-2024-BLK-M",
                                retailPrice: 8800,
                                quantity: 5,
                                wholesalePrice: 6160,
                                total: 30800
                              },
                              {
                                product: "Gucci GG Marmont Shoulder Bag",
                                sku: "GG-MAR-2024",
                                retailPrice: 2980,
                                quantity: 8,
                                wholesalePrice: 2086,
                                total: 16688
                              },
                              {
                                product: "Louis Vuitton Neverfull MM",
                                sku: "LV-NF-MM-2024",
                                retailPrice: 2030,
                                quantity: 10,
                                wholesalePrice: 1421,
                                total: 14210
                              }
                            ].map((item, index) => (
                              <tr key={index} className="border-t border-gray-200">
                                <td className="p-3 text-black">{item.product}</td>
                                <td className="p-3 text-gray-600 text-sm">{item.sku}</td>
                                <td className="p-3 text-black">${item.retailPrice.toLocaleString()}</td>
                                <td className="p-3">
                                  <Input
                                    type="number"
                                    defaultValue={item.quantity}
                                    className="w-20 bg-white border-gray-300"
                                    min="1"
                                  />
                                </td>
                                <td className="p-3 text-green-600 font-semibold">${item.wholesalePrice.toLocaleString()}</td>
                                <td className="p-3 text-green-600 font-bold">${item.total.toLocaleString()}</td>
                                <td className="p-3">
                                  <Button variant="outline" size="sm" className="border-red-300 text-red-600 bg-white">
                                    <X className="h-4 w-4" />
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Pricing Configuration */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <DollarSign className="h-5 w-5" />
                      Pricing Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label className="text-black font-semibold">Base Discount %</Label>
                        <Input
                          type="number"
                          defaultValue="30"
                          className="bg-white border-black mt-1"
                          min="0"
                          max="50"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Volume Discount %</Label>
                        <Input
                          type="number"
                          defaultValue="5"
                          className="bg-white border-black mt-1"
                          min="0"
                          max="15"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Loyalty Bonus %</Label>
                        <Input
                          type="number"
                          defaultValue="2"
                          className="bg-white border-black mt-1"
                          min="0"
                          max="10"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-black font-semibold">Payment Terms</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select payment terms" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="net15">Net 15 Days</SelectItem>
                            <SelectItem value="net30">Net 30 Days</SelectItem>
                            <SelectItem value="net45">Net 45 Days</SelectItem>
                            <SelectItem value="cod">Cash on Delivery</SelectItem>
                            <SelectItem value="prepaid">50% Prepaid</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Shipping Method</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select shipping" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="standard">Standard Shipping</SelectItem>
                            <SelectItem value="expedited">Expedited Shipping</SelectItem>
                            <SelectItem value="overnight">Overnight Delivery</SelectItem>
                            <SelectItem value="freight">Freight Shipping</SelectItem>
                            <SelectItem value="white-glove">White Glove Service</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label className="text-black font-semibold">Special Terms & Conditions</Label>
                      <textarea
                        placeholder="Add any special terms, conditions, or notes for this quote..."
                        className="w-full p-3 border border-black rounded-lg bg-white text-black mt-1 min-h-[80px]"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Live Quote Summary */}
              <div className="space-y-6">
                {/* Quote Summary */}
                <Card className="bg-green-50 border-green-300 sticky top-0">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Quote Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Subtotal (23 items)</span>
                        <span className="text-black font-semibold">$61,698</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Base Discount (30%)</span>
                        <span className="text-green-600">-$18,509</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Volume Discount (5%)</span>
                        <span className="text-green-600">-$3,085</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Loyalty Bonus (2%)</span>
                        <span className="text-green-600">-$1,234</span>
                      </div>
                      <Separator className="border-gray-300" />
                      <div className="flex justify-between">
                        <span className="text-gray-600">Shipping & Handling</span>
                        <span className="text-black">$850</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Processing Fee</span>
                        <span className="text-black">$500</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Insurance</span>
                        <span className="text-black">$395</span>
                      </div>
                      <Separator className="border-gray-300" />
                      <div className="flex justify-between text-xl">
                        <span className="text-black font-bold">Total Quote</span>
                        <span className="text-green-600 font-bold">$40,615</span>
                      </div>
                      <div className="text-center">
                        <Badge className="bg-green-100 text-green-700 text-sm">
                          You Save: $21,083 (34.2%)
                        </Badge>
                      </div>
                    </div>

                    <div className="pt-4 space-y-3">
                      <div className="text-center">
                        <p className="text-sm text-gray-600">Quote Valid Until</p>
                        <p className="text-black font-semibold">{new Date(Date.now() + 30*24*60*60*1000).toLocaleDateString()}</p>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-black font-semibold text-sm">Quick Stats:</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="text-center p-2 bg-white rounded border">
                            <p className="text-gray-600">Avg. Discount</p>
                            <p className="text-black font-bold">32.1%</p>
                          </div>
                          <div className="text-center p-2 bg-white rounded border">
                            <p className="text-gray-600">Est. Margin</p>
                            <p className="text-green-600 font-bold">18.5%</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quote Actions */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Zap className="h-5 w-5" />
                      Quote Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full bg-green-600 text-white">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Generate Professional Quote
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black bg-white">
                      <Mail className="h-4 w-4 mr-2" />
                      Email Quote to Client
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black bg-white">
                      <Download className="h-4 w-4 mr-2" />
                      Export as PDF
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black bg-white">
                      <Save className="h-4 w-4 mr-2" />
                      Save as Template
                    </Button>
                  </CardContent>
                </Card>

                {/* Recent Templates */}
                <Card className="bg-gray-50 border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4" />
                      Recent Templates
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {[
                      "Luxury Handbag Collection",
                      "Designer Shoes Bundle",
                      "Premium Accessories Set"
                    ].map((template, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        className="w-full justify-start text-left text-black p-2 h-auto"
                        onClick={() => {}}
                      >
                        <FileText className="h-4 w-4 mr-2 flex-shrink-0" />
                        <span className="text-sm">{template}</span>
                      </Button>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="flex gap-4 pt-6 border-t border-gray-300">
              <Button
                variant="outline"
                onClick={() => setShowCalculateQuoteModal(false)}
                className="border-black text-black bg-white"
              >
                Cancel
              </Button>
              <Button
                variant="outline"
                className="border-black text-black bg-white"
                onClick={() => {}}
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview Quote
              </Button>
              <Button
                className="bg-black text-white flex-1"
                onClick={() => {
                  setShowCalculateQuoteModal(false);
                  toast({
                    title: "Quote Generated Successfully",
                    description: "Professional wholesale quote has been generated and is ready to send.",
                  });
                }}
              >
                <Calculator className="h-4 w-4 mr-2" />
                Generate Final Quote
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Add Tracking Info Modal */}
      {showAddTrackingModal && (
        <Dialog open={showAddTrackingModal} onOpenChange={setShowAddTrackingModal}>
          <DialogContent className="bg-white border-black text-black max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Truck className="h-8 w-8 text-black" />
                Add Tracking Information
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Add comprehensive tracking details for shipments with carrier integration and automated notifications
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column - Shipment Information */}
              <div className="space-y-6">
                {/* Order Selection */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Package className="h-5 w-5" />
                      Order Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-black font-semibold">Order Number</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select order" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="WO-2024-1251">WO-2024-1251 - $45,000</SelectItem>
                            <SelectItem value="WO-2024-1252">WO-2024-1252 - $78,000</SelectItem>
                            <SelectItem value="WO-2024-1253">WO-2024-1253 - $32,000</SelectItem>
                            <SelectItem value="WO-2024-1254">WO-2024-1254 - $125,000</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Customer</Label>
                        <Input
                          value="Luxury Fashion Boutique"
                          readOnly
                          className="bg-gray-50 border-gray-300 mt-1"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-black font-semibold">Ship To Address</Label>
                        <textarea
                          value="123 Fashion Ave, Suite 400
Beverly Hills, CA 90210
United States"
                          readOnly
                          className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 text-black mt-1 min-h-[80px]"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Order Summary</Label>
                        <div className="mt-1 p-3 border border-gray-300 rounded-lg bg-gray-50">
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Items:</span>
                              <span className="text-black">15 products</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Weight:</span>
                              <span className="text-black">125 lbs</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Value:</span>
                              <span className="text-green-600 font-semibold">$45,000</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Carrier & Shipment Details */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Truck className="h-5 w-5" />
                      Carrier & Shipment Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-black font-semibold">Carrier Service</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select carrier" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="fedex-express">FedEx Express Overnight</SelectItem>
                            <SelectItem value="fedex-ground">FedEx Ground</SelectItem>
                            <SelectItem value="ups-next-day">UPS Next Day Air</SelectItem>
                            <SelectItem value="ups-ground">UPS Ground</SelectItem>
                            <SelectItem value="dhl-express">DHL Express Worldwide</SelectItem>
                            <SelectItem value="usps-priority">USPS Priority Mail</SelectItem>
                            <SelectItem value="freight-ltl">Freight LTL</SelectItem>
                            <SelectItem value="white-glove">White Glove Delivery</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Tracking Number</Label>
                        <Input
                          placeholder="Enter tracking number"
                          className="bg-white border-black mt-1"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label className="text-black font-semibold">Ship Date</Label>
                        <Input
                          type="date"
                          defaultValue={new Date().toISOString().split('T')[0]}
                          className="bg-white border-black mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Estimated Delivery</Label>
                        <Input
                          type="date"
                          defaultValue={new Date(Date.now() + 3*24*60*60*1000).toISOString().split('T')[0]}
                          className="bg-white border-black mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Service Level</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Service" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="standard">Standard</SelectItem>
                            <SelectItem value="expedited">Expedited</SelectItem>
                            <SelectItem value="overnight">Overnight</SelectItem>
                            <SelectItem value="same-day">Same Day</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-black font-semibold">Number of Packages</Label>
                        <Input
                          type="number"
                          defaultValue="3"
                          min="1"
                          className="bg-white border-black mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Total Weight (lbs)</Label>
                        <Input
                          type="number"
                          defaultValue="125"
                          min="0"
                          step="0.1"
                          className="bg-white border-black mt-1"
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-black font-semibold">Special Instructions</Label>
                      <textarea
                        placeholder="Add any special handling instructions, delivery requirements, or notes..."
                        className="w-full p-3 border border-black rounded-lg bg-white text-black mt-1 min-h-[80px]"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Insurance & Security */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Insurance & Security
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-black font-semibold">Insurance Value</Label>
                        <Input
                          type="number"
                          defaultValue="45000"
                          min="0"
                          className="bg-white border-black mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Signature Required</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select option" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="none">No Signature Required</SelectItem>
                            <SelectItem value="standard">Signature Required</SelectItem>
                            <SelectItem value="adult">Adult Signature Required</SelectItem>
                            <SelectItem value="direct">Direct Signature Only</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="highValue"
                        className="rounded border-gray-300"
                        defaultChecked={true}
                      />
                      <Label htmlFor="highValue" className="text-black">
                        High-value shipment (requires special handling)
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="fragile"
                        className="rounded border-gray-300"
                      />
                      <Label htmlFor="fragile" className="text-black">
                        Fragile items (handle with care)
                      </Label>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Tracking & Notifications */}
              <div className="space-y-6">
                {/* Current Status */}
                <Card className="bg-green-50 border-green-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Current Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-black font-semibold">Shipment Status</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="preparing">Preparing for Shipment</SelectItem>
                          <SelectItem value="picked-up">Picked Up by Carrier</SelectItem>
                          <SelectItem value="in-transit">In Transit</SelectItem>
                          <SelectItem value="out-for-delivery">Out for Delivery</SelectItem>
                          <SelectItem value="delivered">Delivered</SelectItem>
                          <SelectItem value="exception">Delivery Exception</SelectItem>
                          <SelectItem value="returned">Returned to Sender</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-black font-semibold">Current Location</Label>
                      <Input
                        placeholder="e.g., Phoenix, AZ Distribution Center"
                        className="bg-white border-black mt-1"
                      />
                    </div>

                    <div>
                      <Label className="text-black font-semibold">Last Update</Label>
                      <Input
                        type="datetime-local"
                        defaultValue={new Date().toISOString().slice(0, 16)}
                        className="bg-white border-black mt-1"
                      />
                    </div>

                    <div>
                      <Label className="text-black font-semibold">Status Notes</Label>
                      <textarea
                        placeholder="Add any status updates, delays, or important information..."
                        className="w-full p-3 border border-black rounded-lg bg-white text-black mt-1 min-h-[60px]"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Notification Settings */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Notification Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="notifyCustomer"
                          className="rounded border-gray-300"
                          defaultChecked={true}
                        />
                        <Label htmlFor="notifyCustomer" className="text-black">
                          Notify customer via email
                        </Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="notifySMS"
                          className="rounded border-gray-300"
                          defaultChecked={true}
                        />
                        <Label htmlFor="notifySMS" className="text-black">
                          Send SMS notifications
                        </Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="trackingUpdates"
                          className="rounded border-gray-300"
                          defaultChecked={true}
                        />
                        <Label htmlFor="trackingUpdates" className="text-black">
                          Automatic tracking updates
                        </Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="deliveryConfirmation"
                          className="rounded border-gray-300"
                          defaultChecked={true}
                        />
                        <Label htmlFor="deliveryConfirmation" className="text-black">
                          Delivery confirmation required
                        </Label>
                      </div>
                    </div>

                    <div>
                      <Label className="text-black font-semibold">Additional Recipients</Label>
                      <Input
                        placeholder="Enter additional email addresses (comma separated)"
                        className="bg-white border-black mt-1"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Integration Tools */}
                <Card className="bg-gray-50 border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-sm">
                      <ExternalLink className="h-4 w-4" />
                      Integration Tools
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full bg-black text-white justify-start">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Sync with Carrier API
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black bg-white justify-start">
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Delivery Appointment
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black bg-white justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      Generate Shipping Labels
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black bg-white justify-start">
                      <Download className="h-4 w-4 mr-2" />
                      Export Tracking Data
                    </Button>
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card className="bg-blue-50 border-blue-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-sm">
                      <BarChart3 className="h-4 w-4" />
                      Shipment Stats
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="text-center p-2 bg-white rounded border">
                        <p className="text-gray-600">Est. Transit</p>
                        <p className="text-black font-bold">2-3 Days</p>
                      </div>
                      <div className="text-center p-2 bg-white rounded border">
                        <p className="text-gray-600">Distance</p>
                        <p className="text-black font-bold">1,247 mi</p>
                      </div>
                      <div className="text-center p-2 bg-white rounded border">
                        <p className="text-gray-600">Shipping Cost</p>
                        <p className="text-green-600 font-bold">$285</p>
                      </div>
                      <div className="text-center p-2 bg-white rounded border">
                        <p className="text-gray-600">Insurance</p>
                        <p className="text-blue-600 font-bold">$450</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="flex gap-4 pt-6 border-t border-gray-300">
              <Button
                variant="outline"
                onClick={() => setShowAddTrackingModal(false)}
                className="border-black text-black bg-white"
              >
                Cancel
              </Button>
              <Button
                variant="outline"
                className="border-black text-black bg-white"
                onClick={() => {}}
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview Tracking Info
              </Button>
              <Button
                className="bg-black text-white flex-1"
                onClick={() => {
                  setShowAddTrackingModal(false);
                  toast({
                    title: "Tracking Information Added",
                    description: "Shipment tracking has been added successfully. Customer notifications sent.",
                  });
                }}
              >
                <Truck className="h-4 w-4 mr-2" />
                Add Tracking & Notify Customer
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* View Details Modal */}
      {showViewDetailsModal && selectedShipmentDetails && (
        <Dialog open={showViewDetailsModal} onOpenChange={setShowViewDetailsModal}>
          <DialogContent className="bg-white border-black text-black max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Package className="h-8 w-8 text-black" />
                Shipment Details - {selectedShipmentDetails.orderNumber}
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Complete tracking information and shipment analysis for order {selectedShipmentDetails.orderNumber}
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Shipment Overview */}
              <div className="lg:col-span-2 space-y-6">
                {/* Status & Timeline */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-black flex items-center gap-2">
                        <MapPin className="h-5 w-5" />
                        Shipment Status & Timeline
                      </CardTitle>
                      <Badge className={`text-sm ${
                        selectedShipmentDetails.status === 'delivered' ? 'bg-green-100 text-green-700' :
                        selectedShipmentDetails.status === 'out-for-delivery' ? 'bg-blue-100 text-blue-700' :
                        selectedShipmentDetails.status === 'in-transit' ? 'bg-yellow-100 text-yellow-700' :
                        selectedShipmentDetails.status === 'delayed' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {selectedShipmentDetails.status.replace('-', ' ').toUpperCase()}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Current Location */}
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-600 rounded-full">
                          <MapPin className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <h4 className="text-black font-semibold">Current Location</h4>
                          <p className="text-blue-700 font-medium">{selectedShipmentDetails.currentLocation}</p>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm ml-11">Last updated: {selectedShipmentDetails.lastUpdate}</p>
                    </div>

                    {/* Detailed Timeline */}
                    <div>
                      <h4 className="text-black font-semibold mb-4">Tracking Timeline</h4>
                      <div className="space-y-4">
                        {selectedShipmentDetails.timeline.map((event, index) => (
                          <div key={index} className="flex items-start gap-4">
                            <div className="flex flex-col items-center">
                              <div className={`w-4 h-4 rounded-full ${
                                event.completed ? 'bg-green-600' : 'bg-gray-300'
                              }`} />
                              {index < selectedShipmentDetails.timeline.length - 1 && (
                                <div className={`w-0.5 h-12 ${
                                  event.completed ? 'bg-green-600' : 'bg-gray-300'
                                }`} />
                              )}
                            </div>
                            <div className="flex-1 pb-4">
                              <div className="flex items-center gap-2 mb-1">
                                <p className={`font-semibold ${event.completed ? 'text-black' : 'text-gray-400'}`}>
                                  {event.status}
                                </p>
                                {event.completed && (
                                  <CheckCircle className="h-4 w-4 text-green-600" />
                                )}
                              </div>
                              <p className={`text-sm ${event.completed ? 'text-gray-600' : 'text-gray-400'}`}>
                                {event.location}
                              </p>
                              <p className={`text-xs ${event.completed ? 'text-gray-500' : 'text-gray-400'}`}>
                                {event.time}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Package Information */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Package className="h-5 w-5" />
                      Package Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="p-3 bg-gray-50 rounded-lg text-center">
                        <p className="text-gray-600 text-sm">Packages</p>
                        <p className="text-black font-bold text-xl">{selectedShipmentDetails.packages}</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg text-center">
                        <p className="text-gray-600 text-sm">Weight</p>
                        <p className="text-black font-bold text-xl">{selectedShipmentDetails.weight}</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg text-center">
                        <p className="text-gray-600 text-sm">Value</p>
                        <p className="text-green-600 font-bold text-xl">${selectedShipmentDetails.value.toLocaleString()}</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg text-center">
                        <p className="text-gray-600 text-sm">Priority</p>
                        <p className={`font-bold text-xl ${
                          selectedShipmentDetails.priority === 'high' ? 'text-red-600' :
                          selectedShipmentDetails.priority === 'medium' ? 'text-orange-600' :
                          'text-gray-600'
                        }`}>
                          {selectedShipmentDetails.priority.toUpperCase()}
                        </p>
                      </div>
                    </div>

                    {/* Package Contents */}
                    <div className="mt-6">
                      <h4 className="text-black font-semibold mb-3">Package Contents</h4>
                      <div className="border border-gray-300 rounded-lg overflow-hidden">
                        <table className="w-full">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="text-left p-3 text-black font-semibold">Item</th>
                              <th className="text-left p-3 text-black font-semibold">SKU</th>
                              <th className="text-left p-3 text-black font-semibold">Quantity</th>
                              <th className="text-left p-3 text-black font-semibold">Value</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              { item: "Chanel Classic Flap Bag Medium", sku: "CF-2024-BLK-M", qty: 2, value: 17600 },
                              { item: "Gucci GG Marmont Shoulder Bag", sku: "GG-MAR-2024", qty: 3, value: 8940 },
                              { item: "Louis Vuitton Neverfull MM", sku: "LV-NF-MM-2024", qty: 4, value: 8120 },
                              { item: "Hermès Kelly 32 Epsom", sku: "HK-32-EP-2024", qty: 1, value: 10340 }
                            ].map((item, index) => (
                              <tr key={index} className="border-t border-gray-200">
                                <td className="p-3 text-black">{item.item}</td>
                                <td className="p-3 text-gray-600 text-sm">{item.sku}</td>
                                <td className="p-3 text-black">{item.qty}</td>
                                <td className="p-3 text-green-600 font-semibold">${item.value.toLocaleString()}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Carrier Information */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Truck className="h-5 w-5" />
                      Carrier & Service Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-black font-semibold mb-3">Carrier Information</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Carrier:</span>
                            <span className="text-black font-semibold">{selectedShipmentDetails.carrier}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Tracking Number:</span>
                            <span className="text-black font-semibold">{selectedShipmentDetails.trackingNumber}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Service Type:</span>
                            <span className="text-black font-semibold">Express Delivery</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Insurance:</span>
                            <span className="text-green-600 font-semibold">$450 Coverage</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-black font-semibold mb-3">Delivery Information</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Ship Date:</span>
                            <span className="text-black font-semibold">{new Date(selectedShipmentDetails.shipDate).toLocaleDateString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Est. Delivery:</span>
                            <span className="text-black font-semibold">{new Date(selectedShipmentDetails.estimatedDelivery).toLocaleDateString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Signature Required:</span>
                            <span className="text-blue-600 font-semibold">Yes</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Delivery Window:</span>
                            <span className="text-black font-semibold">9:00 AM - 5:00 PM</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Quick Actions & Information */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <Card className="bg-green-50 border-green-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Zap className="h-5 w-5" />
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full bg-black text-white justify-start">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Update Status
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black bg-white justify-start">
                      <Mail className="h-4 w-4 mr-2" />
                      Notify Customer
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black bg-white justify-start">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Track on Carrier Site
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black bg-white justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      Generate Report
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black bg-white justify-start">
                      <Download className="h-4 w-4 mr-2" />
                      Download Labels
                    </Button>
                  </CardContent>
                </Card>

                {/* Customer Information */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Customer Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <Label className="text-gray-600 text-sm">Company</Label>
                      <p className="text-black font-semibold">{selectedShipmentDetails.brand}</p>
                    </div>
                    <div>
                      <Label className="text-gray-600 text-sm">Ship To</Label>
                      <div className="text-black text-sm leading-relaxed">
                        <p>{selectedShipmentDetails.destination}</p>
                      </div>
                    </div>
                    <div>
                      <Label className="text-gray-600 text-sm">Contact</Label>
                      <div className="text-black text-sm">
                        <p>orders@luxuryfashion.com</p>
                        <p>+1 (555) 123-4567</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Shipment Analytics */}
                <Card className="bg-blue-50 border-blue-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-sm">
                      <BarChart3 className="h-4 w-4" />
                      Shipment Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Transit Time:</span>
                        <span className="text-black font-semibold">
                          {Math.ceil((new Date(selectedShipmentDetails.estimatedDelivery).getTime() - new Date(selectedShipmentDetails.shipDate).getTime()) / (1000 * 60 * 60 * 24))} days
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Distance:</span>
                        <span className="text-black font-semibold">1,247 miles</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Shipping Cost:</span>
                        <span className="text-green-600 font-semibold">$285</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">On-Time Performance:</span>
                        <span className="text-green-600 font-semibold">96%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Delivery Score:</span>
                        <span className="text-blue-600 font-semibold">4.8/5.0</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Special Instructions */}
                <Card className="bg-gray-50 border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-sm">
                      <AlertCircle className="h-4 w-4" />
                      Special Instructions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Shield className="h-3 w-3 text-blue-600" />
                        <span className="text-black">High-value shipment</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3 text-orange-600" />
                        <span className="text-black">Signature required</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-600" />
                        <span className="text-black">Insured for full value</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3 w-3 text-purple-600" />
                        <span className="text-black">GPS tracking enabled</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="flex gap-4 pt-6 border-t border-gray-300">
              <Button
                variant="outline"
                onClick={() => setShowViewDetailsModal(false)}
                className="border-black text-black bg-white"
              >
                Close
              </Button>
              <Button
                variant="outline"
                className="border-black text-black bg-white"
                onClick={() => {}}
              >
                <Download className="h-4 w-4 mr-2" />
                Export Details
              </Button>
              <Button
                variant="outline"
                className="border-black text-black bg-white"
                onClick={() => {}}
              >
                <Mail className="h-4 w-4 mr-2" />
                Email to Customer
              </Button>
              <Button
                className="bg-black text-white flex-1"
                onClick={() => {
                  setShowViewDetailsModal(false);
                  toast({
                    title: "Customer Notified",
                    description: "Detailed shipment information has been sent to the customer.",
                  });
                }}
              >
                <Bell className="h-4 w-4 mr-2" />
                Send Update & Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Bulk Ship Orders Modal */}
      {showBulkShipModal && (
        <Dialog open={showBulkShipModal} onOpenChange={setShowBulkShipModal}>
          <DialogContent className="bg-white border-black text-black max-w-7xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Package className="h-8 w-8 text-black" />
                Bulk Ship Orders
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Process multiple orders simultaneously with optimized carrier selection and automated tracking
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Order Selection */}
              <div className="lg:col-span-2 space-y-6">
                {/* Selection Overview */}
                <Card className="bg-blue-50 border-blue-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <CheckSquare className="h-5 w-5" />
                      Order Selection Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-4 gap-4 text-center">
                      <div className="p-3 bg-white rounded-lg">
                        <p className="text-2xl font-bold text-black">{selectedOrdersForBulkShip.length}</p>
                        <p className="text-gray-600 text-sm">Selected</p>
                      </div>
                      <div className="p-3 bg-white rounded-lg">
                        <p className="text-2xl font-bold text-green-600">
                          ${selectedOrdersForBulkShip.reduce((sum, id) => {
                            const order = orders.find(o => o.id === id);
                            return sum + (order?.value || 0);
                          }, 0).toLocaleString()}
                        </p>
                        <p className="text-gray-600 text-sm">Total Value</p>
                      </div>
                      <div className="p-3 bg-white rounded-lg">
                        <p className="text-2xl font-bold text-blue-600">
                          {selectedOrdersForBulkShip.reduce((sum, id) => {
                            const order = orders.find(o => o.id === id);
                            return sum + (parseInt(order?.weight?.replace(' lbs', '') || '0'));
                          }, 0)} lbs
                        </p>
                        <p className="text-gray-600 text-sm">Total Weight</p>
                      </div>
                      <div className="p-3 bg-white rounded-lg">
                        <p className="text-2xl font-bold text-orange-600">$485</p>
                        <p className="text-gray-600 text-sm">Est. Shipping</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Orders List with Selection */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-black flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Available Orders for Shipping
                      </CardTitle>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-black text-black bg-white"
                          onClick={() => {
                            const readyOrders = orders.filter(o => o.status === 'ready-to-ship').map(o => o.id);
                            setSelectedOrdersForBulkShip(readyOrders);
                          }}
                        >
                          Select All Ready
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-black text-black bg-white"
                          onClick={() => setSelectedOrdersForBulkShip([])}
                        >
                          Clear All
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {orders.filter(order => order.status === 'ready-to-ship' || order.status === 'processing').map((order) => (
                        <div 
                          key={order.id} 
                          className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                            selectedOrdersForBulkShip.includes(order.id) 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-gray-300 bg-white'
                          }`}
                          onClick={() => {
                            if (selectedOrdersForBulkShip.includes(order.id)) {
                              setSelectedOrdersForBulkShip(prev => prev.filter(id => id !== order.id));
                            } else {
                              setSelectedOrdersForBulkShip(prev => [...prev, order.id]);
                            }
                          }}
                        >
                          <div className="flex items-center gap-4">
                            <input
                              type="checkbox"
                              checked={selectedOrdersForBulkShip.includes(order.id)}
                              onChange={() => {}}
                              className="rounded border-gray-300"
                            />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-3">
                                  <h4 className="text-black font-semibold">{order.id}</h4>
                                  <Badge className={`text-xs ${
                                    order.status === 'ready-to-ship' ? 'bg-green-100 text-green-700' :
                                    order.status === 'processing' ? 'bg-yellow-100 text-yellow-700' :
                                    'bg-gray-100 text-gray-700'
                                  }`}>
                                    {order.status.replace('-', ' ').toUpperCase()}
                                  </Badge>
                                </div>
                                <div className="text-right">
                                  <p className="text-green-600 font-bold">${order.value.toLocaleString()}</p>
                                  <p className="text-gray-600 text-sm">{order.weight}</p>
                                </div>
                              </div>
                              <div className="grid grid-cols-3 gap-4 text-sm">
                                <div>
                                  <p className="text-gray-600">Customer:</p>
                                  <p className="text-black font-medium">{order.brand}</p>
                                </div>
                                <div>
                                  <p className="text-gray-600">Destination:</p>
                                  <p className="text-black font-medium">{order.destination.split(',')[0]}</p>
                                </div>
                                <div>
                                  <p className="text-gray-600">Priority:</p>
                                  <p className={`font-medium ${
                                    order.priority === 'high' ? 'text-red-600' :
                                    order.priority === 'medium' ? 'text-orange-600' :
                                    'text-gray-600'
                                  }`}>
                                    {order.priority.toUpperCase()}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Carrier Optimization */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Truck className="h-5 w-5" />
                      Carrier Optimization & Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-black font-semibold">Optimization Strategy</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select strategy" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="cost">Lowest Cost</SelectItem>
                            <SelectItem value="speed">Fastest Delivery</SelectItem>
                            <SelectItem value="reliability">Most Reliable</SelectItem>
                            <SelectItem value="balanced">Balanced (Recommended)</SelectItem>
                            <SelectItem value="green">Eco-Friendly</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Service Level</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select service" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="ground">Ground (3-5 days)</SelectItem>
                            <SelectItem value="express">Express (2-3 days)</SelectItem>
                            <SelectItem value="overnight">Overnight (1 day)</SelectItem>
                            <SelectItem value="same-day">Same Day</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Carrier Recommendations */}
                    <div className="mt-6">
                      <h4 className="text-black font-semibold mb-3">Recommended Carrier Assignments</h4>
                      <div className="space-y-3">
                        {[
                          { orders: 8, carrier: 'FedEx Express', rate: '$285', delivery: '2-3 days', savings: '$45' },
                          { orders: 5, carrier: 'UPS Ground', rate: '$156', delivery: '3-4 days', savings: '$23' },
                          { orders: 3, carrier: 'DHL Express', rate: '$98', delivery: '2 days', savings: '$12' }
                        ].map((rec, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="p-2 bg-black rounded">
                                  <Truck className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <h5 className="text-black font-semibold">{rec.carrier}</h5>
                                  <p className="text-gray-600 text-sm">{rec.orders} orders • {rec.delivery}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-green-600 font-bold">{rec.rate}</p>
                                <p className="text-blue-600 text-sm">Save {rec.savings}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bulk Settings */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                      <div>
                        <Label className="text-black font-semibold">Insurance Coverage</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select coverage" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="full">Full Value Coverage</SelectItem>
                            <SelectItem value="standard">Standard Coverage</SelectItem>
                            <SelectItem value="basic">Basic Coverage</SelectItem>
                            <SelectItem value="none">No Insurance</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-black font-semibold">Signature Requirement</Label>
                        <Select>
                          <SelectTrigger className="bg-white border-black mt-1">
                            <SelectValue placeholder="Select requirement" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="none">No Signature Required</SelectItem>
                            <SelectItem value="standard">Signature Required</SelectItem>
                            <SelectItem value="adult">Adult Signature Required</SelectItem>
                            <SelectItem value="direct">Direct Signature Only</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="bulkNotifications"
                          className="rounded border-gray-300"
                          defaultChecked={true}
                        />
                        <Label htmlFor="bulkNotifications" className="text-black">
                          Send automated notifications to all customers
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="generateLabels"
                          className="rounded border-gray-300"
                          defaultChecked={true}
                        />
                        <Label htmlFor="generateLabels" className="text-black">
                          Generate all shipping labels automatically
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="consolidatePackages"
                          className="rounded border-gray-300"
                        />
                        <Label htmlFor="consolidatePackages" className="text-black">
                          Consolidate packages when possible (same destination)
                        </Label>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Processing Summary */}
              <div className="space-y-6">
                {/* Processing Summary */}
                <Card className="bg-green-50 border-green-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Processing Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Orders Selected:</span>
                        <span className="text-black font-semibold">{selectedOrdersForBulkShip.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Value:</span>
                        <span className="text-green-600 font-semibold">
                          ${selectedOrdersForBulkShip.reduce((sum, id) => {
                            const order = orders.find(o => o.id === id);
                            return sum + (order?.value || 0);
                          }, 0).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Shipping Cost:</span>
                        <span className="text-blue-600 font-semibold">$485</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Insurance:</span>
                        <span className="text-purple-600 font-semibold">$1,250</span>
                      </div>
                      <div className="border-t border-gray-300 pt-2">
                        <div className="flex justify-between">
                          <span className="text-black font-semibold">Total Cost:</span>
                          <span className="text-black font-bold">$1,735</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Processing Status */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Processing Timeline
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        <span className="text-black">Order validation (2-3 min)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        <span className="text-black">Carrier optimization (1-2 min)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span className="text-black">Label generation (3-5 min)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                        <span className="text-gray-500">Customer notifications (1 min)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                        <span className="text-gray-500">Tracking activation (2-3 min)</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card className="bg-gray-50 border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-sm">
                      <TrendingUp className="h-4 w-4" />
                      Efficiency Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cost Savings:</span>
                        <span className="text-green-600 font-semibold">$80 (14%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Processing Time:</span>
                        <span className="text-blue-600 font-semibold">8-12 min</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Avg Delivery:</span>
                        <span className="text-black font-semibold">2.3 days</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Success Rate:</span>
                        <span className="text-green-600 font-semibold">98.5%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button 
                    className="w-full bg-black text-white"
                    disabled={selectedOrdersForBulkShip.length === 0}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Preview Shipping Plan
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full border-black text-black bg-white"
                    disabled={selectedOrdersForBulkShip.length === 0}
                  >
                    <Calculator className="h-4 w-4 mr-2" />
                    Recalculate Rates
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full border-black text-black bg-white"
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Export Summary
                  </Button>
                </div>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="flex gap-4 pt-6 border-t border-gray-300">
              <Button
                variant="outline"
                onClick={() => setShowBulkShipModal(false)}
                className="border-black text-black bg-white"
              >
                Cancel
              </Button>
              <Button
                variant="outline"
                className="border-black text-black bg-white"
                disabled={selectedOrdersForBulkShip.length === 0}
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview Labels
              </Button>
              <Button
                className="bg-black text-white flex-1"
                disabled={selectedOrdersForBulkShip.length === 0}
                onClick={() => {
                  setShowBulkShipModal(false);
                  toast({
                    title: "Bulk Shipping Initiated",
                    description: `Processing ${selectedOrdersForBulkShip.length} orders for shipment. You'll receive updates as each stage completes.`,
                  });
                }}
              >
                <Package className="h-4 w-4 mr-2" />
                Process {selectedOrdersForBulkShip.length} Orders
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Brand Products Modal */}
      {showBrandProductsModal && selectedBrandForProducts && (
        <Dialog open={showBrandProductsModal} onOpenChange={setShowBrandProductsModal}>
          <DialogContent className="bg-white border-black text-black max-w-[95vw] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                <Package className="h-8 w-8 text-black" />
                {selectedBrandForProducts.name} - Product Catalog
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-lg">
                Browse and order from {selectedBrandForProducts.name}'s complete wholesale product catalog
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Left Column - Brand Info & Filters */}
              <div className="space-y-6">
                {/* Brand Overview */}
                <Card className="bg-gray-50 border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-lg">
                      <Building className="h-5 w-5" />
                      Brand Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3">
                      <img 
                        src={selectedBrandForProducts.logo} 
                        alt={selectedBrandForProducts.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="text-black font-semibold">{selectedBrandForProducts.name}</h4>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-black text-sm">{selectedBrandForProducts.rating}</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Founded:</span>
                        <span className="text-black">{selectedBrandForProducts.foundedYear}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Location:</span>
                        <span className="text-black">{selectedBrandForProducts.country}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Products:</span>
                        <span className="text-black">{selectedBrandForProducts.activeProducts}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Min Order:</span>
                        <span className="text-black">{selectedBrandForProducts.minimumOrder} units</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Product Filters */}
                <Card className="bg-white border-gray-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-lg">
                      <Filter className="h-5 w-5" />
                      Filters
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-black font-semibold text-sm">Category</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="All Categories" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="all">All Categories</SelectItem>
                          <SelectItem value="apparel">Apparel</SelectItem>
                          <SelectItem value="accessories">Accessories</SelectItem>
                          <SelectItem value="footwear">Footwear</SelectItem>
                          <SelectItem value="bags">Bags & Leather Goods</SelectItem>
                          <SelectItem value="jewelry">Jewelry</SelectItem>
                          <SelectItem value="beauty">Beauty & Fragrance</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-black font-semibold text-sm">Price Range</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="All Prices" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="all">All Prices</SelectItem>
                          <SelectItem value="0-100">$0 - $100</SelectItem>
                          <SelectItem value="100-500">$100 - $500</SelectItem>
                          <SelectItem value="500-1000">$500 - $1,000</SelectItem>
                          <SelectItem value="1000-5000">$1,000 - $5,000</SelectItem>
                          <SelectItem value="5000+">$5,000+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-black font-semibold text-sm">Availability</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="All Products" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="all">All Products</SelectItem>
                          <SelectItem value="in-stock">In Stock</SelectItem>
                          <SelectItem value="low-stock">Low Stock</SelectItem>
                          <SelectItem value="pre-order">Pre-Order</SelectItem>
                          <SelectItem value="made-to-order">Made to Order</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-black font-semibold text-sm">Collection</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-black mt-1">
                          <SelectValue placeholder="All Collections" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="all">All Collections</SelectItem>
                          <SelectItem value="spring-2025">Spring 2025</SelectItem>
                          <SelectItem value="fall-2024">Fall 2024</SelectItem>
                          <SelectItem value="resort-2025">Resort 2025</SelectItem>
                          <SelectItem value="cruise-2025">Cruise 2025</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="newArrivals"
                          className="rounded border-gray-300"
                        />
                        <Label htmlFor="newArrivals" className="text-black text-sm">
                          New Arrivals
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="bestSellers"
                          className="rounded border-gray-300"
                        />
                        <Label htmlFor="bestSellers" className="text-black text-sm">
                          Best Sellers
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="exclusiveItems"
                          className="rounded border-gray-300"
                        />
                        <Label htmlFor="exclusiveItems" className="text-black text-sm">
                          Exclusive Items
                        </Label>
                      </div>
                    </div>

                    <Button className="w-full bg-black text-white">
                      Apply Filters
                    </Button>
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card className="bg-blue-50 border-blue-300">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center gap-2 text-lg">
                      <BarChart3 className="h-5 w-5" />
                      Quick Stats
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Products:</span>
                      <span className="text-black font-semibold">2,847</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">In Stock:</span>
                      <span className="text-green-600 font-semibold">2,156</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">New This Month:</span>
                      <span className="text-blue-600 font-semibold">89</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Best Sellers:</span>
                      <span className="text-purple-600 font-semibold">156</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Product Grid */}
              <div className="lg:col-span-3 space-y-6">
                {/* Search and Sort */}
                <Card className="bg-white border-gray-300">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          placeholder="Search products by name, SKU, or description..."
                          className="pl-10 bg-white border-gray-300 text-black"
                        />
                      </div>
                      <Select>
                        <SelectTrigger className="w-48 bg-white border-gray-300">
                          <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-300">
                          <SelectItem value="name">Name A-Z</SelectItem>
                          <SelectItem value="price-low">Price: Low to High</SelectItem>
                          <SelectItem value="price-high">Price: High to Low</SelectItem>
                          <SelectItem value="newest">Newest First</SelectItem>
                          <SelectItem value="bestselling">Best Selling</SelectItem>
                          <SelectItem value="stock">Stock Level</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Products Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[
                    {
                      id: 'P001',
                      name: 'Signature Cashmere Coat',
                      sku: 'CC-2025-001',
                      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400',
                      wholesalePrice: 285,
                      retailPrice: 850,
                      category: 'Outerwear',
                      collection: 'Spring 2025',
                      stockLevel: 245,
                      status: 'in-stock',
                      minOrderQty: 12,
                      colors: ['Beige', 'Navy', 'Black', 'Camel'],
                      sizes: ['XS', 'S', 'M', 'L', 'XL'],
                      leadTime: '3-5 weeks',
                      isNewArrival: true,
                      isBestSeller: false
                    },
                    {
                      id: 'P002',
                      name: 'Leather Crossbody Bag',
                      sku: 'LB-2025-089',
                      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
                      wholesalePrice: 125,
                      retailPrice: 345,
                      category: 'Bags',
                      collection: 'Resort 2025',
                      stockLevel: 89,
                      status: 'low-stock',
                      minOrderQty: 24,
                      colors: ['Black', 'Brown', 'Tan', 'Navy'],
                      sizes: ['One Size'],
                      leadTime: '2-3 weeks',
                      isNewArrival: false,
                      isBestSeller: true
                    },
                    {
                      id: 'P003',
                      name: 'Silk Print Midi Dress',
                      sku: 'SD-2025-156',
                      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
                      wholesalePrice: 165,
                      retailPrice: 485,
                      category: 'Dresses',
                      collection: 'Spring 2025',
                      stockLevel: 156,
                      status: 'in-stock',
                      minOrderQty: 18,
                      colors: ['Floral Blue', 'Floral Pink', 'Solid Black'],
                      sizes: ['XS', 'S', 'M', 'L'],
                      leadTime: '1-2 weeks',
                      isNewArrival: true,
                      isBestSeller: true
                    },
                    {
                      id: 'P004',
                      name: 'Gold Chain Necklace',
                      sku: 'GN-2025-234',
                      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400',
                      wholesalePrice: 85,
                      retailPrice: 245,
                      category: 'Jewelry',
                      collection: 'Core Collection',
                      stockLevel: 0,
                      status: 'pre-order',
                      minOrderQty: 36,
                      colors: ['Gold', 'Silver', 'Rose Gold'],
                      sizes: ['16"', '18"', '20"'],
                      leadTime: '6-8 weeks',
                      isNewArrival: false,
                      isBestSeller: false
                    },
                    {
                      id: 'P005',
                      name: 'Wool Blend Blazer',
                      sku: 'WB-2025-078',
                      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400',
                      wholesalePrice: 195,
                      retailPrice: 565,
                      category: 'Blazers',
                      collection: 'Fall 2024',
                      stockLevel: 78,
                      status: 'low-stock',
                      minOrderQty: 15,
                      colors: ['Charcoal', 'Navy', 'Camel'],
                      sizes: ['XS', 'S', 'M', 'L', 'XL'],
                      leadTime: '2-4 weeks',
                      isNewArrival: false,
                      isBestSeller: true
                    },
                    {
                      id: 'P006',
                      name: 'Designer Sunglasses',
                      sku: 'DS-2025-445',
                      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
                      wholesalePrice: 65,
                      retailPrice: 195,
                      category: 'Accessories',
                      collection: 'Resort 2025',
                      stockLevel: 324,
                      status: 'in-stock',
                      minOrderQty: 48,
                      colors: ['Black', 'Tortoise', 'Clear'],
                      sizes: ['One Size'],
                      leadTime: '1 week',
                      isNewArrival: true,
                      isBestSeller: false
                    }
                  ].map((product) => (
                    <Card key={product.id} className="bg-white border-gray-300">
                      <CardContent className="p-4">
                        {/* Product Image */}
                        <div className="relative mb-4">
                          <img 
                            src={product.image} 
                            alt={product.name}
                            className="w-full h-48 object-cover rounded-lg"
                          />
                          <div className="absolute top-2 right-2 flex flex-col gap-1">
                            {product.isNewArrival && (
                              <Badge className="bg-blue-100 text-blue-700 text-xs">NEW</Badge>
                            )}
                            {product.isBestSeller && (
                              <Badge className="bg-yellow-100 text-yellow-700 text-xs">BESTSELLER</Badge>
                            )}
                          </div>
                          <Badge className={`absolute top-2 left-2 text-xs ${
                            product.status === 'in-stock' ? 'bg-green-100 text-green-700' :
                            product.status === 'low-stock' ? 'bg-orange-100 text-orange-700' :
                            product.status === 'pre-order' ? 'bg-purple-100 text-purple-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {product.status.replace('-', ' ').toUpperCase()}
                          </Badge>
                        </div>

                        {/* Product Info */}
                        <div className="space-y-3">
                          <div>
                            <h4 className="text-black font-semibold text-lg mb-1">{product.name}</h4>
                            <p className="text-gray-600 text-sm">SKU: {product.sku}</p>
                            <p className="text-gray-600 text-sm">{product.category} • {product.collection}</p>
                          </div>

                          {/* Pricing */}
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-2xl font-bold text-green-600">${product.wholesalePrice}</p>
                              <p className="text-gray-400 line-through text-sm">Retail: ${product.retailPrice}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-green-600 font-semibold text-sm">
                                {Math.round((1 - product.wholesalePrice / product.retailPrice) * 100)}% off
                              </p>
                              <p className="text-gray-600 text-xs">Min: {product.minOrderQty} units</p>
                            </div>
                          </div>

                          {/* Stock & Lead Time */}
                          <div className="flex items-center justify-between text-sm">
                            <div>
                              <p className="text-gray-600">Stock: 
                                <span className={`ml-1 font-semibold ${
                                  product.stockLevel > 100 ? 'text-green-600' :
                                  product.stockLevel > 0 ? 'text-orange-600' :
                                  'text-red-600'
                                }`}>
                                  {product.stockLevel > 0 ? `${product.stockLevel} units` : 'Pre-order'}
                                </span>
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-600">Lead: <span className="text-black font-semibold">{product.leadTime}</span></p>
                            </div>
                          </div>

                          {/* Colors & Sizes */}
                          <div className="space-y-2">
                            <div>
                              <p className="text-gray-600 text-sm mb-1">Colors:</p>
                              <div className="flex flex-wrap gap-1">
                                {product.colors.slice(0, 3).map((color, index) => (
                                  <Badge key={index} className="bg-gray-100 text-gray-700 text-xs">
                                    {color}
                                  </Badge>
                                ))}
                                {product.colors.length > 3 && (
                                  <Badge className="bg-gray-100 text-gray-700 text-xs">
                                    +{product.colors.length - 3}
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div>
                              <p className="text-gray-600 text-sm mb-1">Sizes:</p>
                              <div className="flex flex-wrap gap-1">
                                {product.sizes.map((size, index) => (
                                  <Badge key={index} className="bg-gray-100 text-gray-700 text-xs">
                                    {size}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-2 pt-2">
                            <Button 
                              className="flex-1 bg-black text-white text-sm"
                              disabled={product.status === 'out-of-stock'}
                            >
                              <Plus className="h-3 w-3 mr-1" />
                              Add to Quote
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-gray-300 text-black bg-white"
                            >
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-gray-300 text-black bg-white"
                            >
                              <Heart className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between pt-6">
                  <p className="text-gray-600 text-sm">
                    Showing 1-6 of 2,847 products
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="border-gray-300 text-black bg-white" disabled>
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </Button>
                    <Button variant="outline" size="sm" className="border-gray-300 text-black bg-white">
                      1
                    </Button>
                    <Button variant="outline" size="sm" className="border-gray-300 text-black bg-white">
                      2
                    </Button>
                    <Button variant="outline" size="sm" className="border-gray-300 text-black bg-white">
                      3
                    </Button>
                    <Button variant="outline" size="sm" className="border-gray-300 text-black bg-white">
                      <ChevronRight className="h-4 w-4" />
                      Next
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="flex gap-4 pt-6 border-t border-gray-300">
              <Button
                variant="outline"
                onClick={() => setShowBrandProductsModal(false)}
                className="border-black text-black bg-white"
              >
                Close
              </Button>
              <Button
                variant="outline"
                className="border-black text-black bg-white"
              >
                <FileText className="h-4 w-4 mr-2" />
                Download Catalog
              </Button>
              <Button
                variant="outline"
                className="border-black text-black bg-white"
              >
                <Mail className="h-4 w-4 mr-2" />
                Contact Brand
              </Button>
              <Button
                className="bg-black text-white flex-1"
              >
                <Calculator className="h-4 w-4 mr-2" />
                Request Custom Quote
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
