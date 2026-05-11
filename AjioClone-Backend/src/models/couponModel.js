const db = require('../config/db');

const findByCode = async (code) => {
  const { rows } = await db.query(
    `SELECT id, code, discount_type, discount_value, min_order_amount,
            max_discount_amount, expiry_date, usage_limit, usage_count,
            description, status
     FROM coupons
     WHERE UPPER(code) = UPPER($1)`,
    [code]
  );
  return rows[0] || null;
};

const incrementUsage = async (code) => {
  await db.query(
    `UPDATE coupons SET usage_count = usage_count + 1, updated_at = NOW()
     WHERE UPPER(code) = UPPER($1)`,
    [code]
  );
};

module.exports = { findByCode, incrementUsage };
