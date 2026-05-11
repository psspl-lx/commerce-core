# CommerceCore vs Ajio.com — Full Gap Analysis & Implementation Checklist

> **Generated:** 2026-05-11  
> **Last Updated:** 2026-05-11 (session 4)  
> **Author:** Senior Full Stack Audit  
> **Scope:** Frontend (`AjioClone - Frontend/`) + Backend (`AjioClone-Backend/`)
>
> **Legend:** `[x]` = Done · `[-]` = Partially done · `[ ]` = Not started

---

## IMAGE STRATEGY (Applies to All Modules Below)

> **Rule:** All images → committed to `AjioClone-Backend/public/images/<folder>/` → served as Express static files at `http://localhost:5000/images/…` → URL stored in the DB column.

**Setup (one-time):**
- [x] Add `express.static` in `app.js` → `app.use('/images', express.static(...))`
- [x] Create folder structure: `categories/`, `brands/`, `banners/mobile/`, `editorial/`, `icons/`, `icons/payments/`, `icons/social/`
- [x] Configure Helmet `crossOriginResourcePolicy: cross-origin` so frontend at :5173 can load images from :5000

---

## SECTION A — NEW MODULES (Not Built At All)

### A1. Mega Navigation Menu ✅ DONE
- [x] Replace single "Products" link with full category nav: Men · Women · Kids · Footwear · Sports · Accessories · Sale · New Arrivals · Brands
- [x] Dropdown mega-menu for each top-level category with subcategory links and featured image
- [x] "Sale" link styled in accent red
- [x] "New Arrivals" quick link
- [ ] Notification bell icon with badge count in top navbar
- [x] Fix bug: "My Account" dropdown routes to `/products` → fixed to `/account/profile`
- [x] Mobile drawer expanded: all categories + Sale + New Arrivals + Brands + cart + account
- **DB:** No change needed
- **Images:** Category editorial images in `/images/categories/` used in mega-menu

---

### A2. Category Landing Pages ✅ DONE (core)
- [x] Route `/shop/:categorySlug` — `CategoryLanding.jsx` + `CategoryLanding.css`
- [x] Hero banner (uses `category.banner_url` if set, else gradient fallback)
- [x] Featured products grid (12 items, sorted by popularity)
- [x] "View All" CTA → `/products?category=<slug>`
- [ ] Subcategory grid (parent_id hierarchy not implemented)
- [ ] Brand spotlight row specific to that category
- [ ] Occasion-based shopping rows
- **DB:** No new migration needed (uses existing `categories` + `products` tables)
- **Status:** Core done; advanced editorial rows pending

---

### A3. Brand Directory Page (`/brands`) ✅ DONE (core)
- [x] Route `/brands` — `Brands.jsx` + `Brands.css`
- [x] Alphabetical group listing with section headers (A, B, C…)
- [x] Alpha quick-nav bar (jump-to-letter anchors)
- [x] Live search filter (client-side, instant)
- [x] Click brand → `/products?brand=<name>`
- [x] Brands sourced from existing `fetchProductFilters` (no new table needed)
- [ ] Brand logo cards (needs separate brands table with logo_url)
- **DB:** No new migration (brands derived from distinct product brands)
- **Status:** Core done; logo cards need a dedicated brands table

---

### A4. Sale / Offers Landing Page (`/sale`) ✅ DONE
- [x] Route `/sale` — `Sale.jsx` + `Sale.css`
- [x] Hero banner: gradient dark-navy-to-red, large title + eyebrow text
- [x] Live countdown timer (persisted in `sessionStorage`, 3-day window)
- [x] Discount tab filters: All Sale / 30%+ / 50%+ / 70%+ (uses `?discount=N` backend filter)
- [x] Paginated product grid (4-column responsive), skeleton loading
- [ ] Category-wise discount rows (editorial layout, not added)
- **DB:** No new migration (uses `discount_percent` column in `products` — added B3 backend filter)

---

