const db = require('../config/db');

const getByProduct = async (productId, { page = 1, limit = 10 } = {}) => {
  const offset = (page - 1) * limit;
  const [data, count] = await Promise.all([
    db.query(
      `SELECT r.id, r.rating, r.title, r.body, r.created_at,
              u.name AS reviewer_name
       FROM product_reviews r
       JOIN users u ON u.id = r.user_id
       WHERE r.product_id = $1 AND r.status = 'active'
       ORDER BY r.created_at DESC
       LIMIT $2 OFFSET $3`,
      [productId, limit, offset]
    ),
    db.query(
      `SELECT COUNT(*) FROM product_reviews WHERE product_id = $1 AND status = 'active'`,
      [productId]
    ),
  ]);
  return { rows: data.rows, total: parseInt(count.rows[0].count, 10) };
};

const getRatingDistribution = async (productId) => {
  const { rows } = await db.query(
    `SELECT rating::int AS star, COUNT(*)::int AS count
     FROM product_reviews
     WHERE product_id = $1 AND status = 'active'
     GROUP BY rating::int
     ORDER BY rating::int DESC`,
    [productId]
  );
  return rows;
};

const findUserReview = async (productId, userId) => {
  const { rows } = await db.query(
    `SELECT * FROM product_reviews WHERE product_id = $1 AND user_id = $2 AND status = 'active'`,
    [productId, userId]
  );
  return rows[0] || null;
};

const create = async ({ productId, userId, orderId, rating, title, body }) => {
  const { rows } = await db.query(
    `INSERT INTO product_reviews (product_id, user_id, order_id, rating, title, body, created_by)
     VALUES ($1, $2, $3, $4, $5, $6, $2)
     RETURNING *`,
    [productId, userId, orderId || null, rating, title || null, body || null]
  );
  return rows[0];
};

const update = async (id, userId, { rating, title, body }) => {
  const { rows } = await db.query(
    `UPDATE product_reviews
     SET rating = $3, title = $4, body = $5, updated_at = NOW()
     WHERE id = $1 AND user_id = $2 AND status = 'active'
     RETURNING *`,
    [id, userId, rating, title || null, body || null]
  );
  return rows[0] || null;
};

module.exports = { getByProduct, getRatingDistribution, findUserReview, create, update };
