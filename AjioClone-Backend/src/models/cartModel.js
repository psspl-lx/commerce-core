const db = require('../config/db');

const getOrCreateCart = async (userId) => {
  const existing = await db.query(
    "SELECT id FROM carts WHERE user_id = $1 AND status = 'active'",
    [userId]
  );
  if (existing.rows.length) return existing.rows[0];
  const created = await db.query(
    'INSERT INTO carts (user_id, created_by) VALUES ($1, $1) RETURNING id',
    [userId]
  );
  return created.rows[0];
};

const getCartWithItems = async (userId) => {
  const cartResult = await db.query(
    "SELECT id FROM carts WHERE user_id = $1 AND status = 'active'",
    [userId]
  );
  if (!cartResult.rows.length) return { id: null, items: [] };
  const cartId = cartResult.rows[0].id;

  const itemsResult = await db.query(
    `SELECT ci.id, ci.quantity, ci.price_at_add,
            pv.id AS variant_id, pv.size, pv.color, pv.color_hex, pv.sku, pv.stock_qty,
            p.id AS product_id, p.name, p.slug, p.brand,
            p.base_price, p.offer_price, p.discount_percent,
            pi.image_url AS primary_image
     FROM cart_items ci
     JOIN product_variants pv ON pv.id = ci.product_variant_id
     JOIN products p ON p.id = pv.product_id
     LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.is_primary = TRUE AND pi.status = 'active'
     WHERE ci.cart_id = $1 AND ci.status = 'active'
     ORDER BY ci.created_at DESC`,
    [cartId]
  );
  return { id: cartId, items: itemsResult.rows };
};

const upsertCartItem = async ({ cartId, variantId, quantity, price, userId }) => {
  await db.query(
    `INSERT INTO cart_items (cart_id, product_variant_id, quantity, price_at_add, created_by)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (cart_id, product_variant_id)
     DO UPDATE SET quantity = LEAST(cart_items.quantity + EXCLUDED.quantity, 10),
                   price_at_add = EXCLUDED.price_at_add,
                   updated_at = NOW()`,
    [cartId, variantId, quantity, price, userId]
  );
};

const updateCartItemQty = async ({ itemId, cartId, quantity }) => {
  await db.query(
    'UPDATE cart_items SET quantity = $1, updated_at = NOW() WHERE id = $2 AND cart_id = $3',
    [quantity, itemId, cartId]
  );
};

const removeCartItem = async ({ itemId, cartId }) => {
  await db.query(
    "UPDATE cart_items SET status = 'deleted', updated_at = NOW() WHERE id = $1 AND cart_id = $2",
    [itemId, cartId]
  );
};

const clearCart = async (cartId) => {
  await db.query(
    "UPDATE cart_items SET status = 'deleted', updated_at = NOW() WHERE cart_id = $1 AND status = 'active'",
    [cartId]
  );
};

module.exports = { getOrCreateCart, getCartWithItems, upsertCartItem, updateCartItemQty, removeCartItem, clearCart };
