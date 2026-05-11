const db = require('../config/db');

// ── Addresses ────────────────────────────────────────────────────────────────

const getAddresses = async (userId) => {
  const result = await db.query(
    `SELECT id, full_name, mobile, address_line1, address_line2,
            city, state, pincode, address_type, is_default
     FROM user_addresses
     WHERE user_id = $1 AND status = 'active'
     ORDER BY is_default DESC, created_at DESC`,
    [userId]
  );
  return result.rows;
};

const getAddressById = async (id, userId) => {
  const result = await db.query(
    `SELECT * FROM user_addresses WHERE id = $1 AND user_id = $2 AND status = 'active'`,
    [id, userId]
  );
  return result.rows[0] || null;
};

const createAddress = async ({ userId, fullName, mobile, addressLine1, addressLine2, city, state, pincode, addressType, isDefault }) => {
  if (isDefault) {
    await db.query(
      `UPDATE user_addresses SET is_default = FALSE WHERE user_id = $1 AND status = 'active'`,
      [userId]
    );
  }
  const result = await db.query(
    `INSERT INTO user_addresses
       (user_id, full_name, mobile, address_line1, address_line2, city, state, pincode, address_type, is_default, created_by)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$1)
     RETURNING *`,
    [userId, fullName, mobile, addressLine1, addressLine2 || null, city, state, pincode, addressType || 'home', isDefault || false]
  );
  return result.rows[0];
};

const updateAddress = async (id, userId, fields) => {
  const { fullName, mobile, addressLine1, addressLine2, city, state, pincode, addressType, isDefault } = fields;
  if (isDefault) {
    await db.query(
      `UPDATE user_addresses SET is_default = FALSE WHERE user_id = $1 AND status = 'active'`,
      [userId]
    );
  }
  const result = await db.query(
    `UPDATE user_addresses
     SET full_name=$3, mobile=$4, address_line1=$5, address_line2=$6,
         city=$7, state=$8, pincode=$9, address_type=$10, is_default=$11,
         updated_at=NOW()
     WHERE id=$1 AND user_id=$2 AND status='active'
     RETURNING *`,
    [id, userId, fullName, mobile, addressLine1, addressLine2 || null, city, state, pincode, addressType || 'home', isDefault || false]
  );
  return result.rows[0] || null;
};

const deleteAddress = async (id, userId) => {
  await db.query(
    `UPDATE user_addresses SET status='deleted', updated_at=NOW() WHERE id=$1 AND user_id=$2`,
    [id, userId]
  );
};

// ── Orders ────────────────────────────────────────────────────────────────────

const createOrder = async (client, { userId, addressId, subtotal, deliveryCharge, totalAmount, paymentMethod, notes, couponCode, couponDiscount }) => {
  const result = await client.query(
    `INSERT INTO orders
       (user_id, address_id, subtotal, delivery_charge, total_amount, payment_method, notes,
        coupon_code, coupon_discount, created_by)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$1)
     RETURNING *`,
    [userId, addressId, subtotal, deliveryCharge, totalAmount, paymentMethod || 'cod', notes || null,
     couponCode || null, couponDiscount || 0]
  );
  return result.rows[0];
};

const createOrderItems = async (client, items) => {
  for (const item of items) {
    await client.query(
      `INSERT INTO order_items
         (order_id, product_variant_id, product_id, product_name, brand, size, color,
          quantity, unit_price, total_price, image_url, created_by)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
      [
        item.orderId, item.productVariantId, item.productId,
        item.productName, item.brand || null, item.size || null, item.color || null,
        item.quantity, item.unitPrice, item.totalPrice, item.imageUrl || null, item.userId,
      ]
    );
  }
};

const getOrders = async (userId, { page, limit }) => {
  const offset = (page - 1) * limit;
  const [dataResult, countResult] = await Promise.all([
    db.query(
      `SELECT o.id, o.order_status, o.payment_method, o.payment_status,
              o.subtotal, o.delivery_charge, o.total_amount, o.created_at,
              COUNT(oi.id)::int AS item_count,
              json_agg(json_build_object(
                'id', oi.id, 'product_name', oi.product_name, 'brand', oi.brand,
                'size', oi.size, 'color', oi.color, 'quantity', oi.quantity,
                'unit_price', oi.unit_price, 'image_url', oi.image_url
              ) ORDER BY oi.created_at) AS items
       FROM orders o
       LEFT JOIN order_items oi ON oi.order_id = o.id AND oi.status = 'active'
       WHERE o.user_id = $1 AND o.status = 'active'
       GROUP BY o.id
       ORDER BY o.created_at DESC
       LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    ),
    db.query(`SELECT COUNT(*)::int AS total FROM orders WHERE user_id=$1 AND status='active'`, [userId]),
  ]);
  return { rows: dataResult.rows, total: countResult.rows[0].total };
};

const getOrderById = async (id, userId) => {
  const [orderResult, itemsResult, returnResult] = await Promise.all([
    db.query(
      `SELECT o.*, ua.full_name, ua.mobile, ua.address_line1, ua.address_line2,
              ua.city, ua.state, ua.pincode, ua.address_type
       FROM orders o
       LEFT JOIN user_addresses ua ON ua.id = o.address_id
       WHERE o.id = $1 AND o.user_id = $2 AND o.status = 'active'`,
      [id, userId]
    ),
    db.query(
      `SELECT id, product_name, brand, size, color, quantity, unit_price, total_price, image_url
       FROM order_items WHERE order_id = $1 AND status = 'active' ORDER BY created_at`,
      [id]
    ),
    db.query(
      `SELECT id, return_type, reason, comment, status, created_at
       FROM returns WHERE order_id = $1`,
      [id]
    ),
  ]);
  if (!orderResult.rows.length) return null;
  return {
    ...orderResult.rows[0],
    items: itemsResult.rows,
    return_request: returnResult.rows[0] || null,
  };
};

const cancelOrder = async (id, userId) => {
  const { rows } = await db.query(
    `UPDATE orders
     SET order_status = 'cancelled', updated_at = NOW()
     WHERE id = $1 AND user_id = $2 AND order_status IN ('confirmed', 'processing')
     RETURNING *`,
    [id, userId]
  );
  return rows[0] || null;
};

const createReturn = async ({ orderId, userId, reason, comment, returnType }) => {
  const { rows } = await db.query(
    `INSERT INTO returns (order_id, user_id, reason, comment, return_type, created_by)
     VALUES ($1, $2, $3, $4, $5, $2)
     RETURNING *`,
    [orderId, userId, reason, comment || null, returnType || 'return']
  );
  return rows[0];
};

module.exports = {
  getAddresses, getAddressById, createAddress, updateAddress, deleteAddress,
  createOrder, createOrderItems, getOrders, getOrderById, cancelOrder, createReturn,
};
