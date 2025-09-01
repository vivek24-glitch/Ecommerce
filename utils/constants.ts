export const STORAGE_KEYS = {
  CART: 'ecommerce_cart',
  PRODUCTS: 'ecommerce_products',
  CATEGORIES: 'ecommerce_categories',
} as const;

export const API_ENDPOINTS = {
  BASE_URL: 'https://fakestoreapi.com',
  PRODUCTS: '/products',
  CATEGORIES: '/products/categories',
  CARTS: '/carts',
} as const;

export const ROUTES = {
  HOME: '/',
  PRODUCT_DETAIL: '/product',
  CART: '/cart',
  CHECKOUT: '/checkout',
} as const;

export const CART_LIMITS = {
  MIN_QUANTITY: 1,
  MAX_QUANTITY: 10,
  MAX_PRODUCT_QUANTITY: 5,
} as const;

export const SEARCH_DEBOUNCE_DELAY = 300;

export const ERROR_MESSAGES = {
  FETCH_PRODUCTS: 'Failed to fetch products. Please try again later.',
  FETCH_CATEGORIES: 'Failed to fetch categories. Please try again later.',
  PRODUCT_NOT_FOUND: 'Product not found.',
  CART_UPDATE_ERROR: 'Failed to update cart.',
  CHECKOUT_ERROR: 'Failed to process checkout.',
} as const;

export const SUCCESS_MESSAGES = {
  ITEM_ADDED: 'Item added to cart successfully!',
  ITEM_REMOVED: 'Item removed from cart.',
  QUANTITY_UPDATED: 'Quantity updated.',
  ORDER_PLACED: 'Order placed successfully!',
} as const;