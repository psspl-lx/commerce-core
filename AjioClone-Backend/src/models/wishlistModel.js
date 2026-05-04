const db = require('../config/db');

const getWishlist = async (userId) => {
  const result = await db.query(
    `SELECT w.id, w.product_id, w.created_at,
            p.name, p.slug, p.brand, p.base_price, p.offer_price, p.discount_percent,
            pi.image_url AS primary_image
     FROM wishlists w
     JOIN products p ON p.id = w.product_id AND p.status = 'active'
     LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.is_primary = TRUE AND pi.status = 'active'
     WHERE w.user_id = $1 AND w.status = 'active'
     ORDER BY w.created_at DESC`,
    [userId]
  );
  return result.rows;
};

const getWishlistProductIds = async (userId) => {
  const result = await db.query(
    `SELECT product_id FROM wishlists WHERE user_id = $1 AND status = 'active'`,
    [userId]
  );
  return result.rows.map((r) => r.product_id);
};

const addToWishlist = async (userId, productId) => {
  await db.query(
    `INSERT INTO wishlists (user_id, product_id, created_by)
     VALUES ($1, $2, $1)
     ON CONFLICT (user_id, product_id)
     DO UPDATE SET status = 'active', updated_at = NOW()`,
    [userId, productId]
  );
};

const removeFromWishlist = async (userId, productId) => {
  await db.query(
    `UPDATE wishlists SET status = 'deleted', updated_at = NOW()
     WHERE user_id = $1 AND product_id = $2`,
    [userId, productId]
  );
};

const isInWishlist = async (userId, productId) => {
  const result = await db.query(
    `SELECT id FROM wishlists WHERE user_id = $1 AND product_id = $2 AND status = 'active'`,
    [userId, productId]
  );
  return result.rows.length > 0;
};

module.exports = { getWishlist, getWishlistProductIds, addToWishlist, removeFromWishlist, isInWishlist };
