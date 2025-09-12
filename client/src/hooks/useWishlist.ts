import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";

interface WishlistItem {
  id: number;
  userId: string;
  productId: number;
  product?: {
    id: number;
    name: string;
    brand: string;
    price: number;
    image: string;
    category: string;
  };
  createdAt: Date;
}

export function useWishlist() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuth();

  // Fetch wishlist data
  const { data: wishlist = [], isLoading } = useQuery<WishlistItem[]>({
    queryKey: ["/api/wishlist"],
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  // Add to wishlist mutation
  const addToWishlistMutation = useMutation({
    mutationFn: async (productId: number | string) => {
      if (!isAuthenticated) {
        throw new Error("Please sign in to add items to wishlist");
      }
      return apiRequest("POST", "/api/wishlist", { productId: String(productId) });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist"] });
      toast({
        title: "Added to wishlist",
        description: "Item has been added to your wishlist",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add to wishlist",
        variant: "destructive",
      });
    }
  });

  // Remove from wishlist mutation
  const removeFromWishlistMutation = useMutation({
    mutationFn: async (productId: number | string) => {
      if (!isAuthenticated) {
        throw new Error("Please sign in to manage your wishlist");
      }
      return apiRequest("DELETE", `/api/wishlist/${productId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist"] });
      toast({
        title: "Removed from wishlist",
        description: "Item has been removed from your wishlist",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to remove from wishlist",
        variant: "destructive",
      });
    }
  });

  const toggleWishlist = (productId: number | string) => {
    if (!isAuthenticated) {
      toast({
        title: "Sign in required",
        description: "Please sign in to manage your wishlist",
        variant: "destructive",
      });
      return;
    }

    const isInWishlist = wishlist.some(item => 
      String(item.productId) === String(productId)
    );

    if (isInWishlist) {
      removeFromWishlistMutation.mutate(productId);
    } else {
      addToWishlistMutation.mutate(productId);
    }
  };

  const isInWishlist = (productId: number | string): boolean => {
    return wishlist.some(item => 
      String(item.productId) === String(productId)
    );
  };

  return {
    wishlist,
    isLoading,
    toggleWishlist,
    isInWishlist,
    isToggling: addToWishlistMutation.isPending || removeFromWishlistMutation.isPending,
  };
}