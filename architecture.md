# CommerceCore — Architecture Document

> **Last Updated:** 2026-05-04 | **Version:** 1.0.0
> Governs the full-stack architecture of the CommerceCore e-commerce platform.

---

## 1. Project Identity

| Property | Value |
|---|---|
| Project Name | CommerceCore |
| Type | Full-stack MVP e-commerce web portal |
| Style Reference | Ajio.com |
| Frontend Service | `commerce-core-web` |
| Backend Service | `commerce-core-api` |
| Database | `commerce_core_db` (PostgreSQL) |
| Backend Port | `5000` |
| Frontend Port | `5174` (Vite dev) |

---

## 2. Repository Structure

```
AjioClone/                          ← Git root / workspace
├── CLAUDE.md                       ← Governance document (read first)
├── architecture.md                 ← THIS FILE
├── skills.md                       ← Slash command catalog
├── ajio_clone_mvp_project_document.md ← Original MVP spec
├── docs/                           ← Additional documentation
├── .claude/
│   └── commands/                   ← Claude Code slash commands
├── AjioClone - Frontend/           ← commerce-core-web (React 19 + Vite)
└── AjioClone-Backend/              ← commerce-core-api (Node.js + Express 5)
```

---

## 3. System Architecture

```
Browser (React SPA)
  └─► React 19 + Vite (port 5174)
        └─► src/services/api.js  ← ALL API calls via Axios
              └─► Express 5 REST API  /api/v1/*  (port 5000)
                    ├─► helmet → cors → morgan → express.json()
                    ├─► authMiddleware (JWT verify → req.user)
                    ├─► Controllers  (parse req → call service → send res)
                    ├─► Services     (all business logic lives here)
                    ├─► Models       (SQL queries via pg Pool)
                    └─► PostgreSQL   (commerce_core_db)
```

---

## 4. Tech Stack

### Frontend
| Technology | Version | Role |
|---|---|---|
| React | 19.x | UI framework |
| Vite | 8.x | Build tool + dev server |
| React Router | v7.x | Client-side routing |
| Axios | 1.x | HTTP client |
| Context API | (built-in) | Global state |

### Backend
| Technology | Version | Role |
|---|---|---|
| Node.js | LTS | Runtime |
| Express | 5.x | Web framework |
| jsonwebtoken | 9.x | JWT authentication |
| bcrypt | 6.x | Password hashing |
| pg | 8.x | PostgreSQL client (pool) |
| helmet | 8.x | Security headers |
| morgan | 1.x | HTTP request logging |
| cors | 2.x | Cross-origin policy |
| dotenv | 17.x | Environment config |

### Database
| Technology | Details |
|---|---|
| PostgreSQL | Primary datastore |
| pgcrypto | UUID generation (`gen_random_uuid()`) |
| Migrations | `/src/migrations/*.sql` — run manually in order |

---

## 5. Frontend Architecture

### Folder Structure
```
AjioClone - Frontend/
└── src/
    ├── assets/         ← static images, icons
    ├── components/     ← reusable UI (Navbar, Loader, ProductCard, etc.)
    ├── context/        ← AuthContext.jsx, CartContext.jsx
    ├── hooks/          ← custom hooks (useAuth, useCart, useFetch)
    ├── pages/          ← route-level views
    ├── routes/         ← AppRoutes.jsx (ALL routes defined here)
    ├── services/       ← api.js (Axios instance + ALL API call functions)
    ├── styles/         ← global.css + component CSS
    ├── utils/          ← constants.js, validators.js, theme.js
    ├── App.jsx         ← root: BrowserRouter > AuthProvider > CartProvider > Navbar > AppRoutes
    └── main.jsx        ← Vite entry point
```

