# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

# CommerceCore: Global Development Governance

> **Scope:** Governs BOTH repositories in this workspace.
> - **Frontend:** `AjioClone - Frontend/` → `commerce-core-web` (React 19 + Vite)
> - **Backend:** `AjioClone-Backend/` → `commerce-core-api` (Node.js + Express 5 + PostgreSQL)
>
> Every Claude Code session MUST read and follow all rules here before writing any code.

---

## 0. Development Commands

### Frontend (`AjioClone - Frontend/`)

```bash
npm run dev        # start Vite dev server on http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview production build
npm run lint       # ESLint
```

### Backend (`AjioClone-Backend/`)

```bash
npm run dev        # start with nodemon (auto-restart on file change)
npm start          # production start (node src/server.js)
```

### Database Migrations

Migrations live in `AjioClone-Backend/src/migrations/` and are plain SQL files run **manually** in order against PostgreSQL:

```bash
psql -U <DB_USER> -d commerce_core_db -f src/migrations/001_create_users_table.sql
psql -U <DB_USER> -d commerce_core_db -f src/migrations/002_add_mobile_auth.sql
# ... run each file in numeric order
```

> No test runner is configured in this project.

---

## 1. Project Overview

**Project:** CommerceCore — Full-stack e-commerce web portal  
**Stack:** React | Node.js/Express | PostgreSQL | JWT | Axios  
**Goal:** Production-grade architecture: clean code, secure APIs, reliable DB, maintainable structure.

---

## 2. System Architecture

```
Browser
  └─► React Frontend (Vite + React Router v7 + Axios)
        └─► src/services/api.js  [ALL API calls here]
              └─► Express REST API  /api/v1/*
                    ├─► authMiddleware (JWT verify)
                    ├─► Controllers   (parse req → call service → send res)
                    ├─► Services      (business logic)
                    ├─► Models        (SQL queries via pg)
                    └─► PostgreSQL    (indexed, relational schema)
```

**Separation of Concerns (MANDATORY):**
- Frontend: UI rendering + state + API calls only
- Backend: business logic + DB access + validation + security only
- Zero business logic in frontend; zero UI logic in backend

---

## 3. Repository Paths

| Layer    | Service Name         | Path |
|----------|----------------------|------|
| Frontend | `commerce-core-web`  | `/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone - Frontend` |
| Backend  | `commerce-core-api`  | `/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone-Backend` |

---

## 4. Frontend Architecture Rules

**Tech:** React 19 · Vite · React Router v7 · Axios · Context API

### Mandatory Folder Structure

```
src/
├── assets/         # static images, icons
├── components/     # reusable UI (Navbar, Loader, ProductCard, SearchBar, etc.)
├── context/        # AuthContext.jsx, CartContext.jsx
├── hooks/          # custom hooks (useCart, useAuth, useFetch, etc.)
├── pages/          # route-level views (Login, Register, ProductList, etc.)
├── routes/         # AppRoutes.jsx — all routes defined here only
├── services/       # api.js — Axios instance + all API call functions
├── styles/         # global.css + component CSS files
├── utils/          # constants.js, validators.js, helpers
├── App.jsx         # root: providers + Navbar + AppRoutes
└── main.jsx        # Vite entry point
```

### Component Rules

- **ALWAYS** use functional components — class components are FORBIDDEN
- **ALWAYS** use React hooks (`useState`, `useEffect`, `useContext`, `useCallback`, `useMemo`)
- **NEVER** write business logic in page or component files — extract to hooks or services
- **ALWAYS** keep components focused: one responsibility per component
- **NEVER** use inline styles — use CSS files
- **ALWAYS** handle `loading` and `error` states for every component fetching data
- **ALWAYS** show user-friendly error messages — never raw API error objects
- **NEVER** block UI — use Loader/Spinner during async operations

### API Service Rules

