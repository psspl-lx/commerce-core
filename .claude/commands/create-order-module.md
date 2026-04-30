# Create Order Module

Implement the complete order/checkout module for CommerceCore: orders + order_items DB tables, backend order creation using a DB transaction, GET orders endpoint, and frontend Checkout page integration.

## Order Specification
- DB Tables: `orders (id, user_id, total_amount, created_at)` + `order_items (id, order_id, product_id, quantity, price)`
- All order endpoints are PROTECTED (require JWT)
- `POST /api/v1/orders` — create order from current cart (uses DB transaction)
- `GET  /api/v1/orders` — get user's order history with items

## Transaction Flow
1. BEGIN transaction
2. Calculate total from cart items
3. INSERT into `orders` → get `order.id`
4. INSERT each cart item into `order_items`
5. DELETE all rows from `cart` for this user
6. COMMIT — or ROLLBACK on any error

## Backend Model — `src/models/orderModel.js`

```js
const pool = require('../config/db');

const createWithItems = async (userId, cartItems) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const total = cartItems.reduce(
      (sum, item) => sum + parseFloat(item.offer_price) * item.quantity, 0
    );

    const orderResult = await client.query(
      'INSERT INTO orders (user_id, total_amount) VALUES ($1, $2) RETURNING id, total_amount, created_at',
      [userId, total.toFixed(2)]
    );
    const order = orderResult.rows[0];

    for (const item of cartItems) {
      await client.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)',
        [order.id, item.product_id, item.quantity, item.offer_price]
      );
    }

    await client.query('DELETE FROM cart WHERE user_id = $1', [userId]);
    await client.query('COMMIT');
    return order;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
};

const findByUser = async (userId) => {
  const { rows: orders } = await pool.query(
    'SELECT id, total_amount, created_at FROM orders WHERE user_id = $1 ORDER BY created_at DESC',
    [userId]
  );
  for (const order of orders) {
    const { rows } = await pool.query(
      `SELECT oi.id, oi.quantity, oi.price, p.id AS product_id, p.name, p.image_url
       FROM order_items oi JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = $1`,
      [order.id]
    );
    order.items = rows;
  }
  return orders;
};

module.exports = { createWithItems, findByUser };
```

## Frontend Checkout Integration

```jsx
const handleCheckout = async () => {
  try {
    setLoading(true);
    await createOrder();   // from api.js
    clearCart();           // clear CartContext local state
    navigate('/orders');   // redirect to order history
  } catch (err) {
    setError(err.response?.data?.message || 'Checkout failed');
  } finally {
    setLoading(false);
  }
};
```

## After Implementing
Confirm: SQL schema for both tables, all 4 backend files, transaction used, cart cleared on success, frontend integrated.

## Examples
- Implement the complete order/checkout module
- Fix checkout not clearing the cart after order creation
- Add order history page for users
