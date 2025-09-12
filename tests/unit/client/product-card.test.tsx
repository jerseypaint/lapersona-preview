import { describe, it, expect, vi } from 'vitest';
import { screen, fireEvent, waitFor } from '@testing-library/react';
import ProductCard from '@/components/product-card';
import { renderWithProviders } from '../../utils/test-helpers';
import { mockProduct } from '../../utils/test-helpers';

// Mock the router
vi.mock('wouter', () => ({
  Link: ({ children, to }: any) => <a href={to}>{children}</a>,
  useLocation: () => ['/', vi.fn()],
}));

describe('ProductCard Component', () => {
  const defaultProps = {
    product: mockProduct,
    onAddToCart: vi.fn(),
    onAddToWishlist: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render product information correctly', () => {
    renderWithProviders(<ProductCard {...defaultProps} />);
    
    expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
    expect(screen.getByText(mockProduct.brand)).toBeInTheDocument();
    expect(screen.getByText(`$${mockProduct.price}`)).toBeInTheDocument();
  });

  it('should display product image with correct alt text', () => {
    renderWithProviders(<ProductCard {...defaultProps} />);
    
    const image = screen.getByRole('img');
    expect(image).toHaveAttribute('src', mockProduct.imageUrl);
    expect(image).toHaveAttribute('alt', mockProduct.name);
  });

  it('should call onAddToCart when add to cart button is clicked', async () => {
    renderWithProviders(<ProductCard {...defaultProps} />);
    
    const addToCartButton = screen.getByTestId('button-add-to-cart');
    fireEvent.click(addToCartButton);
    
    await waitFor(() => {
      expect(defaultProps.onAddToCart).toHaveBeenCalledWith(mockProduct);
    });
  });

  it('should call onAddToWishlist when wishlist button is clicked', async () => {
    renderWithProviders(<ProductCard {...defaultProps} />);
    
    const wishlistButton = screen.getByTestId('button-add-to-wishlist');
    fireEvent.click(wishlistButton);
    
    await waitFor(() => {
      expect(defaultProps.onAddToWishlist).toHaveBeenCalledWith(mockProduct);
    });
  });

  it('should navigate to product detail page when clicked', () => {
    renderWithProviders(<ProductCard {...defaultProps} />);
    
    const productLink = screen.getByRole('link');
    expect(productLink).toHaveAttribute('href', `/products/${mockProduct.slug}`);
  });

  it('should display sale badge when product is on sale', () => {
    const saleProduct = {
      ...mockProduct,
      originalPrice: 1999.99,
      price: 999.99,
    };
    
    renderWithProviders(<ProductCard {...defaultProps} product={saleProduct} />);
    
    expect(screen.getByText(/50% OFF/i)).toBeInTheDocument();
  });

  it('should display out of stock overlay when product is unavailable', () => {
    const outOfStockProduct = {
      ...mockProduct,
      inStock: false,
    };
    
    renderWithProviders(<ProductCard {...defaultProps} product={outOfStockProduct} />);
    
    expect(screen.getByText(/out of stock/i)).toBeInTheDocument();
    expect(screen.getByTestId('button-add-to-cart')).toBeDisabled();
  });

  it('should show loading state while image is loading', () => {
    renderWithProviders(<ProductCard {...defaultProps} />);
    
    // Initially should show skeleton/loading state
    expect(screen.getByTestId('image-skeleton')).toBeInTheDocument();
  });

  it('should handle image load error gracefully', () => {
    renderWithProviders(<ProductCard {...defaultProps} />);
    
    const image = screen.getByRole('img');
    fireEvent.error(image);
    
    // Should show fallback image
    expect(image).toHaveAttribute('src', expect.stringContaining('placeholder'));
  });

  it('should display product tags when available', () => {
    renderWithProviders(<ProductCard {...defaultProps} />);
    
    mockProduct.tags?.forEach(tag => {
      expect(screen.getByText(tag)).toBeInTheDocument();
    });
  });

  it('should handle hover state for quick actions', async () => {
    renderWithProviders(<ProductCard {...defaultProps} />);
    
    const card = screen.getByTestId('product-card');
    fireEvent.mouseEnter(card);
    
    await waitFor(() => {
      expect(screen.getByTestId('quick-actions')).toBeVisible();
    });
    
    fireEvent.mouseLeave(card);
    
    await waitFor(() => {
      expect(screen.getByTestId('quick-actions')).not.toBeVisible();
    });
  });
});