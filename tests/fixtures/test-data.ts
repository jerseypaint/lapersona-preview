import { faker } from '@faker-js/faker';

// Generate realistic test data
export const generateUser = (overrides = {}) => ({
  id: faker.string.uuid(),
  email: faker.internet.email(),
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  profileImageUrl: faker.image.avatar(),
  createdAt: faker.date.past(),
  updatedAt: faker.date.recent(),
  ...overrides,
});

export const generateProduct = (overrides = {}) => ({
  id: faker.number.int({ min: 1, max: 10000 }),
  name: faker.commerce.productName(),
  description: faker.commerce.productDescription(),
  brand: faker.helpers.arrayElement(['PERSONA', 'Gucci', 'Prada', 'Balenciaga', 'Versace']),
  category: faker.helpers.arrayElement(['Clothing', 'Shoes', 'Accessories', 'Bags']),
  price: parseFloat(faker.commerce.price({ min: 100, max: 5000 })),
  imageUrl: faker.image.urlLoremFlickr({ category: 'fashion' }),
  slug: faker.helpers.slugify(faker.commerce.productName()).toLowerCase(),
  tags: faker.helpers.arrayElements(['luxury', 'designer', 'trending', 'new', 'sale'], 3),
  createdAt: faker.date.past(),
  updatedAt: faker.date.recent(),
  ...overrides,
});

export const generateCartItem = (overrides = {}) => ({
  id: faker.number.int({ min: 1, max: 1000 }),
  productId: faker.number.int({ min: 1, max: 10000 }),
  quantity: faker.number.int({ min: 1, max: 5 }),
  size: faker.helpers.arrayElement(['XS', 'S', 'M', 'L', 'XL']),
  color: faker.color.human(),
  ...overrides,
});

export const generateOrder = (overrides = {}) => ({
  id: faker.string.uuid(),
  userId: faker.string.uuid(),
  items: Array.from({ length: faker.number.int({ min: 1, max: 5 }) }, generateCartItem),
  total: parseFloat(faker.commerce.price({ min: 100, max: 10000 })),
  status: faker.helpers.arrayElement(['pending', 'processing', 'shipped', 'delivered']),
  shippingAddress: {
    street: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state(),
    zipCode: faker.location.zipCode(),
    country: faker.location.country(),
  },
  createdAt: faker.date.past(),
  updatedAt: faker.date.recent(),
  ...overrides,
});

export const generateCreatorProfile = (overrides = {}) => ({
  id: faker.string.uuid(),
  userId: faker.string.uuid(),
  username: faker.internet.userName(),
  bio: faker.lorem.paragraph(),
  profileImage: faker.image.avatar(),
  coverImage: faker.image.urlLoremFlickr({ category: 'fashion' }),
  followers: faker.number.int({ min: 100, max: 100000 }),
  following: faker.number.int({ min: 50, max: 5000 }),
  verified: faker.datatype.boolean(),
  tier: faker.helpers.arrayElement(['bronze', 'silver', 'gold', 'platinum']),
  totalSales: parseFloat(faker.commerce.price({ min: 1000, max: 100000 })),
  rating: faker.number.float({ min: 3.5, max: 5, precision: 0.1 }),
  createdAt: faker.date.past(),
  updatedAt: faker.date.recent(),
  ...overrides,
});

// Batch generation helpers
export const generateProducts = (count = 10) => 
  Array.from({ length: count }, generateProduct);

export const generateUsers = (count = 5) => 
  Array.from({ length: count }, generateUser);

// Mock API responses
export const mockSuccessResponse = (data: any) => ({
  success: true,
  data,
  timestamp: new Date().toISOString(),
});

export const mockErrorResponse = (message: string, code = 400) => ({
  success: false,
  error: {
    message,
    code,
  },
  timestamp: new Date().toISOString(),
});

// Database seed data for testing
export const seedData = {
  users: generateUsers(10),
  products: generateProducts(50),
  creators: Array.from({ length: 5 }, generateCreatorProfile),
};