- **ALL** API calls MUST go through `src/services/api.js` only
- Axios base URL from `import.meta.env.VITE_API_URL` — **never** hardcode URLs
- **NEVER** call `fetch()` or `axios` directly inside components
- JWT tokens attached via Axios request interceptors only
- Handle 401 centrally in interceptor (auto-logout + redirect to `/login`)

### State Management Rules

- Global state via React Context API only (AuthContext, CartContext)
- **NEVER** use Redux unless explicitly approved
- Context providers in `src/context/` only
- Custom hooks encapsulating context in `src/hooks/` only

### Environment Variables (Frontend)

- Prefix: `VITE_` — access via `import.meta.env.VITE_VARIABLE_NAME`
- **NEVER** commit `.env` — always maintain `.env.example`
- Required:
  ```
  VITE_API_URL=http://localhost:5000
  ```

### Routing Rules

- All route definitions in `src/routes/AppRoutes.jsx` only
- Protected routes via `src/components/ProtectedRoute.jsx`
- **NEVER** define routes inline in `App.jsx` or page files

---

## 5. Backend Architecture Rules

**Tech:** Node.js · Express 5 · PostgreSQL (pg) · JWT · bcrypt · Helmet · Morgan · dotenv

### Mandatory Folder Structure

```
src/
├── config/
│   └── db.js                  # pg Pool configuration
├── controllers/               # HTTP layer only: parse req → call service → res.json()
│   ├── authController.js
│   ├── productController.js
│   ├── cartController.js
│   ├── orderController.js
│   ├── categoryController.js
│   └── bannerController.js
├── middleware/
│   ├── authMiddleware.js      # JWT verification → req.user
│   ├── errorMiddleware.js     # global error handler
│   └── notFoundMiddleware.js  # 404 catch-all
├── models/                    # SQL query functions (data access layer)
│   ├── userModel.js
│   ├── productModel.js
│   ├── cartModel.js
│   ├── orderModel.js
│   ├── categoryModel.js
│   └── bannerModel.js
├── routes/                    # Express routers — attach middleware + controllers
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   ├── orderRoutes.js
│   ├── categoryRoutes.js
│   └── bannerRoutes.js
├── services/                  # ALL business logic lives here
│   ├── authService.js
│   ├── productService.js
│   ├── cartService.js
│   ├── orderService.js
│   ├── categoryService.js
│   └── bannerService.js
├── migrations/                # ordered SQL migration files — run manually in sequence
│   ├── 001_create_users_table.sql
│   └── 002_add_mobile_auth.sql
├── utils/
│   ├── AppError.js            # custom error class with statusCode
│   ├── logger.js              # application-level logger
│   └── responseHandler.js     # centralized response formatter
├── app.js                     # Express setup (middleware order + routes)
└── server.js                  # HTTP listen on PORT
```

### Controller Rules

- Controllers: parse `req` → call service → call `res.json()` ONLY
- **NEVER** write SQL or business logic in controllers
- **ALWAYS** wrap in `try/catch` and pass errors to `next(error)`
- Max ~20 lines per controller function

### Service Rules

- Services contain ALL business logic and data transformation
- Services call model functions for DB access
- **NEVER** import `req` or `res` in services — they are framework-agnostic
- Throw errors with descriptive messages and HTTP status codes via `AppError`

### Route Rules

- Routes: attach middleware + point to controller functions ONLY
- **NEVER** write business logic or SQL in route files
- All routes prefixed `/api/v1/<folder>/` (e.g., `/api/v1/auth/`, `/api/v1/products/`)
- Protected routes MUST apply `authMiddleware` before controller

### Middleware Order in `app.js`

```
cors → OPTIONS preflight handler → helmet → morgan → express.json() → routes → notFoundMiddleware → errorMiddleware
```

> **Note:** CORS must be registered **before** helmet in Express 5 to ensure CORS headers are present on preflight responses. The manual OPTIONS handler runs immediately after `cors()` to guarantee headers on all preflight requests.

### Environment Variables (Backend)