### Key Files
| File | Purpose | Status |
|---|---|---|
| `src/services/api.js` | Axios instance, interceptors, all API functions | Done |
| `src/context/AuthContext.jsx` | Auth state (user, token, login, logout) via useReducer | Done |
| `src/context/CartContext.jsx` | Cart state (items, coupon, totals) via useReducer | Done (local only) |
| `src/routes/AppRoutes.jsx` | All route definitions, ProtectedRoute wiring | Done |
| `src/components/Navbar.jsx` | Ajio-style 2-row navbar (topbar + main nav) | Done |
| `src/components/ProtectedRoute.jsx` | Redirects unauthenticated users to /login | Done |
| `src/pages/Login.jsx` | 3-step OTP modal (mobile → setup → otp) | Done |
| `src/pages/ProductList.jsx` | Product grid + filter sidebar | Partial (dummy data) |
| `src/pages/ProductDetails.jsx` | Single product detail view | Stub |
| `src/pages/Cart.jsx` | Shopping cart (local CartContext) | Partial (not API-backed) |
| `src/pages/Checkout.jsx` | Checkout flow | Stub |
| `src/components/ProductCard.jsx` | Ajio-style product tile | Done |
| `src/utils/constants.js` | API URL, routes, auth keys, product constants | Done |
| `src/utils/theme.js` | Design system tokens (mirrors global.css) | Done |

### Route Map
| Path | Component | Auth Required |
|---|---|---|
| `/` | Redirects to `/products` | No |
| `/login` | Login (OTP modal) | No |
| `/products` | ProductList | No |
| `/products/:id` | ProductDetails | No |
| `/cart` | Cart | Yes |
| `/checkout` | Checkout | Yes |
| `/terms` | TermsAndConditions | No |
| `/privacy` | PrivacyPolicy | No |
| `*` | NotFound | No |

### Auth Flow (Mobile OTP — Ajio Style)
```
1. User enters 10-digit mobile number → POST /api/v1/auth/request-otp
2a. If new user → setup screen (name, gender, email, terms)
2b. If existing user → OTP entry screen
3. User enters 4-digit OTP → POST /api/v1/auth/verify-otp
4. Success → JWT token stored in localStorage → navigate to /products
```

### Environment Variables (Frontend)
```
VITE_API_BASE_URL=http://localhost:5000/api   ← used in constants.js
```

---

## 6. Backend Architecture

### Folder Structure
```
AjioClone-Backend/
└── src/
    ├── config/
    │   └── db.js                   ← pg Pool (reads env vars)
    ├── controllers/                ← HTTP layer: parse req → call service → res.json()
    │   ├── authController.js       ← requestOtp, verifyOtp
    │   ├── productController.js    ← [STUB]
    │   ├── cartController.js       ← [STUB]
    │   └── orderController.js      ← [STUB]
    ├── middleware/
    │   ├── authMiddleware.js       ← JWT verify → req.user → 401 on fail
    │   ├── errorMiddleware.js      ← global error handler
    │   └── notFoundMiddleware.js   ← 404 catch-all
    ├── migrations/                 ← ordered SQL migration files
    │   ├── 001_create_users_table.sql
    │   └── 002_add_mobile_auth.sql
    ├── models/                     ← SQL query functions only
    │   ├── userModel.js            ← createUserWithMobile, findByMobile, findById, etc.
    │   ├── productModel.js         ← [STUB]
    │   ├── cartModel.js            ← [STUB]
    │   └── orderModel.js           ← [STUB]
    ├── routes/                     ← Express routers: middleware + controllers
    │   ├── authRoutes.js           ← POST /request-otp, POST /verify-otp
    │   ├── productRoutes.js        ← [STUB — routes commented out]
    │   ├── cartRoutes.js           ← [STUB — routes commented out]
    │   └── orderRoutes.js          ← [STUB — routes commented out]
    ├── services/                   ← ALL business logic
    │   ├── authService.js          ← OTP cache, requestOtp, verifyOtp, generateToken
    │   ├── productService.js       ← [STUB]
    │   ├── cartService.js          ← [STUB]
    │   └── orderService.js         ← [STUB]
    ├── utils/
    │   ├── AppError.js             ← Custom error with statusCode
    │   ├── logger.js               ← App-level logging
    │   └── responseHandler.js      ← sendSuccess / sendError
    ├── app.js                      ← Express setup (middleware + routes)
    └── server.js                   ← HTTP listen on PORT
```

### Middleware Order (app.js)
```
cors → OPTIONS preflight handler → helmet → morgan → express.json()
  → /api/health
  → /api/v1/auth
  → /api/v1/products
  → /api/v1/cart
  → /api/v1/orders
  → notFoundMiddleware
  → errorMiddleware
```

