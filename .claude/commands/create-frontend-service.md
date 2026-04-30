# Create Frontend Service

Add new API call functions to the centralized Axios service file in the CommerceCore Frontend.

## Target File
`/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone - Frontend/src/services/api.js`

## Strict Rules
1. ALL API calls MUST be in `src/services/api.js` — never call axios directly in components.
2. Use the pre-configured `api` axios instance — never create a new one.
3. Base URL from `api` instance (set via `VITE_API_URL`) — no hardcoding.
4. Function names: `verbNoun` pattern (e.g., `getProducts`, `createOrder`, `addToCart`).
5. Named exports only.
6. Thin wrappers — no business logic.
7. Group related functions with a section comment.

## Template

```js
// ─── Products ─────────────────────────────────────────────────────────────────
export const getProducts   = (params = {}) => api.get('/api/v1/products', { params });
export const getProductById = (id) => api.get(`/api/v1/products/${id}`);

// ─── Cart ─────────────────────────────────────────────────────────────────────
export const getCart       = () => api.get('/api/v1/cart');
export const addToCart     = (data) => api.post('/api/v1/cart/add', data);
export const removeFromCart = (id) => api.delete(`/api/v1/cart/${id}`);

// ─── Orders ───────────────────────────────────────────────────────────────────
export const createOrder   = () => api.post('/api/v1/orders');
export const getOrders     = () => api.get('/api/v1/orders');

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const loginUser     = (data) => api.post('/api/v1/auth/login', data);
export const registerUser  = (data) => api.post('/api/v1/auth/register', data);
```

## Usage in Components

```jsx
import { getProducts } from '../services/api';

const res = await getProducts({ page: 1, limit: 20, search: 'shirt' });
setProducts(res.data.data);
setPagination(res.data.pagination);
```

## After Adding
Confirm: functions added, endpoint mappings listed, named exports confirmed.

## Examples
- Add getCategories and getCategoryById service functions
- Add getActiveBanners service function
- Add all cart service functions: getCart, addToCart, removeFromCart