- All secrets via `process.env` + `dotenv` — **NEVER** hardcoded
- **NEVER** commit `.env` — always maintain `.env.example`
- Required:
  ```
  PORT=5000
  DB_HOST=localhost
  DB_PORT=5432
  DB_USER=your_db_user
  DB_PASSWORD=your_db_password
  DB_NAME=commerce_core_db
  JWT_SECRET=your_jwt_secret_key
  JWT_EXPIRES_IN=7d
  NODE_ENV=development
  ```

---

## 6. Database Standards (PostgreSQL)

### Schema Rules

- Every table MUST have these compulsory fields:
  - `id UUID PRIMARY KEY DEFAULT gen_random_uuid()`
  - `status VARCHAR(50) DEFAULT 'active'`
  - `created_by UUID REFERENCES users(id)` (nullable for self-registration)
  - `created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`
  - `updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`
- Every FK: `REFERENCES table(id)` with appropriate `ON DELETE` action
- Passwords: ONLY store `password_hash` — plain-text FORBIDDEN
- Monetary values: `NUMERIC(10,2)`

### Canonical Table Definitions

```sql
CREATE TABLE users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            VARCHAR(100),                    -- nullable: set during OTP setup
  email           VARCHAR(150) UNIQUE,             -- nullable: optional in OTP flow
  password_hash   TEXT,                            -- nullable: OTP flow does not use passwords
  mobile_number   VARCHAR(20) UNIQUE,              -- primary identifier in OTP auth flow
  gender          VARCHAR(20),                     -- nullable: set during OTP setup
  status          VARCHAR(50) DEFAULT 'active',
  created_by      UUID REFERENCES users(id),
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Indexes: idx_users_email, idx_users_mobile

CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'active',
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(200) NOT NULL,
  description TEXT,
  category_id UUID REFERENCES categories(id),
  brand VARCHAR(100),
  actual_price NUMERIC(10,2) NOT NULL,
  offer_price NUMERIC(10,2) NOT NULL,
  discount_percentage INTEGER,
  rating NUMERIC(2,1) DEFAULT 0,
  rating_count INTEGER DEFAULT 0,
  stock INTEGER DEFAULT 0,
  image_url TEXT,
  status VARCHAR(50) DEFAULT 'active',
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cart (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  status VARCHAR(50) DEFAULT 'active',
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  total_amount NUMERIC(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'active',
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'active',
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE banners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(200) NOT NULL,
  image_url TEXT NOT NULL,
  redirect_url TEXT,
  display_order INTEGER DEFAULT 0,
  status VARCHAR(50) DEFAULT 'active',
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Mandatory Indexes

```sql
CREATE INDEX idx_products_name ON products(name);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_brand ON products(brand);
CREATE INDEX idx_products_price ON products(offer_price);
CREATE INDEX idx_cart_user ON cart(user_id);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_order_items_order ON order_items(order_id);
```

### Query Rules

- Parameterized queries ONLY — `$1, $2, ...` with `pg` — NO string concatenation
- SQL injection prevention: non-negotiable
- Use transactions for multi-step operations (e.g., checkout: create order + order_items + clear cart)
- Select only needed columns — avoid `SELECT *` in production

---

## 7. API Design Standards

### Versioning

- Prefix: `/api/v1/` — current version is `v1`
- Breaking changes → introduce `/api/v2/` — NEVER modify existing versioned routes

### Complete Endpoint Reference

| Method | Endpoint                    | Auth | Description              |
|--------|-----------------------------|------|--------------------------|
| POST   | /api/v1/auth/request-otp    | No   | Send OTP to mobile number |
| POST   | /api/v1/auth/verify-otp     | No   | Verify OTP → get JWT     |
| GET    | /api/v1/products            | No   | List products (filtered) |
| GET    | /api/v1/products/:id        | No   | Get single product       |
| POST   | /api/v1/cart/add            | Yes  | Add item to cart         |
| GET    | /api/v1/cart                | Yes  | Get user cart            |
| DELETE | /api/v1/cart/:id            | Yes  | Remove cart item         |
| POST   | /api/v1/orders              | Yes  | Create order (checkout)  |
| GET    | /api/v1/orders              | Yes  | Get user orders          |
| GET    | /api/v1/categories          | No   | List all categories      |
| GET    | /api/v1/banners             | No   | List active banners      |
| GET    | /api/v1/wishlist            | Yes  | Get user wishlist        |
| POST   | /api/v1/wishlist            | Yes  | Add item to wishlist     |
| DELETE | /api/v1/wishlist/:id        | Yes  | Remove wishlist item     |
| GET    | /api/v1/account/profile     | Yes  | Get user profile         |
| PUT    | /api/v1/account/profile     | Yes  | Update user profile      |
| GET    | /api/v1/account/addresses   | Yes  | List user addresses      |
| POST   | /api/v1/account/addresses   | Yes  | Add address              |
| PUT    | /api/v1/account/addresses/:id | Yes | Update address          |
| DELETE | /api/v1/account/addresses/:id | Yes | Delete address          |
| GET    | /api/health                 | No   | Health check             |

### Standard Response Format (MANDATORY for ALL endpoints)

```json
// Success
{ "status": "success", "message": "...", "data": {} }

