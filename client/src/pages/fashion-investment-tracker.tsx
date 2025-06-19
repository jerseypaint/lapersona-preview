import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  Target,
  BarChart3,
  PieChart,
  Calculator,
  Star,
  Award,
  ShirtIcon,
  Watch,
  Crown
} from "lucide-react";

export default function FashionInvestmentTracker() {
  const [selectedPeriod, setSelectedPeriod] = useState("year");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const portfolioStats = {
    totalInvestment: 24750,
    currentValue: 28950,
    totalReturn: 4200,
    returnPercentage: 16.97,
    totalWears: 847,
    avgCostPerWear: 29.23,
    bestPerformer: "Hermès Birkin 30",
    worstPerformer: "Fast Fashion Bundle"
  };

  const investments = [
    {
      id: 1,
      name: "Hermès Birkin 30 - Black Togo",
      category: "handbags",
      purchaseDate: "2023-03-15",
      purchasePrice: 8500,
      currentValue: 12800,
      timesWorn: 45,
      costPerWear: 188.89,
      valueChange: 4300,
      valueChangePercent: 50.59,
      image: "/api/placeholder/300/300",
      brand: "Hermès",
      condition: "Excellent",
      resaleMarket: "Very High",
      appreciationTrend: "up",
      nextServiceDate: "2024-06-15",
      insuranceValue: 15000
    },
    {
      id: 2,
      name: "Chanel Classic Flap Medium",
      category: "handbags",
      purchaseDate: "2023-07-22",
      purchasePrice: 6200,
      currentValue: 7800,
      timesWorn: 78,
      costPerWear: 79.49,
      valueChange: 1600,
      valueChangePercent: 25.81,
      image: "/api/placeholder/300/300",
      brand: "Chanel",
      condition: "Very Good",
      resaleMarket: "High",
      appreciationTrend: "up",
      nextServiceDate: "2024-08-22",
      insuranceValue: 9000
    },
    {
      id: 3,
      name: "Rolex Submariner 116610LN",
      category: "watches",
      purchaseDate: "2022-11-10",
      purchasePrice: 8900,
      currentValue: 9800,
      timesWorn: 156,
      costPerWear: 57.05,
      valueChange: 900,
      valueChangePercent: 10.11,
      image: "/api/placeholder/300/300",
      brand: "Rolex",
      condition: "Excellent",
      resaleMarket: "Very High",
      appreciationTrend: "up",
      nextServiceDate: "2027-11-10",
      insuranceValue: 11000
    },
    {
      id: 4,
      name: "Tom Ford Smoking Jacket",
      category: "clothing",
      purchaseDate: "2023-12-05",
      purchasePrice: 1150,
      currentValue: 980,
      timesWorn: 12,
      costPerWear: 95.83,
      valueChange: -170,
      valueChangePercent: -14.78,
      image: "/api/placeholder/300/300",
      brand: "Tom Ford",
      condition: "Excellent",
      resaleMarket: "Medium",
      appreciationTrend: "down",
      nextServiceDate: "2024-12-05",
      insuranceValue: 1200
    }
  ];

  const monthlyData = [
    { month: "Jan", investment: 2850, value: 3200, wears: 45 },
    { month: "Feb", investment: 5200, value: 5800, wears: 78 },
    { month: "Mar", investment: 8700, value: 9950, wears: 123 },
    { month: "Apr", investment: 12100, value: 14200, wears: 189 },
    { month: "May", investment: 16800, value: 19800, wears: 267 },
    { month: "Jun", investment: 20500, value: 24100, wears: 334 },
    { month: "Jul", investment: 24750, value: 28950, wears: 445 },
    { month: "Aug", investment: 24750, value: 29200, wears: 523 },
    { month: "Sep", investment: 24750, value: 28800, wears: 612 },
    { month: "Oct", investment: 24750, value: 29100, wears: 698 },
    { month: "Nov", investment: 24750, value: 28950, wears: 776 },
    { month: "Dec", investment: 24750, value: 28950, wears: 847 }
  ];

  const categories = [
    { id: "all", name: "All Items", count: 47, value: 28950 },
    { id: "handbags", name: "Handbags", count: 8, value: 18200 },
    { id: "watches", name: "Watches", count: 3, value: 9800 },
    { id: "clothing", name: "Clothing", count: 15, value: 4200 },
    { id: "shoes", name: "Shoes", count: 12, value: 3800 },
    { id: "jewelry", name: "Jewelry", count: 9, value: 2950 }
  ];

  const insights = [
    {
      title: "Luxury Handbags Leading Performance",
      description: "Your luxury handbag investments show the highest appreciation rates, averaging 35% annual growth.",
      type: "positive",
      action: "Consider adding more luxury handbags to your portfolio"
    },
    {
      title: "Cost Per Wear Optimization",
      description: "Your Rolex Submariner has the best cost-per-wear ratio at $57.05 despite high initial investment.",
      type: "insight",
      action: "Focus on versatile pieces that can be worn frequently"
    },
    {
      title: "Seasonal Wearing Patterns",
      description: "Your winter coats show lower cost-per-wear ratios due to seasonal limitations.",
      type: "warning",
      action: "Consider climate-appropriate pieces for better utilization"
    }
  ];

  const filteredInvestments = selectedCategory === "all" 
    ? investments 
    : investments.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Fashion Investment Tracker</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Track the performance of your fashion investments with detailed cost-per-wear analysis and market value monitoring.
          </p>
        </div>

        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Investment</p>
                  <p className="text-2xl font-bold">${portfolioStats.totalInvestment.toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Current Value</p>
                  <p className="text-2xl font-bold text-green-600">${portfolioStats.currentValue.toLocaleString()}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Return</p>
                  <p className="text-2xl font-bold text-green-600">
                    +${portfolioStats.totalReturn.toLocaleString()} ({portfolioStats.returnPercentage}%)
                  </p>
                </div>
                <BarChart3 className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg Cost Per Wear</p>
                  <p className="text-2xl font-bold">${portfolioStats.avgCostPerWear}</p>
                </div>
                <Calculator className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Category Filter */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-black text-white'
                        : 'hover:bg-gray-100'
                    }`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{category.name}</span>
                      <div className="text-xs">
                        <div>{category.count} items</div>
                        <div>${category.value.toLocaleString()}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Performance Insights */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {insights.map((insight, index) => (
                  <div key={index} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-start space-x-2">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        insight.type === 'positive' ? 'bg-green-500' :
                        insight.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                      }`}></div>
                      <div>
                        <h4 className="font-medium text-sm mb-1">{insight.title}</h4>
                        <p className="text-xs text-gray-600 mb-2">{insight.description}</p>
                        <p className="text-xs text-blue-600 font-medium">{insight.action}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="investments" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="investments">Investments</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="calculator">Calculator</TabsTrigger>
              </TabsList>

              <TabsContent value="investments" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredInvestments.map((item) => (
                    <Card key={item.id} className="overflow-hidden">
                      <div className="relative">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-4 left-4">
                          <Badge className={`${
                            item.valueChangePercent > 0 ? 'bg-green-600' : 'bg-red-600'
                          } text-white`}>
                            {item.valueChangePercent > 0 ? '+' : ''}{item.valueChangePercent.toFixed(1)}%
                          </Badge>
                        </div>
                        <div className="absolute top-4 right-4">
                          <Badge variant="outline" className="bg-white/90">
                            {item.timesWorn} wears
                          </Badge>
                        </div>
                      </div>

                      <CardContent className="p-6">
                        <div className="mb-4">
                          <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                          <p className="text-sm text-gray-600">{item.brand}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-xs text-gray-500">Purchase Price</p>
                            <p className="font-medium">${item.purchasePrice.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Current Value</p>
                            <p className="font-medium text-green-600">${item.currentValue.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Cost Per Wear</p>
                            <p className="font-medium">${item.costPerWear.toFixed(2)}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Value Change</p>
                            <p className={`font-medium ${item.valueChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {item.valueChange > 0 ? '+' : ''}${item.valueChange.toLocaleString()}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between text-xs mb-1">
                              <span>Investment Performance</span>
                              <span>{item.valueChangePercent.toFixed(1)}%</span>
                            </div>
                            <Progress 
                              value={Math.max(0, Math.min(100, item.valueChangePercent + 50))} 
                              className="h-2"
                            />
                          </div>

                          <div className="grid grid-cols-3 gap-2 text-xs">
                            <div className="text-center">
                              <div className="font-medium">{item.condition}</div>
                              <div className="text-gray-600">Condition</div>
                            </div>
                            <div className="text-center">
                              <div className="font-medium">{item.resaleMarket}</div>
                              <div className="text-gray-600">Resale Market</div>
                            </div>
                            <div className="text-center">
                              <div className="font-medium">${item.insuranceValue.toLocaleString()}</div>
                              <div className="text-gray-600">Insured Value</div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-2 mt-4">
                          <Button variant="outline" className="flex-1 text-xs">
                            Log Wear
                          </Button>
                          <Button variant="outline" className="flex-1 text-xs">
                            Update Value
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Portfolio Performance Over Time</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-2">
                        <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                            <p className="text-gray-600">Portfolio Performance Chart</p>
                            <p className="text-sm text-gray-500">Investment vs Current Value</p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="p-4 bg-green-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-green-700">Best Performer</p>
                              <p className="font-medium">{portfolioStats.bestPerformer}</p>
                            </div>
                            <Award className="h-6 w-6 text-green-600" />
                          </div>
                        </div>
                        <div className="p-4 bg-red-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-red-700">Needs Attention</p>
                              <p className="font-medium">{portfolioStats.worstPerformer}</p>
                            </div>
                            <TrendingDown className="h-6 w-6 text-red-600" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Category Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {categories.slice(1).map((category) => (
                          <div key={category.id} className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className={`w-3 h-3 rounded ${
                                category.id === 'handbags' ? 'bg-purple-500' :
                                category.id === 'watches' ? 'bg-blue-500' :
                                category.id === 'clothing' ? 'bg-green-500' :
                                category.id === 'shoes' ? 'bg-yellow-500' : 'bg-red-500'
                              }`}></div>
                              <span className="text-sm">{category.name}</span>
                            </div>
                            <div className="text-sm font-medium">${category.value.toLocaleString()}</div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Wearing Frequency</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Most Worn</span>
                            <span>156 times</span>
                          </div>
                          <div className="text-xs text-gray-600">Rolex Submariner</div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Least Worn</span>
                            <span>12 times</span>
                          </div>
                          <div className="text-xs text-gray-600">Tom Ford Smoking Jacket</div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Best Cost/Wear</span>
                            <span>$57.05</span>
                          </div>
                          <div className="text-xs text-gray-600">Rolex Submariner</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="calculator" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Cost Per Wear Calculator</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Item Name</label>
                          <input 
                            type="text" 
                            className="w-full p-2 border rounded-md"
                            placeholder="e.g., Chanel Classic Flap"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Purchase Price ($)</label>
                          <input 
                            type="number" 
                            className="w-full p-2 border rounded-md"
                            placeholder="0"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Times Worn</label>
                          <input 
                            type="number" 
                            className="w-full p-2 border rounded-md"
                            placeholder="0"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Expected Lifetime Wears</label>
                          <input 
                            type="number" 
                            className="w-full p-2 border rounded-md"
                            placeholder="100"
                          />
                        </div>
                        <Button className="w-full">Calculate</Button>
                      </div>
                      <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <h4 className="font-medium mb-2">Results</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Current Cost Per Wear:</span>
                              <span className="font-medium">$0.00</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Target Cost Per Wear:</span>
                              <span className="font-medium">$0.00</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Investment Quality:</span>
                              <span className="font-medium">-</span>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg">
                          <h4 className="font-medium mb-2">Recommendations</h4>
                          <ul className="text-sm space-y-1 text-blue-700">
                            <li>• Enter item details to get personalized recommendations</li>
                            <li>• Aim for under $10 per wear for everyday items</li>
                            <li>• Luxury items can justify higher cost per wear</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}