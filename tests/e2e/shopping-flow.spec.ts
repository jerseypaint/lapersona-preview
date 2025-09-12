import { test, expect } from '@playwright/test';

test.describe('Shopping Flow E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for the page to fully load
    await page.waitForLoadState('networkidle');
  });

  test('User can browse products and view details', async ({ page }) => {
    // Navigate to shop page
    await page.click('[data-testid="nav-shop"]');
    await expect(page).toHaveURL(/\/shop/);
    
    // Verify products are displayed
    const products = page.locator('[data-testid^="product-card-"]');
    await expect(products.first()).toBeVisible();
    
    // Click on first product
    await products.first().click();
    
    // Verify product detail page
    await expect(page).toHaveURL(/\/products\/.+/);
    await expect(page.locator('[data-testid="product-name"]')).toBeVisible();
    await expect(page.locator('[data-testid="product-price"]')).toBeVisible();
    await expect(page.locator('[data-testid="product-image"]')).toBeVisible();
  });

  test('User can search for products', async ({ page }) => {
    // Enter search query
    await page.fill('[data-testid="search-input"]', 'jacket');
    await page.press('[data-testid="search-input"]', 'Enter');
    
    // Verify search results
    await expect(page).toHaveURL(/search.*jacket/);
    const results = page.locator('[data-testid^="search-result-"]');
    await expect(results.first()).toBeVisible();
    
    // Verify search result contains the term
    const firstResult = await results.first().textContent();
    expect(firstResult?.toLowerCase()).toContain('jacket');
  });

  test('User can add products to cart', async ({ page }) => {
    // Navigate to a product
    await page.goto('/shop');
    await page.click('[data-testid^="product-card-"]');
    
    // Select size if required
    const sizeSelector = page.locator('[data-testid="size-selector"]');
    if (await sizeSelector.isVisible()) {
      await sizeSelector.selectOption({ value: 'M' });
    }
    
    // Add to cart
    await page.click('[data-testid="button-add-to-cart"]');
    
    // Verify cart notification
    await expect(page.locator('[data-testid="toast-success"]')).toBeVisible();
    
    // Check cart badge updated
    const cartBadge = page.locator('[data-testid="cart-count"]');
    await expect(cartBadge).toHaveText('1');
    
    // Navigate to cart
    await page.click('[data-testid="nav-cart"]');
    await expect(page).toHaveURL('/cart');
    
    // Verify item in cart
    await expect(page.locator('[data-testid^="cart-item-"]')).toBeVisible();
  });

  test('User can complete checkout', async ({ page }) => {
    // Add item to cart first
    await page.goto('/shop');
    await page.click('[data-testid^="product-card-"]');
    await page.click('[data-testid="button-add-to-cart"]');
    
    // Go to cart
    await page.click('[data-testid="nav-cart"]');
    
    // Proceed to checkout
    await page.click('[data-testid="button-checkout"]');
    await expect(page).toHaveURL('/checkout');
    
    // Fill shipping information
    await page.fill('[data-testid="input-email"]', 'test@persona.fashion');
    await page.fill('[data-testid="input-firstname"]', 'John');
    await page.fill('[data-testid="input-lastname"]', 'Doe');
    await page.fill('[data-testid="input-address"]', '123 Fashion St');
    await page.fill('[data-testid="input-city"]', 'New York');
    await page.fill('[data-testid="input-state"]', 'NY');
    await page.fill('[data-testid="input-zipcode"]', '10001');
    
    // Select shipping method
    await page.click('[data-testid="shipping-standard"]');
    
    // Fill payment information (test card)
    await page.fill('[data-testid="input-cardnumber"]', '4242424242424242');
    await page.fill('[data-testid="input-expiry"]', '12/25');
    await page.fill('[data-testid="input-cvv"]', '123');
    
    // Place order
    await page.click('[data-testid="button-place-order"]');
    
    // Verify order confirmation
    await expect(page.locator('[data-testid="order-confirmation"]')).toBeVisible();
    await expect(page.locator('[data-testid="order-number"]')).toBeVisible();
  });

  test('User can add items to wishlist', async ({ page }) => {
    // Navigate to product
    await page.goto('/shop');
    const product = page.locator('[data-testid^="product-card-"]').first();
    
    // Add to wishlist
    await product.hover();
    await page.click('[data-testid="button-add-to-wishlist"]');
    
    // Verify wishlist notification
    await expect(page.locator('[data-testid="toast-success"]')).toBeVisible();
    
    // Navigate to wishlist
    await page.click('[data-testid="nav-wishlist"]');
    await expect(page).toHaveURL('/wishlist');
    
    // Verify item in wishlist
    await expect(page.locator('[data-testid^="wishlist-item-"]')).toBeVisible();
  });

  test('User can filter products', async ({ page }) => {
    await page.goto('/shop');
    
    // Apply category filter
    await page.click('[data-testid="filter-category"]');
    await page.click('[data-testid="category-clothing"]');
    
    // Apply price filter
    await page.fill('[data-testid="filter-min-price"]', '100');
    await page.fill('[data-testid="filter-max-price"]', '500');
    
    // Apply brand filter
    await page.click('[data-testid="filter-brand"]');
    await page.click('[data-testid="brand-persona"]');
    
    // Apply filters
    await page.click('[data-testid="button-apply-filters"]');
    
    // Verify filtered results
    await page.waitForLoadState('networkidle');
    const products = page.locator('[data-testid^="product-card-"]');
    
    // Check that products match filters
    for (const product of await products.all()) {
      const price = await product.locator('[data-testid="product-price"]').textContent();
      const priceValue = parseFloat(price?.replace('$', '') || '0');
      expect(priceValue).toBeGreaterThanOrEqual(100);
      expect(priceValue).toBeLessThanOrEqual(500);
    }
  });

  test('User can sort products', async ({ page }) => {
    await page.goto('/shop');
    
    // Sort by price low to high
    await page.selectOption('[data-testid="sort-select"]', 'price-asc');
    await page.waitForLoadState('networkidle');
    
    // Get all prices
    const prices = await page.locator('[data-testid="product-price"]').allTextContents();
    const priceValues = prices.map(p => parseFloat(p.replace('$', '')));
    
    // Verify prices are sorted
    for (let i = 1; i < priceValues.length; i++) {
      expect(priceValues[i]).toBeGreaterThanOrEqual(priceValues[i - 1]);
    }
  });

  test('Mobile responsive design', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Check mobile menu
    await expect(page.locator('[data-testid="mobile-menu-button"]')).toBeVisible();
    
    // Open mobile menu
    await page.click('[data-testid="mobile-menu-button"]');
    await expect(page.locator('[data-testid="mobile-menu"]')).toBeVisible();
    
    // Navigate through mobile menu
    await page.click('[data-testid="mobile-nav-shop"]');
    await expect(page).toHaveURL('/shop');
    
    // Verify mobile layout
    const products = page.locator('[data-testid^="product-card-"]');
    const firstProduct = products.first();
    const boundingBox = await firstProduct.boundingBox();
    
    // Products should be full width on mobile
    expect(boundingBox?.width).toBeGreaterThan(300);
  });

  test('Error handling for invalid product', async ({ page }) => {
    // Navigate to non-existent product
    await page.goto('/products/non-existent-product');
    
    // Should show 404 or redirect
    await expect(page.locator('[data-testid="error-404"]')).toBeVisible();
    
    // Should provide navigation back
    await page.click('[data-testid="button-back-to-shop"]');
    await expect(page).toHaveURL('/shop');
  });
});