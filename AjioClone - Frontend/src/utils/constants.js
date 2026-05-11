/**
 * Application-wide constants
 * All values must be derived from environment variables or be truly constant.
 * Never hardcode sensitive values here.
 */

// ─── API ────────────────────────────────────────────────────────────────────
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const API_TIMEOUT = 15000; // ms

// ─── Auth ───────────────────────────────────────────────────────────────────
export const AUTH_TOKEN_KEY = 'commercecore_auth_token';
export const AUTH_USER_KEY = 'commercecore_user';

// ─── Pagination ─────────────────────────────────────────────────────────────
export const DEFAULT_PAGE_SIZE = 20;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

// ─── Routes ─────────────────────────────────────────────────────────────────
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  PRODUCTS: '/products',
  PRODUCT_DETAILS: '/products/:slug',
  CART: '/cart',
  CHECKOUT: '/checkout',
  TERMS: '/terms',
  PRIVACY: '/privacy',
  SALE: '/sale',
  BRANDS: '/brands',
  SHOP_CATEGORY: '/shop/:categorySlug',
  NOT_FOUND: '*',
};

// ─── Product ─────────────────────────────────────────────────────────────────
export const PRODUCT_SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'What\'s New' },
  { value: 'rating', label: 'Customer Rating' },
];

export const PRODUCT_CATEGORIES = [
  'Men',
  'Women',
  'Kids',
  'Sports',
  'Footwear',
  'Accessories',
  'Home & Kitchen',
];

// ─── Cart ────────────────────────────────────────────────────────────────────
export const MAX_CART_QUANTITY = 10;

// ─── Toast / Notification Durations ─────────────────────────────────────────
export const TOAST_DURATION = 3000; // ms

// ─── App Metadata ────────────────────────────────────────────────────────────
export const APP_NAME = 'CommerceCore';
export const APP_VERSION = '1.0.0';
