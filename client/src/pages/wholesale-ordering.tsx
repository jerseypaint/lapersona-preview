import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { 
  ShoppingCart, Package, Building, TrendingUp, Search, Filter,
  Eye, Star, DollarSign, Truck, Users, CheckCircle, Clock,
  BarChart3, ArrowUpDown, ArrowUp, ArrowDown, RefreshCw,
  PlusCircle, MinusCircle, Activity, Zap, AlertCircle, Target,
  BookOpen, ArrowRight, Grid, List, ShoppingBag, Palette,
  Layers, Award, Globe, Leaf, Calendar, Info, FileText,
  Calculator, TrendingDown, MessageSquare, Phone, Mail, Video
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';

interface WholesaleOrder {
  id: string;
  brandId: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'production' | 'shipping' | 'delivered' | 'cancelled' | 'draft';
  orderDate: string;
  estimatedDelivery: string;
  shippingAddress: string;
  notes?: string;
}

interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  size?: string;
  color?: string;
}

interface Brand {
  id: string;
  name: string;
  logo: string;
  category: string;
  minimumOrder: number;
  rating: number;
  description: string;
  productCount: number;
  categories: string[];
}

interface TradingUnit {
  id: string;
  productName: string;
  category: string;
  currentPrice: number;
  previousPrice: number;
  change: number;
  changePercentage: number;
  volume: number;
  high24h: number;
  low24h: number;
  marketCap: number;
  availableUnits: number;
  image: string;
  trend: 'up' | 'down' | 'stable';
}

interface TradeOrder {
  id: string;
  type: 'buy' | 'sell';
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  totalValue: number;
  status: 'pending' | 'filled' | 'cancelled';
  timestamp: string;
  userId: string;
  userName: string;
}

const mockBrands: Brand[] = [
  {
    id: '1',
    name: 'Premium Fashion Co.',
    logo: '🏢',
    category: 'Women\'s Apparel',
    minimumOrder: 100,
    rating: 4.8,
    description: 'Leading wholesale supplier of premium women\'s fashion',
    productCount: 145,
    categories: ['Women\'s Apparel', 'Accessories', 'Shoes']
  },
  {
    id: '2',
    name: 'Urban Style House',
    logo: '👔',
    category: 'Men\'s Fashion',
    minimumOrder: 50,
    rating: 4.6,
    description: 'Contemporary urban fashion for the modern man',
    productCount: 89,
    categories: ['Men\'s Fashion', 'Streetwear', 'Accessories']
  }
];

const mockOrders: WholesaleOrder[] = [
  {
    id: '1',
    brandId: '1',
    items: [
      {
        productId: '1',
        productName: 'Summer Dress Collection',
        quantity: 50,
        unitPrice: 45.00,
        size: 'Mixed',
        color: 'Assorted'
      }
    ],
    totalAmount: 2250.00,
    status: 'confirmed',
    orderDate: '2024-01-15',
    estimatedDelivery: '2024-02-15',
    shippingAddress: '123 Business St, City, State 12345'
  }
];

const mockTradingUnits: TradingUnit[] = [
  {
    id: '1',
    productName: 'Premium Denim Collection',
    category: 'Apparel',
    currentPrice: 42.50,
    previousPrice: 38.20,
    change: 4.30,
    changePercentage: 11.26,
    volume: 1247,
    high24h: 44.80,
    low24h: 37.90,
    marketCap: 125000,
    availableUnits: 2940,
    image: '/api/placeholder/60/60',
    trend: 'up'
  },
  {
    id: '2',
    productName: 'Designer Handbags',
    category: 'Accessories',
    currentPrice: 89.75,
    previousPrice: 92.30,
    change: -2.55,
    changePercentage: -2.76,
    volume: 856,
    high24h: 95.60,
    low24h: 87.40,
    marketCap: 245000,
    availableUnits: 1823,
    image: '/api/placeholder/60/60',
    trend: 'down'
  },
  {
    id: '3',
    productName: 'Athletic Footwear',
    category: 'Shoes',
    currentPrice: 67.80,
    previousPrice: 67.45,
    change: 0.35,
    changePercentage: 0.52,
    volume: 2103,
    high24h: 70.20,
    low24h: 65.80,
    marketCap: 189000,
    availableUnits: 3567,
    image: '/api/placeholder/60/60',
    trend: 'stable'
  },
  {
    id: '4',
    productName: 'Luxury Watches',
    category: 'Accessories',
    currentPrice: 234.90,
    previousPrice: 218.75,
    change: 16.15,
    changePercentage: 7.38,
    volume: 432,
    high24h: 239.50,
    low24h: 215.30,
    marketCap: 567000,
    availableUnits: 987,
    image: '/api/placeholder/60/60',
    trend: 'up'
  },
  {
    id: '5',
    productName: 'Sustainable Activewear',
    category: 'Sportswear',
    currentPrice: 34.60,
    previousPrice: 36.80,
    change: -2.20,
    changePercentage: -5.98,
    volume: 1689,
    high24h: 38.90,
    low24h: 33.40,
    marketCap: 98000,
    availableUnits: 4521,
    image: '/api/placeholder/60/60',
    trend: 'down'
  }
];

const mockTradeOrders: TradeOrder[] = [
  {
    id: '1',
    type: 'buy',
    productId: '1',
    productName: 'Premium Denim Collection',
    quantity: 100,
    price: 42.50,
    totalValue: 4250.00,
    status: 'filled',
    timestamp: '2024-01-20 14:30:00',
    userId: 'user1',
    userName: 'Fashion Retailer Co.'
  },
  {
    id: '2',
    type: 'sell',
    productId: '2',
    productName: 'Designer Handbags',
    quantity: 50,
    price: 89.75,
    totalValue: 4487.50,
    status: 'pending',
    timestamp: '2024-01-20 15:45:00',
    userId: 'user2',
    userName: 'Luxury Boutique LLC'
  },
  {
    id: '3',
    type: 'buy',
    productId: '4',
    productName: 'Luxury Watches',
    quantity: 25,
    price: 234.90,
    totalValue: 5872.50,
    status: 'filled',
    timestamp: '2024-01-20 16:15:00',
    userId: 'user3',
    userName: 'Premium Accessories Inc.'
  }
];

