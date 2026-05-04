const db = require('../config/db');

const getActiveBanners = async (type = null) => {
  const now = new Date().toISOString();
  const params = [now, now];
  let typeClause = '';
  if (type) {
    params.push(type);
    typeClause = `AND banner_type = $${params.length}`;
  }
  const result = await db.query(
    `SELECT id, title, subtitle, image_url, mobile_image_url, link_url,
            banner_type, display_order
     FROM banners
     WHERE status = 'active'
       AND is_active = TRUE
       AND (valid_from IS NULL OR valid_from <= $1)
       AND (valid_to IS NULL OR valid_to > $2)
       ${typeClause}
     ORDER BY display_order ASC`,
    params
  );
  return result.rows;
};

const getAllBanners = async ({ page = 1, limit = 20 } = {}) => {
  const offset = (page - 1) * limit;
  const [dataResult, countResult] = await Promise.all([
    db.query(
      `SELECT id, title, subtitle, image_url, mobile_image_url, link_url,
              banner_type, display_order, is_active, valid_from, valid_to, created_at
       FROM banners
       WHERE status = 'active'
       ORDER BY banner_type ASC, display_order ASC
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    ),
    db.query("SELECT COUNT(*) FROM banners WHERE status = 'active'"),
  ]);
  return {
    rows: dataResult.rows,
    total: parseInt(countResult.rows[0].count, 10),
  };
};

module.exports = { getActiveBanners, getAllBanners };
