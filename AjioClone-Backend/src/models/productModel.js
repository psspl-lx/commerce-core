const db = require('../config/db');

const buildProductListQuery = ({ page, limit, category, brand, minPrice, maxPrice, sort, search, inStock, color, discount }) => {
  const params = [];
  const conditions = ["p.status = 'active'"];

  if (search) {
    params.push(`%${search}%`);
    const n = params.length;
    conditions.push(`(p.name ILIKE $${n} OR p.brand ILIKE $${n} OR p.description ILIKE $${n})`);
  }
  if (category) {
    params.push(category);
    conditions.push(`c.slug = $${params.length}`);
  }
  if (brand) {
    params.push(`%${brand}%`);
    conditions.push(`p.brand ILIKE $${params.length}`);
  }
  if (minPrice !== undefined && minPrice !== null && minPrice !== '') {
    params.push(Number(minPrice));
    conditions.push(`p.offer_price >= $${params.length}`);
  }
  if (maxPrice !== undefined && maxPrice !== null && maxPrice !== '') {
    params.push(Number(maxPrice));
    conditions.push(`p.offer_price <= $${params.length}`);
  }
  if (inStock === true || inStock === 'true') {
    conditions.push(
      `EXISTS (SELECT 1 FROM product_variants pv WHERE pv.product_id = p.id AND pv.stock_qty > 0 AND pv.status = 'active')`
    );
  }
  if (color) {
    params.push(color.toLowerCase());
    conditions.push(
      `EXISTS (SELECT 1 FROM product_variants pv WHERE pv.product_id = p.id AND LOWER(pv.color) = $${params.length} AND pv.status = 'active')`
    );
  }
  if (discount !== undefined && discount !== null && discount !== '') {
    params.push(Number(discount));
    conditions.push(`p.discount_percent >= $${params.length}`);
  }

  const whereClause = `WHERE ${conditions.join(' AND ')}`;

  const sortMap = {
    price_asc:  'p.offer_price ASC',
    price_desc: 'p.offer_price DESC',
    newest:     'p.created_at DESC',
    popularity: 'p.rating DESC, p.rating_count DESC',
    rating:     'p.rating DESC',
    relevance:  'p.rating_count DESC',
  };
  const orderBy = sortMap[sort] || sortMap.relevance;

  params.push(limit, (page - 1) * limit);
  const limitOffset = `LIMIT $${params.length - 1} OFFSET $${params.length}`;

  const countParams = params.slice(0, params.length - 2);

  const dataQuery = `
    SELECT p.id, p.name, p.slug, p.brand, p.category_id,
           p.base_price, p.offer_price, p.discount_percent,
           p.rating, p.rating_count,
           pi.image_url AS primary_image
    FROM products p
    LEFT JOIN categories c ON c.id = p.category_id
    LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.is_primary = TRUE AND pi.status = 'active'
    ${whereClause}
    ORDER BY ${orderBy}
    ${limitOffset}
  `;

  const countQuery = `
    SELECT COUNT(*) FROM products p
    LEFT JOIN categories c ON c.id = p.category_id
    ${whereClause}
  `;

  return { dataQuery, countQuery, params, countParams };
};

const getProducts = async (filters) => {
  const { dataQuery, countQuery, params, countParams } = buildProductListQuery(filters);
  const [dataResult, countResult] = await Promise.all([
    db.query(dataQuery, params),
    db.query(countQuery, countParams),
  ]);
  return {
    rows: dataResult.rows,
    total: parseInt(countResult.rows[0].count, 10),
  };
};

const getProductBySlug = async (slug) => {
  const productResult = await db.query(
    `SELECT p.id, p.name, p.slug, p.brand, p.description, p.category_id,
            p.base_price, p.offer_price, p.discount_percent,
            p.rating, p.rating_count, p.tags,
            c.name AS category_name, c.slug AS category_slug
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     WHERE p.slug = $1 AND p.status = 'active'`,
    [slug]
  );
  if (!productResult.rows.length) return null;

  const product = productResult.rows[0];

  const [variantsResult, imagesResult] = await Promise.all([
    db.query(
      `SELECT id, size, color, color_hex, sku, stock_qty
       FROM product_variants
       WHERE product_id = $1 AND status = 'active'
       ORDER BY size ASC, color ASC`,
      [product.id]
    ),
    db.query(
      `SELECT id, variant_id, image_url, display_order, is_primary
       FROM product_images
       WHERE product_id = $1 AND status = 'active'
       ORDER BY is_primary DESC, display_order ASC`,
      [product.id]
    ),
  ]);

  return { ...product, variants: variantsResult.rows, images: imagesResult.rows };
};

const getProductById = async (id) => {
  const result = await db.query(
    `SELECT id, name, slug, brand FROM products WHERE id = $1 AND status = 'active'`,
    [id]
  );
  return result.rows[0] || null;
};

const getProductFilters = async (categorySlug) => {
  const conditions = ["p.status = 'active'"];
  const params = [];
  if (categorySlug) {
    params.push(categorySlug);
    conditions.push(`c.slug = $1`);
  }
  const where = `WHERE ${conditions.join(' AND ')}`;

  const [brands, priceRange, sizes, colors] = await Promise.all([
    db.query(
      `SELECT DISTINCT p.brand FROM products p LEFT JOIN categories c ON c.id = p.category_id ${where} ORDER BY p.brand ASC`,
      params
    ),
    db.query(
      `SELECT MIN(p.offer_price) AS min_price, MAX(p.offer_price) AS max_price FROM products p LEFT JOIN categories c ON c.id = p.category_id ${where}`,
      params
    ),
    db.query(
      `SELECT DISTINCT pv.size FROM product_variants pv
       JOIN products p ON p.id = pv.product_id
       LEFT JOIN categories c ON c.id = p.category_id
       ${where} AND pv.status = 'active' AND pv.size IS NOT NULL
       ORDER BY pv.size`,
      params
    ),
    db.query(
      `SELECT DISTINCT pv.color, pv.color_hex FROM product_variants pv
       JOIN products p ON p.id = pv.product_id
       LEFT JOIN categories c ON c.id = p.category_id
       ${where} AND pv.status = 'active' AND pv.color IS NOT NULL
       ORDER BY pv.color`,
      params
    ),
  ]);

  return {
    brands: brands.rows.map((r) => r.brand),
    priceRange: { min: parseFloat(priceRange.rows[0].min_price || 0), max: parseFloat(priceRange.rows[0].max_price || 0) },
    sizes: sizes.rows.map((r) => r.size),
    colors: colors.rows.map((r) => ({ color: r.color, hex: r.color_hex })),
  };
};

module.exports = { getProducts, getProductBySlug, getProductById, getProductFilters };
