export type { 
  Brand, 
  Category, 
  Product, 
  ProductWithDetails, 
  Retailer,
  SearchFilters 
} from "@shared/schema";

export interface WishlistContextType {
  wishlistItems: number[];
  addToWishlist: (productId: number) => void;
  removeFromWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
}

export interface FilterState {
  query: string;
  brands: number[];
  categories: number[];
  gender: string;
  priceRange: [number, number];
  colors: string[];
  sizes: string[];
  isNew: boolean;
  isTrending: boolean;
  onSale: boolean;
  sortBy: 'relevance' | 'price_asc' | 'price_desc' | 'newest' | 'rating';
}
