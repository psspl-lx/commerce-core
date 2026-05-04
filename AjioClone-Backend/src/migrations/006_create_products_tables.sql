-- Migration 006: Create products, product_variants, product_images tables
-- Run: psql -U psspl -d commerce_core_db -f 006_create_products_tables.sql

CREATE TABLE IF NOT EXISTS products (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             VARCHAR(300) NOT NULL,
  slug             VARCHAR(350) UNIQUE NOT NULL,
  brand            VARCHAR(150) NOT NULL,
  description      TEXT,
  category_id      UUID REFERENCES categories(id),
  base_price       NUMERIC(10,2) NOT NULL,
  offer_price      NUMERIC(10,2) NOT NULL,
  discount_percent NUMERIC(5,2) GENERATED ALWAYS AS (
                     ROUND(((base_price - offer_price) / NULLIF(base_price, 0)) * 100, 2)
                   ) STORED,
  rating           NUMERIC(3,2) DEFAULT 0,
  rating_count     INTEGER DEFAULT 0,
  tags             TEXT[],
  status           VARCHAR(50) DEFAULT 'active',
  created_by       UUID REFERENCES users(id),
  created_at       TIMESTAMP DEFAULT NOW(),
  updated_at       TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS product_variants (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  size       VARCHAR(20),
  color      VARCHAR(50),
  color_hex  VARCHAR(7),
  sku        VARCHAR(100) UNIQUE NOT NULL,
  stock_qty  INTEGER DEFAULT 0,
  status     VARCHAR(50) DEFAULT 'active',
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS product_images (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id    UUID REFERENCES products(id) ON DELETE CASCADE,
  variant_id    UUID REFERENCES product_variants(id) ON DELETE SET NULL,
  image_url     TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  is_primary    BOOLEAN DEFAULT FALSE,
  status        VARCHAR(50) DEFAULT 'active',
  created_by    UUID REFERENCES users(id),
  created_at    TIMESTAMP DEFAULT NOW(),
  updated_at    TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_slug     ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_brand    ON products(brand);
CREATE INDEX IF NOT EXISTS idx_products_price    ON products(offer_price);
CREATE INDEX IF NOT EXISTS idx_products_rating   ON products(rating DESC);
CREATE INDEX IF NOT EXISTS idx_products_status   ON products(status);
CREATE INDEX IF NOT EXISTS idx_product_variants_product ON product_variants(product_id);
CREATE INDEX IF NOT EXISTS idx_product_images_product   ON product_images(product_id);
