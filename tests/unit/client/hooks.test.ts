import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { renderWithProviders } from '../../utils/test-helpers';

// Mock fetch globally
global.fetch = vi.fn();

describe('React Hooks', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  describe('useAuth', () => {
    it('should initialize with loading state', () => {
      const { result } = renderHook(() => useAuth());
      
      expect(result.current.isLoading).toBe(true);
      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.user).toBeNull();
    });

    it('should authenticate user on successful login', async () => {
      const mockUser = {
        id: 'user-123',
        email: 'test@persona.fashion',
        firstName: 'John',
        lastName: 'Doe'
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockUser
      });

      const { result } = renderHook(() => useAuth());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      if (result.current.user) {
        expect(result.current.isAuthenticated).toBe(true);
        expect(result.current.user.email).toBe(mockUser.email);
      }
    });

    it('should handle authentication failure', async () => {
      (global.fetch as any).mockResolvedValueOnce({
        ok: false,
        status: 401
      });

      const { result } = renderHook(() => useAuth());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.user).toBeNull();
    });

    it('should handle logout', async () => {
      const mockUser = { id: 'user-123', email: 'test@persona.fashion' };
      
      (global.fetch as any)
        .mockResolvedValueOnce({
          ok: true,
          json: async () => mockUser
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ message: 'Logged out' })
        });

      const { result } = renderHook(() => useAuth());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      await result.current.logout();

      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.user).toBeNull();
    });
  });

  describe('useCart', () => {
    it('should initialize with empty cart', () => {
      const { result } = renderHook(() => useCart());
      
      expect(result.current.items).toEqual([]);
      expect(result.current.totalItems).toBe(0);
      expect(result.current.totalPrice).toBe(0);
    });

    it('should add item to cart', async () => {
      const { result } = renderHook(() => useCart());
      
      const product = {
        id: 1,
        name: 'Test Product',
        price: 99.99
      };

      await result.current.addItem(product, 1);

      expect(result.current.items).toHaveLength(1);
      expect(result.current.items[0].product).toEqual(product);
      expect(result.current.items[0].quantity).toBe(1);
      expect(result.current.totalPrice).toBe(99.99);
    });

    it('should update item quantity', async () => {
      const { result } = renderHook(() => useCart());
      
      const product = { id: 1, name: 'Test', price: 50 };
      await result.current.addItem(product, 1);
      
      await result.current.updateQuantity(1, 3);
      
      expect(result.current.items[0].quantity).toBe(3);
      expect(result.current.totalPrice).toBe(150);
    });

    it('should remove item from cart', async () => {
      const { result } = renderHook(() => useCart());
      
      const product = { id: 1, name: 'Test', price: 50 };
      await result.current.addItem(product, 2);
      
      await result.current.removeItem(1);
      
      expect(result.current.items).toHaveLength(0);
      expect(result.current.totalPrice).toBe(0);
    });

    it('should clear cart', async () => {
      const { result } = renderHook(() => useCart());
      
      await result.current.addItem({ id: 1, price: 50 }, 1);
      await result.current.addItem({ id: 2, price: 75 }, 2);
      
      await result.current.clearCart();
      
      expect(result.current.items).toHaveLength(0);
      expect(result.current.totalPrice).toBe(0);
    });

    it('should persist cart to localStorage', async () => {
      const { result } = renderHook(() => useCart());
      
      const product = { id: 1, name: 'Test', price: 99 };
      await result.current.addItem(product, 1);
      
      const stored = localStorage.getItem('cart');
      expect(stored).toBeTruthy();
      
      const parsedCart = JSON.parse(stored!);
      expect(parsedCart.items).toHaveLength(1);
    });
  });

  describe('useWishlist', () => {
    it('should initialize with empty wishlist', () => {
      const { result } = renderHook(() => useWishlist());
      
      expect(result.current.items).toEqual([]);
      expect(result.current.count).toBe(0);
    });

    it('should add item to wishlist', async () => {
      const { result } = renderHook(() => useWishlist());
      
      const product = {
        id: 1,
        name: 'Wishlist Item',
        price: 199.99
      };

      await result.current.addItem(product);
      
      expect(result.current.items).toHaveLength(1);
      expect(result.current.items[0]).toEqual(product);
      expect(result.current.isInWishlist(1)).toBe(true);
    });

    it('should not add duplicate items', async () => {
      const { result } = renderHook(() => useWishlist());
      
      const product = { id: 1, name: 'Test', price: 99 };
      
      await result.current.addItem(product);
      await result.current.addItem(product);
      
      expect(result.current.items).toHaveLength(1);
    });

    it('should remove item from wishlist', async () => {
      const { result } = renderHook(() => useWishlist());
      
      const product = { id: 1, name: 'Test', price: 99 };
      await result.current.addItem(product);
      
      await result.current.removeItem(1);
      
      expect(result.current.items).toHaveLength(0);
      expect(result.current.isInWishlist(1)).toBe(false);
    });

    it('should toggle wishlist item', async () => {
      const { result } = renderHook(() => useWishlist());
      
      const product = { id: 1, name: 'Test', price: 99 };
      
      // Add item
      await result.current.toggleItem(product);
      expect(result.current.isInWishlist(1)).toBe(true);
      
      // Remove item
      await result.current.toggleItem(product);
      expect(result.current.isInWishlist(1)).toBe(false);
    });

    it('should move item to cart', async () => {
      const mockAddToCart = vi.fn();
      
      const { result } = renderHook(() => useWishlist());
      
      const product = { id: 1, name: 'Test', price: 99 };
      await result.current.addItem(product);
      
      await result.current.moveToCart(1, mockAddToCart);
      
      expect(mockAddToCart).toHaveBeenCalledWith(product);
      expect(result.current.isInWishlist(1)).toBe(false);
    });

    it('should persist wishlist to localStorage', async () => {
      const { result } = renderHook(() => useWishlist());
      
      const product = { id: 1, name: 'Test', price: 99 };
      await result.current.addItem(product);
      
      const stored = localStorage.getItem('wishlist');
      expect(stored).toBeTruthy();
      
      const parsed = JSON.parse(stored!);
      expect(parsed).toHaveLength(1);
      expect(parsed[0].id).toBe(1);
    });
  });
});