// Paginated
{ "status": "success", "message": "...", "data": [],
  "pagination": { "page": 1, "limit": 20, "total": 150, "totalPages": 8 } }

// Error
{ "status": "error", "message": "...", "errors": [] }
```

- Use `responseHandler.js` to build ALL responses
- **NEVER** return raw DB errors, stack traces, or inconsistent shapes

### HTTP Status Codes

| Code | When |
|------|------|
| 200  | Successful GET / DELETE / Update |
| 201  | Successful resource creation |
| 400  | Validation failure / bad input |
| 401  | Missing or invalid JWT |
| 403  | Valid token, insufficient permission |
| 404  | Resource not found |
| 409  | Conflict (e.g., email exists) |
| 500  | Unexpected server error |

---

## 8. Pagination Rules

- ALL list endpoints MUST paginate — default `page=1`, `limit=20`, max `limit=100`
- Always return `pagination` object in response
- SQL: `LIMIT $1 OFFSET $2` where `OFFSET = (page-1) * limit`

---

## 9. Search Rules

- Endpoint: `GET /api/v1/products?search=keyword`
- Case-insensitive using PostgreSQL `ILIKE`
- Fields: `name`, `brand`, `description`
- SQL pattern: `WHERE (name ILIKE $1 OR brand ILIKE $1 OR description ILIKE $1)` where `$1 = '%keyword%'`
- Combine search + filters + pagination in a single query

---

## 10. Filter Rules

- All filters via GET query params on `GET /api/v1/products`

| Parameter   | Type    | Description              |
|-------------|---------|--------------------------|
| category_id | integer | Filter by category       |
| min_price   | float   | Minimum offer_price      |
| max_price   | float   | Maximum offer_price      |
| brand       | string  | Brand (case-insensitive) |
| rating      | float   | Minimum rating           |
| in_stock    | boolean | Only in-stock items      |
| search      | string  | Keyword search           |
| page        | integer | Pagination page          |
| limit       | integer | Items per page           |

- Build WHERE clause dynamically — add condition only when parameter is provided
- Validate and sanitize all filter values before SQL

---

## 11. Rating System Rules

- `rating` column: `NUMERIC(2,1)` — range `0.0` to `5.0`
- `rating_count`: `INTEGER`
- Validate: `rating >= 0 AND rating <= 5`
- Display: 1 decimal place in frontend
- Update formula: `new_avg = ((old_avg * old_count) + new_rating) / (old_count + 1)`

---

## 12. Pricing System Rules

- `actual_price`: original price (displayed struck-through in UI)
- `offer_price`: selling price (must be ≤ actual_price)
- `discount_percentage`: pre-calculated integer — `ROUND(((actual_price - offer_price) / actual_price) * 100)`
- Validation: `actual_price > 0`, `offer_price > 0`, `offer_price <= actual_price`
- Frontend: show both prices + discount badge when `discount_percentage > 0`

---

## 13. Authentication Rules

- Auth uses **Mobile OTP** flow — no email/password registration (see §28)
- JWT via `jsonwebtoken` — expiry from `JWT_EXPIRES_IN` env var (default: `7d`)
- JWT payload: `{ id }` (user UUID only) — authMiddleware fetches fresh user from DB on each request
- `authMiddleware.js`: extract Bearer token → verify with `JWT_SECRET` → `userModel.findUserById` → attach `req.user` → return `401` on failure
- bcrypt is available for any future password feature but is **not used in the current OTP flow**
- **NEVER** store or return `password_hash` in any API response
- OTP stored in server-side in-memory Map with 5-minute TTL — replace with Redis for production
- Dev bypass: OTP `'1234'` always passes verification (remove for production)
- Frontend stores token in `localStorage` under key `commercecore_auth_token` (acceptable for MVP)

---

## 14. Security Rules

- `helmet()` MUST be first middleware in `app.js`
- CORS configured via env var for production (restrict origins)
- All `req.body` fields validated before processing
- Parameterized queries only — SQL injection FORBIDDEN
- No secrets in source code or committed `.env`
- HTTPS required for all production deployments
- Apply `express-rate-limit` on auth endpoints for production

---

## 15. Validation Rules

- Validate in service layer (not routes/controllers)
- Return `400` with `errors` array for validation failures
- Email: standard email regex
- Password: minimum 8 characters
- Prices: positive numbers
- Quantity: positive integer
- IDs: positive integer
- NEVER trust client-supplied data — always validate server-side

---

## 16. Error Handling Rules

### Backend

- ALL async controllers: `try/catch` → `next(error)`
- `errorMiddleware.js`: single place to convert errors to HTTP responses
- Custom `AppError` class with `statusCode` and `message`:
  ```js
  class AppError extends Error {
    constructor(message, statusCode) { super(message); this.statusCode = statusCode; }
  }
  ```
- Log 5xx with full stack trace; return 4xx with user-friendly message only

### Frontend

- ALL API calls in `try/catch`
- Show toast/alert on error — never `console.error` only
- Network errors → "Network error. Please check your connection."
- 401 responses → auto-logout + redirect to `/login`

---

## 17. Logging Rules

- HTTP request logging: `morgan` (already in `app.js`)
- App-level logging: `logger.js` in `src/utils/`
- Log levels: `error`, `warn`, `info`, `debug`
- ALWAYS log: server start, DB connection success/failure, 5xx errors
- NEVER log: passwords, JWT tokens, or sensitive user data
- Production: `morgan('combined')` | Development: `morgan('dev')`

---

## 18. Naming Conventions

| Item             | Convention     | Example                      |
|------------------|----------------|------------------------------|
| React component  | PascalCase.jsx | `ProductCard.jsx`            |
| React hook       | camelCase.js   | `useCart.js`                 |
| JS module        | camelCase.js   | `authService.js`, `api.js`   |
| CSS file         | PascalCase.css | `Navbar.css`                 |
| DB table/column  | snake_case     | `order_items`, `category_id` |
| JS variables     | camelCase      | `totalAmount`                |
| JS constants     | UPPER_SNAKE    | `MAX_PAGE_LIMIT`             |
| API parameters   | snake_case     | `category_id`, `offer_price` |

---

## 19. Performance Rules

- Paginate ALL list endpoints — no unbounded queries
- ALL filterable/searchable columns MUST be indexed
- Select only needed columns — no `SELECT *` in production
- Use JOINs instead of N+1 queries
- Frontend: `useCallback`/`useMemo` to prevent unnecessary re-renders
- Minimize API calls — batch related data in single requests where possible

---

## 20. Testing Rules

### Manual Checklist

- [ ] Register a new user
- [ ] Login with registered user
- [ ] View product listing (with filters + search + pagination)
- [ ] View product detail page
- [ ] Add product to cart (requires auth)
- [ ] View cart + remove item
- [ ] Complete checkout (creates order + order_items)
- [ ] View order history
- [ ] View categories
- [ ] View banners
- [ ] Health endpoint returns 200

### API Testing (Postman)

- All endpoints: valid + invalid inputs
- Correct HTTP status codes
- Response body matches standard format
- Protected endpoints without token → 401
- Expired token → 401

### Frontend Testing

- Forms show validation errors on empty/invalid submit
- Loading states visible during API calls
- Error states show user-friendly messages

---

## 21. Git Workflow

### Branch Strategy

```
main          → Production-ready code only
develop       → Integration branch (all features merge here first)
feature/<module>  → Individual feature development
bugfix/<issue>    → Bug fixes
hotfix/<issue>    → Critical production hotfixes (merges to main + develop)
release/<version> → Release preparation
```

**Branch Naming Rules:**
- `feature/<module>` — e.g., `feature/product-search`
- `bugfix/<issue>` — e.g., `bugfix/cart-quantity`
- `hotfix/<issue>` — e.g., `hotfix/auth-token-expiry`
- `release/<version>` — e.g., `release/1.0.0`

### Commit Convention (Conventional Commits)

```
feat: add product search endpoint
fix: resolve cart quantity not updating
chore: update express to v5.2
docs: update README with setup instructions
refactor: extract auth logic to service layer
```

- Format: `type(scope): description` — max 72 chars subject line
- NEVER commit: `node_modules/`, `.env`, `dist/`, `.DS_Store`
- ALWAYS commit: `.env.example` with placeholder values
- PRs target `develop` — never direct to `main`

---

## 22. Environment Variable Rules

- `.env` → real values, NEVER committed, in `.gitignore`
- `.env.example` → placeholders, ALWAYS committed
- Frontend: `VITE_API_BASE_URL=http://localhost:5000/api`
- Backend: `PORT`, `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `NODE_ENV`

---

## 23. Deployment Readiness Checklist

- [ ] `NODE_ENV=production` set in server environment
- [ ] All env vars configured in hosting platform
- [ ] CORS origins restricted to production frontend URL
- [ ] `.env` and `node_modules` NOT in repository
- [ ] `GET /api/health` returns 200
- [ ] Frontend `npm run build` completes without errors
- [ ] Backend `npm start` starts without errors
- [ ] All endpoints tested in staging

---

## 24. Common Mistakes to AVOID

| ❌ Don't | ✅ Do Instead |
|---------|--------------|
| Hardcode API URLs | Use `VITE_API_BASE_URL` via `api.js` |
| Write SQL in controllers | Models → called by services |
| Write logic in routes | Use service layer |
| Return raw DB errors | Use errorMiddleware + AppError |
| Commit `.env` | Commit `.env.example` only |
| Use `SELECT *` in production | Select only needed columns |
| Store plain-text passwords | bcrypt with salt ≥ 10 |
| Duplicate API call logic | Centralize in `api.js` |
| Class components | Functional components + hooks |
| Skip loading/error states | Always handle both |
| Ignore pagination | Paginate ALL list endpoints |

---

## 25. Critical Module Checklist

| Module         | Frontend                          | Backend Controller          | DB Table(s)            |
|----------------|-----------------------------------|-----------------------------|------------------------|
| Authentication | context/AuthContext.jsx           | authController.js           | users                  |
| Products       | pages/ProductList.jsx, ProductDetails.jsx | productController.js | products              |
| Cart           | pages/Cart.jsx, context/CartContext.jsx | cartController.js    | cart                   |
| Orders         | pages/Checkout.jsx                | orderController.js          | orders, order_items    |
| Categories     | components/CategoryList.jsx       | categoryController.js       | categories             |
| Banners        | components/BannerCarousel.jsx     | bannerController.js         | banners                |
| Search         | components/SearchBar.jsx          | productController (params)  | -                      |
| Filter         | components/FilterPanel.jsx        | productController (params)  | -                      |
| Wishlist       | pages/Wishlist.jsx, context/WishlistContext.jsx | wishlistRoutes.js | — (wishlistModel.js) |
| Account        | pages/Profile.jsx, pages/AddressBook.jsx, components/AccountLayout.jsx | accountRoutes.js | users |
| Rating         | components/RatingBadge.jsx        | products table columns      | products               |
| Pricing        | components/PriceBadge.jsx         | products table columns      | products               |
| Health Check   | -                                 | app.js GET /api/health      | -                      |

---

## 26. Code Quality Rules

- Max function length: 30 lines — extract helpers if longer
- No unused variables, imports, or dead code
- No commented-out code blocks in committed files
- JSDoc comments on all functions and complex logic
- Use `const` by default; `let` only when reassignment needed; NEVER `var`
- ES6+: arrow functions, destructuring, template literals, optional chaining (`?.`)
- `async/await` only — no `.then().catch()` chains in new code

---

---

## 27. Design System (Ajio Theme)

The CommerceCore frontend follows an **Ajio-inspired design system**. All tokens are defined in two places that must be kept in sync:
- **CSS variables:** `src/styles/global.css` (`:root`)
- **JS constants:** `src/utils/theme.js` (for use in JSX inline styles)

### Core Design Tokens

| Token | Value | Usage |
|---|---|---|
| `--color-primary` | `#866528` | All CTA buttons (ADD TO BAG, CONTINUE) |
| `--color-brand` | `#2C4152` | Logo, headings, top bar, brand names |
| `--color-accent` | `#E31837` | Prices, sale badges, active states |
| `--color-success` | `#27AE60` | Discount %, offer price label |
| `--color-bg` | `#F5F5F5` | Page background |
| `--color-border` | `#EBEBEB` | All dividers and card borders |
| `--font-body` | `'Source Sans Pro'` | All body text, labels, inputs |
| `--font-heading` | `'Lora'` | Promotional/hero headings only |
| `--radius-none` | `0px` | Product cards (sharp corners) |
| `--navbar-height` | `88px` | Total height: topbar (32px) + main nav (56px) |

