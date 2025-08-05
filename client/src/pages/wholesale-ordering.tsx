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
  Factory, Boxes, Gauge, Network, Workflow, Command, Database, Server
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

  const generateQuote = () => {
    if (cart.length === 0) {
      toast({
        title: "Cart is Empty",
        description: "Please add items to your cart before generating a quote",
        variant: "destructive"
      });
      return;
    }

    const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    const discount = subtotal * 0.05; // 5% discount
    const shipping = subtotal > 5000 ? 0 : 150;
    const taxes = 0;
    const total = subtotal - discount + shipping + taxes;

    const quote: Quote = {
      id: Date.now().toString(),
      brandId: selectedBrand?.id || '',
      brandName: selectedBrand?.name || '',
      items: cart,
      subtotal,
      discount,
      shipping,
      taxes,
      total,
      quantity: cart.reduce((sum, item) => sum + item.quantity, 0),
      validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      terms: ['Net 30 payment terms', 'FOB shipping point', 'Returns accepted within 14 days'],
      specialOffers: ['Free shipping on orders over $5,000', '5% early payment discount'],
      createdAt: new Date().toISOString(),
      status: 'active'
    };

    setCurrentQuote(quote);
    setShowQuoteModal(true);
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
    <div className="min-h-screen bg-black text-white">
      {/* LAPERSONA Header */}
      <div className="border-b border-gray-800 bg-gradient-to-r from-blue-900/30 to-purple-900/30">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                LAPERSONA Wholesale Ordering
              </h1>
              <p className="text-gray-400 text-lg mt-2">
                Connect with premium brands and place bulk orders with exclusive wholesale pricing
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-green-500/20 text-green-400 px-4 py-2">
                <DollarSign className="h-4 w-4 mr-2" />
                ${analytics.savingsGenerated.toLocaleString()} Saved
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-400 px-4 py-2">
                <Package className="h-4 w-4 mr-2" />
                {analytics.totalOrders} Orders
              </Badge>
              <Badge className="bg-purple-500/20 text-purple-400 px-4 py-2">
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
          <TabsList className="grid w-full grid-cols-8 bg-gray-900/50 border border-gray-800 rounded-xl p-2">
            <TabsTrigger value="brands" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Building className="h-4 w-4 mr-2" />
              Brands
            </TabsTrigger>
            <TabsTrigger value="products" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Package className="h-4 w-4 mr-2" />
              Products
            </TabsTrigger>
            <TabsTrigger value="cart" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Cart
            </TabsTrigger>
            <TabsTrigger value="quotes" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Calculator className="h-4 w-4 mr-2" />
              Quotes
            </TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <FileText className="h-4 w-4 mr-2" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="tracking" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Truck className="h-4 w-4 mr-2" />
              Tracking
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="directory" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Network className="h-4 w-4 mr-2" />
              Directory
            </TabsTrigger>
          </TabsList>

          {/* Brands Tab */}
          <TabsContent value="brands" className="space-y-6">
            {/* Search and Filters */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search brands..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                  <Select value={filterTier} onValueChange={setFilterTier}>
                    <SelectTrigger className="w-48 bg-gray-800 border-gray-700">
                      <SelectValue placeholder="Filter by tier" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700">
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
                    <Card key={brand.id} className="bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-all duration-300 cursor-pointer"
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
                              <h3 className="text-white font-semibold text-lg">{brand.name}</h3>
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

                            <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                              {brand.description}
                            </p>

                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-400">Category</span>
                                <span className="text-white">{brand.category}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-400">Min Order</span>
                                <span className="text-white">{brand.minimumOrder} units</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-400">Lead Time</span>
                                <span className="text-white">{brand.leadTime}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-400">Trust Score</span>
                                <div className="flex items-center gap-1">
                                  <span className="text-green-400 font-semibold">{brand.trustScore}%</span>
                                  <Shield className="h-3 w-3 text-green-400" />
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 mt-4">
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 text-yellow-400 fill-current" />
                                <span className="text-white text-sm">{brand.rating}</span>
                              </div>
                              <span className="text-gray-400 text-sm">•</span>
                              <span className="text-gray-400 text-sm">{brand.activeProducts} products</span>
                              <span className="text-gray-400 text-sm">•</span>
                              <span className="text-gray-400 text-sm">{brand.country}</span>
                            </div>

                            <div className="flex flex-wrap gap-1 mt-3">
                              {brand.features.slice(0, 3).map((feature) => (
                                <Badge key={feature} variant="secondary" className="text-xs bg-gray-700 text-gray-300">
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
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Package className="h-6 w-6 mr-2 text-blue-400" />
                  Wholesale Product Catalog
                  {selectedBrand && (
                    <Badge className="ml-3 bg-blue-500/20 text-blue-400">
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
                      className="pl-10 bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger className="w-48 bg-gray-800 border-gray-700">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700">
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
                    <Card key={product.id} className="bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="relative mb-4">
                          <img 
                            src={product.images[0]} 
                            alt={product.name}
                            className="w-full h-48 object-cover rounded-lg"
                          />
                          {product.featured && (
                            <Badge className="absolute top-2 left-2 bg-yellow-500/20 text-yellow-400">
                              <Star className="h-3 w-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                          {product.trending && (
                            <Badge className="absolute top-2 right-2 bg-red-500/20 text-red-400">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              Trending
                            </Badge>
                          )}
                        </div>

                        <div className="space-y-3">
                          <div>
                            <h3 className="text-white font-semibold">{product.name}</h3>
                            <p className="text-gray-400 text-sm">{product.sku}</p>
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-green-400 font-bold text-lg">
                                ${product.pricing.wholesale}
                              </div>
                              <div className="text-gray-400 text-sm line-through">
                                ${product.pricing.retail}
                              </div>
                            </div>
                            <Badge className="bg-green-500/20 text-green-400">
                              {product.pricing.discount}% OFF
                            </Badge>
                          </div>

                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-400">Min Quantity</span>
                              <span className="text-white">{product.pricing.minQuantity}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">In Stock</span>
                              <span className="text-white">{product.availability.inStock}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Rating</span>
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 text-yellow-400 fill-current" />
                                <span className="text-white">{product.performance.rating}</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label className="text-gray-400">Colors</Label>
                            <div className="flex flex-wrap gap-1">
                              {product.colors.slice(0, 4).map((color) => (
                                <Badge key={color} variant="secondary" className="text-xs bg-gray-700 text-gray-300">
                                  {color}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label className="text-gray-400">Sizes</Label>
                            <div className="flex flex-wrap gap-1">
                              {product.sizes.slice(0, 6).map((size) => (
                                <Badge key={size} variant="secondary" className="text-xs bg-gray-700 text-gray-300">
                                  {size}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="flex gap-2 pt-4">
                            <Button
                              size="sm"
                              className="flex-1 bg-blue-600 hover:bg-blue-700"
                              onClick={() => addToCart(product, product.pricing.minQuantity)}
                            >
                              <Plus className="h-4 w-4 mr-2" />
                              Add to Cart
                            </Button>
                            <Button size="sm" variant="outline" className="border-gray-600">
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
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  <div className="flex items-center">
                    <ShoppingCart className="h-6 w-6 mr-2 text-blue-400" />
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
                      <Card key={index} className="bg-gray-800/50 border-gray-700">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-4">
                            <img 
                              src={item.image} 
                              alt={item.productName}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="text-white font-semibold">{item.productName}</h4>
                              <p className="text-gray-400 text-sm">{item.sku}</p>
                              {item.size && (
                                <Badge className="bg-gray-700 text-gray-300 text-xs mt-1">
                                  Size: {item.size}
                                </Badge>
                              )}
                              {item.color && (
                                <Badge className="bg-gray-700 text-gray-300 text-xs mt-1 ml-2">
                                  Color: {item.color}
                                </Badge>
                              )}
                            </div>
                            <div className="text-center">
                              <div className="text-white font-semibold">Qty: {item.quantity}</div>
                              <div className="text-gray-400 text-sm">${item.unitPrice} each</div>
                            </div>
                            <div className="text-center">
                              <div className="text-green-400 font-bold text-lg">
                                ${item.totalPrice.toLocaleString()}
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => removeFromCart(index)}
                              className="border-red-500 text-red-400 hover:bg-red-500/20"
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}

                    <Separator className="border-gray-700" />

                    <div className="bg-gray-800/50 rounded-lg p-6">
                      <h3 className="text-white font-semibold mb-4">Order Summary</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Subtotal</span>
                          <span className="text-white font-semibold">
                            ${cart.reduce((sum, item) => sum + item.totalPrice, 0).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Total Items</span>
                          <span className="text-white font-semibold">
                            {cart.reduce((sum, item) => sum + item.quantity, 0)} units
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Estimated Shipping</span>
                          <span className="text-white font-semibold">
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

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <FileText className="h-6 w-6 mr-2 text-blue-400" />
                  Wholesale Orders
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  {orders.map((order) => (
                    <Card key={order.id} className="bg-gray-800/50 border-gray-700">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-white font-semibold text-lg">{order.orderNumber}</h3>
                            <p className="text-gray-400">{order.brandName}</p>
                          </div>
                          <Badge className={`${
                            order.status === 'confirmed' ? 'bg-green-500/20 text-green-400' :
                            order.status === 'production' ? 'bg-blue-500/20 text-blue-400' :
                            order.status === 'shipping' ? 'bg-yellow-500/20 text-yellow-400' :
                            order.status === 'delivered' ? 'bg-green-500/20 text-green-400' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <p className="text-gray-400 text-sm">Order Date</p>
                            <p className="text-white font-semibold">{order.orderDate}</p>
                          </div>
                          <div>
                            <p className="text-gray-400 text-sm">Expected Delivery</p>
                            <p className="text-white font-semibold">{order.expectedDelivery}</p>
                          </div>
                          <div>
                            <p className="text-gray-400 text-sm">Total Value</p>
                            <p className="text-green-400 font-bold">${order.total.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-gray-400 text-sm">Quantity</p>
                            <p className="text-white font-semibold">{order.quantity} units</p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="text-white font-semibold">Order Items</h4>
                          {order.items.map((item, index) => (
                            <div key={index} className="flex items-center gap-4 p-3 bg-gray-700/50 rounded-lg">
                              <img 
                                src={item.image} 
                                alt={item.productName}
                                className="w-12 h-12 rounded object-cover"
                              />
                              <div className="flex-1">
                                <p className="text-white font-medium">{item.productName}</p>
                                <p className="text-gray-400 text-sm">{item.sku}</p>
                              </div>
                              <div className="text-center">
                                <p className="text-white">Qty: {item.quantity}</p>
                                <p className="text-gray-400 text-sm">${item.unitPrice} each</p>
                              </div>
                              <div className="text-green-400 font-bold">
                                ${item.totalPrice.toLocaleString()}
                              </div>
                            </div>
                          ))}
                        </div>

                        {order.tracking && (
                          <div className="mt-4 p-4 bg-blue-900/20 rounded-lg border border-blue-500/30">
                            <h5 className="text-blue-400 font-semibold mb-2">Tracking Information</h5>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                              <div>
                                <p className="text-gray-400">Carrier</p>
                                <p className="text-white">{order.tracking.carrier}</p>
                              </div>
                              <div>
                                <p className="text-gray-400">Tracking Number</p>
                                <p className="text-white font-mono">{order.tracking.trackingNumber}</p>
                              </div>
                              <div>
                                <p className="text-gray-400">Est. Delivery</p>
                                <p className="text-white">{order.tracking.estimatedDelivery}</p>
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

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm font-medium">Total Orders</p>
                      <p className="text-3xl font-bold text-white">{analytics.totalOrders}</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-3 w-3 text-green-400 mr-1" />
                        <span className="text-xs text-green-400">+12% this month</span>
                      </div>
                    </div>
                    <FileText className="h-10 w-10 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-300 text-sm font-medium">Total Value</p>
                      <p className="text-3xl font-bold text-white">${(analytics.totalValue / 1000).toFixed(0)}K</p>
                      <div className="flex items-center mt-2">
                        <DollarSign className="h-3 w-3 text-blue-400 mr-1" />
                        <span className="text-xs text-blue-400">Revenue generated</span>
                      </div>
                    </div>
                    <DollarSign className="h-10 w-10 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-300 text-sm font-medium">Avg Order Value</p>
                      <p className="text-3xl font-bold text-white">${(analytics.avgOrderValue / 1000).toFixed(1)}K</p>
                      <div className="flex items-center mt-2">
                        <Calculator className="h-3 w-3 text-purple-400 mr-1" />
                        <span className="text-xs text-purple-400">Per order</span>
                      </div>
                    </div>
                    <Calculator className="h-10 w-10 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-yellow-900/50 to-yellow-800/50 border-yellow-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-yellow-300 text-sm font-medium">Savings Generated</p>
                      <p className="text-3xl font-bold text-white">${(analytics.savingsGenerated / 1000).toFixed(0)}K</p>
                      <div className="flex items-center mt-2">
                        <Percent className="h-3 w-3 text-yellow-400 mr-1" />
                        <span className="text-xs text-yellow-400">Wholesale discounts</span>
                      </div>
                    </div>
                    <Percent className="h-10 w-10 text-yellow-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Top Performing Brands</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {analytics.topBrands.map((brand, index) => (
                    <div key={brand.name} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                          index === 0 ? 'bg-yellow-500' :
                          index === 1 ? 'bg-gray-400' : 'bg-amber-600'
                        }`}>
                          {index + 1}
                        </div>
                        <div>
                          <p className="text-white font-semibold">{brand.name}</p>
                          <p className="text-gray-400 text-sm">{brand.orders} orders</p>
                        </div>
                      </div>
                      <div className="text-green-400 font-bold">
                        ${brand.value.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Category Breakdown</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {analytics.categoryBreakdown.map((category) => (
                    <div key={category.category} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-white">{category.category}</span>
                        <span className="text-gray-400">{category.percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${category.percentage}%` }}
                        />
                      </div>
                      <div className="text-right">
                        <span className="text-green-400 font-semibold text-sm">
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
            <Card className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 border-indigo-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Network className="h-8 w-8 mr-3 text-indigo-400" />
                  Wholesale Brand Directory
                </CardTitle>
                <CardDescription className="text-indigo-200 text-lg">
                  Comprehensive database of verified wholesale partners and suppliers
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-black/30 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-indigo-400 mb-2">{brands.length}</div>
                    <div className="text-indigo-300 text-sm">Verified Brands</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-blue-400 mb-2">67</div>
                    <div className="text-indigo-300 text-sm">Countries</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-purple-400 mb-2">15K+</div>
                    <div className="text-indigo-300 text-sm">Products Available</div>
                  </div>
                </div>

                <div className="space-y-4">
                  {brands.map((brand) => (
                    <Card key={brand.id} className="bg-gray-800/50 border-gray-700 hover:border-indigo-500/50 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-6">
                          <img 
                            src={brand.logo} 
                            alt={brand.name}
                            className="w-20 h-20 rounded-xl object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-white font-bold text-xl">{brand.name}</h3>
                              <Badge className={`${
                                brand.tier === 'ultra-luxury' ? 'bg-purple-500/20 text-purple-400' :
                                brand.tier === 'luxury' ? 'bg-yellow-500/20 text-yellow-400' :
                                brand.tier === 'premium' ? 'bg-blue-500/20 text-blue-400' :
                                'bg-green-500/20 text-green-400'
                              }`}>
                                {brand.tier.charAt(0).toUpperCase() + brand.tier.slice(1)}
                              </Badge>
                              {brand.isLuxury && (
                                <Crown className="h-5 w-5 text-yellow-400" />
                              )}
                            </div>

                            <p className="text-gray-300 mb-4 leading-relaxed">{brand.description}</p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                              <div>
                                <p className="text-gray-400 text-sm">Founded</p>
                                <p className="text-white font-semibold">{brand.foundedYear}</p>
                              </div>
                              <div>
                                <p className="text-gray-400 text-sm">Location</p>
                                <p className="text-white font-semibold">{brand.country}</p>
                              </div>
                              <div>
                                <p className="text-gray-400 text-sm">Products</p>
                                <p className="text-white font-semibold">{brand.activeProducts}</p>
                              </div>
                              <div>
                                <p className="text-gray-400 text-sm">Rating</p>
                                <div className="flex items-center gap-1">
                                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                                  <span className="text-white font-semibold">{brand.rating}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                              {brand.specialties.map((specialty) => (
                                <Badge key={specialty} className="bg-indigo-500/20 text-indigo-400">
                                  {specialty}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4 text-sm text-gray-400">
                                <span>Min Order: {brand.minimumOrder} units</span>
                                <span>•</span>
                                <span>Lead Time: {brand.leadTime}</span>
                                <span>•</span>
                                <span>Trust Score: {brand.trustScore}%</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button size="sm" variant="outline" className="border-gray-600">
                                  <Mail className="h-4 w-4 mr-2" />
                                  Contact
                                </Button>
                                <Button 
                                  size="sm" 
                                  className="bg-indigo-600 hover:bg-indigo-700"
                                  onClick={() => setSelectedBrand(brand)}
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
        </Tabs>
      </div>

      {/* Quote Modal */}
      {showQuoteModal && currentQuote && (
        <Dialog open={showQuoteModal} onOpenChange={setShowQuoteModal}>
          <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <Calculator className="h-6 w-6 text-blue-400" />
                Wholesale Quote
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                Review your wholesale quote details before placing the order
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm">Quote ID</p>
                  <p className="text-white font-semibold">{currentQuote.id}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Valid Until</p>
                  <p className="text-white font-semibold">
                    {new Date(currentQuote.validUntil).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-white font-semibold">Items</h4>
                {currentQuote.items.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                    <div>
                      <p className="text-white font-medium">{item.productName}</p>
                      <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
                    </div>
                    <div className="text-green-400 font-bold">
                      ${item.totalPrice.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="border-gray-700" />

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white">${currentQuote.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Discount</span>
                  <span className="text-green-400">-${currentQuote.discount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Shipping</span>
                  <span className="text-white">
                    {currentQuote.shipping === 0 ? 'FREE' : `$${currentQuote.shipping}`}
                  </span>
                </div>
                <Separator className="border-gray-700" />
                <div className="flex justify-between text-lg">
                  <span className="text-white font-semibold">Total</span>
                  <span className="text-green-400 font-bold">${currentQuote.total.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-white font-semibold">Terms & Conditions</h4>
                <ul className="space-y-1 text-sm text-gray-400">
                  {currentQuote.terms.map((term, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="h-3 w-3 mr-2 text-green-400 flex-shrink-0" />
                      {term}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowQuoteModal(false)}
                  className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800"
                >
                  Close
                </Button>
                <Button
                  className="flex-1 bg-green-600 hover:bg-green-700"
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
    </div>
  );
}