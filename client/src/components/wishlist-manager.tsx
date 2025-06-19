import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Heart, Plus, X, Share2, Eye, Tag, Calendar, ShoppingCart, 
  TrendingUp, Bell, Gift, Star, Edit3, Trash2, Filter, SortAsc
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface WishlistItem {
  id: string;
  productId: number;
  productName: string;
  brand: string;
  price: number;
  imageUrl: string;
  dateAdded: Date;
  priority: 'low' | 'medium' | 'high';
  notes?: string;
  tags: string[];
  priceAlert: boolean;
  targetPrice?: number;
  availability: 'in_stock' | 'out_of_stock' | 'limited' | 'pre_order';
}

interface Wishlist {
  id: string;
  name: string;
  description?: string;
  isPublic: boolean;
  items: WishlistItem[];
  totalValue: number;
  createdAt: Date;
  updatedAt: Date;
}

export function WishlistManager() {
  const [selectedWishlist, setSelectedWishlist] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string>("dateAdded");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newWishlistName, setNewWishlistName] = useState("");
  const [newWishlistDescription, setNewWishlistDescription] = useState("");
  const [isPublic, setIsPublic] = useState(false);

  const queryClient = useQueryClient();

  const { data: wishlists, isLoading } = useQuery({
    queryKey: ['/api/wishlists'],
    select: (data) => data as Wishlist[]
  });

  const createWishlistMutation = useMutation({
    mutationFn: (wishlistData: { name: string; description?: string; isPublic: boolean }) =>
      apiRequest('/api/wishlists', {
        method: 'POST',
        body: JSON.stringify(wishlistData),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/wishlists'] });
      setShowCreateDialog(false);
      setNewWishlistName("");
      setNewWishlistDescription("");
      setIsPublic(false);
    },
  });

  const deleteWishlistMutation = useMutation({
    mutationFn: (wishlistId: string) =>
      apiRequest(`/api/wishlists/${wishlistId}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/wishlists'] });
      setSelectedWishlist(null);
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: ({ wishlistId, itemId }: { wishlistId: string; itemId: string }) =>
      apiRequest(`/api/wishlists/${wishlistId}/items/${itemId}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/wishlists'] });
    },
  });

  const updatePriorityMutation = useMutation({
    mutationFn: ({ wishlistId, itemId, priority }: { wishlistId: string; itemId: string; priority: string }) =>
      apiRequest(`/api/wishlists/${wishlistId}/items/${itemId}`, {
        method: 'PATCH',
        body: JSON.stringify({ priority }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/wishlists'] });
    },
  });

  const handleCreateWishlist = () => {
    if (newWishlistName.trim()) {
      createWishlistMutation.mutate({
        name: newWishlistName,
        description: newWishlistDescription || undefined,
        isPublic,
      });
    }
  };

  const currentWishlist = wishlists?.find(w => w.id === selectedWishlist);
  
  const filteredAndSortedItems = currentWishlist?.items
    .filter(item => filterPriority === "all" || item.priority === filterPriority)
    .sort((a, b) => {
      switch (sortBy) {
        case "price_low":
          return a.price - b.price;
        case "price_high":
          return b.price - a.price;
        case "priority":
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case "brand":
          return a.brand.localeCompare(b.brand);
        default:
          return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
      }
    }) || [];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800 border-red-200";
      case "medium": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low": return "bg-green-100 text-green-800 border-green-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "in_stock": return "bg-green-100 text-green-800";
      case "limited": return "bg-yellow-100 text-yellow-800";
      case "pre_order": return "bg-blue-100 text-blue-800";
      case "out_of_stock": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto"></div>
          <p className="text-gray-600">Loading wishlists...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-light tracking-wide">My Wishlists</h1>
          <p className="text-gray-600 mt-1">Save and organize your favorite items</p>
        </div>
        
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button className="bg-black text-white hover:bg-gray-800">
              <Plus className="h-4 w-4 mr-2" />
              Create Wishlist
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Wishlist</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Wishlist Name</Label>
                <Input
                  id="name"
                  placeholder="My Dream Closet"
                  value={newWishlistName}
                  onChange={(e) => setNewWishlistName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your wishlist..."
                  value={newWishlistDescription}
                  onChange={(e) => setNewWishlistDescription(e.target.value)}
                />
              </div>
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="public"
                  checked={isPublic}
                  onChange={(e) => setIsPublic(e.target.checked)}
                  className="rounded border-gray-300"
                />
                <Label htmlFor="public">Make this wishlist public</Label>
              </div>
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleCreateWishlist}
                  disabled={!newWishlistName.trim()}
                  className="bg-black text-white hover:bg-gray-800"
                >
                  Create
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Wishlist Sidebar */}
        <div className="lg:col-span-1">
          <Card className="bg-white border border-black/10">
            <CardHeader>
              <CardTitle className="text-lg font-medium">Your Wishlists</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {wishlists?.map((wishlist) => (
                <div
                  key={wishlist.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedWishlist === wishlist.id
                      ? "bg-black text-white border-black"
                      : "bg-white border-black/10 hover:bg-gray-50"
                  }`}
                  onClick={() => setSelectedWishlist(wishlist.id)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{wishlist.name}</h3>
                      <p className={`text-sm ${selectedWishlist === wishlist.id ? "text-gray-300" : "text-gray-600"}`}>
                        {wishlist.items.length} items
                      </p>
                    </div>
                    {wishlist.isPublic && (
                      <Eye className="h-4 w-4" />
                    )}
                  </div>
                  <div className="mt-2">
                    <p className={`text-sm font-medium ${selectedWishlist === wishlist.id ? "text-gray-100" : "text-gray-800"}`}>
                      ${wishlist.totalValue.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
              
              {(!wishlists || wishlists.length === 0) && (
                <div className="text-center py-8 text-gray-500">
                  <Heart className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>No wishlists yet</p>
                  <p className="text-sm">Create your first wishlist</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {currentWishlist ? (
            <Card className="bg-white border border-black/10">
              <CardHeader className="border-b border-black/10">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-medium">{currentWishlist.name}</CardTitle>
                    {currentWishlist.description && (
                      <p className="text-gray-600 mt-1">{currentWishlist.description}</p>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    {currentWishlist.isPublic && (
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        <Eye className="h-3 w-3 mr-1" />
                        Public
                      </Badge>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => deleteWishlistMutation.mutate(currentWishlist.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Filters and Sorting */}
                <div className="flex items-center space-x-4 mt-4">
                  <div className="flex items-center space-x-2">
                    <Filter className="h-4 w-4 text-gray-500" />
                    <Select value={filterPriority} onValueChange={setFilterPriority}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Priority</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <SortAsc className="h-4 w-4 text-gray-500" />
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dateAdded">Date Added</SelectItem>
                        <SelectItem value="price_low">Price: Low to High</SelectItem>
                        <SelectItem value="price_high">Price: High to Low</SelectItem>
                        <SelectItem value="priority">Priority</SelectItem>
                        <SelectItem value="brand">Brand</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6">
                {filteredAndSortedItems.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredAndSortedItems.map((item) => (
                      <div key={item.id} className="bg-white border border-black/10 rounded-lg overflow-hidden group hover:shadow-lg transition-shadow">
                        <div className="relative">
                          <img
                            src={item.imageUrl}
                            alt={item.productName}
                            className="w-full h-48 object-cover"
                          />
                          <div className="absolute top-2 right-2 flex space-x-1">
                            <Badge className={getPriorityColor(item.priority)}>
                              {item.priority}
                            </Badge>
                            {item.priceAlert && (
                              <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                                <Bell className="h-3 w-3" />
                              </Badge>
                            )}
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => removeItemMutation.mutate({ 
                              wishlistId: currentWishlist.id, 
                              itemId: item.id 
                            })}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>

                        <div className="p-4">
                          <div className="mb-2">
                            <Badge className={getAvailabilityColor(item.availability)}>
                              {item.availability.replace('_', ' ')}
                            </Badge>
                          </div>
                          
                          <h3 className="font-medium text-sm mb-1 line-clamp-2">{item.productName}</h3>
                          <p className="text-sm text-gray-600 mb-2">{item.brand}</p>
                          
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-semibold">${item.price.toLocaleString()}</span>
                            {item.targetPrice && item.price > item.targetPrice && (
                              <span className="text-sm text-green-600">
                                Target: ${item.targetPrice}
                              </span>
                            )}
                          </div>

                          {item.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mb-3">
                              {item.tags.slice(0, 2).map((tag, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                              {item.tags.length > 2 && (
                                <Badge variant="outline" className="text-xs">
                                  +{item.tags.length - 2}
                                </Badge>
                              )}
                            </div>
                          )}

                          {item.notes && (
                            <p className="text-xs text-gray-600 mb-3 line-clamp-2">{item.notes}</p>
                          )}

                          <div className="flex items-center justify-between">
                            <Select
                              value={item.priority}
                              onValueChange={(priority) =>
                                updatePriorityMutation.mutate({
                                  wishlistId: currentWishlist.id,
                                  itemId: item.id,
                                  priority,
                                })
                              }
                            >
                              <SelectTrigger className="w-20 h-8 text-xs">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="low">Low</SelectItem>
                                <SelectItem value="medium">Medium</SelectItem>
                                <SelectItem value="high">High</SelectItem>
                              </SelectContent>
                            </Select>

                            <Button size="sm" className="bg-black text-white hover:bg-gray-800">
                              <ShoppingCart className="h-4 w-4 mr-1" />
                              Buy
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Heart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No items in this wishlist</h3>
                    <p className="text-gray-600">Start adding items to build your dream collection</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-white border border-black/10">
              <CardContent className="flex items-center justify-center py-12">
                <div className="text-center">
                  <Heart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Select a wishlist</h3>
                  <p className="text-gray-600">Choose a wishlist from the sidebar to view its items</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}