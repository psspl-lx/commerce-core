---
name: Recommended Build Order for MVP Completion
description: Ordered sequence for building remaining CommerceCore modules to reach a working MVP
type: project
---

Auth is complete. Everything else is next. Build in this order to maximize working features at each step:

1. **DB Migrations 003–008** — categories, products, cart, orders+order_items, banners tables + indexes
2. **Products module (backend)** — productModel + productService + productController + productRoutes (GET /products with search/filter/pagination, GET /products/:id)
3. **ProductList wired to API** — replace dummy data with real API call, add loading/error states
4. **ProductDetails page** — fetch single product, add-to-cart button
5. **Category module** — migration + model + service + controller + routes + CategoryList component
6. **Cart API** — migration + cartModel + cartService + cartController + uncomment cartRoutes; wire CartContext to API
7. **Cart page** — sync with backend, show real prices, remove from API
8. **Order/Checkout module** — orderModel + orderService + orderController + uncomment orderRoutes; Checkout page wired
9. **Banner module** — migration + model + service + controller + routes + BannerCarousel component
10. **Search + Filter** — SearchBar + FilterPanel components wired to existing product query params
11. **Seed data** — SQL inserts for sample categories, products (with images), banners

**Why:** This sequence ensures each step produces something runnable/testable.
**How to apply:** When user asks "what should we build next?", always refer to this list.
