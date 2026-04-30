# Create Cart Module

Implement the complete shopping cart module for CommerceCore end-to-end: DB table, backend CRUD endpoints, CartContext, and frontend Cart page.

## Cart Specification
- DB Table: `cart (id, user_id FK, product_id FK, quantity)`
- All cart endpoints are PROTECTED (require JWT)
- Endpoints:
  - `GET /api/v1/cart` — get user's cart with product details
  - `POST /api/v1/cart/add` — add product to cart (or increment quantity if exists)
  - `DELETE /api/v1/cart/:id` — remove cart item by cart row ID

## Backend Path
`/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone-Backend/src/`

## Frontend Path
`/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone - Frontend/src/`

## DB Schema

```sql
CREATE TABLE IF NOT EXISTS cart (
  id         SERIAL PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity   INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

CREATE INDEX IF NOT EXISTS idx_cart_user_id ON cart(user_id);
```

## Backend Model — `src/models/cartModel.js`

```js
const pool = require('../config/db');

const findByUser = async (userId) => {
  const { rows } = await pool.query(
    `SELECT c.id, c.quantity, c.product_id,
            p.name, p.image_url, p.actual_price, p.offer_price
     FROM cart c
     JOIN products p ON c.product_id = p.id
     WHERE c.user_id = $1
     ORDER BY c.created_at DESC`,
    [userId]
  );
  return rows;
};

const upsert = async (userId, productId, quantity) => {
  const { rows } = await pool.query(
    `INSERT INTO cart (user_id, product_id, quantity)
     VALUES ($1, $2, $3)
     ON CONFLICT (user_id, product_id)
     DO UPDATE SET quantity = cart.quantity + EXCLUDED.quantity
     RETURNING id, product_id, quantity`,
    [userId, productId, quantity]
  );
  return rows[0];
};

const remove = async (cartId, userId) => {
  const { rowCount } = await pool.query(
    'DELETE FROM cart WHERE id = $1 AND user_id = $2',
    [cartId, userId]
  );
  return rowCount > 0;
};

module.exports = { findByUser, upsert, remove };
```

## Frontend — CartContext Pattern

```jsx
const addToCart = async (productId, quantity = 1) => {
  await addToCartApi({ product_id: productId, quantity });
  await refreshCart(); // re-fetch cart from API
};

const removeFromCart = async (cartId) => {
  await removeFromCartApi(cartId);
  await refreshCart();
};
```

## After Implementing
Confirm: SQL schema, all 4 backend files, routes registered in app.js, frontend CartContext and Cart page integrated.

## Examples
- Implement the complete cart module
- Fix cart not incrementing quantity when same product added twice
- Add quantity update endpoint to the cart
