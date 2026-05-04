-- Migration 007: Create carts and cart_items tables
-- Run: psql -U psspl -d commerce_core_db -f 007_create_cart_tables.sql

CREATE TABLE IF NOT EXISTS carts (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID REFERENCES users(id) ON DELETE CASCADE,
  status     VARCHAR(50) DEFAULT 'active',
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id)
);

CREATE TABLE IF NOT EXISTS cart_items (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cart_id            UUID REFERENCES carts(id) ON DELETE CASCADE,
  product_variant_id UUID REFERENCES product_variants(id),
  quantity           INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0 AND quantity <= 10),
  price_at_add       NUMERIC(10,2) NOT NULL,
  status             VARCHAR(50) DEFAULT 'active',
  created_by         UUID REFERENCES users(id),
  created_at         TIMESTAMP DEFAULT NOW(),
  updated_at         TIMESTAMP DEFAULT NOW(),
  UNIQUE(cart_id, product_variant_id)
);

CREATE INDEX IF NOT EXISTS idx_carts_user      ON carts(user_id);
CREATE INDEX IF NOT EXISTS idx_cart_items_cart ON cart_items(cart_id);
