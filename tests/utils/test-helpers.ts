import { render, RenderOptions } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Router } from 'wouter';
import { ReactElement } from 'react';

// Create a custom render function that includes providers
export function renderWithProviders(
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        <Router>
          {children}
        </Router>
      </QueryClientProvider>
    );
  }

  return render(ui, { wrapper: Wrapper, ...options });
}

// Mock user for authentication tests
export const mockUser = {
  id: 'test-user-123',
  email: 'test@persona.fashion',
  firstName: 'Test',
  lastName: 'User',
  profileImageUrl: 'https://example.com/avatar.jpg',
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01'),
};

// Mock product for testing
export const mockProduct = {
  id: 1,
  name: 'Designer Jacket',
  description: 'Luxury designer jacket',
  brand: 'PERSONA',
  category: 'Outerwear',
  price: 1299.99,
  imageUrl: '/test-image.jpg',
  slug: 'designer-jacket',
  tags: ['luxury', 'designer', 'jacket'],
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01'),
};

// Helper to wait for async operations
export const waitForAsync = () => new Promise(resolve => setTimeout(resolve, 0));

// Helper to create mock API responses
export function createMockResponse<T>(data: T, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => data,
    text: async () => JSON.stringify(data),
    headers: new Headers(),
  };
}

// Helper for testing hooks
export { renderHook, waitFor } from '@testing-library/react';

export * from '@testing-library/react';
export { userEvent } from '@testing-library/user-event';