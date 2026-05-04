-- Migration 008: Create user_addresses, orders, order_items tables
-- Run: psql -U psspl -d commerce_core_db -f 008_create_orders_tables.sql

CREATE TABLE IF NOT EXISTS user_addresses (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  full_name      VARCHAR(150) NOT NULL,
  mobile         VARCHAR(20) NOT NULL,
  address_line1  TEXT NOT NULL,
  address_line2  TEXT,
  city           VARCHAR(100) NOT NULL,
  state          VARCHAR(100) NOT NULL,
  pincode        VARCHAR(10) NOT NULL,
  address_type   VARCHAR(20) DEFAULT 'home' CHECK (address_type IN ('home','work','other')),
  is_default     BOOLEAN DEFAULT FALSE,
  status         VARCHAR(50) DEFAULT 'active',
  created_by     UUID REFERENCES users(id),
  created_at     TIMESTAMP DEFAULT NOW(),
  updated_at     TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID NOT NULL REFERENCES users(id),
  address_id       UUID REFERENCES user_addresses(id),
  subtotal         NUMERIC(10,2) NOT NULL,
  delivery_charge  NUMERIC(10,2) NOT NULL DEFAULT 0,
  total_amount     NUMERIC(10,2) NOT NULL,
  payment_method   VARCHAR(50) DEFAULT 'cod' CHECK (payment_method IN ('cod','upi','card','wallet')),
  payment_status   VARCHAR(50) DEFAULT 'pending' CHECK (payment_status IN ('pending','paid','failed','refunded')),
  order_status     VARCHAR(50) DEFAULT 'confirmed' CHECK (order_status IN ('confirmed','processing','shipped','delivered','cancelled')),
  notes            TEXT,
  status           VARCHAR(50) DEFAULT 'active',
  created_by       UUID REFERENCES users(id),
  created_at       TIMESTAMP DEFAULT NOW(),
  updated_at       TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id            UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_variant_id  UUID REFERENCES product_variants(id),
  product_id          UUID REFERENCES products(id),
  product_name        VARCHAR(200) NOT NULL,
  brand               VARCHAR(100),
  size                VARCHAR(50),
  color               VARCHAR(100),
  quantity            INTEGER NOT NULL CHECK (quantity > 0),
  unit_price          NUMERIC(10,2) NOT NULL,
  total_price         NUMERIC(10,2) NOT NULL,
  image_url           TEXT,
  status              VARCHAR(50) DEFAULT 'active',
  created_by          UUID REFERENCES users(id),
  created_at          TIMESTAMP DEFAULT NOW(),
  updated_at          TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_user_addresses_user ON user_addresses(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_user         ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status       ON orders(order_status);
CREATE INDEX IF NOT EXISTS idx_order_items_order   ON order_items(order_id);
