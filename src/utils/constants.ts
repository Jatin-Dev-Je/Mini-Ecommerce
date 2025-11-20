// Application constants and configuration values

// Business logic constants
export const TAX_RATE = 0.08; // 8% tax rate for demo
export const DISCOUNT_RATE = 0.10; // 10% discount for valid coupon
export const COUPON_CODE = 'SAVE10'; // Valid demo coupon code
export const MAX_QUANTITY = 99; // Maximum cart item quantity
export const DEFAULT_PAGINATION_LIMIT = 8; // Default products per page
export const MAX_PRODUCTS_DEMO = 20; // Demo total product limit

// Cache and storage keys
export const CACHE_KEYS = {
  CART_ITEMS: 'cart:items',
  PRODUCTS: 'cache:products',
  CATEGORIES: 'cache:categories',
  AUTH_TOKEN: 'auth:token',
  THEME: 'theme',
} as const;

// API configuration
export const API_CONFIG = {
  BASE_URL: 'https://fakestoreapi.com',
  TIMEOUT: 10000, // 10 seconds
  TTL_MS: 5 * 60 * 1000, // 5 minutes cache TTL
} as const;

// UI configuration
export const UI_CONFIG = {
  DEBOUNCE_DELAY: 300, // Search debounce delay in ms
  DEFAULT_THEME: 'light',
  QUANTITY_OPTIONS: 5, // Number of quantity options (1-5)
} as const;

// Error messages
export const ERROR_MESSAGES = {
  PRODUCT_NOT_FOUND: 'Product not found',
  FAILED_TO_LOAD_PRODUCTS: 'Failed to load products',
  FAILED_TO_LOAD_PRODUCT: 'Failed to load product',
  SOMETHING_WENT_WRONG: 'Something went wrong',
  ROOT_ELEMENT_NOT_FOUND: 'Root element #root not found',
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  ORDER_PLACED: 'Order placed successfully. Thank you!',
  ORDER_CONFIRMATION: 'You will receive a confirmation email shortly.',
} as const;

// Validation patterns
export const VALIDATION_PATTERNS = {
  EMAIL: /.+@.+/,
} as const;