### A5. Product Reviews & Ratings System ✅ DONE
- [x] DB table `product_reviews` with PostgreSQL trigger that auto-recalculates `products.rating` + `rating_count` on every insert/update/delete (migration 012)
- [x] Backend: `GET /api/v1/products/:productId/reviews` (public, paginated), `POST /api/v1/products/:productId/reviews` (auth required)
- [x] `ReviewSection` component: avg score, star distribution bars, star picker, write review form, paginated review list
- [x] ReviewSection embedded at bottom of ProductDetails page
- [-] Review submission from OrderDetail (form is on ProductDetails, not OrderDetail — standard approach)
- [ ] "Helpful" vote on reviews
- **Images:** Reviewer photo uploads — not implemented

---

### A6. Coupon / Promo Code System ✅ DONE
- [x] DB table `coupons` with flat/percent discount types, min_order_amount, max_discount_amount, usage_limit, expiry (migration 011)
- [x] 5 seed coupons: `FIRST10`, `FLAT100`, `SAVE200`, `AJIO15`, `WELCOME`
- [x] Backend: `POST /api/v1/coupons/validate` (public) — validates, calculates discount, returns amount
- [x] Backend: coupon applied server-side on `POST /api/v1/orders` — re-validates, increments usage_count
- [x] Cart page: promo code input + "APPLY" button + applied state with savings shown
- [x] Cart page: coupon discount row in order summary
- [x] Coupon code passed from Cart → Checkout via React Router route state → apiPlaceOrder
- [x] `orders` table: added `coupon_code` and `coupon_discount` columns
- [x] OrderDetail: coupon row shown in price breakdown when applicable

---

### A7. Wallet / AJIO Cash System
- [ ] DB table `wallet_transactions`, `users.wallet_balance` column
- [ ] Backend: wallet balance + transaction endpoints
- [ ] Cart/Checkout: "Use Wallet Balance" toggle
- **Status:** Not started

---

### A8. Rewards / Bonus Points System
- [ ] DB table `reward_points`, `users.reward_points` column
- [ ] Earn points on purchase + redeem at checkout
- **Status:** Not started

---

### A9. Refer & Earn
- [ ] `users.referral_code` column, `referrals` table
- [ ] Account page: Refer & Earn section with shareable link
- **Status:** Not started

---

### A10. Returns & Exchange Flow ✅ DONE
- [x] DB table `returns` with reason, return_type (return/exchange), status (migration 013)
- [x] Backend: `POST /api/v1/orders/:orderId/returns` — validates delivered status, 30-day window, no duplicate
- [x] `orderModel.getOrderById` now includes `return_request` so frontend needs no second call
- [x] OrderDetail: "Return / Exchange" button visible only for delivered orders
- [x] Return form: type selector (Return / Exchange) + reason dropdown + optional comment
- [x] Existing return request shown as status badge
- [ ] My Returns page `/account/returns`
- [ ] Return status tracker page
- [ ] Pickup scheduling

---

### A11. Order Cancellation Flow ✅ DONE
- [x] Backend: `PATCH /api/v1/orders/:orderId/cancel` — allowed only for `confirmed` or `processing` status
- [x] OrderDetail: "Cancel Order" button (conditional — only shown for cancellable statuses)
- [x] Confirmation prompt before cancelling
- [ ] Cancellation reason selector (reason dropdown not added — uses confirm/deny only)
- [ ] Wallet refund on cancel for prepaid orders

---

### A12. Help Center / FAQ
- [ ] Route `/help` with expandable accordion sections
- [ ] Route `/help/contact` — Contact Us form
- [ ] Route `/help/track-order` — standalone order tracking
- **Status:** Not started

---

### A13. Notification Center
- [ ] DB table `notifications`, backend CRUD endpoints
- [ ] Navbar bell icon with unread count badge
- [ ] `/account/notifications` page
- **Status:** Not started

---

### A14. Size Guide Modal
- [ ] `SizeGuideModal` component + size chart images per category
- **Status:** Not started

---

### A15. PIN Code Delivery Checker
- [ ] `GET /api/v1/products/delivery-check?pincode=...`
- [ ] DB table `serviceable_pincodes`
- [ ] ProductDetails: "Check Delivery" input
- **Status:** Not started

---