### Component Rules

- **Buttons:** Flat (no border-radius), UPPERCASE, letter-spaced, `#866528` fill.
- **Inputs:** Bottom-border only (`border-bottom: 1px solid #ccc`), transparent background.
- **Product Cards:** Sharp corners, 3:4 portrait image ratio, brand in ALL CAPS dark navy, price+discount row.
- **Navbar:** Two rows — dark navy topbar (32px) + white main nav (56px) with search bar.

### Reusable Components

| Component | File | Description |
|---|---|---|
| `ProductCard` | `src/components/ProductCard.jsx` | Ajio-style product tile |
| `Navbar` | `src/components/Navbar.jsx` | Two-row nav with topbar |

### Updating the Theme

1. Change the CSS variable in `src/styles/global.css`
2. Change the matching JS constant in `src/utils/theme.js`
3. **Never** use hard-coded color values in component files — always use CSS variables or theme constants.

---

## 28. Authentication Flow (Mobile OTP)

The authentication uses a **Mobile Number + OTP** flow (matching Ajio):

| Step | Endpoint | Description |
|---|---|---|
| 1 | `POST /api/v1/auth/request-otp` | Send `{ mobile_number }` → get OTP |
| 2 | `POST /api/v1/auth/verify-otp` | Send `{ mobile_number, otp }` → get JWT |

- OTP is a 4-digit code stored in server-side in-memory cache (5-minute TTL).
- In development, the OTP is returned in the API response (`data.otp`) for easy testing.
- New users are auto-created on first OTP verify.
- No separate `/register` route — sign-in and sign-up are the same flow.

---

*Last Updated: 2026-05-11 | Version: 1.5.0 | Project: CommerceCore | Repo: commerce-core | DB: commerce_core_db | Backend: commerce-core-api (port 5000) | Frontend: commerce-core-web (port 5173)*