### Missing Modules (Not Yet Created)
The following backend modules exist in CLAUDE.md spec but have not been built:
- `categoryController.js`, `categoryService.js`, `categoryModel.js`, `categoryRoutes.js`
- `bannerController.js`, `bannerService.js`, `bannerModel.js`, `bannerRoutes.js`

### Environment Variables (Backend)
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

## 7. Database Schema

### Current State
The database was set up via two migrations:
1. `001_create_users_table.sql` — creates base users table
2. `002_add_mobile_auth.sql` — adds `mobile_number`, makes email/password nullable for OTP flow

### Active Users Table Schema
```sql
users (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name           VARCHAR(100),          -- nullable (set during OTP setup)
  email          VARCHAR(150) UNIQUE,   -- nullable (optional in OTP flow)
  password_hash  TEXT,                  -- nullable (OTP flow doesn't use passwords)
  mobile_number  VARCHAR(20) UNIQUE,    -- PRIMARY identifier in OTP flow
  gender         VARCHAR(20),           -- nullable (set during OTP setup)
  status         VARCHAR(50) DEFAULT 'active',
  created_by     UUID REFERENCES users(id),
  created_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
Indexes: idx_users_email, idx_users_mobile
```

### Pending Migrations (Need to be Created)
| Migration | Tables | Status |
|---|---|---|
| 003_create_categories | categories | Pending |
| 004_create_products | products | Pending |
| 005_create_cart | cart | Pending |
| 006_create_orders | orders, order_items | Pending |
| 007_create_banners | banners | Pending |
| 008_create_indexes | all performance indexes | Pending |

### Target Schema (from CLAUDE.md)
See CLAUDE.md Section 6 for full canonical SQL. Key tables: users, categories, products, cart, orders, order_items, banners.

---

## 8. API Design

### Base URL
```
/api/v1/        ← all versioned endpoints
/api/health     ← health check (no version prefix)
```

### Endpoint Status
| Method | Endpoint | Auth | Status |
|---|---|---|---|
| POST | /api/v1/auth/request-otp | No | **Working** |
| POST | /api/v1/auth/verify-otp | No | **Working** |
| GET | /api/v1/products | No | Not built |
| GET | /api/v1/products/:id | No | Not built |
| POST | /api/v1/cart/add | Yes | Not built |
| GET | /api/v1/cart | Yes | Not built |
| DELETE | /api/v1/cart/:id | Yes | Not built |
| POST | /api/v1/orders | Yes | Not built |
| GET | /api/v1/orders | Yes | Not built |
| GET | /api/v1/categories | No | Not built |
| GET | /api/v1/banners | No | Not built |
| GET | /api/health | No | **Working** |

### Standard Response Format
```json
// Success
{ "status": "success", "message": "...", "data": {} }

// Paginated list
{ "status": "success", "message": "...", "data": [],
  "pagination": { "page": 1, "limit": 20, "total": 150, "totalPages": 8 } }

// Error
{ "status": "error", "message": "...", "errors": [] }
```

---

## 9. Authentication Architecture

### OTP Flow (Implemented)
```
otpCache (in-memory Map)
  key: mobile_number
  value: { otp: string, expiresAt: number }  ← 5-minute TTL

requestOtp:
  1. Validate mobile number (10+ digits)
  2. Check DB for existing user → set isNewUser flag
  3. Generate 4-digit OTP → store in otpCache
  4. Return { isNewUser, otp } (otp in response for dev only)

verifyOtp:
  1. Validate mobile + otp inputs
  2. Dev bypass: OTP '1234' always passes
  3. Check otpCache → validate expiry → validate OTP
  4. Clear OTP from cache
  5. If new user → createUserWithMobile (with optional profile)
  6. If existing → findUserByMobile
  7. Generate JWT (payload: { id }) → return { user, token, isNewUser }
```

### JWT Details
- Payload: `{ id }` (user UUID only)
- Secret: `process.env.JWT_SECRET`
- Expiry: `process.env.JWT_EXPIRES_IN` (default: `7d`)
- `authMiddleware.js` verifies token → fetches fresh user from DB → sets `req.user`