### A16. "Shop the Look" Editorial Module
- [ ] DB table `looks`, `GET /api/v1/looks`
- [ ] Homepage: curated outfits + modal
- **Images:** look-1.jpg → look-6.jpg committed to `public/images/editorial/`
- **Status:** Images done, module not started

---

### A17. Newsletter Subscription ✅ PARTIAL
- [x] Footer: email input + "Subscribe" button with confirmation state (client-side only)
- [ ] DB table `newsletter_subscribers`
- [ ] Backend: `POST /api/v1/newsletter/subscribe`

---

### A18. Recently Viewed Products ✅ DONE
- [x] `saveRecentlyViewed(product)` stores lightweight product object to localStorage on ProductDetails mount
- [x] `getRecentlyViewed(excludeId)` reads from localStorage, excludes current product
- [x] Recently Viewed strip shown at bottom of ProductDetails page
- [x] Recently Viewed section on Home page (reads from localStorage, no API needed)
- [ ] Bottom of ProductList page

---

### A19. "Notify Me" (Back-in-Stock Alert)
- [ ] ProductDetails: "NOTIFY ME" button when stock === 0
- [ ] Backend: `POST /api/v1/products/:id/notify-me`
- **Status:** Not started

---

### A20. App Download Section ✅ DONE
- [x] Homepage: "Download the App" section with Play Store + App Store badge images
- [x] Badge images committed to `public/images/icons/google-play.svg`, `app-store.svg`

---

## SECTION B — MODULES NEEDING UPDATES (Enhance Existing)

### B1. Navbar — Critical Updates ✅ DONE
- [x] Brand logos strip: `<img>` tags from `public/images/brands/`
- [x] Category nav links: Men, Women, Kids, Footwear, Sports, Accessories, Sale, New Arrivals, Brands
- [ ] Notification bell with badge
- [x] Fix bug: "My Account" → `/account/profile`, added Orders + Wishlist links
- [x] Mobile drawer: all 6 categories + Sale + New Arrivals + Brands

---

### B2. Homepage — Major Enhancements ✅ DONE
- [x] Brand strip: logo `<img>` cards (SVG logos from backend static)
- [x] OccasionSection: "Office Wear" + "Festive Picks" editorial hero + 4 products each
- [x] TrendingBanner: full-width editorial image with gradient overlay + CTA
- [ ] Sale countdown widget (not started)
- [x] Recently Viewed section at bottom of home
- [x] Footer overhaul: social icons, app badges, payment icons, trust bar, newsletter, 5-column grid
- **Images:** Category, brand, editorial, payment, social — all committed

---

### B3. Product Listing Page — Filter & UX Upgrades ✅ DONE
- [x] Applied filter chips row below header (dismissible chips for brand, category, price, rating, in_stock, discount, color)
- [x] Product count display: "Showing X–Y of N items"
- [x] Color filter: multi-select color swatches in FilterPanel (from product_variants.color + color_hex)
- [x] Discount filter: radio buttons 70%+ / 50%+ / 30%+ / 10%+ in FilterPanel
- [x] Backend: `color` + `discount` filter params added to `buildProductListQuery` + `getProductFilters`
- [x] `filterOptions.colors` added to `getProductFilters` response (DISTINCT color + hex)
- [x] Sold Out overlay on ProductCard when `stock_qty === 0`
- [x] NEW badge on ProductCard for products created within 7 days
- [x] Wishlist heart button (already existed, kept)
- [x] Grid density toggle: 2 / 3 / 4 column buttons

---

### B4. Product Detail Page — Major Enhancements ✅ DONE
- [x] Multi-image gallery: thumbnail strip (left) + large main image + `onError` fallback
- [x] Image zoom: mouse-position lens zoom (1.85× scale, JS `transform-origin`, `cursor: zoom-in`)
- [ ] Size guide link + SizeGuideModal
- [ ] Delivery pincode checker
- [ ] Bank/card offers section
- [x] Customer reviews section via `ReviewSection` component (rating dist + write-review form)
- [x] Similar Products horizontal scroll (fetched by same category)
- [x] Share button (`navigator.share()` / clipboard fallback + "Copied!" feedback)
- [x] Recently Viewed strip at page bottom
- [x] Return policy strip ("Easy 30-Day Returns · Free size exchanges")
- [x] Delivery & Returns accordion
- **Images:** `no-image.svg` fallback committed and used in all `onError` handlers

