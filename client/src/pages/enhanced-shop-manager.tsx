import { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import {
  ShoppingBag, Plus, Edit3, Trash2, Eye, DollarSign, Package,
  TrendingUp, BarChart3, Users, Star, Clock, CheckCircle,
  AlertTriangle, Image, Upload, Save, X, Search, Filter,
  ShoppingCart, Zap, Crown, Heart, Tag, Grid, List
} from 'lucide-react';

export default function EnhancedShopManager() {
  const { toast } = useToast();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  // Sample products data
  const products = [
    {
      id: 1,
      name: 'Signature Style Guide',
      price: 29.99,
      category: 'digital',
      status: 'active',
      inventory: 'unlimited',
      sales: 156,
      revenue: 4675.44,
      image: '',
      description: 'Complete styling guide with personal tips',
      tags: ['styling', 'guide', 'fashion']
    },
    {
      id: 2,
      name: 'Custom Fashion Consultation',
      price: 149.99,
      category: 'service',
      status: 'active',
      inventory: 5,
      sales: 23,
      revenue: 3449.77,
      image: '',
      description: '1-on-1 personal styling session',
      tags: ['consultation', 'personal', 'styling']
    },
    {
      id: 3,
      name: 'Vintage Band Tee Collection',
      price: 89.99,
      category: 'physical',
      status: 'active',
      inventory: 12,
      sales: 47,
      revenue: 4229.53,
      image: '',
      description: 'Curated vintage band t-shirts',
      tags: ['vintage', 'clothing', 'limited']
    },
    {
      id: 4,
      name: 'Fashion Week Access Pass',
      price: 299.99,
      category: 'experience',
      status: 'active',
      inventory: 3,
      sales: 8,
      revenue: 2399.92,
      image: '',
      description: 'Exclusive fashion week behind-the-scenes access',
      tags: ['exclusive', 'fashion week', 'experience']
    }
  ];

  const categories = [
    { value: 'all', label: 'All Products' },
    { value: 'digital', label: 'Digital Products' },
    { value: 'physical', label: 'Physical Items' },
    { value: 'service', label: 'Services' },
    { value: 'experience', label: 'Experiences' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const totalRevenue = products.reduce((sum, product) => sum + product.revenue, 0);
  const totalSales = products.reduce((sum, product) => sum + product.sales, 0);

  const handleAddProduct = useCallback(() => {
    toast({
      title: "Product Added",
      description: "Your new product has been added to your shop",
    });
    setShowAddProduct(false);
  }, [toast]);

  const handleEditProduct = useCallback((product: any) => {
    setEditingProduct(product);
  }, []);

  const handleDeleteProduct = useCallback((productId: number) => {
    toast({
      title: "Product Removed",
      description: "Product has been removed from your shop",
      variant: "destructive"
    });
  }, [toast]);

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-black text-black">Enhanced Shop Manager</h1>
            <p className="text-gray-600 mt-2">Manage your creator shop and maximize revenue</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-green-600 text-white px-4 py-2">
              <Crown className="h-4 w-4 mr-2" />
              Creator Shop Active
            </Badge>
            <Dialog open={showAddProduct} onOpenChange={setShowAddProduct}>
              <DialogTrigger asChild>
                <Button className="bg-black text-white hover:bg-gray-800">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Product</DialogTitle>
                </DialogHeader>
                <AddProductForm onSubmit={handleAddProduct} />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Shop Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-2 border-black">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-3xl font-bold text-black">${totalRevenue.toLocaleString()}</p>
                  <p className="text-sm text-green-600 flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3" />
                    +18.4% this month
                  </p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Sales</p>
                  <p className="text-3xl font-bold text-black">{totalSales}</p>
                  <p className="text-sm text-blue-600 flex items-center gap-1 mt-1">
                    <ShoppingCart className="h-3 w-3" />
                    234 this month
                  </p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <ShoppingBag className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Products</p>
                  <p className="text-3xl font-bold text-black">{products.length}</p>
                  <p className="text-sm text-purple-600 flex items-center gap-1 mt-1">
                    <Package className="h-3 w-3" />
                    All categories
                  </p>
                </div>
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Package className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
                  <p className="text-3xl font-bold text-black">${(totalRevenue / totalSales).toFixed(0)}</p>
                  <p className="text-sm text-orange-600 flex items-center gap-1 mt-1">
                    <Star className="h-3 w-3" />
                    Premium pricing
                  </p>
                </div>
                <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Star className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="border-2 border-black">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search products, tags..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-2 border-gray-200 focus:border-black"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[200px] border-2 border-gray-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className={viewMode === 'grid' ? 'bg-black text-white' : 'border-black text-black'}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className={viewMode === 'list' ? 'bg-black text-white' : 'border-black text-black'}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products Grid/List */}
        <Card className="border-2 border-black">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5" />
              Products ({filteredProducts.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onEdit={handleEditProduct}
                    onDelete={handleDeleteProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((product) => (
                  <ProductListItem 
                    key={product.id} 
                    product={product} 
                    onEdit={handleEditProduct}
                    onDelete={handleDeleteProduct}
                  />
                ))}
              </div>
            )}
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No products found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your search or category filters</p>
                <Button onClick={() => setShowAddProduct(true)} className="bg-black text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Product
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-2 border-black">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <BarChart3 className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-black mb-2">Sales Analytics</h3>
              <p className="text-gray-600 mb-4">View detailed sales performance and trends</p>
              <Button className="w-full bg-black text-white hover:bg-gray-800">
                View Analytics
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-black">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
                  <Zap className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-black mb-2">Bulk Actions</h3>
              <p className="text-gray-600 mb-4">Update multiple products at once</p>
              <Button className="w-full bg-black text-white hover:bg-gray-800">
                Bulk Edit
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-black">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 bg-purple-100 rounded-full flex items-center justify-center">
                  <Crown className="h-8 w-8 text-purple-600" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-black mb-2">Premium Features</h3>
              <p className="text-gray-600 mb-4">Advanced shop customization options</p>
              <Button className="w-full bg-black text-white hover:bg-gray-800">
                Upgrade Shop
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Edit Product Dialog */}
      <Dialog open={!!editingProduct} onOpenChange={() => setEditingProduct(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          {editingProduct && (
            <EditProductForm 
              product={editingProduct} 
              onSubmit={() => {
                toast({ title: "Product Updated", description: "Changes saved successfully" });
                setEditingProduct(null);
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Product Card Component
function ProductCard({ product, onEdit, onDelete }: any) {
  return (
    <Card className="border border-gray-200 hover:border-black transition-colors">
      <CardContent className="p-4">
        <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
          <Package className="h-12 w-12 text-gray-400" />
        </div>
        
        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <h3 className="font-semibold text-black line-clamp-1">{product.name}</h3>
            <Badge className={`${getStatusColor(product.status)} text-xs`}>
              {product.status}
            </Badge>
          </div>
          
          <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
          
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-black">${product.price}</span>
            <span className="text-sm text-gray-500">
              {product.inventory === 'unlimited' ? '∞' : product.inventory} left
            </span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">{product.sales} sold</span>
            <span className="text-green-600 font-semibold">${product.revenue.toLocaleString()}</span>
          </div>
          
          <div className="flex gap-2 pt-2">
            <Button size="sm" variant="outline" className="flex-1 border-black text-black hover:bg-gray-50" onClick={() => onEdit(product)}>
              <Edit3 className="h-3 w-3 mr-1" />
              Edit
            </Button>
            <Button size="sm" variant="outline" className="border-red-200 text-red-600 hover:bg-red-50" onClick={() => onDelete(product.id)}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Product List Item Component
function ProductListItem({ product, onEdit, onDelete }: any) {
  return (
    <Card className="border border-gray-200 hover:border-black transition-colors">
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <Package className="h-8 w-8 text-gray-400" />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-1">
              <h3 className="font-semibold text-black truncate">{product.name}</h3>
              <Badge className={`${getStatusColor(product.status)} text-xs ml-2`}>
                {product.status}
              </Badge>
            </div>
            <p className="text-sm text-gray-600 line-clamp-1">{product.description}</p>
            <div className="flex items-center gap-4 mt-2 text-sm">
              <span className="font-bold text-black">${product.price}</span>
              <span className="text-gray-600">{product.sales} sold</span>
              <span className="text-green-600 font-semibold">${product.revenue.toLocaleString()}</span>
              <span className="text-gray-500">
                {product.inventory === 'unlimited' ? '∞' : product.inventory} left
              </span>
            </div>
          </div>
          
          <div className="flex gap-2 flex-shrink-0">
            <Button size="sm" variant="outline" className="border-black text-black hover:bg-gray-50" onClick={() => onEdit(product)}>
              <Edit3 className="h-3 w-3" />
            </Button>
            <Button size="sm" variant="outline" className="border-red-200 text-red-600 hover:bg-red-50" onClick={() => onDelete(product.id)}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Add Product Form Component
function AddProductForm({ onSubmit }: any) {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    inventory: '',
    tags: ''
  });

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Product Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter product name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="price">Price ($)</Label>
          <Input
            id="price"
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            placeholder="0.00"
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Describe your product..."
          rows={3}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="digital">Digital Product</SelectItem>
              <SelectItem value="physical">Physical Item</SelectItem>
              <SelectItem value="service">Service</SelectItem>
              <SelectItem value="experience">Experience</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="inventory">Inventory</Label>
          <Input
            id="inventory"
            value={formData.inventory}
            onChange={(e) => setFormData({ ...formData, inventory: e.target.value })}
            placeholder="Enter quantity or 'unlimited'"
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="tags">Tags (comma separated)</Label>
        <Input
          id="tags"
          value={formData.tags}
          onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
          placeholder="fashion, style, premium"
        />
      </div>
      
      <div className="flex gap-3 pt-4">
        <Button onClick={onSubmit} className="flex-1 bg-black text-white hover:bg-gray-800">
          <Save className="h-4 w-4 mr-2" />
          Add Product
        </Button>
      </div>
    </div>
  );
}

// Edit Product Form Component
function EditProductForm({ product, onSubmit }: any) {
  const [formData, setFormData] = useState({
    name: product.name,
    price: product.price.toString(),
    category: product.category,
    description: product.description,
    inventory: product.inventory.toString(),
    tags: product.tags.join(', ')
  });

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="edit-name">Product Name</Label>
          <Input
            id="edit-name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="edit-price">Price ($)</Label>
          <Input
            id="edit-price"
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="edit-description">Description</Label>
        <Textarea
          id="edit-description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="edit-category">Category</Label>
          <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="digital">Digital Product</SelectItem>
              <SelectItem value="physical">Physical Item</SelectItem>
              <SelectItem value="service">Service</SelectItem>
              <SelectItem value="experience">Experience</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="edit-inventory">Inventory</Label>
          <Input
            id="edit-inventory"
            value={formData.inventory}
            onChange={(e) => setFormData({ ...formData, inventory: e.target.value })}
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="edit-tags">Tags (comma separated)</Label>
        <Input
          id="edit-tags"
          value={formData.tags}
          onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
        />
      </div>
      
      <div className="flex gap-3 pt-4">
        <Button onClick={onSubmit} className="flex-1 bg-black text-white hover:bg-gray-800">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  );
}

function getStatusColor(status: string) {
  switch (status) {
    case 'active': return 'bg-green-100 text-green-800';
    case 'draft': return 'bg-gray-100 text-gray-800';
    case 'sold-out': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
}