# CommerceCore — Skills (Slash Commands) Catalog

> All commands live in `.claude/commands/`. Invoke with `/command-name` in Claude Code.
> Last Updated: 2026-05-04

---

## How to Use Skills

Type `/skill-name` in Claude Code to invoke a skill. Claude will load the command file and execute the task with full project context from CLAUDE.md.

---

## Available Skills

### Feature Development

| Command | Trigger | What It Does |
|---|---|---|
| `/new-feature-request` | Adding any new feature | Structured template: module, layers, API spec, acceptance criteria |
| `/create-frontend-component` | New reusable UI component | Creates JSX + CSS in `src/components/` following Ajio design system |
| `/create-frontend-page` | New route-level page | Creates page in `src/pages/` with loading + error states |
| `/create-frontend-service` | New API call function | Adds function to `src/services/api.js` |
| `/create-api-endpoint` | New REST endpoint | Full backend: route + controller + service function |
| `/create-backend-route` | New Express router file | Route file in `src/routes/` with middleware wiring |
| `/create-backend-controller` | New controller function | HTTP layer only: parse req → service → res.json() |
| `/create-backend-service` | New service function | Business logic function in `src/services/` |

### Module Creation

| Command | Trigger | What It Does |
|---|---|---|
| `/create-authentication-system` | Auth rebuild or extension | Full auth stack (note: uses email/password template — adapt for OTP) |
| `/create-cart-module` | Cart feature | Frontend Cart page + backend cart routes/controller/service/model |
| `/create-order-module` | Orders feature | Checkout flow + backend order creation with transaction |
| `/create-category-module` | Category feature | Category listing + backend routes/controller/service/model |
| `/create-banner-module` | Banner/ads feature | BannerCarousel component + backend banners API |
| `/create-search-module` | Search feature | SearchBar component + backend ILIKE query |
| `/create-filter-module` | Filter feature | FilterPanel component + backend dynamic WHERE clause |
| `/create-pagination-system` | Pagination | Frontend pagination UI + backend LIMIT/OFFSET |
| `/create-rating-system` | Product ratings | Rating display + backend rating update formula |
| `/create-pricing-system` | Pricing display | actual_price + offer_price + discount_percentage |

### Backend Infrastructure

| Command | Trigger | What It Does |
|---|---|---|
| `/create-database-table` | New DB table | SQL CREATE TABLE (UUID, audit fields, indexes) + model file |
| `/create-backend-middleware` | New Express middleware | Middleware file in `src/middleware/` |
| `/create-error-handler` | Error handling update | AppError class + errorMiddleware changes |
| `/create-logging-system` | Logging setup | logger.js configuration + morgan setup |
| `/create-health-check` | Health endpoint | `GET /api/health` response |

### Configuration & DevOps

| Command | Trigger | What It Does |
|---|---|---|
| `/create-environment-config` | New env variables | .env + .env.example update with new variables |
| `/create-git-workflow` | Git questions | Branch naming, commit conventions, PR workflow |

### Quality & Documentation

| Command | Trigger | What It Does |
|---|---|---|
| `/code-review-checklist` | Pre-PR review | Architecture, security, naming, error handling checklist |
| `/debug-api-issue` | API not working | Systematic debug: CORS, auth, routes, request/response format |
| `/create-readme` | Documentation | README.md with setup, architecture, API docs |

---

## Module-to-Skill Mapping

Use this to pick the right skill for each piece of work:

| What You're Building | Primary Skill | Secondary Skill |
|---|---|---|
| New DB table + model | `/create-database-table` | `/create-backend-service` |
| New REST endpoint (full) | `/create-api-endpoint` | `/create-database-table` |
| New React page | `/create-frontend-page` | `/create-frontend-service` |
| New React component | `/create-frontend-component` | — |
| Products module (next up) | `/create-api-endpoint` | `/create-database-table` |
| Cart API integration | `/create-cart-module` | `/create-database-table` |
| Order/Checkout flow | `/create-order-module` | — |
| Categories listing | `/create-category-module` | — |
| Search + Filter | `/create-search-module` + `/create-filter-module` | — |
| Banners on homepage | `/create-banner-module` | `/create-frontend-component` |

---

## Notes on Specific Commands

### `/create-authentication-system`
**Warning:** This command describes the old email/password auth pattern. The project uses **Mobile OTP auth**. When using this command, ignore the email/password templates and use the existing `authService.js` + `authController.js` as reference instead. The mobile OTP flow is already implemented.

### `/create-database-table`
Uses `TIMESTAMPTZ` in the SQL template but CLAUDE.md specifies `TIMESTAMP`. Use `TIMESTAMP` to stay consistent with the project standard.

### `/create-cart-module`
The CartContext (`src/context/CartContext.jsx`) already handles local state. The remaining work is:
1. DB migration for cart table
2. Backend: cartModel + cartService + cartController + uncomment cartRoutes
3. Frontend: wire CartContext to API (sync on login, persist add/remove/update)

### `/create-order-module`
Checkout requires a DB transaction: `BEGIN` → insert orders → insert order_items → clear cart → `COMMIT`. Use the transaction pattern from CLAUDE.md Section 6.

---

## Next Priority Build Order

Based on the current project state, build in this sequence:

1. **DB Migrations** — `/create-database-table` × 5 (categories, products, cart, orders+order_items, banners)
2. **Products module** — `/create-api-endpoint` (GET /products, GET /products/:id with search+filter+pagination)
3. **ProductList wired to API** — `/create-frontend-page` (replace dummy data)
4. **ProductDetails page** — `/create-frontend-page` + add-to-cart
5. **Category module** — `/create-category-module`
6. **Cart API** — `/create-cart-module`
7. **Cart page wired** — `/create-frontend-page`
8. **Order/Checkout** — `/create-order-module`
9. **Banner module** — `/create-banner-module`
10. **Search + Filter** — `/create-search-module` + `/create-filter-module`
11. **Seed data** — sample products, categories, banners in DB
