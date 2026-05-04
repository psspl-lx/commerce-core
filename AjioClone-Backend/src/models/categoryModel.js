const db = require('../config/db');

const getAllCategories = async ({ page = 1, limit = 20, parentId = null } = {}) => {
  const offset = (page - 1) * limit;
  const params = [];
  let whereClause = "WHERE c.status = 'active'";

  if (parentId) {
    params.push(parentId);
    whereClause += ` AND c.parent_id = $${params.length}`;
  }

  params.push(limit, offset);
  const dataQuery = `
    SELECT c.id, c.name, c.slug, c.description, c.image_url,
           c.parent_id, c.display_order, c.created_at
    FROM categories c
    ${whereClause}
    ORDER BY c.display_order ASC, c.name ASC
    LIMIT $${params.length - 1} OFFSET $${params.length}
  `;

  const countParams = parentId ? [parentId] : [];
  const countWhere = parentId
    ? "WHERE status = 'active' AND parent_id = $1"
    : "WHERE status = 'active'";
  const countQuery = `SELECT COUNT(*) FROM categories ${countWhere}`;

  const [dataResult, countResult] = await Promise.all([
    db.query(dataQuery, params),
    db.query(countQuery, countParams),
  ]);

  return {
    rows: dataResult.rows,
    total: parseInt(countResult.rows[0].count, 10),
  };
};

const getRootCategories = async () => {
  const result = await db.query(
    `SELECT id, name, slug, description, image_url, display_order, created_at
     FROM categories
     WHERE parent_id IS NULL AND status = 'active'
     ORDER BY display_order ASC, name ASC`
  );
  return result.rows;
};

const getChildCategories = async (parentId) => {
  const result = await db.query(
    `SELECT id, name, slug, description, image_url, display_order
     FROM categories
     WHERE parent_id = $1 AND status = 'active'
     ORDER BY display_order ASC, name ASC`,
    [parentId]
  );
  return result.rows;
};

const getCategoryBySlug = async (slug) => {
  const result = await db.query(
    `SELECT id, name, slug, description, image_url, parent_id, display_order, created_at
     FROM categories
     WHERE slug = $1 AND status = 'active'`,
    [slug]
  );
  return result.rows[0] || null;
};

module.exports = {
  getAllCategories,
  getRootCategories,
  getChildCategories,
  getCategoryBySlug,
};