export default function WholesaleOrdering() {
  const [selectedTab, setSelectedTab] = useState('browse');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTradingUnit, setSelectedTradingUnit] = useState<TradingUnit | null>(null);
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [tradeQuantity, setTradeQuantity] = useState('');
  const [tradePrice, setTradePrice] = useState('');
  const [showOrderBook, setShowOrderBook] = useState(false);
  
  // View Catalog Modal States
  const [isViewCatalogModalOpen, setIsViewCatalogModalOpen] = useState(false);
  const [catalogStep, setCatalogStep] = useState(1);
  const [selectedCatalogData, setSelectedCatalogData] = useState<any>(null);
  
  // Request Quote Modal States
  const [isRequestQuoteModalOpen, setIsRequestQuoteModalOpen] = useState(false);
  const [quoteStep, setQuoteStep] = useState(1);
  const [selectedQuoteData, setSelectedQuoteData] = useState<any>(null);
  
  // Trading Details Modal States
  const [isTradingDetailsModalOpen, setIsTradingDetailsModalOpen] = useState(false);
  const [tradingStep, setTradingStep] = useState(1);
  const [selectedTradingData, setSelectedTradingData] = useState<any>(null);
  const [tradingSystemData, setTradingSystemData] = useState({
    marketOverview: {
      totalVolume: 2847563,
      activeTraders: 1247,
      avgDailyTrades: 856,
      marketCap: 45673000,
      topCategories: 8,
      priceVolatility: "Moderate",
      tradingHours: "24/7 Global",
      liquidity: "High"
    },
    tradeAnalysis: {
      buyRecommendations: [
        {
          productName: "Premium Denim Jackets",
          category: "Outerwear",
          currentPrice: 78.50,
          targetPrice: 89.25,
          potentialReturn: "13.7%",
          riskLevel: "Low",
          timeframe: "2-3 weeks",
          volume: 45600,
          marketTrend: "Bullish",
          confidence: "92%",
          technicalIndicators: {
            rsi: 45,
            macd: "Bullish crossover",
            movingAverage: "Above 20-day MA",
            supportLevel: 74.50,
            resistanceLevel: 85.00
          },
          fundamentalAnalysis: {
            seasonalDemand: "Peak season approaching",
            supplierReliability: "Excellent",
            qualityScore: 9.2,
            competitorPricing: "Below market average",
            inventoryLevel: "Optimal"
          },
          tradeSetup: {
            entryRange: "77.00 - 79.00",
            stopLoss: 72.50,
            takeProfit: [85.00, 89.25, 94.50],
            positionSize: "Medium",
            riskRewardRatio: "1:2.8"
          }
        },
        {
          productName: "Sustainable T-Shirt Collection",
          category: "Casual Wear", 
          currentPrice: 34.75,
          targetPrice: 42.00,
          potentialReturn: "20.9%",
          riskLevel: "Medium",
          timeframe: "4-6 weeks",
          volume: 89200,
          marketTrend: "Strong Bullish",
          confidence: "87%",
          technicalIndicators: {
            rsi: 38,
            macd: "Golden cross formation",
            movingAverage: "Strong uptrend",
            supportLevel: 32.25,
            resistanceLevel: 38.50
          },
          fundamentalAnalysis: {
            seasonalDemand: "Growing sustainability trend",
            supplierReliability: "Good",
            qualityScore: 8.7,
            competitorPricing: "Competitive advantage",
            inventoryLevel: "Limited supply boost"
          },
          tradeSetup: {
            entryRange: "34.00 - 35.50",
            stopLoss: 31.00,
            takeProfit: [39.00, 42.00, 45.75],
            positionSize: "Large",
            riskRewardRatio: "1:3.2"
          }
        },
        {
          productName: "Designer Accessories Mix",
          category: "Accessories",
          currentPrice: 156.25,
          targetPrice: 178.50,
          potentialReturn: "14.2%",
          riskLevel: "Medium-High",
          timeframe: "3-5 weeks",
          volume: 23400,
          marketTrend: "Bullish",
          confidence: "81%",
          technicalIndicators: {
            rsi: 52,
            macd: "Bullish divergence",
            movingAverage: "Testing resistance",
            supportLevel: 148.00,
            resistanceLevel: 165.00
          },
          fundamentalAnalysis: {
            seasonalDemand: "Holiday season boost",
            supplierReliability: "Very good",
            qualityScore: 9.0,
            competitorPricing: "Premium positioning",
            inventoryLevel: "Controlled scarcity"
          },
          tradeSetup: {
            entryRange: "155.00 - 158.00",
            stopLoss: 145.00,
            takeProfit: [168.00, 178.50, 185.25],
            positionSize: "Small-Medium",
            riskRewardRatio: "1:2.1"
          }
        }
      ],
      marketSentiment: {
        overall: "Bullish",
        buyPressure: "High",
        sellPressure: "Low",
        fearGreedIndex: 72,
        socialSentiment: "Positive",
        newsImpact: "Favorable",
        institutionalFlow: "Buying",
        retailParticipation: "Increasing"
      },
      riskManagement: {
        portfolioAllocation: {
          lowRisk: "40%",
          mediumRisk: "45%",
          highRisk: "15%"
        },
        diversificationScore: 8.5,
        maxDrawdown: "-12%",
        sharpeRatio: 1.87,
        volatilityScore: "Moderate",
        correlationMatrix: "Well diversified"
      }
    },
    executionStrategies: [
      {
        strategy: "Market Order Execution",
        description: "Immediate execution at current market prices",
        advantages: ["Guaranteed fill", "Instant execution", "Simple process"],
        disadvantages: ["Price slippage risk", "No price control"],
        bestFor: "Urgent trades, high liquidity items",
        fees: "0.1% of trade value",
        executionTime: "< 1 second",
        riskLevel: "Low",
        successRate: "99.8%"
      },
      {
        strategy: "Limit Order Strategy",
        description: "Execute only at specified price or better",
        advantages: ["Price control", "Better entry points", "No slippage"],
        disadvantages: ["May not fill", "Timing dependent"],
        bestFor: "Planned entries, volatile markets",
        fees: "0.05% of trade value",
        executionTime: "Variable",
        riskLevel: "Medium",
        successRate: "78.5%"
      },
      {
        strategy: "Dollar Cost Averaging",
        description: "Split large orders across multiple time periods",
        advantages: ["Reduced impact", "Lower average cost", "Risk mitigation"],
        disadvantages: ["Longer execution", "Multiple transactions"],
        bestFor: "Large position building, trending markets",
        fees: "0.08% per transaction",
        executionTime: "Days to weeks",
        riskLevel: "Low",
        successRate: "85.2%"
      },
      {
        strategy: "Algorithmic Execution",
        description: "AI-powered optimal trade execution",
        advantages: ["Best price discovery", "Minimal market impact", "24/7 monitoring"],
        disadvantages: ["Complex setup", "Higher fees"],
        bestFor: "Large volumes, institutional trades",
        fees: "0.15% + performance fee",
        executionTime: "Optimized timing",
        riskLevel: "Low-Medium",
        successRate: "91.7%"
      }
    ],
    tradingTools: {
      advancedCharts: {
        technicalIndicators: 47,
        chartTypes: 12,
        timeframes: "1min to 1year",
        customIndicators: "Available",
        alerts: "Real-time",
        patternRecognition: "AI-powered"
      },
      orderTypes: [
        "Market Order",
        "Limit Order", 
        "Stop Loss",
        "Take Profit",
        "Trailing Stop",
        "OCO Orders",
        "Bracket Orders",
        "Iceberg Orders"
      ],
      riskCalculators: {
        positionSizing: "Kelly Criterion",
        riskReward: "Automated calculation",
        portfolioRisk: "VaR modeling",
        correlationAnalysis: "Real-time updates",
        stressTest: "Scenario analysis"
      }
    },
    performanceTracking: {
      realTimeMetrics: {
        totalPnL: 24750,
        dayPnL: 1240,
        winRate: "74.5%",
        avgWin: 890,
        avgLoss: -320,
        profitFactor: 2.78,
        sharpeRatio: 1.87,
        maxDrawdown: "8.2%",
        totalTrades: 147,
        activeTrades: 12
      },
      monthlyPerformance: [
        { month: "Jan 2025", return: "+12.4%", volume: 156000, trades: 34 },
        { month: "Dec 2024", return: "+8.7%", volume: 142000, trades: 41 },
        { month: "Nov 2024", return: "+15.2%", volume: 189000, trades: 38 },
        { month: "Oct 2024", return: "+6.1%", volume: 134000, trades: 29 },
        { month: "Sep 2024", return: "+18.9%", volume: 201000, trades: 43 },
        { month: "Aug 2024", return: "+4.3%", volume: 98000, trades: 26 }
      ],
      topPerformers: [
        { product: "Athletic Wear", return: "+34.5%", volume: 67000 },
        { product: "Sustainable Fashion", return: "+28.1%", volume: 52000 },
        { product: "Designer Accessories", return: "+21.7%", volume: 89000 }
      ]
    },
    marketAlerts: [
      {
        type: "Price Alert",
        message: "Premium Denim Jackets approaching buy signal",
        priority: "High",
        time: "2 minutes ago",
        action: "Consider entry position",
        priceLevel: 79.25
      },
      {
        type: "Volume Alert", 
        message: "Unusual volume spike in Sustainable T-Shirts",
        priority: "Medium",
        time: "8 minutes ago",
        action: "Monitor for breakout",
        volumeIncrease: "+245%"
      },
      {
        type: "News Alert",
        message: "Fashion Week trends favor current holdings",
        priority: "Medium",
        time: "15 minutes ago",
        action: "Hold positions",
        impact: "Positive"
      },
      {
        type: "Technical Alert",
        message: "Designer Accessories breaking resistance",
        priority: "High",
        time: "22 minutes ago",
        action: "Potential buy opportunity",
        technicalLevel: 165.00
      }
    ]
  });
  const [quoteSystemData, setQuoteSystemData] = useState({
    quoteProcess: {
      totalQuotes: 1847,
      activeRequests: 23,
      averageResponseTime: "4-6 hours",
      successRate: "94.8%",
      volumeDiscount: "15-25%",
      seasonalPromotions: 4,
      customizationOptions: 12,
      approvedSuppliers: 156
    },
    requestCategories: [
      {
        category: "Bulk Order Quotes",
        description: "Large quantity orders for retail distribution",
        averageOrderValue: 15600,
        minimumQuantity: 500,
        discountRange: "20-30%",
        processingTime: "2-4 business days",
        specifications: [
          {
            specification: "Product Selection",
            description: "Choose from comprehensive catalog of 1,247 products",
            options: ["Single product bulk", "Mixed product assortment", "Seasonal collections", "Custom bundles"],
            pricing: "Volume-based tiered pricing",
            leadTime: "7-21 days depending on product mix"
          },
          {
            specification: "Customization Services",
            description: "Brand-specific modifications and personalization",
            options: ["Private labeling", "Custom packaging", "Color modifications", "Size adjustments"],
            pricing: "10-25% additional cost",
            leadTime: "14-35 days for custom orders"
          },
          {
            specification: "Quality Assurance",
            description: "Comprehensive quality control and inspection",
            options: ["Pre-production samples", "In-line quality checks", "Final inspection", "Compliance certification"],
            pricing: "Included in base pricing",
            leadTime: "Built into production timeline"
          },
          {
            specification: "Shipping & Logistics",
            description: "Flexible delivery options worldwide",
            options: ["Standard ground shipping", "Express delivery", "International freight", "White glove service"],
            pricing: "Calculated based on destination",
            leadTime: "5-21 days depending on method"
          }
        ],
        sampleQuotes: [
          {
            id: "BQ001",
            productType: "Premium Blazer Collection",
            quantity: 750,
            unitPrice: 147.50,
            totalValue: 110625,
            customizations: ["Private label", "Custom packaging"],
            leadTime: "28 days",
            volumeDiscount: "22%",
            estimatedSavings: 30600,
            validUntil: "30 days from quote date"
          },
          {
            id: "BQ002", 
            productType: "Casual Streetwear Mix",
            quantity: 1200,
            unitPrice: 52.75,
            totalValue: 63300,
            customizations: ["Color modifications", "Size range expansion"],
            leadTime: "21 days",
            volumeDiscount: "25%",
            estimatedSavings: 21100,
            validUntil: "45 days from quote date"
          },
          {
            id: "BQ003",
            productType: "Sustainable Fashion Line",
            quantity: 500,
            unitPrice: 97.50,
            totalValue: 48750,
            customizations: ["Organic certification", "Custom tags"],
            leadTime: "35 days",
            volumeDiscount: "18%",
            estimatedSavings: 10575,
            validUntil: "60 days from quote date"
          }
        ]
      },
      {
        category: "Sample Orders",
        description: "Product samples for quality evaluation and testing",
        averageOrderValue: 450,
        minimumQuantity: 5,
        discountRange: "Standard pricing",
        processingTime: "24-48 hours",
        specifications: [
          {
            specification: "Sample Selection",
            description: "Choose representative products from any category",
            options: ["Individual samples", "Category samplers", "Bestseller collections", "New arrival previews"],
            pricing: "Wholesale pricing + shipping",
            leadTime: "3-7 days for standard samples"
          },
          {
            specification: "Evaluation Kit",
            description: "Comprehensive product assessment materials",
            options: ["Material swatches", "Size charts", "Care instructions", "Quality certificates"],
            pricing: "Complimentary with sample orders",
            leadTime: "Included with sample shipment"
          },
          {
            specification: "Virtual Consultation",
            description: "Expert guidance and product recommendations",
            options: ["Video product walkthrough", "Style consultation", "Market trend briefing", "Customization options review"],
            pricing: "Free 30-minute session",
            leadTime: "Scheduled within 48 hours"
          },
          {
            specification: "Follow-up Support",
            description: "Post-sample evaluation assistance",
            options: ["Bulk order planning", "Customization quotes", "Production timeline", "Market entry strategy"],
            pricing: "Included in sample service",
            leadTime: "Available immediately after evaluation"
          }
        ],
        sampleQuotes: [
          {
            id: "SQ001",
            productType: "Executive Apparel Sampler",
            quantity: 12,
            unitPrice: 98.50,
            totalValue: 1182,
            customizations: ["Size variety", "Color range"],
            leadTime: "5 days",
            volumeDiscount: "Sample pricing",
            estimatedSavings: 0,
            validUntil: "14 days from quote date"
          },
          {
            id: "SQ002",
            productType: "Sustainable Materials Kit",
            quantity: 8,
            unitPrice: 76.25,
            totalValue: 610,
            customizations: ["Material samples", "Certification docs"],
            leadTime: "7 days",
            volumeDiscount: "Sample pricing",
            estimatedSavings: 0,
            validUntil: "21 days from quote date"
          },
          {
            id: "SQ003",
            productType: "Accessories Collection Preview",
            quantity: 15,
            unitPrice: 45.80,
            totalValue: 687,
            customizations: ["Full color range", "Packaging samples"],
            leadTime: "4 days",
            volumeDiscount: "Sample pricing",
            estimatedSavings: 0,
            validUntil: "30 days from quote date"
          }
        ]
      },
      {
        category: "Custom Manufacturing",
        description: "Made-to-order products with specific requirements",
        averageOrderValue: 28500,
        minimumQuantity: 200,
        discountRange: "10-20%",
        processingTime: "5-7 business days",
        specifications: [
          {
            specification: "Design Development",
            description: "From concept to production-ready specifications",
            options: ["Tech pack creation", "Pattern development", "Prototype production", "Design iterations"],
            pricing: "$500-2000 development fee",
            leadTime: "14-28 days for design phase"
          },
          {
            specification: "Material Sourcing",
            description: "Custom fabric and component procurement",
            options: ["Premium fabrics", "Sustainable materials", "Specialty components", "Exclusive colorways"],
            pricing: "Market rate + 10-15%",
            leadTime: "21-45 days for sourcing"
          },
          {
            specification: "Production Planning",
            description: "Manufacturing timeline and capacity allocation",
            options: ["Rush production", "Standard timeline", "Pre-season delivery", "Flexible scheduling"],
            pricing: "Rush orders +25% premium",
            leadTime: "30-90 days depending on complexity"
          },
          {
            specification: "Quality Control",
            description: "Comprehensive testing and approval process",
            options: ["Pre-production approval", "First article inspection", "Random quality audits", "Final shipment approval"],
            pricing: "Included in production cost",
            leadTime: "Built into production timeline"
          }
        ],
        sampleQuotes: [
          {
            id: "CM001",
            productType: "Custom Branded Outerwear",
            quantity: 300,
            unitPrice: 165.00,
            totalValue: 49500,
            customizations: ["Brand embroidery", "Custom lining", "Specialty zippers"],
            leadTime: "45 days",
            volumeDiscount: "12%",
            estimatedSavings: 7128,
            validUntil: "14 days from quote date"
          },
          {
            id: "CM002",
            productType: "Exclusive Fabric Collection",
            quantity: 500,
            unitPrice: 89.50,
            totalValue: 44750,
            customizations: ["Custom textile", "Unique pattern", "Sustainable materials"],
            leadTime: "60 days",
            volumeDiscount: "15%",
            estimatedSavings: 9712,
            validUntil: "21 days from quote date"
          },
          {
            id: "CM003",
            productType: "Limited Edition Accessories",
            quantity: 200,
            unitPrice: 125.75,
            totalValue: 25150,
            customizations: ["Exclusive design", "Premium materials", "Numbered pieces"],
            leadTime: "35 days",
            volumeDiscount: "10%",
            estimatedSavings: 2794,
            validUntil: "7 days from quote date"
          }
        ]
      }
    ],
    pricingStructure: {
      baseDiscount: "15% off retail pricing",
      volumeTiers: [
        { minQuantity: 100, maxQuantity: 499, discount: "15%", additionalBenefits: ["Standard shipping included"] },
        { minQuantity: 500, maxQuantity: 999, discount: "20%", additionalBenefits: ["Priority processing", "Account manager assigned"] },
        { minQuantity: 1000, maxQuantity: 2499, discount: "25%", additionalBenefits: ["Express shipping included", "Custom packaging options"] },
        { minQuantity: 2500, maxQuantity: 4999, discount: "30%", additionalBenefits: ["Dedicated support line", "Flexible payment terms"] },
        { minQuantity: 5000, maxQuantity: null, discount: "35%+", additionalBenefits: ["VIP treatment", "Custom development services"] }
      ],
      seasonalPromotions: [
        { season: "Spring 2025", discount: "Additional 5%", validProducts: "New arrivals and seasonal items", duration: "March 1 - May 31" },
        { season: "Summer 2025", discount: "Additional 8%", validProducts: "Athletic and casual wear", duration: "June 1 - August 31" },
        { season: "Fall 2025", discount: "Additional 6%", validProducts: "Outerwear and layering pieces", duration: "September 1 - November 30" },
        { season: "Winter 2025", discount: "Additional 10%", validProducts: "Cold weather essentials", duration: "December 1 - February 28" }
      ],
      paymentOptions: [
        { method: "Net 30", description: "30 days from invoice date", eligibility: "Established accounts", interestRate: "0%" },
        { method: "Net 45", description: "45 days from invoice date", eligibility: "VIP partners", interestRate: "0%" },
        { method: "2/10 Net 30", description: "2% discount if paid within 10 days", eligibility: "All accounts", interestRate: "0%" },
        { method: "Credit Terms", description: "Extended payment arrangements", eligibility: "Large volume customers", interestRate: "Prime + 2%" }
      ]
    },
    negotiationSupport: {
      expertNegotiators: [
        {
          name: "Sarah Mitchell",
          title: "Senior Account Director",
          specialization: "Large volume negotiations",
          experience: "12 years",
          languages: ["English", "Spanish", "Portuguese"],
          availability: "Monday-Friday 8AM-6PM EST",
          contactMethod: "Direct phone line and video calls"
        },
        {
          name: "David Chen",
          title: "Custom Manufacturing Specialist", 
          specialization: "Made-to-order and customization",
          experience: "15 years",
          languages: ["English", "Mandarin", "Cantonese"],
          availability: "Monday-Friday 6AM-4PM PST",
          contactMethod: "In-person and virtual meetings"
        },
        {
          name: "Maria Rodriguez",
          title: "International Trade Manager",
          specialization: "Cross-border transactions",
          experience: "10 years",
          languages: ["English", "Spanish", "French"],
          availability: "Monday-Friday 9AM-7PM EST",
          contactMethod: "Multi-language support available"
        }
      ],
      negotiationProcess: [
        "Initial quote request and requirements gathering",
        "Preliminary pricing proposal with volume calculations", 
        "Negotiation session with assigned specialist",
        "Revised quote with customizations and terms",
        "Final approval and contract preparation",
        "Production planning and timeline confirmation"
      ],
      successMetrics: {
        averageSavingsAchieved: "18-27%",
        negotiationSuccessRate: "92%",
        customerSatisfactionScore: "4.8/5.0",
        averageNegotiationTime: "3-5 business days"
      }
    },
    qualityGuarantees: {
      productWarranty: "12 months manufacturing defect coverage",
      qualityStandards: ["ISO 9001:2015", "OEKO-TEX Standard 100", "CPSIA Compliant"],
      inspectionProcess: "Multi-stage quality control with photographic documentation",
      defectHandling: "Full replacement or credit for defective items",
      customerProtection: "Satisfaction guarantee with 30-day return policy"
    }
  });
  const [catalogSystemData, setCatalogSystemData] = useState({
    brandPortfolio: {
      totalProducts: 1247,
      activeCategories: 12,
      seasonalCollections: 4,
      averageRating: 4.7,
      totalReviews: 3856,
      priceRange: { min: 15, max: 850 },
      bestsellers: 89,
      newArrivals: 156
    },
    productCategories: [
      {
        category: "Premium Apparel",
        description: "High-quality clothing lines for upscale retail markets",
        productCount: 342,
        averagePrice: 185,
        marginRange: "45-60%",
        seasonality: "Year-round with seasonal highlights",
        topProducts: [
          {
            id: "PA001",
            name: "Executive Collection Blazer",
            sku: "EC-BLZ-001",
            price: 295,
            wholesalePrice: 147.50,
            minOrder: 25,
            availableStock: 850,
            colors: ["Navy", "Charcoal", "Black", "Camel"],
            sizes: ["XS", "S", "M", "L", "XL", "XXL"],
            materials: ["68% Wool", "30% Polyester", "2% Elastane"],
            description: "Premium business blazer with contemporary fit",
            leadTime: "14-21 days",
            rating: 4.8,
            reviews: 267,
            imageUrl: "/api/placeholder/300/400"
          },
          {
            id: "PA002", 
            name: "Cashmere Blend Sweater",
            sku: "CB-SWT-002",
            price: 225,
            wholesalePrice: 112.50,
            minOrder: 30,
            availableStock: 640,
            colors: ["Cream", "Grey", "Navy", "Burgundy", "Black"],
            sizes: ["XS", "S", "M", "L", "XL"],
            materials: ["40% Cashmere", "35% Wool", "25% Silk"],
            description: "Luxurious lightweight sweater perfect for layering",
            leadTime: "10-14 days", 
            rating: 4.9,
            reviews: 189,
            imageUrl: "/api/placeholder/300/400"
          },
          {
            id: "PA003",
            name: "Tailored Trousers Premium",
            sku: "TT-PRM-003",
            price: 165,
            wholesalePrice: 82.50,
            minOrder: 40,
            availableStock: 920,
            colors: ["Navy", "Charcoal", "Black", "Khaki"],
            sizes: ["28", "30", "32", "34", "36", "38", "40"],
            materials: ["70% Wool", "28% Polyester", "2% Elastane"],
            description: "Classic tailored trousers with modern comfort fit",
            leadTime: "12-18 days",
            rating: 4.7,
            reviews: 345,
            imageUrl: "/api/placeholder/300/400"
          }
        ],
        growthMetrics: {
          quarterlyGrowth: "+23%",
          yearOverYear: "+41%",
          marketDemand: "Very High",
          competitorAnalysis: "Leading edge pricing"
        }
      },
      {
        category: "Casual & Streetwear",
        description: "Contemporary casual wear targeting younger demographics",
        productCount: 289,
        averagePrice: 85,
        marginRange: "35-50%",
        seasonality: "Peak spring/summer demand",
        topProducts: [
          {
            id: "CS001",
            name: "Urban Explorer Hoodie",
            sku: "UE-HD-001",
            price: 95,
            wholesalePrice: 47.50,
            minOrder: 50,
            availableStock: 1240,
            colors: ["Black", "Grey", "Navy", "Olive", "Maroon"],
            sizes: ["S", "M", "L", "XL", "XXL"],
            materials: ["80% Cotton", "20% Polyester"],
            description: "Premium streetwear hoodie with kangaroo pocket",
            leadTime: "7-10 days",
            rating: 4.6,
            reviews: 823,
            imageUrl: "/api/placeholder/300/400"
          },
          {
            id: "CS002",
            name: "Vintage Wash Denim Jacket",
            sku: "VW-DJ-002",
            price: 125,
            wholesalePrice: 62.50,
            minOrder: 35,
            availableStock: 460,
            colors: ["Light Blue", "Dark Blue", "Black", "Grey"],
            sizes: ["XS", "S", "M", "L", "XL", "XXL"],
            materials: ["100% Cotton Denim"],
            description: "Classic denim jacket with authentic vintage wash",
            leadTime: "14-21 days",
            rating: 4.8,
            reviews: 456,
            imageUrl: "/api/placeholder/300/400"
          },
          {
            id: "CS003",
            name: "Performance Athletic Shorts",
            sku: "PA-SH-003",
            price: 55,
            wholesalePrice: 27.50,
            minOrder: 75,
            availableStock: 1580,
            colors: ["Black", "Navy", "Grey", "Red", "Blue"],
            sizes: ["S", "M", "L", "XL", "XXL"],
            materials: ["92% Polyester", "8% Elastane"],
            description: "Moisture-wicking athletic shorts with side pockets",
            leadTime: "5-7 days",
            rating: 4.5,
            reviews: 672,
            imageUrl: "/api/placeholder/300/400"
          }
        ],
        growthMetrics: {
          quarterlyGrowth: "+34%",
          yearOverYear: "+67%",
          marketDemand: "Extremely High",
          competitorAnalysis: "Competitive pricing advantage"
        }
      },
      {
        category: "Accessories & Footwear",
        description: "Complementary accessories and footwear collections",
        productCount: 156,
        averagePrice: 125,
        marginRange: "40-55%",
        seasonality: "Consistent year-round sales",
        topProducts: [
          {
            id: "AF001",
            name: "Leather Business Portfolio",
            sku: "LB-PF-001",
            price: 185,
            wholesalePrice: 92.50,
            minOrder: 20,
            availableStock: 340,
            colors: ["Black", "Brown", "Navy"],
            sizes: ["One Size"],
            materials: ["100% Genuine Leather"],
            description: "Premium leather portfolio for professionals",
            leadTime: "21-28 days",
            rating: 4.9,
            reviews: 156,
            imageUrl: "/api/placeholder/300/400"
          },
          {
            id: "AF002",
            name: "Minimalist Watch Collection",
            sku: "MW-COL-002", 
            price: 235,
            wholesalePrice: 117.50,
            minOrder: 15,
            availableStock: 280,
            colors: ["Silver", "Gold", "Black", "Rose Gold"],
            sizes: ["One Size"],
            materials: ["Stainless Steel", "Sapphire Glass"],
            description: "Contemporary minimalist watch design",
            leadTime: "14-21 days",
            rating: 4.7,
            reviews: 89,
            imageUrl: "/api/placeholder/300/400"
          },
          {
            id: "AF003",
            name: "Designer Sunglasses Set",
            sku: "DS-SET-003",
            price: 165,
            wholesalePrice: 82.50,
            minOrder: 25,
            availableStock: 520,
            colors: ["Black", "Tortoise", "Silver", "Blue"],
            sizes: ["One Size"],
            materials: ["UV400 Polarized Lenses", "Acetate Frame"],
            description: "Premium sunglasses with UV protection",
            leadTime: "7-14 days",
            rating: 4.6,
            reviews: 234,
            imageUrl: "/api/placeholder/300/400"
          }
        ],
        growthMetrics: {
          quarterlyGrowth: "+18%",
          yearOverYear: "+29%", 
          marketDemand: "High",
          competitorAnalysis: "Premium positioning advantage"
        }
      },
      {
        category: "Sustainable Fashion",
        description: "Eco-friendly and ethically manufactured fashion pieces",
        productCount: 198,
        averagePrice: 155,
        marginRange: "38-52%",
        seasonality: "Growing consumer demand year-round",
        topProducts: [
          {
            id: "SF001",
            name: "Organic Cotton T-Shirt Set", 
            sku: "OCT-SET-001",
            price: 75,
            wholesalePrice: 37.50,
            minOrder: 60,
            availableStock: 890,
            colors: ["White", "Black", "Grey", "Natural"],
            sizes: ["XS", "S", "M", "L", "XL", "XXL"],
            materials: ["100% Organic Cotton"],
            description: "Premium organic cotton basics collection",
            leadTime: "10-14 days",
            rating: 4.8,
            reviews: 567,
            imageUrl: "/api/placeholder/300/400"
          },
          {
            id: "SF002",
            name: "Recycled Polyester Jacket",
            sku: "RP-JKT-002",
            price: 195,
            wholesalePrice: 97.50,
            minOrder: 30,
            availableStock: 380,
            colors: ["Forest Green", "Ocean Blue", "Charcoal"],
            sizes: ["S", "M", "L", "XL", "XXL"],
            materials: ["100% Recycled Polyester"],
            description: "Sustainable outdoor jacket from recycled materials",
            leadTime: "21-28 days",
            rating: 4.9,
            reviews: 178,
            imageUrl: "/api/placeholder/300/400"
          },
          {
            id: "SF003",
            name: "Hemp Blend Dress Collection",
            sku: "HB-DR-003",
            price: 145,
            wholesalePrice: 72.50,
            minOrder: 25,
            availableStock: 290,
            colors: ["Natural", "Sage", "Terracotta", "Indigo"],
            sizes: ["XS", "S", "M", "L", "XL"],
            materials: ["55% Hemp", "45% Organic Cotton"],
            description: "Comfortable and sustainable dress designs",
            leadTime: "18-25 days",
            rating: 4.7,
            reviews: 234,
            imageUrl: "/api/placeholder/300/400"
          }
        ],
        growthMetrics: {
          quarterlyGrowth: "+45%",
          yearOverYear: "+78%",
          marketDemand: "Rapidly Growing",
          competitorAnalysis: "First-mover advantage"
        }
      }
    ],
    orderingInformation: {
      minimumOrderValues: {
        newCustomers: 2500,
        establishedClients: 1500,
        vipPartners: 1000
      },
      paymentTerms: {
        newCustomers: "50% deposit, 50% on delivery",
        establishedClients: "Net 30 days",
        vipPartners: "Net 45 days"
      },
      shippingOptions: [
        {
          method: "Standard Ground",
          timeframe: "5-7 business days", 
          cost: "Free on orders $3,000+",
          regions: ["Continental US", "Canada"]
        },
        {
          method: "Express Shipping",
          timeframe: "2-3 business days",
          cost: "$125 flat rate",
          regions: ["Continental US"]
        },
        {
          method: "International",
          timeframe: "10-21 business days",
          cost: "Calculated by weight/destination",
          regions: ["Europe", "Asia", "Australia"]
        }
      ],
      customizationServices: [
        {
          service: "Private Label Manufacturing",
          description: "Custom branding and labeling on existing designs",
          minimumOrder: 500,
          additionalCost: "+15-25%",
          leadTime: "4-6 weeks"
        },
        {
          service: "Custom Color Development",
          description: "Exclusive colorways for your brand",
          minimumOrder: 200,
          additionalCost: "+10-20%",
          leadTime: "3-5 weeks"
        },
        {
          service: "Size Range Expansion", 
          description: "Extended sizing options beyond standard range",
          minimumOrder: 100,
          additionalCost: "+8-15%",
          leadTime: "2-4 weeks"
        }
      ]
    },
    qualityAssurance: {
      certifications: ["OEKO-TEX Standard 100", "GOTS Certified", "Fair Trade", "ISO 9001:2015"],
      qualityMetrics: {
        defectRate: "< 0.5%",
        customerSatisfaction: "96.8%",
        returnRate: "1.2%",
        onTimeDelivery: "94.5%"
      },
      inspectionProcess: [
        "Incoming material inspection",
        "In-process quality checks", 
        "Final product inspection",
        "Pre-shipment audit",
        "Customer feedback integration"
      ]
    },
    marketInsights: {
      trendAnalysis: {
        emergingTrends: [
          "Sustainable materials gaining 45% more interest",
          "Gender-neutral designs up 67% in demand",
          "Technical fabrics expanding into casual wear",
          "Made-to-order reducing inventory risk"
        ],
        seasonalForecasts: [
          {
            season: "Spring 2025",
            keyTrends: ["Vibrant colors", "Lightweight layers", "Sustainable fabrics"],
            expectedDemand: "35% increase vs 2024",
            recommendedCategories: ["Casual wear", "Sustainable fashion"]
          },
          {
            season: "Summer 2025",
            keyTrends: ["Performance materials", "UV protection", "Cooling technology"],
            expectedDemand: "28% increase vs 2024", 
            recommendedCategories: ["Athletic wear", "Casual shorts"]
          }
        ]
      },
      competitorAnalysis: {
        pricePositioning: "15-20% below premium competitors",
        qualityRating: "Above industry average",
        deliveryAdvantage: "Faster lead times than 78% of competitors",
        uniqueSellingPoints: [
          "Comprehensive customization services",
          "Sustainable material focus",
          "Flexible minimum order quantities",
          "Industry-leading quality standards"
        ]
      }
    },
    supportServices: {
      accountManagement: {
        dedicatedManager: "Available for orders $5,000+",
        responseTime: "< 4 hours during business hours",
        supportChannels: ["Phone", "Email", "Live Chat", "Video calls"]
      },
      marketingSupport: {
        productPhotography: "Professional photos for all catalog items",
        marketingAssets: "High-res images, product descriptions, technical specs",
        brandingGuidelines: "Comprehensive brand usage documentation",
        salesTraining: "Product knowledge sessions for retail staff"
      },
      analyticsReporting: {
        salesPerformance: "Monthly detailed sales reports",
        inventoryTracking: "Real-time stock level monitoring",
        trendAnalysis: "Quarterly market trend reports",
        customReports: "Tailored analytics based on business needs"
      }
    }
  });

  const { toast } = useToast();

  const handlePlaceOrder = (brandId: string) => {
    toast({
      title: "Order Initiated",
      description: "Your wholesale order request has been sent to the supplier.",
    });
  };

  const handleExecuteTrade = () => {
    if (!selectedTradingUnit || !tradeQuantity || !tradePrice) {
      toast({
        title: "Error",
        description: "Please fill in all trade details.",
        variant: "destructive",
      });
      return;
    }

    const quantity = parseInt(tradeQuantity);
    const price = parseFloat(tradePrice);
    const totalValue = quantity * price;

    toast({
      title: "Trade Executed",
      description: `${tradeType.toUpperCase()} order for ${quantity} units of ${selectedTradingUnit.productName} at $${price.toFixed(2)} per unit (Total: $${totalValue.toFixed(2)})`,
    });

    // Reset form
    setTradeQuantity('');
    setTradePrice('');
    setSelectedTradingUnit(null);
  };

  const handleQuickTrade = (unit: TradingUnit, type: 'buy' | 'sell') => {
    setSelectedTradingUnit(unit);
    setTradeType(type);
    setTradePrice(unit.currentPrice.toString());
    setShowOrderBook(true);
  };

  const handleViewCatalog = (catalogData: any) => {
    setSelectedCatalogData(catalogData);
    setIsViewCatalogModalOpen(true);
    setCatalogStep(1);
  };

  const handleRequestQuote = (quoteData: any) => {
    setSelectedQuoteData(quoteData);
    setIsRequestQuoteModalOpen(true);
    setQuoteStep(1);
  };

  const handleTradingDetails = (tradingData: any) => {
    setSelectedTradingData(tradingData);
    setIsTradingDetailsModalOpen(true);
    setTradingStep(1);
  };

  const filteredBrands = mockBrands.filter(brand => {
    const matchesSearch = brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         brand.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || brand.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black mb-4">Wholesale Ordering Platform</h1>
          <p className="text-gray-600 text-lg">Connect with verified wholesale suppliers and manage bulk orders</p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="browse">Browse Suppliers</TabsTrigger>
            <TabsTrigger value="orders">My Orders</TabsTrigger>
            <TabsTrigger value="trading">Unit Trading</TabsTrigger>
            <TabsTrigger value="negotiations">Negotiations</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="browse">
            {/* Search and Filter */}
            <div className="mb-6 flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search suppliers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Women's Apparel">Women's Apparel</SelectItem>
                  <SelectItem value="Men's Fashion">Men's Fashion</SelectItem>
                  <SelectItem value="Accessories">Accessories</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Supplier Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBrands.map((brand) => (
                <Card key={brand.id} className="border border-gray-200 hover:border-gray-400 transition-colors">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{brand.logo}</div>
                        <div>
                          <CardTitle className="text-lg text-black">{brand.name}</CardTitle>
                          <Badge variant="secondary" className="text-xs mt-1">{brand.category}</Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm text-gray-600">{brand.rating}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600 text-sm">{brand.description}</p>
                    
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Min. Order:</span>
                      <span className="font-semibold">{brand.minimumOrder} units</span>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => handleViewCatalog({
                        brandId: brand.id,
                        brandName: brand.name,
                        productCount: brand.productCount,
                        categories: brand.categories
                      })}>
                        <Eye className="h-4 w-4 mr-1" />
                        View Catalog
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1 bg-black text-white"
                        onClick={() => handleRequestQuote({
                          brandId: brand.id,
                          brandName: brand.name,
                          category: brand.category,
                          minimumOrder: brand.minimumOrder,
                          rating: brand.rating
                        })}
                      >
                        <ShoppingCart className="h-4 w-4 mr-1" />
                        Request Quote
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="orders">
            <div className="space-y-6">
              {mockOrders.map((order) => (
                <Card key={order.id} className="border border-gray-200">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg text-black">Order #{order.id}</CardTitle>
                        <p className="text-gray-600 text-sm">Placed on {order.orderDate}</p>
                      </div>
                      <Badge 
                        className={
                          order.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                          order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }
                      >
                        {order.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Total Amount:</span>
                        <p className="font-semibold text-green-600">${order.totalAmount.toFixed(2)}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Estimated Delivery:</span>
                        <p className="font-semibold">{order.estimatedDelivery}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Items:</span>
                        <p className="font-semibold">{order.items.length} products</p>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-2">Order Items:</h4>
                      {order.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-center py-2 border-b last:border-b-0">
                          <div>
                            <p className="font-medium">{item.productName}</p>
                            <p className="text-sm text-gray-600">
                              Qty: {item.quantity} | Size: {item.size} | Color: {item.color}
                            </p>
                          </div>
                          <p className="font-semibold">${(item.quantity * item.unitPrice).toFixed(2)}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="trading">
            <div className="space-y-6">
              {/* Trading Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-black mb-2">Unit Trading Platform</h2>
                  <p className="text-gray-600">Trade wholesale units in real-time with other retailers and wholesalers</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.location.reload()}
                    className="border-black text-black"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh Markets
                  </Button>
                  <Badge className="bg-green-100 text-green-800 border border-green-500">
                    <Activity className="h-3 w-3 mr-1" />
                    Markets Open
                  </Badge>
                </div>
              </div>

              {/* Market Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Volume (24h)', value: '$1.2M', change: '+12.4%', icon: BarChart3, positive: true },
                  { label: 'Active Traders', value: '2,847', change: '+8.2%', icon: Users, positive: true },
                  { label: 'Total Market Cap', value: '$45.8M', change: '+3.1%', icon: TrendingUp, positive: true },
                  { label: 'Avg. Trade Size', value: '$3,240', change: '-2.4%', icon: Target, positive: false }
                ].map((stat, index) => (
                  <Card key={index} className="bg-white border border-black">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <stat.icon className="h-5 w-5 text-black" />
                        <span className={`text-sm font-bold ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                          {stat.change}
                        </span>
                      </div>
                      <div className="text-2xl font-bold text-black">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Trading Interface */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Market List */}
                <div className="lg:col-span-2">
                  <Card className="bg-white border border-black">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-black">Trading Markets</CardTitle>
                        <div className="flex items-center gap-2">
                          <Select defaultValue="volume">
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="volume">Volume</SelectItem>
                              <SelectItem value="price">Price</SelectItem>
                              <SelectItem value="change">Change %</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {mockTradingUnits.map((unit) => (
                          <div key={unit.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-gray-400 transition-colors">
                            <div className="flex items-center gap-4">
                              <img 
                                src={unit.image} 
                                alt={unit.productName}
                                className="w-12 h-12 rounded-lg object-cover border border-black"
                              />
                              <div>
                                <h3 className="font-semibold text-black">{unit.productName}</h3>
                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                  <Badge variant="outline" className="border-black text-black">
                                    {unit.category}
                                  </Badge>
                                  <span>Vol: {unit.volume.toLocaleString()}</span>
                                  <span>{unit.availableUnits.toLocaleString()} units available</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-4">
                              <div className="text-right">
                                <div className="text-xl font-bold text-black">${unit.currentPrice.toFixed(2)}</div>
                                <div className={`flex items-center gap-1 text-sm ${
                                  unit.changePercentage > 0 ? 'text-green-600' : 
                                  unit.changePercentage < 0 ? 'text-red-600' : 'text-gray-600'
                                }`}>
                                  {unit.changePercentage > 0 ? (
                                    <ArrowUp className="h-3 w-3" />
                                  ) : unit.changePercentage < 0 ? (
                                    <ArrowDown className="h-3 w-3" />
                                  ) : (
                                    <ArrowUpDown className="h-3 w-3" />
                                  )}
                                  {Math.abs(unit.changePercentage).toFixed(2)}%
                                </div>
                              </div>
                              
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  className="bg-black text-white hover:bg-gray-800"
                                  onClick={() => handleTradingDetails({
                                    unit: unit,
                                    tradeType: 'buy',
                                    currentPrice: unit.currentPrice,
                                    availableUnits: unit.availableUnits,
                                    volume: unit.volume,
                                    changePercentage: unit.changePercentage
                                  })}
                                >
                                  <PlusCircle className="h-3 w-3 mr-1" />
                                  Buy
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="border-red-600 text-red-600 hover:bg-red-50"
                                  onClick={() => handleQuickTrade(unit, 'sell')}
                                >
                                  <MinusCircle className="h-3 w-3 mr-1" />
                                  Sell
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Trading Panel */}
                <div className="space-y-4">
                  {/* Order Form */}
                  <Card className="bg-white border border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Zap className="h-5 w-5" />
                        Place Trade Order
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {selectedTradingUnit && (
                        <div className="p-3 bg-gray-50 rounded-lg border">
                          <div className="flex items-center gap-2 mb-2">
                            <img 
                              src={selectedTradingUnit.image} 
                              alt={selectedTradingUnit.productName}
                              className="w-8 h-8 rounded object-cover"
                            />
                            <div>
                              <div className="font-semibold text-sm text-black">{selectedTradingUnit.productName}</div>
                              <div className="text-xs text-gray-600">${selectedTradingUnit.currentPrice.toFixed(2)} per unit</div>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant={tradeType === 'buy' ? 'default' : 'outline'}
                          className={tradeType === 'buy' ? 'bg-black text-white hover:bg-gray-800' : 'border-black text-black hover:bg-gray-100'}
                          onClick={() => setTradeType('buy')}
                        >
                          Buy
                        </Button>
                        <Button
                          variant={tradeType === 'sell' ? 'default' : 'outline'}
                          className={tradeType === 'sell' ? 'bg-black text-white hover:bg-gray-800' : 'border-black text-black hover:bg-gray-100'}
                          onClick={() => setTradeType('sell')}
                        >
                          Sell
                        </Button>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-black">Quantity</label>
                        <Input
                          type="number"
                          placeholder="Enter quantity"
                          value={tradeQuantity}
                          onChange={(e) => setTradeQuantity(e.target.value)}
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-black">Price per Unit ($)</label>
                        <Input
                          type="number"
                          step="0.01"
                          placeholder="Enter price"
                          value={tradePrice}
                          onChange={(e) => setTradePrice(e.target.value)}
                          className="mt-1"
                        />
                      </div>

                      {tradeQuantity && tradePrice && (
                        <div className="p-3 bg-gray-50 rounded-lg border">
                          <div className="text-sm text-gray-600">Total Value</div>
                          <div className="text-xl font-bold text-black">
                            ${(parseInt(tradeQuantity || '0') * parseFloat(tradePrice || '0')).toFixed(2)}
                          </div>
                        </div>
                      )}

                      <Button
                        className="w-full bg-black text-white hover:bg-gray-800"
                        onClick={handleExecuteTrade}
                        disabled={!selectedTradingUnit || !tradeQuantity || !tradePrice}
                      >
                        Execute {tradeType.toUpperCase()} Order
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Recent Trades */}
                  <Card className="bg-white border border-black">
                    <CardHeader>
                      <CardTitle className="text-black">Recent Trades</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {mockTradeOrders.slice(0, 5).map((order) => (
                          <div key={order.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-200">
                            <div className="flex items-center gap-3">
                              <Badge className={`${
                                order.type === 'buy' ? 'bg-green-100 text-green-800 border border-green-500' :
                                'bg-red-100 text-red-800 border border-red-500'
                              }`}>
                                {order.type.toUpperCase()}
                              </Badge>
                              <div>
                                <div className="font-medium text-sm text-black">{order.productName}</div>
                                <div className="text-xs text-gray-600">
                                  {order.quantity} units @ ${order.price.toFixed(2)}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-semibold text-sm text-black">${order.totalValue.toLocaleString()}</div>
                              <Badge className={`text-xs ${
                                order.status === 'filled' ? 'bg-green-100 text-green-800 border border-green-500' :
                                order.status === 'pending' ? 'bg-yellow-100 text-yellow-800 border border-yellow-500' :
                                'bg-red-100 text-red-800 border border-red-500'
                              }`}>
                                {order.status}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="negotiations">
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Active Negotiations</CardTitle>
                <CardDescription>Manage your ongoing price negotiations and contract discussions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No active negotiations. Start by requesting quotes from suppliers!</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Order Analytics</CardTitle>
                <CardDescription>Track your wholesale ordering performance and trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Complete more orders to see analytics and insights!</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Comprehensive View Catalog Modal */}
      <Dialog open={isViewCatalogModalOpen} onOpenChange={() => setIsViewCatalogModalOpen(false)}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <BookOpen className="h-6 w-6" />
              Wholesale Product Catalog
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  catalogStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <span className={`text-sm ${catalogStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Catalog Overview
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${catalogStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  catalogStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <span className={`text-sm ${catalogStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Product Categories
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${catalogStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  catalogStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  3
                </div>
                <span className={`text-sm ${catalogStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Ordering & Services
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${catalogStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  catalogStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  4
                </div>
                <span className={`text-sm ${catalogStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Quality & Support
                </span>
              </div>
            </div>

            {/* Current Brand Banner */}
            <div className="rounded-lg p-4 border-l-4 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-black text-lg">
                    {selectedCatalogData?.brandName} Wholesale Catalog
                  </h4>
                  <p className="text-sm text-gray-600">
                    {catalogSystemData.brandPortfolio.totalProducts} products • {catalogSystemData.brandPortfolio.activeCategories} categories • {catalogSystemData.brandPortfolio.seasonalCollections} seasonal collections
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-blue-100 text-blue-800">
                    <Award className="h-3 w-3 mr-1" />
                    {catalogSystemData.brandPortfolio.averageRating}★ Rating
                  </Badge>
                  <Badge className="bg-purple-100 text-purple-800">
                    <ShoppingBag className="h-3 w-3 mr-1" />
                    {catalogSystemData.brandPortfolio.bestsellers} Bestsellers
                  </Badge>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Price Range</span>
                  <span className="font-medium text-purple-600">
                    ${catalogSystemData.brandPortfolio.priceRange.min} - ${catalogSystemData.brandPortfolio.priceRange.max}
                  </span>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-600">New Arrivals: <span className="font-medium text-green-600">{catalogSystemData.brandPortfolio.newArrivals}</span></span>
                  <span className="text-gray-600">Total Reviews: <span className="font-medium text-blue-600">{catalogSystemData.brandPortfolio.totalReviews}</span></span>
                </div>
              </div>
            </div>

            {/* Step 1: Catalog Overview */}
            {catalogStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Comprehensive Catalog Overview</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4">📊 Portfolio Statistics</h4>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-black">{catalogSystemData.brandPortfolio.totalProducts}</div>
                          <div className="text-sm text-gray-600">Total Products</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">{catalogSystemData.brandPortfolio.activeCategories}</div>
                          <div className="text-sm text-gray-600">Active Categories</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">{catalogSystemData.brandPortfolio.bestsellers}</div>
                          <div className="text-sm text-gray-600">Bestsellers</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-purple-600">{catalogSystemData.brandPortfolio.newArrivals}</div>
                          <div className="text-sm text-gray-600">New Arrivals</div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Average Rating:</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="font-medium text-black">{catalogSystemData.brandPortfolio.averageRating}</span>
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Total Reviews:</span>
                          <span className="font-medium text-blue-600">{catalogSystemData.brandPortfolio.totalReviews}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Seasonal Collections:</span>
                          <span className="font-medium text-green-600">{catalogSystemData.brandPortfolio.seasonalCollections}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <h5 className="font-medium text-yellow-800 mb-3">💰 Pricing Structure</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-yellow-700">Price Range:</span>
                          <span className="font-medium text-black">
                            ${catalogSystemData.brandPortfolio.priceRange.min} - ${catalogSystemData.brandPortfolio.priceRange.max}
                          </span>
                        </div>
                        <div className="text-sm text-yellow-700">
                          • Wholesale pricing: 45-55% off retail
                        </div>
                        <div className="text-sm text-yellow-700">
                          • Volume discounts available for large orders
                        </div>
                        <div className="text-sm text-yellow-700">
                          • Seasonal promotions up to 25% additional savings
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h5 className="font-medium text-green-800 mb-3">🎯 Key Benefits</h5>
                      <div className="space-y-2 text-sm text-green-700">
                        <div>• Comprehensive product range across all categories</div>
                        <div>• Competitive wholesale pricing with volume discounts</div>
                        <div>• High-quality materials and craftsmanship standards</div>
                        <div>• Flexible minimum order quantities</div>
                        <div>• Fast turnaround times and reliable delivery</div>
                        <div>• Full customization services available</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-black">Quick Category Preview</h4>
                    
                    <div className="space-y-3">
                      {catalogSystemData.productCategories.slice(0, 4).map((category, index) => (
                        <div key={index} className="p-3 bg-white border border-gray-200 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <h5 className="font-medium text-black">{category.category}</h5>
                            <Badge className="bg-gray-100 text-gray-700 text-xs">
                              {category.productCount} products
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{category.description}</p>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Avg Price: <span className="font-medium text-black">${category.averagePrice}</span></span>
                            <span className="text-gray-600">Margin: <span className="font-medium text-green-600">{category.marginRange}</span></span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h5 className="font-medium text-blue-800 mb-3">🚀 Market Performance</h5>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-lg font-bold text-blue-700">+34%</div>
                          <div className="text-xs text-blue-600">Quarterly Growth</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-blue-700">+56%</div>
                          <div className="text-xs text-blue-600">YoY Revenue</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-blue-700">96.8%</div>
                          <div className="text-xs text-blue-600">Satisfaction Rate</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-blue-700">94.5%</div>
                          <div className="text-xs text-blue-600">On-Time Delivery</div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <h5 className="font-medium text-purple-800 mb-3">🎨 Design Innovation</h5>
                      <div className="space-y-2 text-sm text-purple-700">
                        <div>• AI-powered trend prediction and design development</div>
                        <div>• Sustainable materials research and implementation</div>
                        <div>• Custom colorway and pattern development services</div>
                        <div>• Collaborative design process with retail partners</div>
                        <div>• Seasonal trend reporting and market insights</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Product Categories */}
            {catalogStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Detailed Product Categories</h3>
                
                <div className="space-y-6">
                  {catalogSystemData.productCategories.map((category, categoryIndex) => (
                    <div key={categoryIndex} className="p-6 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-black text-xl">{category.category}</h4>
                          <p className="text-gray-600 text-sm">{category.description}</p>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-blue-100 text-blue-800 mb-1">
                            {category.productCount} Products
                          </Badge>
                          <div className="text-sm text-gray-600">Avg: ${category.averagePrice}</div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-4 gap-4 mb-6">
                        <div className="text-center">
                          <div className="text-lg font-bold text-black">{category.marginRange}</div>
                          <div className="text-xs text-gray-600">Margin Range</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-green-600">{category.growthMetrics.quarterlyGrowth}</div>
                          <div className="text-xs text-gray-600">Quarterly Growth</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-blue-600">{category.growthMetrics.yearOverYear}</div>
                          <div className="text-xs text-gray-600">Year over Year</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-bold text-purple-600">{category.growthMetrics.marketDemand}</div>
                          <div className="text-xs text-gray-600">Market Demand</div>
                        </div>
                      </div>

                      {/* Top Products */}
                      <h5 className="font-semibold text-black mb-3">Featured Products</h5>
                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        {category.topProducts.map((product, productIndex) => (
                          <div key={productIndex} className="p-4 bg-gray-50 rounded-lg border">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h6 className="font-medium text-black text-sm">{product.name}</h6>
                                <p className="text-xs text-gray-600 mb-1">SKU: {product.sku}</p>
                                <div className="flex items-center gap-1 mb-2">
                                  <Star className="h-3 w-3 text-yellow-500 fill-current" />
                                  <span className="text-xs text-gray-600">{product.rating} ({product.reviews} reviews)</span>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm font-bold text-black">${product.price}</div>
                                <div className="text-xs text-green-600">W: ${product.wholesalePrice}</div>
                              </div>
                            </div>

                            <p className="text-xs text-gray-700 mb-3">{product.description}</p>

                            <div className="space-y-2 text-xs">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Min Order:</span>
                                <span className="font-medium text-black">{product.minOrder} units</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Stock:</span>
                                <span className="font-medium text-green-600">{product.availableStock}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Lead Time:</span>
                                <span className="font-medium text-blue-600">{product.leadTime}</span>
                              </div>
                            </div>

                            <div className="mt-3">
                              <div className="text-xs text-gray-600 mb-1">Available Colors:</div>
                              <div className="flex flex-wrap gap-1">
                                {product.colors.slice(0, 3).map((color, colorIndex) => (
                                  <span key={colorIndex} className="px-2 py-1 bg-white text-gray-700 text-xs rounded border">
                                    {color}
                                  </span>
                                ))}
                                {product.colors.length > 3 && (
                                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                                    +{product.colors.length - 3}
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="mt-3">
                              <div className="text-xs text-gray-600 mb-1">Materials:</div>
                              <div className="text-xs text-gray-700">
                                {product.materials.join(', ')}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <div className="text-sm text-gray-600">
                          <span className="font-medium text-black">Seasonality:</span> {category.seasonality}
                        </div>
                        <Button size="sm" className="bg-black text-white">
                          <Grid className="h-4 w-4 mr-2" />
                          View All {category.productCount} Products
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Ordering & Services */}
            {catalogStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Ordering Information & Services</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <DollarSign className="h-5 w-5 mr-2" />
                        Minimum Order Requirements
                      </h4>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded border">
                          <div>
                            <div className="font-medium text-black">New Customers</div>
                            <div className="text-sm text-gray-600">First-time wholesale buyers</div>
                          </div>
                          <div className="text-lg font-bold text-blue-600">
                            ${catalogSystemData.orderingInformation.minimumOrderValues.newCustomers.toLocaleString()}
                          </div>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded border">
                          <div>
                            <div className="font-medium text-black">Established Clients</div>
                            <div className="text-sm text-gray-600">Existing wholesale partners</div>
                          </div>
                          <div className="text-lg font-bold text-green-600">
                            ${catalogSystemData.orderingInformation.minimumOrderValues.establishedClients.toLocaleString()}
                          </div>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded border">
                          <div>
                            <div className="font-medium text-black">VIP Partners</div>
                            <div className="text-sm text-gray-600">Premium wholesale accounts</div>
                          </div>
                          <div className="text-lg font-bold text-purple-600">
                            ${catalogSystemData.orderingInformation.minimumOrderValues.vipPartners.toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h5 className="font-medium text-blue-800 mb-3 flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        Payment Terms
                      </h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-blue-700">New Customers:</span>
                          <span className="font-medium text-black">{catalogSystemData.orderingInformation.paymentTerms.newCustomers}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-blue-700">Established Clients:</span>
                          <span className="font-medium text-black">{catalogSystemData.orderingInformation.paymentTerms.establishedClients}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-blue-700">VIP Partners:</span>
                          <span className="font-medium text-black">{catalogSystemData.orderingInformation.paymentTerms.vipPartners}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h5 className="font-medium text-green-800 mb-3 flex items-center">
                        <Truck className="h-4 w-4 mr-2" />
                        Shipping Options
                      </h5>
                      <div className="space-y-3">
                        {catalogSystemData.orderingInformation.shippingOptions.map((option, index) => (
                          <div key={index} className="p-3 bg-white rounded border">
                            <div className="flex justify-between items-start mb-2">
                              <h6 className="font-medium text-black text-sm">{option.method}</h6>
                              <Badge className="bg-green-100 text-green-800 text-xs">{option.timeframe}</Badge>
                            </div>
                            <div className="text-xs text-green-700 mb-1">Cost: {option.cost}</div>
                            <div className="text-xs text-gray-600">Regions: {option.regions.join(', ')}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <Palette className="h-5 w-5 mr-2" />
                        Customization Services
                      </h4>
                      
                      <div className="space-y-4">
                        {catalogSystemData.orderingInformation.customizationServices.map((service, index) => (
                          <div key={index} className="p-4 bg-gray-50 rounded-lg border">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <h5 className="font-medium text-black text-sm">{service.service}</h5>
                                <p className="text-xs text-gray-600">{service.description}</p>
                              </div>
                              <Badge className="bg-purple-100 text-purple-800 text-xs">
                                {service.leadTime}
                              </Badge>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-3 text-xs">
                              <div>
                                <span className="text-gray-600">Min Order:</span>
                                <div className="font-medium text-black">{service.minimumOrder} units</div>
                              </div>
                              <div>
                                <span className="text-gray-600">Additional Cost:</span>
                                <div className="font-medium text-green-600">{service.additionalCost}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <h5 className="font-medium text-purple-800 mb-3 flex items-center">
                        <Layers className="h-4 w-4 mr-2" />
                        Service Highlights
                      </h5>
                      <div className="space-y-2 text-sm text-purple-700">
                        <div>• Private label manufacturing available</div>
                        <div>• Custom color development services</div>
                        <div>• Extended size range options</div>
                        <div>• Flexible production scheduling</div>
                        <div>• Quality assurance guarantees</div>
                        <div>• Dedicated account management</div>
                      </div>
                    </div>

                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <h5 className="font-medium text-yellow-800 mb-3">📋 Order Process</h5>
                      <div className="space-y-2 text-sm text-yellow-700">
                        <div>1. Product selection and quantity confirmation</div>
                        <div>2. Customization requirements specification</div>
                        <div>3. Quote generation and approval</div>
                        <div>4. Payment processing and order confirmation</div>
                        <div>5. Production scheduling and tracking</div>
                        <div>6. Quality inspection and shipment</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Quality & Support */}
            {catalogStep === 4 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Quality Assurance & Support Services</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <Award className="h-5 w-5 mr-2" />
                        Quality Standards
                      </h4>
                      
                      <div className="space-y-4">
                        <div>
                          <h5 className="font-medium text-black mb-2">Certifications</h5>
                          <div className="flex flex-wrap gap-2">
                            {catalogSystemData.qualityAssurance.certifications.map((cert, index) => (
                              <Badge key={index} className="bg-green-100 text-green-800 border border-green-500">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                {cert}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-black mb-3">Quality Metrics</h5>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-3 bg-green-50 rounded border border-green-200">
                              <div className="text-lg font-bold text-green-600">{catalogSystemData.qualityAssurance.qualityMetrics.defectRate}</div>
                              <div className="text-xs text-green-700">Defect Rate</div>
                            </div>
                            <div className="text-center p-3 bg-blue-50 rounded border border-blue-200">
                              <div className="text-lg font-bold text-blue-600">{catalogSystemData.qualityAssurance.qualityMetrics.customerSatisfaction}</div>
                              <div className="text-xs text-blue-700">Customer Satisfaction</div>
                            </div>
                            <div className="text-center p-3 bg-yellow-50 rounded border border-yellow-200">
                              <div className="text-lg font-bold text-yellow-600">{catalogSystemData.qualityAssurance.qualityMetrics.returnRate}</div>
                              <div className="text-xs text-yellow-700">Return Rate</div>
                            </div>
                            <div className="text-center p-3 bg-purple-50 rounded border border-purple-200">
                              <div className="text-lg font-bold text-purple-600">{catalogSystemData.qualityAssurance.qualityMetrics.onTimeDelivery}</div>
                              <div className="text-xs text-purple-700">On-Time Delivery</div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-black mb-2">Inspection Process</h5>
                          <div className="space-y-2">
                            {catalogSystemData.qualityAssurance.inspectionProcess.map((step, index) => (
                              <div key={index} className="flex items-center gap-2 text-sm">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                <span className="text-gray-700">{step}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h5 className="font-medium text-blue-800 mb-3 flex items-center">
                        <Users className="h-4 w-4 mr-2" />
                        Account Management
                      </h5>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-blue-700">Dedicated Manager:</span>
                          <span className="font-medium text-black">{catalogSystemData.supportServices.accountManagement.dedicatedManager}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-blue-700">Response Time:</span>
                          <span className="font-medium text-green-600">{catalogSystemData.supportServices.accountManagement.responseTime}</span>
                        </div>
                        <div>
                          <span className="text-blue-700">Support Channels:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {catalogSystemData.supportServices.accountManagement.supportChannels.map((channel, index) => (
                              <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                                {channel}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <Globe className="h-5 w-5 mr-2" />
                        Market Insights
                      </h4>
                      
                      <div className="space-y-4">
                        <div>
                          <h5 className="font-medium text-black mb-2">Emerging Trends</h5>
                          <div className="space-y-2">
                            {catalogSystemData.marketInsights.trendAnalysis.emergingTrends.map((trend, index) => (
                              <div key={index} className="flex items-start gap-2 text-sm">
                                <TrendingUp className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700">{trend}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-black mb-3">Seasonal Forecasts</h5>
                          <div className="space-y-3">
                            {catalogSystemData.marketInsights.trendAnalysis.seasonalForecasts.map((forecast, index) => (
                              <div key={index} className="p-3 bg-gray-50 rounded border">
                                <div className="flex justify-between items-center mb-2">
                                  <h6 className="font-medium text-black text-sm">{forecast.season}</h6>
                                  <Badge className="bg-green-100 text-green-800 text-xs">{forecast.expectedDemand}</Badge>
                                </div>
                                <div className="text-xs text-gray-600 mb-2">
                                  Key Trends: {forecast.keyTrends.join(', ')}
                                </div>
                                <div className="text-xs text-blue-600">
                                  Recommended: {forecast.recommendedCategories.join(', ')}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h5 className="font-medium text-green-800 mb-3 flex items-center">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Analytics & Reporting
                      </h5>
                      <div className="space-y-2 text-sm text-green-700">
                        <div>• Monthly detailed sales performance reports</div>
                        <div>• Real-time inventory tracking and alerts</div>
                        <div>• Quarterly market trend analysis</div>
                        <div>• Custom analytics based on business needs</div>
                        <div>• Performance benchmarking against industry standards</div>
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <h5 className="font-medium text-purple-800 mb-3 flex items-center">
                        <Info className="h-4 w-4 mr-2" />
                        Marketing Support
                      </h5>
                      <div className="space-y-2 text-sm text-purple-700">
                        <div>• Professional product photography included</div>
                        <div>• High-resolution marketing assets provided</div>
                        <div>• Comprehensive branding guidelines</div>
                        <div>• Sales training for retail staff</div>
                        <div>• Co-marketing campaign opportunities</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Competitive Advantage Summary */}
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h4 className="font-semibold text-black mb-4">🏆 Competitive Advantages</h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-black mb-3">Why Choose Our Catalog</h5>
                      <div className="space-y-2 text-sm">
                        {catalogSystemData.marketInsights.competitorAnalysis.uniqueSellingPoints.map((point, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-black mb-3">Market Position</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Price Positioning:</span>
                          <span className="font-medium text-green-600">{catalogSystemData.marketInsights.competitorAnalysis.pricePositioning}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Quality Rating:</span>
                          <span className="font-medium text-blue-600">{catalogSystemData.marketInsights.competitorAnalysis.qualityRating}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Delivery Advantage:</span>
                          <span className="font-medium text-purple-600">{catalogSystemData.marketInsights.competitorAnalysis.deliveryAdvantage}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {catalogStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setCatalogStep(catalogStep - 1)}
                    className="border-gray-300"
                  >
                    <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {catalogStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to start ordering?</div>
                    <div className="text-xl font-bold text-black">{catalogSystemData.brandPortfolio.totalProducts} products available</div>
                  </div>
                )}
                
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    if (catalogStep < 4) {
                      setCatalogStep(catalogStep + 1);
                    } else {
                      // Start ordering process
                      toast({
                        title: "Catalog Access Granted!",
                        description: `Full access to ${selectedCatalogData?.brandName} wholesale catalog with ${catalogSystemData.brandPortfolio.totalProducts} products.`,
                      });
                      setIsViewCatalogModalOpen(false);
                      setCatalogStep(1);
                    }
                  }}
                >
                  {catalogStep === 4 ? (
                    <>
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Start Wholesale Order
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

      {/* Comprehensive Request Quote Modal */}
      <Dialog open={isRequestQuoteModalOpen} onOpenChange={() => setIsRequestQuoteModalOpen(false)}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <FileText className="h-6 w-6" />
              Wholesale Quote Request System
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  quoteStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <span className={`text-sm ${quoteStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Quote Categories
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${quoteStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  quoteStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <span className={`text-sm ${quoteStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Pricing & Terms
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${quoteStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  quoteStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  3
                </div>
                <span className={`text-sm ${quoteStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Negotiation Support
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${quoteStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  quoteStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  4
                </div>
                <span className={`text-sm ${quoteStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Quality & Guarantees
                </span>
              </div>
            </div>

            {/* Current Quote Banner */}
            <div className="rounded-lg p-4 border-l-4 bg-gradient-to-r from-green-50 to-blue-50 border-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-black text-lg">
                    {selectedQuoteData?.brandName} Quote Request
                  </h4>
                  <p className="text-sm text-gray-600">
                    {quoteSystemData.quoteProcess.totalQuotes} total quotes • {quoteSystemData.quoteProcess.activeRequests} active requests • {quoteSystemData.quoteProcess.successRate} success rate
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-800">
                    <Clock className="h-3 w-3 mr-1" />
                    {quoteSystemData.quoteProcess.averageResponseTime}
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-800">
                    <Calculator className="h-3 w-3 mr-1" />
                    {quoteSystemData.quoteProcess.volumeDiscount} Volume Discount
                  </Badge>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Approved Suppliers</span>
                  <span className="font-medium text-green-600">{quoteSystemData.quoteProcess.approvedSuppliers}</span>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-600">Customization Options: <span className="font-medium text-blue-600">{quoteSystemData.quoteProcess.customizationOptions}</span></span>
                  <span className="text-gray-600">Seasonal Promotions: <span className="font-medium text-purple-600">{quoteSystemData.quoteProcess.seasonalPromotions}</span></span>
                </div>
              </div>
            </div>

            {/* Step 1: Quote Categories */}
            {quoteStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Quote Request Categories</h3>
                
                <div className="space-y-6">
                  {quoteSystemData.requestCategories.map((category, categoryIndex) => (
                    <div key={categoryIndex} className="p-6 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-black text-xl">{category.category}</h4>
                          <p className="text-gray-600 text-sm">{category.description}</p>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-blue-100 text-blue-800 mb-1">
                            ${category.averageOrderValue.toLocaleString()} Avg
                          </Badge>
                          <div className="text-sm text-gray-600">Min: {category.minimumQuantity} units</div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-4 gap-4 mb-6">
                        <div className="text-center">
                          <div className="text-lg font-bold text-black">{category.discountRange}</div>
                          <div className="text-xs text-gray-600">Discount Range</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-green-600">{category.processingTime}</div>
                          <div className="text-xs text-gray-600">Processing Time</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-blue-600">{category.specifications.length}</div>
                          <div className="text-xs text-gray-600">Specifications</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-purple-600">{category.sampleQuotes.length}</div>
                          <div className="text-xs text-gray-600">Sample Quotes</div>
                        </div>
                      </div>

                      {/* Specifications */}
                      <h5 className="font-semibold text-black mb-3">Detailed Specifications</h5>
                      <div className="grid md:grid-cols-2 gap-4 mb-6">
                        {category.specifications.map((spec, specIndex) => (
                          <div key={specIndex} className="p-4 bg-gray-50 rounded-lg border">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h6 className="font-medium text-black text-sm">{spec.specification}</h6>
                                <p className="text-xs text-gray-600">{spec.description}</p>
                              </div>
                              <Badge className="bg-purple-100 text-purple-800 text-xs">
                                {spec.leadTime}
                              </Badge>
                            </div>

                            <div className="space-y-2 text-xs">
                              <div>
                                <span className="text-gray-600">Options:</span>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {spec.options.slice(0, 2).map((option, optionIndex) => (
                                    <span key={optionIndex} className="px-2 py-1 bg-blue-100 text-blue-700 rounded">
                                      {option}
                                    </span>
                                  ))}
                                  {spec.options.length > 2 && (
                                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded">
                                      +{spec.options.length - 2} more
                                    </span>
                                  )}
                                </div>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Pricing:</span>
                                <span className="font-medium text-green-600">{spec.pricing}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Sample Quotes */}
                      <h5 className="font-semibold text-black mb-3">Sample Quotes</h5>
                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        {category.sampleQuotes.map((quote, quoteIndex) => (
                          <div key={quoteIndex} className="p-4 bg-white rounded-lg border">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h6 className="font-medium text-black text-sm">{quote.productType}</h6>
                                <p className="text-xs text-gray-600 mb-1">ID: {quote.id}</p>
                                <div className="text-xs text-blue-600">Valid: {quote.validUntil}</div>
                              </div>
                              <Badge className={`text-xs ${
                                quote.volumeDiscount !== "Sample pricing" ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'
                              }`}>
                                {quote.volumeDiscount}
                              </Badge>
                            </div>

                            <div className="space-y-2 text-xs">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Quantity:</span>
                                <span className="font-medium text-black">{quote.quantity} units</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Unit Price:</span>
                                <span className="font-medium text-black">${quote.unitPrice}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Total Value:</span>
                                <span className="font-medium text-green-600">${quote.totalValue.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Lead Time:</span>
                                <span className="font-medium text-blue-600">{quote.leadTime}</span>
                              </div>
                              {quote.estimatedSavings > 0 && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Savings:</span>
                                  <span className="font-medium text-green-600">${quote.estimatedSavings.toLocaleString()}</span>
                                </div>
                              )}
                            </div>

                            <div className="mt-3">
                              <div className="text-xs text-gray-600 mb-1">Customizations:</div>
                              <div className="flex flex-wrap gap-1">
                                {quote.customizations.map((custom, customIndex) => (
                                  <span key={customIndex} className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded">
                                    {custom}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <div className="text-sm text-gray-600">
                          <span className="font-medium text-black">Category:</span> {category.category}
                        </div>
                        <Button size="sm" className="bg-black text-white">
                          <FileText className="h-4 w-4 mr-2" />
                          Request {category.category} Quote
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Pricing & Terms */}
            {quoteStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Pricing Structure & Terms</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <TrendingDown className="h-5 w-5 mr-2" />
                        Volume Discount Tiers
                      </h4>
                      
                      <div className="space-y-3">
                        {quoteSystemData.pricingStructure.volumeTiers.map((tier, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded-lg border">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <div className="font-medium text-black text-sm">
                                  {tier.minQuantity.toLocaleString()} - {tier.maxQuantity?.toLocaleString() || "∞"} units
                                </div>
                                <div className="text-xs text-gray-600">Volume Range</div>
                              </div>
                              <Badge className={`${
                                index >= 3 ? 'bg-purple-100 text-purple-800' :
                                index >= 2 ? 'bg-blue-100 text-blue-800' :
                                index >= 1 ? 'bg-green-100 text-green-800' :
                                'bg-yellow-100 text-yellow-800'
                              }`}>
                                {tier.discount} Off
                              </Badge>
                            </div>
                            
                            <div className="text-xs text-gray-600 mb-2">Additional Benefits:</div>
                            <div className="flex flex-wrap gap-1">
                              {tier.additionalBenefits.map((benefit, benefitIndex) => (
                                <span key={benefitIndex} className="px-2 py-1 bg-white text-gray-700 text-xs rounded border">
                                  {benefit}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="text-sm font-medium text-blue-800">Base Discount</div>
                        <div className="text-lg font-bold text-blue-700">{quoteSystemData.pricingStructure.baseDiscount}</div>
                        <div className="text-xs text-blue-600">Applied to all wholesale orders</div>
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h5 className="font-medium text-green-800 mb-3 flex items-center">
                        <Leaf className="h-4 w-4 mr-2" />
                        Seasonal Promotions
                      </h5>
                      <div className="space-y-3">
                        {quoteSystemData.pricingStructure.seasonalPromotions.map((promo, index) => (
                          <div key={index} className="p-3 bg-white rounded border">
                            <div className="flex justify-between items-start mb-2">
                              <h6 className="font-medium text-black text-sm">{promo.season}</h6>
                              <Badge className="bg-green-100 text-green-800 text-xs">{promo.discount}</Badge>
                            </div>
                            <div className="text-xs text-gray-600 mb-1">{promo.validProducts}</div>
                            <div className="text-xs text-green-700">{promo.duration}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <Calendar className="h-5 w-5 mr-2" />
                        Payment Options
                      </h4>
                      
                      <div className="space-y-3">
                        {quoteSystemData.pricingStructure.paymentOptions.map((option, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded-lg border">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h5 className="font-medium text-black text-sm">{option.method}</h5>
                                <p className="text-xs text-gray-600">{option.description}</p>
                              </div>
                              <Badge className="bg-blue-100 text-blue-800 text-xs">
                                {option.interestRate}
                              </Badge>
                            </div>
                            <div className="text-xs text-gray-700">
                              Eligibility: {option.eligibility}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <h5 className="font-medium text-purple-800 mb-3 flex items-center">
                        <Calculator className="h-4 w-4 mr-2" />
                        Pricing Calculator Example
                      </h5>
                      <div className="space-y-3 text-sm">
                        <div className="p-3 bg-white rounded border">
                          <div className="font-medium text-black mb-2">Sample Order: 1,000 units</div>
                          <div className="space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Retail Price:</span>
                              <span className="text-black">$100.00 each</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Base Wholesale (15% off):</span>
                              <span className="text-black">$85.00 each</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Volume Discount (25% off):</span>
                              <span className="text-green-600">$75.00 each</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Seasonal Promo (5% additional):</span>
                              <span className="text-green-600">$71.25 each</span>
                            </div>
                            <div className="border-t pt-2 mt-2">
                              <div className="flex justify-between font-medium">
                                <span className="text-black">Total Order Value:</span>
                                <span className="text-green-600">$71,250</span>
                              </div>
                              <div className="flex justify-between text-purple-600">
                                <span>Total Savings:</span>
                                <span>$28,750</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <h5 className="font-medium text-yellow-800 mb-3">💡 Pricing Tips</h5>
                      <div className="space-y-2 text-sm text-yellow-700">
                        <div>• Volume discounts increase significantly at 1,000+ units</div>
                        <div>• Seasonal promotions can be combined with volume discounts</div>
                        <div>• Early payment discounts (2/10 Net 30) provide additional savings</div>
                        <div>• Custom manufacturing may qualify for special pricing</div>
                        <div>• Multi-season orders receive priority pricing consideration</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Negotiation Support */}
            {quoteStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Expert Negotiation Support</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <Users className="h-5 w-5 mr-2" />
                        Expert Negotiation Team
                      </h4>
                      
                      <div className="space-y-4">
                        {quoteSystemData.negotiationSupport.expertNegotiators.map((expert, index) => (
                          <div key={index} className="p-4 bg-gray-50 rounded-lg border">
                            <div className="flex items-start gap-3 mb-3">
                              <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold text-sm">
                                {expert.name.split(' ').map(n => n[0]).join('')}
                              </div>
                              <div className="flex-1">
                                <h5 className="font-medium text-black">{expert.name}</h5>
                                <p className="text-gray-600 text-sm">{expert.title}</p>
                                <div className="text-xs text-blue-600 mt-1">{expert.experience} experience</div>
                              </div>
                            </div>

                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Specialization:</span>
                                <span className="font-medium text-black text-xs">{expert.specialization}</span>
                              </div>
                              <div>
                                <span className="text-gray-600 text-xs">Languages:</span>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {expert.languages.map((lang, langIndex) => (
                                    <span key={langIndex} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                                      {lang}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Availability:</span>
                                <span className="font-medium text-green-600 text-xs">{expert.availability}</span>
                              </div>
                            </div>

                            <div className="mt-3 flex gap-2">
                              <Button size="sm" className="bg-black text-white flex-1">
                                <Phone className="h-3 w-3 mr-1" />
                                Call
                              </Button>
                              <Button size="sm" variant="outline" className="border-black text-black flex-1">
                                <Video className="h-3 w-3 mr-1" />
                                Video
                              </Button>
                              <Button size="sm" variant="outline" className="border-gray-300 flex-1">
                                <Mail className="h-3 w-3 mr-1" />
                                Email
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h5 className="font-medium text-blue-800 mb-3">🎯 Success Metrics</h5>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-lg font-bold text-blue-700">{quoteSystemData.negotiationSupport.successMetrics.averageSavingsAchieved}</div>
                          <div className="text-xs text-blue-600">Avg Savings</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-blue-700">{quoteSystemData.negotiationSupport.successMetrics.negotiationSuccessRate}</div>
                          <div className="text-xs text-blue-600">Success Rate</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-blue-700">{quoteSystemData.negotiationSupport.successMetrics.customerSatisfactionScore}</div>
                          <div className="text-xs text-blue-600">Satisfaction</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-blue-700">{quoteSystemData.negotiationSupport.successMetrics.averageNegotiationTime}</div>
                          <div className="text-xs text-blue-600">Avg Time</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <MessageSquare className="h-5 w-5 mr-2" />
                        Negotiation Process
                      </h4>
                      
                      <div className="space-y-3">
                        {quoteSystemData.negotiationSupport.negotiationProcess.map((step, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-medium flex-shrink-0 mt-1">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm text-gray-700">{step}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h5 className="font-medium text-green-800 mb-3">✨ Negotiation Benefits</h5>
                      <div className="space-y-2 text-sm text-green-700">
                        <div>• Expert advocacy for your specific requirements</div>
                        <div>• Access to exclusive pricing not available online</div>
                        <div>• Flexible payment terms negotiation</div>
                        <div>• Custom delivery and logistics arrangements</div>
                        <div>• Multi-language support for international deals</div>
                        <div>• Long-term partnership development opportunities</div>
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <h5 className="font-medium text-purple-800 mb-3">📞 Contact Preferences</h5>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-white rounded border">
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-gray-600" />
                            <span className="text-sm text-black">Phone Call</span>
                          </div>
                          <span className="text-xs text-gray-600">Immediate response</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white rounded border">
                          <div className="flex items-center gap-2">
                            <Video className="h-4 w-4 text-gray-600" />
                            <span className="text-sm text-black">Video Meeting</span>
                          </div>
                          <span className="text-xs text-gray-600">Screen sharing available</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white rounded border">
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-gray-600" />
                            <span className="text-sm text-black">Email Exchange</span>
                          </div>
                          <span className="text-xs text-gray-600">Detailed documentation</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white rounded border">
                          <div className="flex items-center gap-2">
                            <MessageSquare className="h-4 w-4 text-gray-600" />
                            <span className="text-sm text-black">Live Chat</span>
                          </div>
                          <span className="text-xs text-gray-600">Real-time support</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Quality & Guarantees */}
            {quoteStep === 4 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Quality Assurance & Guarantees</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <Award className="h-5 w-5 mr-2" />
                        Quality Guarantees
                      </h4>
                      
                      <div className="space-y-4">
                        <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                          <h5 className="font-medium text-green-800 mb-2">Product Warranty</h5>
                          <p className="text-sm text-green-700">{quoteSystemData.qualityGuarantees.productWarranty}</p>
                        </div>

                        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <h5 className="font-medium text-blue-800 mb-2">Quality Standards</h5>
                          <div className="flex flex-wrap gap-2">
                            {quoteSystemData.qualityGuarantees.qualityStandards.map((standard, index) => (
                              <Badge key={index} className="bg-blue-100 text-blue-800 border border-blue-300">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                {standard}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                          <h5 className="font-medium text-yellow-800 mb-2">Inspection Process</h5>
                          <p className="text-sm text-yellow-700">{quoteSystemData.qualityGuarantees.inspectionProcess}</p>
                        </div>

                        <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                          <h5 className="font-medium text-purple-800 mb-2">Defect Handling</h5>
                          <p className="text-sm text-purple-700">{quoteSystemData.qualityGuarantees.defectHandling}</p>
                        </div>

                        <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                          <h5 className="font-medium text-red-800 mb-2">Customer Protection</h5>
                          <p className="text-sm text-red-700">{quoteSystemData.qualityGuarantees.customerProtection}</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <h5 className="font-medium text-black mb-3">🔍 Quality Control Process</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div>• Pre-production material verification and approval</div>
                        <div>• In-line quality checks during manufacturing</div>
                        <div>• Random sampling and testing protocols</div>
                        <div>• Final inspection before shipment</div>
                        <div>• Photographic documentation of all processes</div>
                        <div>• Third-party compliance certification when required</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4">Quote Request Summary</h4>
                      
                      <div className="space-y-4">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <div className="text-gray-600">Supplier:</div>
                              <div className="font-medium text-black">{selectedQuoteData?.brandName}</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Category:</div>
                              <div className="font-medium text-black">{selectedQuoteData?.category}</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Min. Order:</div>
                              <div className="font-medium text-black">{selectedQuoteData?.minimumOrder} units</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Supplier Rating:</div>
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 text-yellow-500 fill-current" />
                                <span className="font-medium text-black">{selectedQuoteData?.rating}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="text-blue-800 font-medium mb-2">Expected Outcomes</div>
                          <div className="space-y-1 text-sm text-blue-700">
                            <div>• Comprehensive quote within {quoteSystemData.quoteProcess.averageResponseTime}</div>
                            <div>• Volume discounts of {quoteSystemData.quoteProcess.volumeDiscount}</div>
                            <div>• Quality assurance with {quoteSystemData.quoteProcess.successRate} success rate</div>
                            <div>• Expert negotiation support included</div>
                            <div>• Flexible payment terms available</div>
                          </div>
                        </div>

                        <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                          <div className="text-green-800 font-medium mb-2">Next Steps</div>
                          <div className="space-y-1 text-sm text-green-700">
                            <div>1. Submit detailed quote request with specifications</div>
                            <div>2. Receive preliminary quote within 24-48 hours</div>
                            <div>3. Schedule negotiation session if needed</div>
                            <div>4. Finalize terms and begin production planning</div>
                            <div>5. Quality assurance and delivery coordination</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <h5 className="font-medium text-yellow-800 mb-3">⚡ Quick Quote Options</h5>
                      <div className="space-y-2">
                        <Button size="sm" className="w-full bg-black text-white">
                          <FileText className="h-4 w-4 mr-2" />
                          Request Detailed Quote
                        </Button>
                        <Button size="sm" variant="outline" className="w-full border-blue-600 text-blue-600">
                          <Calculator className="h-4 w-4 mr-2" />
                          Get Pricing Estimate
                        </Button>
                        <Button size="sm" variant="outline" className="w-full border-green-600 text-green-600">
                          <ShoppingBag className="h-4 w-4 mr-2" />
                          Sample Order First
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {quoteStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setQuoteStep(quoteStep - 1)}
                    className="border-gray-300"
                  >
                    <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {quoteStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to get your quote?</div>
                    <div className="text-xl font-bold text-black">{quoteSystemData.quoteProcess.averageResponseTime} average response</div>
                  </div>
                )}
                
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    if (quoteStep < 4) {
                      setQuoteStep(quoteStep + 1);
                    } else {
                      // Submit quote request
                      toast({
                        title: "Quote Request Submitted!",
                        description: `Your wholesale quote request for ${selectedQuoteData?.brandName} has been submitted. Expect a response within ${quoteSystemData.quoteProcess.averageResponseTime}.`,
                      });
                      setIsRequestQuoteModalOpen(false);
                      setQuoteStep(1);
                    }
                  }}
                >
                  {quoteStep === 4 ? (
                    <>
                      <FileText className="h-4 w-4 mr-2" />
                      Submit Quote Request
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

      {/* Comprehensive Trading Details Modal */}
      <Dialog open={isTradingDetailsModalOpen} onOpenChange={() => setIsTradingDetailsModalOpen(false)}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Activity className="h-6 w-6" />
              Advanced Trading Analysis System
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  tradingStep >= 1 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <span className={`text-sm ${tradingStep >= 1 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Market Analysis
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${tradingStep >= 2 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  tradingStep >= 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <span className={`text-sm ${tradingStep >= 2 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Execution Strategies
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${tradingStep >= 3 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  tradingStep >= 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  3
                </div>
                <span className={`text-sm ${tradingStep >= 3 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Trading Tools
                </span>
              </div>
              <div className={`flex-1 h-0.5 ${tradingStep >= 4 ? 'bg-black' : 'bg-gray-200'}`}></div>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  tradingStep >= 4 ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  4
                </div>
                <span className={`text-sm ${tradingStep >= 4 ? 'text-black font-medium' : 'text-gray-500'}`}>
                  Performance & Alerts
                </span>
              </div>
            </div>

            {/* Current Trade Banner */}
            <div className="rounded-lg p-4 border-l-4 bg-gradient-to-r from-green-50 to-blue-50 border-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-black text-lg">
                    {selectedTradingData?.tradeType.toUpperCase()} - {selectedTradingData?.unit?.productName}
                  </h4>
                  <p className="text-sm text-gray-600">
                    ${tradingSystemData.marketOverview.totalVolume.toLocaleString()} volume • {tradingSystemData.marketOverview.activeTraders} traders • {tradingSystemData.marketOverview.avgDailyTrades} avg daily trades
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-800">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    ${selectedTradingData?.currentPrice?.toFixed(2)}
                  </Badge>
                  <Badge className={`${
                    selectedTradingData?.changePercentage > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    <Activity className="h-3 w-3 mr-1" />
                    {selectedTradingData?.changePercentage > 0 ? '+' : ''}{selectedTradingData?.changePercentage?.toFixed(2)}%
                  </Badge>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Available Units</span>
                  <span className="font-medium text-green-600">{selectedTradingData?.availableUnits?.toLocaleString()}</span>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-600">Market Cap: <span className="font-medium text-blue-600">${tradingSystemData.marketOverview.marketCap.toLocaleString()}</span></span>
                  <span className="text-gray-600">Liquidity: <span className="font-medium text-purple-600">{tradingSystemData.marketOverview.liquidity}</span></span>
                </div>
              </div>
            </div>

            {/* Step 1: Market Analysis */}
            {tradingStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Comprehensive Market Analysis</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <TrendingUp className="h-5 w-5 mr-2" />
                        Buy Recommendations
                      </h4>
                      
                      <div className="space-y-4">
                        {tradingSystemData.tradeAnalysis.buyRecommendations.map((rec, index) => (
                          <div key={index} className="p-4 bg-gray-50 rounded-lg border">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h5 className="font-medium text-black">{rec.productName}</h5>
                                <p className="text-gray-600 text-sm">{rec.category}</p>
                              </div>
                              <div className="text-right">
                                <Badge className={`${
                                  rec.riskLevel === 'Low' ? 'bg-green-100 text-green-800' :
                                  rec.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-red-100 text-red-800'
                                }`}>
                                  {rec.riskLevel} Risk
                                </Badge>
                                <div className="text-xs text-gray-600 mt-1">{rec.confidence} Confidence</div>
                              </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                              <div>
                                <div className="text-gray-600">Current Price</div>
                                <div className="font-bold text-black">${rec.currentPrice}</div>
                              </div>
                              <div>
                                <div className="text-gray-600">Target Price</div>
                                <div className="font-bold text-green-600">${rec.targetPrice}</div>
                              </div>
                              <div>
                                <div className="text-gray-600">Return</div>
                                <div className="font-bold text-blue-600">{rec.potentialReturn}</div>
                              </div>
                            </div>

                            <div className="space-y-3 text-xs">
                              <div>
                                <span className="text-gray-600 font-medium">Technical Analysis:</span>
                                <div className="mt-1 grid grid-cols-2 gap-2">
                                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">RSI: {rec.technicalIndicators.rsi}</span>
                                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded">{rec.technicalIndicators.macd}</span>
                                </div>
                                <div className="mt-1 text-gray-700">{rec.technicalIndicators.movingAverage}</div>
                              </div>
                              
                              <div>
                                <span className="text-gray-600 font-medium">Trade Setup:</span>
                                <div className="mt-1 flex flex-wrap gap-1">
                                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded">Entry: {rec.tradeSetup.entryRange}</span>
                                  <span className="px-2 py-1 bg-red-100 text-red-700 rounded">Stop: ${rec.tradeSetup.stopLoss}</span>
                                  <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded">R:R {rec.tradeSetup.riskRewardRatio}</span>
                                </div>
                              </div>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="text-xs text-gray-600">
                                <span className="font-medium text-black">Timeframe:</span> {rec.timeframe}
                              </div>
                              <div className="text-xs text-gray-600">
                                <span className="font-medium text-black">Volume:</span> {rec.volume.toLocaleString()}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h5 className="font-medium text-blue-800 mb-3">📊 Market Sentiment Analysis</h5>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-blue-700 font-medium">Overall Sentiment:</div>
                          <div className="text-lg font-bold text-blue-600">{tradingSystemData.tradeAnalysis.marketSentiment.overall}</div>
                        </div>
                        <div>
                          <div className="text-blue-700 font-medium">Fear & Greed Index:</div>
                          <div className="text-lg font-bold text-blue-600">{tradingSystemData.tradeAnalysis.marketSentiment.fearGreedIndex}</div>
                        </div>
                        <div>
                          <div className="text-blue-700 font-medium">Buy Pressure:</div>
                          <div className="font-medium text-green-600">{tradingSystemData.tradeAnalysis.marketSentiment.buyPressure}</div>
                        </div>
                        <div>
                          <div className="text-blue-700 font-medium">Institutional Flow:</div>
                          <div className="font-medium text-purple-600">{tradingSystemData.tradeAnalysis.marketSentiment.institutionalFlow}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4">🎯 Risk Management</h4>
                      
                      <div className="space-y-4">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <h6 className="font-medium text-black mb-2">Portfolio Allocation</h6>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Low Risk:</span>
                              <span className="font-medium text-green-600">{tradingSystemData.tradeAnalysis.riskManagement.portfolioAllocation.lowRisk}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Medium Risk:</span>
                              <span className="font-medium text-yellow-600">{tradingSystemData.tradeAnalysis.riskManagement.portfolioAllocation.mediumRisk}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">High Risk:</span>
                              <span className="font-medium text-red-600">{tradingSystemData.tradeAnalysis.riskManagement.portfolioAllocation.highRisk}</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="text-center">
                            <div className="text-lg font-bold text-black">{tradingSystemData.tradeAnalysis.riskManagement.diversificationScore}/10</div>
                            <div className="text-xs text-gray-600">Diversification</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-black">{tradingSystemData.tradeAnalysis.riskManagement.sharpeRatio}</div>
                            <div className="text-xs text-gray-600">Sharpe Ratio</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-red-600">{tradingSystemData.tradeAnalysis.riskManagement.maxDrawdown}</div>
                            <div className="text-xs text-gray-600">Max Drawdown</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-purple-600">{tradingSystemData.tradeAnalysis.riskManagement.volatilityScore}</div>
                            <div className="text-xs text-gray-600">Volatility</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h5 className="font-medium text-green-800 mb-3">💡 Market Overview</h5>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-green-700 font-medium">Trading Hours:</div>
                          <div className="text-black">{tradingSystemData.marketOverview.tradingHours}</div>
                        </div>
                        <div>
                          <div className="text-green-700 font-medium">Top Categories:</div>
                          <div className="text-black">{tradingSystemData.marketOverview.topCategories}</div>
                        </div>
                        <div>
                          <div className="text-green-700 font-medium">Price Volatility:</div>
                          <div className="text-black">{tradingSystemData.marketOverview.priceVolatility}</div>
                        </div>
                        <div>
                          <div className="text-green-700 font-medium">Active Traders:</div>
                          <div className="text-black">{tradingSystemData.marketOverview.activeTraders.toLocaleString()}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Execution Strategies */}
            {tradingStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Advanced Execution Strategies</h3>
                
                <div className="space-y-4">
                  {tradingSystemData.executionStrategies.map((strategy, index) => (
                    <div key={index} className="p-6 bg-white border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-black text-xl">{strategy.strategy}</h4>
                          <p className="text-gray-600 text-sm">{strategy.description}</p>
                        </div>
                        <div className="text-right">
                          <Badge className={`${
                            strategy.riskLevel === 'Low' ? 'bg-green-100 text-green-800' :
                            strategy.riskLevel.includes('Medium') ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          } mb-1`}>
                            {strategy.riskLevel} Risk
                          </Badge>
                          <div className="text-sm text-gray-600">Success: {strategy.successRate}</div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-4 gap-4 mb-6">
                        <div className="text-center">
                          <div className="text-lg font-bold text-black">{strategy.fees}</div>
                          <div className="text-xs text-gray-600">Trading Fees</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-blue-600">{strategy.executionTime}</div>
                          <div className="text-xs text-gray-600">Execution Time</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-green-600">{strategy.successRate}</div>
                          <div className="text-xs text-gray-600">Success Rate</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-purple-600">{strategy.riskLevel}</div>
                          <div className="text-xs text-gray-600">Risk Level</div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-black mb-3">✅ Advantages</h5>
                          <div className="space-y-2">
                            {strategy.advantages.map((advantage, advIndex) => (
                              <div key={advIndex} className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{advantage}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-black mb-3">⚠️ Considerations</h5>
                          <div className="space-y-2">
                            {strategy.disadvantages.map((disadvantage, disIndex) => (
                              <div key={disIndex} className="flex items-center gap-2">
                                <AlertCircle className="h-4 w-4 text-yellow-600 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{disadvantage}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="text-blue-800 font-medium mb-1">Best For:</div>
                        <div className="text-blue-700 text-sm">{strategy.bestFor}</div>
                      </div>

                      <div className="mt-4 flex justify-end">
                        <Button size="sm" className="bg-black text-white">
                          <Zap className="h-4 w-4 mr-2" />
                          Use This Strategy
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Trading Tools */}
            {tradingStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Professional Trading Tools</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <BarChart3 className="h-5 w-5 mr-2" />
                        Advanced Charts
                      </h4>
                      
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <div className="text-gray-600">Technical Indicators:</div>
                            <div className="font-bold text-black">{tradingSystemData.tradingTools.advancedCharts.technicalIndicators}</div>
                          </div>
                          <div>
                            <div className="text-gray-600">Chart Types:</div>
                            <div className="font-bold text-black">{tradingSystemData.tradingTools.advancedCharts.chartTypes}</div>
                          </div>
                          <div>
                            <div className="text-gray-600">Timeframes:</div>
                            <div className="font-bold text-black">{tradingSystemData.tradingTools.advancedCharts.timeframes}</div>
                          </div>
                          <div>
                            <div className="text-gray-600">Pattern Recognition:</div>
                            <div className="font-bold text-black">{tradingSystemData.tradingTools.advancedCharts.patternRecognition}</div>
                          </div>
                        </div>

                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm font-medium text-black mb-2">Features Available:</div>
                          <div className="flex flex-wrap gap-2 text-xs">
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">Custom Indicators: {tradingSystemData.tradingTools.advancedCharts.customIndicators}</span>
                            <span className="px-2 py-1 bg-green-100 text-green-700 rounded">Alerts: {tradingSystemData.tradingTools.advancedCharts.alerts}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h5 className="font-medium text-blue-800 mb-3">📋 Order Types</h5>
                      <div className="grid grid-cols-2 gap-2">
                        {tradingSystemData.tradingTools.orderTypes.map((orderType, index) => (
                          <div key={index} className="p-2 bg-white rounded border text-sm">
                            <div className="font-medium text-black">{orderType}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <Calculator className="h-5 w-5 mr-2" />
                        Risk Calculators
                      </h4>
                      
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-2">Position Sizing</div>
                          <div className="text-sm text-gray-700">{tradingSystemData.tradingTools.riskCalculators.positionSizing}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-2">Risk/Reward Analysis</div>
                          <div className="text-sm text-gray-700">{tradingSystemData.tradingTools.riskCalculators.riskReward}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-2">Portfolio Risk</div>
                          <div className="text-sm text-gray-700">{tradingSystemData.tradingTools.riskCalculators.portfolioRisk}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium text-black mb-2">Correlation Analysis</div>
                          <div className="text-sm text-gray-700">{tradingSystemData.tradingTools.riskCalculators.correlationAnalysis}</div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h5 className="font-medium text-green-800 mb-3">🔧 Quick Tools</h5>
                      <div className="space-y-2">
                        <Button size="sm" className="w-full bg-black text-white">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Open Advanced Charts
                        </Button>
                        <Button size="sm" variant="outline" className="w-full border-blue-600 text-blue-600">
                          <Calculator className="h-4 w-4 mr-2" />
                          Position Size Calculator
                        </Button>
                        <Button size="sm" variant="outline" className="w-full border-green-600 text-green-600">
                          <AlertCircle className="h-4 w-4 mr-2" />
                          Set Price Alerts
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Performance & Alerts */}
            {tradingStep === 4 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-black mb-4">Performance Tracking & Market Alerts</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <Activity className="h-5 w-5 mr-2" />
                        Real-Time Performance
                      </h4>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="text-center">
                          <div className="text-xl font-bold text-green-600">${tradingSystemData.performanceTracking.realTimeMetrics.totalPnL.toLocaleString()}</div>
                          <div className="text-sm text-gray-600">Total P&L</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-bold text-blue-600">${tradingSystemData.performanceTracking.realTimeMetrics.dayPnL.toLocaleString()}</div>
                          <div className="text-sm text-gray-600">Today P&L</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-bold text-black">{tradingSystemData.performanceTracking.realTimeMetrics.winRate}</div>
                          <div className="text-sm text-gray-600">Win Rate</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-bold text-purple-600">{tradingSystemData.performanceTracking.realTimeMetrics.profitFactor}</div>
                          <div className="text-sm text-gray-600">Profit Factor</div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                          <span className="text-sm text-gray-600">Average Win:</span>
                          <span className="font-medium text-green-600">${tradingSystemData.performanceTracking.realTimeMetrics.avgWin}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                          <span className="text-sm text-gray-600">Average Loss:</span>
                          <span className="font-medium text-red-600">${tradingSystemData.performanceTracking.realTimeMetrics.avgLoss}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                          <span className="text-sm text-gray-600">Sharpe Ratio:</span>
                          <span className="font-medium text-blue-600">{tradingSystemData.performanceTracking.realTimeMetrics.sharpeRatio}</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                          <span className="text-sm text-gray-600">Max Drawdown:</span>
                          <span className="font-medium text-red-600">{tradingSystemData.performanceTracking.realTimeMetrics.maxDrawdown}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h5 className="font-medium text-blue-800 mb-3">🏆 Top Performers</h5>
                      <div className="space-y-3">
                        {tradingSystemData.performanceTracking.topPerformers.map((performer, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-white rounded border">
                            <div>
                              <div className="font-medium text-black text-sm">{performer.product}</div>
                              <div className="text-xs text-gray-600">Volume: ${performer.volume.toLocaleString()}</div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-green-600">{performer.return}</div>
                              <div className="text-xs text-gray-600">Return</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-black text-lg mb-4 flex items-center">
                        <AlertCircle className="h-5 w-5 mr-2" />
                        Market Alerts
                      </h4>
                      
                      <div className="space-y-3">
                        {tradingSystemData.marketAlerts.map((alert, index) => (
                          <div key={index} className={`p-3 rounded-lg border ${
                            alert.priority === 'High' ? 'bg-red-50 border-red-200' :
                            alert.priority === 'Medium' ? 'bg-yellow-50 border-yellow-200' :
                            'bg-blue-50 border-blue-200'
                          }`}>
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <Badge className={`${
                                  alert.priority === 'High' ? 'bg-red-100 text-red-800' :
                                  alert.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-blue-100 text-blue-800'
                                } text-xs`}>
                                  {alert.type}
                                </Badge>
                                <span className={`text-xs ${
                                  alert.priority === 'High' ? 'text-red-600' :
                                  alert.priority === 'Medium' ? 'text-yellow-600' :
                                  'text-blue-600'
                                }`}>
                                  {alert.priority}
                                </span>
                              </div>
                              <span className="text-xs text-gray-600">{alert.time}</span>
                            </div>
                            <div className="text-sm text-black mb-2">{alert.message}</div>
                            <div className={`text-xs font-medium ${
                              alert.priority === 'High' ? 'text-red-700' :
                              alert.priority === 'Medium' ? 'text-yellow-700' :
                              'text-blue-700'
                            }`}>
                              Action: {alert.action}
                            </div>
                            {alert.priceLevel && (
                              <div className="text-xs text-gray-600 mt-1">
                                Price Level: ${alert.priceLevel}
                              </div>
                            )}
                            {alert.volumeIncrease && (
                              <div className="text-xs text-gray-600 mt-1">
                                Volume: {alert.volumeIncrease}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <h5 className="font-medium text-black mb-3">📈 Monthly Performance</h5>
                      <div className="space-y-2">
                        {tradingSystemData.performanceTracking.monthlyPerformance.slice(0, 4).map((month, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-white rounded border text-sm">
                            <div>{month.month}</div>
                            <div className="flex items-center gap-3">
                              <span className="font-medium text-green-600">{month.return}</span>
                              <span className="text-gray-600">{month.trades} trades</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h5 className="font-medium text-green-800 mb-3">🎯 Trading Summary</h5>
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-black">{tradingSystemData.performanceTracking.realTimeMetrics.totalTrades}</div>
                      <div className="text-xs text-green-700">Total Trades</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-blue-600">{tradingSystemData.performanceTracking.realTimeMetrics.activeTrades}</div>
                      <div className="text-xs text-green-700">Active Trades</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-green-600">{tradingSystemData.performanceTracking.realTimeMetrics.winRate}</div>
                      <div className="text-xs text-green-700">Success Rate</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-purple-600">{tradingSystemData.performanceTracking.realTimeMetrics.profitFactor}</div>
                      <div className="text-xs text-green-700">Profit Factor</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {tradingStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setTradingStep(tradingStep - 1)}
                    className="border-gray-300"
                  >
                    <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {tradingStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to execute {selectedTradingData?.tradeType} trade?</div>
                    <div className="text-xl font-bold text-black">${selectedTradingData?.currentPrice?.toFixed(2)} current price</div>
                  </div>
                )}
                
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={() => {
                    if (tradingStep < 4) {
                      setTradingStep(tradingStep + 1);
                    } else {
                      // Execute trade
                      toast({
                        title: "Trade Analysis Complete!",
                        description: `Comprehensive ${selectedTradingData?.tradeType} analysis for ${selectedTradingData?.unit?.productName} completed. All systems ready for execution.`,
                      });
                      setIsTradingDetailsModalOpen(false);
                      setTradingStep(1);
                    }
                  }}
                >
                  {tradingStep === 4 ? (
                    <>
                      <Activity className="h-4 w-4 mr-2" />
                      Execute Trade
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