---

## 10. Design System

All design tokens are defined in two places (keep in sync):
- CSS variables: `src/styles/global.css` (`:root`)
- JS constants: `src/utils/theme.js`

| Token | Value | Usage |
|---|---|---|
| `--color-primary` | `#866528` | CTA buttons |
| `--color-brand` | `#2C4152` | Logo, headings, topbar |
| `--color-accent` | `#E31837` | Prices, badges, sale |
| `--color-success` | `#27AE60` | Discount %, offer labels |
| `--color-bg` | `#F5F5F5` | Page background |
| `--font-body` | Source Sans Pro | Body text |
| `--font-heading` | Lora | Hero headings only |
| `--navbar-height` | 88px | 32px topbar + 56px main nav |

---

## 11. Build Status — What's Done vs What's Left

### Done
- [x] Project scaffolding (both repos)
- [x] Express app with all middleware (helmet, cors, morgan, jwt)
- [x] Auth module (mobile OTP): routes + controller + service + model
- [x] Auth middleware (JWT verify)
- [x] Error handling infrastructure (AppError, errorMiddleware, responseHandler)
- [x] DB config (pg Pool)
- [x] Migrations 001 + 002 (users table with mobile auth)
- [x] Frontend: AuthContext (full: login/logout/hydrate/401 listener)
- [x] Frontend: CartContext (local state with coupon support)
- [x] Frontend: Navbar (Ajio 2-row, authenticated state, mobile drawer)
- [x] Frontend: Login page (3-step OTP modal)
- [x] Frontend: ProtectedRoute
- [x] Frontend: api.js (Axios + interceptors + auth module)
- [x] Frontend: Routing (AppRoutes.jsx)
- [x] Frontend: ProductCard component (Ajio-style)
- [x] Frontend: ProductList (dummy data, filter sidebar placeholder)
- [x] Frontend: Design system (theme.js + global.css)
- [x] Legal pages (Terms, Privacy, NotFound)

### In Progress / Partial
- [ ] ProductList — needs real API wiring (currently dummy data)
- [ ] Cart page — needs backend API sync (currently CartContext local-only)
- [ ] ProductDetails — stub (needs API + add-to-cart)
- [ ] Checkout — stub (needs order creation API)

### Not Started
- [ ] DB migrations 003–008 (categories, products, cart, orders, banners)
- [ ] Product module: model + service + controller + routes
- [ ] Cart module (API): model + service + controller + routes (uncomment)
- [ ] Order module: model + service + controller + routes (uncomment)
- [ ] Category module: all 4 files (not created yet)
- [ ] Banner module: all 4 files (not created yet)
- [ ] DB seed data (sample products, categories, banners)
- [ ] Frontend: SearchBar component
- [ ] Frontend: FilterPanel component
- [ ] Frontend: BannerCarousel component
- [ ] Frontend: CategoryList component
- [ ] Frontend: useCart, useFetch, useProducts hooks
- [ ] Frontend: Pagination UI component
- [ ] Frontend: ProductList wired to /api/v1/products
- [ ] Frontend: api.js functions for products, cart, orders, categories, banners

---

## 12. CORS Policy

The backend allows:
- Any `localhost` port (all Vite dev ports: 5173, 5174, 5175, etc.)
- `https://commercecore.in` (production domain)
- Requests with no origin (Postman, curl)

---

## 13. Key Architectural Decisions

| Decision | Rationale |
|---|---|
| Mobile OTP auth (not email/password) | Matches Ajio's actual auth UX |
| OTP stored in in-memory Map | MVP simplicity; replace with Redis in production |
| Dev OTP bypass ('1234') | Allows frontend testing without SMS gateway |
| CartContext local state only | Cart is not DB-persisted yet; will sync to API in next phase |
| JWT payload is `{ id }` only | Minimizes payload; fresh user fetched in authMiddleware |
| `TIMESTAMPTZ` in migrations, `TIMESTAMP` in CLAUDE.md | Use `TIMESTAMP` throughout (CLAUDE.md is authoritative) |
| `VITE_API_BASE_URL` in code vs `VITE_API_URL` in CLAUDE.md | Use `VITE_API_BASE_URL` (matches actual code) |