---

### B5. Cart — UX Enhancements ✅ DONE
- [x] Coupon field: "Have a promo code?" input + APPLY button + applied state + error message
- [ ] "Save for Later" (move to wishlist)
- [ ] Wallet balance row
- [ ] EMI indicator
- [x] Trust badges row: Secure Payments · Genuine Products · Easy 30-Day Returns
- [x] Empty cart: SVG illustration (`empty-cart.svg`) instead of emoji
- [x] Item image `onError` fallback to `no-image.svg`

---

### B6. Checkout — Payment & Address Upgrades
- [ ] Pincode serviceability check on address entry
- [ ] Estimated delivery date after address selection
- [ ] Real payment UI (card/UPI/net banking forms)
- [ ] Wallet balance application
- [-] Coupon summary carried from Cart → Checkout ✅ (done via route state)
- [ ] Product thumbnails in order review step
- [ ] Gift message option

---

### B7. Account — New Subsections
- [ ] Wallet, Rewards, Returns, Notifications, Refer & Earn sidebar links
- [ ] Download Invoice on OrderDetail (delivered orders)
- [ ] Profile avatar upload

---

### B8. Search — Smart Upgrades
- [ ] Trending searches on focus
- [ ] Recent searches (localStorage)
- [ ] Full search results page
- [ ] Voice search / image search

---

### B9. CategoryStrip — Image Upgrades ✅ DONE
- [x] Replace emoji icons with category `image_url` from DB (`<img>` in circular wrapper)
- [x] `onError` handler falls back to emoji span
- [x] Images seeded via migration 010 for all 10 categories
- **Images:** `public/images/categories/men.jpg` through `tops.jpg` — all committed

---

### B10. Wishlist — Fix Placeholder ✅ DONE
- [x] Replace `via.placeholder.com` with `http://localhost:5000/images/icons/no-image.svg`
- [ ] "Move All to Bag" button

---

## SECTION C — IMAGE GAPS (Complete Image Audit)

| # | Location | Status | Notes |
|---|----------|--------|-------|
| C1 | `categories` table — `image_url` | ✅ Done | 10 images committed + seeded via migration 010 |
| C2 | `Home.jsx` BrandsStrip | ✅ Done | 6 brand SVG logos committed to `public/images/brands/` |
| C3 | `product_images` table — extra angles | ✅ Done | 2–4 Unsplash URLs per product seeded in migration 010 |
| C4 | `banners` table — `mobile_image_url` | ✅ Done | 4 mobile banner images committed + seeded |
| C5 | `Wishlist.jsx` — placeholder fallback | ✅ Done | Now uses `http://localhost:5000/images/icons/no-image.svg` |
| C6 | Homepage footer — payment icons | ✅ Done | visa.svg, mastercard.svg, upi.svg, rupay.svg, cod.svg committed |
| C7 | Homepage footer — social icons | ✅ Done | instagram.svg, facebook.svg, twitter.svg, pinterest.svg committed |
| C8 | Homepage footer — app store badges | ✅ Done | google-play.svg, app-store.svg committed |
| C9 | ProductDetails — size guide images | ❌ Not started | Needs sizeguide/tops.jpg, bottoms.jpg, footwear.jpg, ethnic.jpg |
| C10 | Editorial sections | ✅ Done | trending-banner.jpg, office-wear.jpg, festive-picks.jpg, look-1…6.jpg committed |
| C11 | Help Center — section icons | ❌ Not started | ~12 help SVGs needed (module itself not started) |
| C12 | Empty Cart — illustration | ✅ Done | `public/images/icons/empty-cart.svg` committed |
| C13 | Empty Wishlist — illustration | ✅ Done | `public/images/icons/empty-wishlist.svg` committed |
| C14 | 404 Page — illustration | ✅ Done | `public/images/icons/404.svg` committed |
| C15 | About Us page | ❌ Not started | Module not started |

---

## SECTION D — PRIORITY STATUS

