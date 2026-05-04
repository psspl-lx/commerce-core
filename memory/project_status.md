---
name: CommerceCore Project Build Status
description: Which modules are complete, partial stubs, or not yet created — critical for knowing what to build next
type: project
---

## DONE (working code)
**Backend:** app.js, server.js, db.js, authRoutes, authController, authService, userModel, authMiddleware, errorMiddleware, notFoundMiddleware, AppError, responseHandler, logger, migrations 001+002

**Frontend:** App.jsx, AppRoutes.jsx, AuthContext, CartContext (local), Navbar, Login (3-step OTP), ProtectedRoute, api.js, ProductCard, Loader, constants.js, theme.js, validators.js, global.css, legal pages (Terms, Privacy, NotFound)

## PARTIAL (exists but not wired to API)
- `ProductList.jsx` — renders hardcoded dummy products, no API call
- `Cart.jsx` — reads from local CartContext only, not synced to backend
- `ProductDetails.jsx` — stub (no API call, no add-to-cart)
- `Checkout.jsx` — stub (no order creation)

## STUB (file exists, module.exports = {})
**Backend models:** productModel, cartModel, orderModel
**Backend services:** productService, cartService, orderService
**Backend controllers:** productController, cartController, orderController
**Backend routes:** productRoutes (commented), cartRoutes (commented), orderRoutes (commented)

## NOT CREATED YET
**Backend:** categoryController, categoryService, categoryModel, categoryRoutes, bannerController, bannerService, bannerModel, bannerRoutes
**DB migrations:** 003–008 (categories, products, cart, orders+order_items, banners, indexes)
**Frontend components:** SearchBar, FilterPanel, BannerCarousel, CategoryList
**Frontend hooks:** useCart, useFetch, useProducts
**Seed data:** sample products, categories, banners

**Why:** Project was started with auth first. Everything else is next phase.
**How to apply:** Always check this list before starting a task to avoid rebuilding what exists.
