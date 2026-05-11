-- Migration 011: Coupons system + order coupon tracking
-- Run: psql -U <user> -d commerce_core_db -f 011_create_coupons_table.sql

CREATE TABLE IF NOT EXISTS coupons (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code                 VARCHAR(50)    UNIQUE NOT NULL,
  discount_type        VARCHAR(20)    NOT NULL CHECK (discount_type IN ('percent', 'flat')),
  discount_value       NUMERIC(10,2)  NOT NULL,
  min_order_amount     NUMERIC(10,2)  DEFAULT 0,
  max_discount_amount  NUMERIC(10,2),
  expiry_date          TIMESTAMP,
  usage_limit          INTEGER,
  usage_count          INTEGER        DEFAULT 0,
  description          TEXT,
  status               VARCHAR(50)    DEFAULT 'active',
  created_by           UUID REFERENCES users(id),
  created_at           TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  updated_at           TIMESTAMP      DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_coupons_code ON coupons(UPPER(code));

-- Add coupon tracking columns to orders (idempotent)
ALTER TABLE orders ADD COLUMN IF NOT EXISTS coupon_code     VARCHAR(50);
ALTER TABLE orders ADD COLUMN IF NOT EXISTS coupon_discount NUMERIC(10,2) DEFAULT 0;

-- Seed test coupons
INSERT INTO coupons (code, discount_type, discount_value, min_order_amount, max_discount_amount, description)
VALUES
  ('FIRST10',  'percent', 10,   999,  200, '10% off (up to ₹200) on orders above ₹999'),
  ('FLAT100',  'flat',   100,   500, NULL, '₹100 off on orders above ₹500'),
  ('SAVE200',  'flat',   200,  1499, NULL, '₹200 off on orders above ₹1499'),
  ('AJIO15',   'percent', 15,  1999,  300, '15% off (up to ₹300) on orders above ₹1999'),
  ('WELCOME',  'flat',    50,   299, NULL, '₹50 off on your first order above ₹299')
ON CONFLICT (code) DO NOTHING;