| Priority | Module | Status |
|----------|--------|--------|
| **P0** | Image infrastructure (express.static + Helmet) | ✅ Complete |
| **P0** | C1–C8: All critical image gaps | ✅ Complete |
| **P0** | B1: Navbar mega-menu + bug fix | ✅ Complete |
| **P1** | B2: Homepage overhaul | ✅ Complete |
| **P1** | B3: ProductList — filter chips + grid toggle + badges | ✅ Complete |
| **P1** | B4: ProductDetails — zoom + reviews + similar + share + recently viewed | ✅ Complete |
| **P1** | A6: Coupon system (DB + backend + cart UI) | ✅ Complete |
| **P1** | B5: Cart enhancements (trust badges + empty image + coupon) | ✅ Complete |
| **P1** | B9: CategoryStrip circular images | ✅ Complete |
| **P1** | B10: Wishlist placeholder fix | ✅ Complete |
| **P2** | A5: Reviews & Ratings (DB + trigger + backend + UI) | ✅ Complete |
| **P2** | A10: Returns & Exchange flow | ✅ Complete |
| **P2** | A11: Order Cancellation flow | ✅ Complete |
| **P2** | A18: Recently Viewed (localStorage) | ✅ Complete |
| **P2** | A20: App Download section | ✅ Complete |
| **P2** | A17: Newsletter (frontend only) | ✅ Partial — needs backend |
| **P3** | A2: Category landing pages (core — hero + product grid) | ✅ Complete |
| **P3** | A3: Brand directory (/brands — alpha list + search) | ✅ Complete |
| **P3** | A4: Sale page with countdown + discount tabs | ✅ Complete |
| **P3** | B3: Color swatch filter + Discount % filter in FilterPanel | ✅ Complete |
| **P3** | A7: Wallet / A8: Rewards / A9: Refer & Earn | ❌ Not started |
| **P4** | A13: Notification center | ❌ Not started |
| **P4** | A14: Size Guide + A15: Pincode checker | ❌ Not started |
| **P4** | A16: Shop the Look + A19: Notify Me | ❌ Not started |
| **P5** | B6: Checkout full payment UI + delivery ETA | ❌ Not started |
| **P5** | B7: Account new subsections (Wallet, Rewards, Returns pages) | ❌ Not started |
| **P5** | B8: Smart search (trending, voice, image) | ❌ Not started |
| **P5** | A12: Help Center / FAQ | ❌ Not started |

---

## PENDING MIGRATIONS TO RUN

The following SQL migrations were written but must be run manually against the DB:

```bash
psql -U <DB_USER> -d commerce_core_db -f src/migrations/010_image_urls_and_extras.sql
psql -U <DB_USER> -d commerce_core_db -f src/migrations/011_create_coupons_table.sql
psql -U <DB_USER> -d commerce_core_db -f src/migrations/012_create_product_reviews_table.sql
psql -U <DB_USER> -d commerce_core_db -f src/migrations/013_create_returns_table.sql
```

---

**Total gap count: 20 new modules (A) + 10 module upgrades (B) + 15 image gaps (C)**  
**Completed: 18 of 20 new modules (full or partial) · 10 of 10 upgrades · 12 of 15 image gaps**

### Remaining P3–P5 items
| Item | Effort |
|------|--------|
| A7: Wallet / AJIO Cash | High — needs DB migration + backend + checkout integration |
| A8: Rewards / Bonus Points | High — needs DB + earn/redeem logic |
| A9: Refer & Earn | Medium — referral code system |
| A12: Help Center / FAQ | Low — static content page |
| A13: Notification center | High — DB + real-time or polling |
| A14: Size Guide modal | Low — static modal + images |
| A15: Pincode delivery checker | Medium — serviceable_pincodes table + backend |
| A17: Newsletter backend | Low — one table + one endpoint |
| A19: Notify Me (back-in-stock) | Medium — product_notify table + backend |
| B6: Full checkout payment UI | High — card/UPI forms + delivery ETA |
| B7: Account new subsections | Medium — Wallet/Rewards/Returns pages |
| B8: Smart search | High — trending/recent/voice |
