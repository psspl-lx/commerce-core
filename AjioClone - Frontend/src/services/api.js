import axios from 'axios';
import { API_BASE_URL, API_TIMEOUT, AUTH_TOKEN_KEY } from '../utils/constants';

/**
 * Axios instance pre-configured for the CommerceCore API.
 *
 * Base URL is sourced exclusively from the VITE_API_BASE_URL environment variable
 * (falls back to localhost for local development only).
 *
 * All outbound requests automatically include the JWT Authorization header
 * when a token is present in localStorage.
 */
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ─── Request Interceptor ─────────────────────────────────────────────────────
// Attaches the auth token to every outbound request if available.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ─── Response Interceptor ────────────────────────────────────────────────────
// Handles global error scenarios (401 unauthenticated, network errors, etc.)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error;

    if (!response) {
      // Network error — no response received from server
      return Promise.reject(new Error('Network error. Please check your connection.'));
    }

    switch (response.status) {
      case 401:
        // Token expired or invalid — clear local auth state and redirect
        localStorage.removeItem(AUTH_TOKEN_KEY);
        // Avoid circular dependency: dispatch event instead of calling AuthContext directly
        window.dispatchEvent(new CustomEvent('commercecore:auth:unauthorized'));
        break;

      case 403:
        console.warn('[API] Forbidden: insufficient permissions.');
        break;

      case 404:
        console.warn('[API] Resource not found:', response.config?.url);
        break;

      case 422:
        console.warn('[API] Validation error:', response.data);
        break;

      case 500:
        console.error('[API] Internal server error:', response.data);
        break;

      default:
        console.error(`[API] Unexpected error ${response.status}:`, response.data);
    }

    return Promise.reject(error);
  },
);

// ─── Convenience Helpers ─────────────────────────────────────────────────────
// These thin wrappers make the API surface explicit and easy to mock in tests.

export const apiGet = (url, params = {}, config = {}) =>
  api.get(url, { params, ...config });

export const apiPost = (url, data = {}, config = {}) =>
  api.post(url, data, config);

export const apiPut = (url, data = {}, config = {}) =>
  api.put(url, data, config);

export const apiPatch = (url, data = {}, config = {}) =>
  api.patch(url, data, config);

export const apiDelete = (url, config = {}) =>
  api.delete(url, config);

// ─── Auth Module ─────────────────────────────────────────────────────────────

export const authRequestOtp = (data) => apiPost('/v1/auth/request-otp', data);
export const authVerifyOtp = (data) => apiPost('/v1/auth/verify-otp', data);

// ─── Categories Module ────────────────────────────────────────────────────────

export const fetchCategories = (params = {}) => apiGet('/v1/categories', params);
export const fetchCategoryTree = () => apiGet('/v1/categories/tree');
export const fetchCategoryBySlug = (slug) => apiGet(`/v1/categories/${slug}`);

// ─── Banners Module ───────────────────────────────────────────────────────────

export const fetchBanners = (type) => apiGet('/v1/banners', type ? { type } : {});

// ─── Cart Module ──────────────────────────────────────────────────────────────

export const fetchCart = () => apiGet('/v1/cart');
export const apiAddCartItem = (data) => apiPost('/v1/cart/items', data);
export const apiUpdateCartItem = (itemId, data) => apiPut(`/v1/cart/items/${itemId}`, data);
export const apiRemoveCartItem = (itemId) => apiDelete(`/v1/cart/items/${itemId}`);
export const apiClearCart = () => apiDelete('/v1/cart');

// ─── Products Module ──────────────────────────────────────────────────────────

export const fetchProducts = (params = {}) => apiGet('/v1/products', params);
export const fetchProductFilters = (category) => apiGet('/v1/products/filters', category ? { category } : {});
export const fetchProductBySlug = (slug) => apiGet(`/v1/products/${slug}`);

// ─── Wishlist Module ──────────────────────────────────────────────────────────

export const fetchWishlist = () => apiGet('/v1/wishlist');
export const fetchWishlistIds = () => apiGet('/v1/wishlist/ids');
export const apiAddToWishlist = (productId) => apiPost('/v1/wishlist', { productId });
export const apiRemoveFromWishlist = (productId) => apiDelete(`/v1/wishlist/${productId}`);

// ─── Account Module ───────────────────────────────────────────────────────────

export const fetchProfile = () => apiGet('/v1/account/profile');
export const apiUpdateProfile = (data) => apiPut('/v1/account/profile', data);

// ─── Reviews Module ───────────────────────────────────────────────────────────

export const fetchProductReviews = (productId, params = {}) =>
  apiGet(`/v1/products/${productId}/reviews`, params);

export const apiSubmitReview = (productId, data) =>
  apiPost(`/v1/products/${productId}/reviews`, data);

// ─── Coupons Module ───────────────────────────────────────────────────────────

export const apiValidateCoupon = (code, subtotal) =>
  apiPost('/v1/coupons/validate', { code, subtotal });

// ─── Orders Module ────────────────────────────────────────────────────────────

export const fetchAddresses = () => apiGet('/v1/orders/addresses');
export const apiAddAddress = (data) => apiPost('/v1/orders/addresses', data);
export const apiUpdateAddress = (addressId, data) => apiPut(`/v1/orders/addresses/${addressId}`, data);
export const apiDeleteAddress = (addressId) => apiDelete(`/v1/orders/addresses/${addressId}`);

export const apiPlaceOrder = (data) => apiPost('/v1/orders', data);
export const fetchOrders = (params = {}) => apiGet('/v1/orders', params);
export const fetchOrderById  = (orderId) => apiGet(`/v1/orders/${orderId}`);
export const apiCancelOrder  = (orderId) => apiPatch(`/v1/orders/${orderId}/cancel`, {});
export const apiCreateReturn = (orderId, data) => apiPost(`/v1/orders/${orderId}/returns`, data);

export default api;
