-- Migration 004: Create categories table
-- Run: psql -U psspl -d commerce_core_db -f 004_create_categories_table.sql

CREATE TABLE IF NOT EXISTS categories (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          VARCHAR(100) NOT NULL,
  slug          VARCHAR(120) UNIQUE NOT NULL,
  description   TEXT,
  image_url     TEXT,
  parent_id     UUID REFERENCES categories(id) ON DELETE SET NULL,
  display_order INTEGER DEFAULT 0,
  status        VARCHAR(50) DEFAULT 'active',
  created_by    UUID REFERENCES users(id),
  created_at    TIMESTAMP DEFAULT NOW(),
  updated_at    TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_categories_slug   ON categories(slug);
CREATE INDEX IF NOT EXISTS idx_categories_parent ON categories(parent_id);

-- Seed: 10 root categories (Ajio-style)
INSERT INTO categories (name, slug, description, display_order) VALUES
  ('Men',         'men',         'Men''s fashion — clothing, footwear and accessories', 1),
  ('Women',       'women',       'Women''s fashion — clothing, footwear and accessories', 2),
  ('Kids',        'kids',        'Kids'' clothing and accessories', 3),
  ('Footwear',    'footwear',    'Shoes, sandals, sneakers and more', 4),
  ('Sports',      'sports',      'Sportswear, activewear and gym essentials', 5),
  ('Accessories', 'accessories', 'Bags, belts, wallets and jewellery', 6),
  ('Ethnic',      'ethnic',      'Kurtas, sarees, sherwanis and ethnic wear', 7),
  ('Western',     'western',     'Tops, dresses, jeans and western wear', 8),
  ('Dresses',     'dresses',     'Casual, formal and party dresses', 9),
  ('Tops',        'tops',        'T-shirts, shirts, blouses and tops', 10)
ON CONFLICT (slug) DO NOTHING;
