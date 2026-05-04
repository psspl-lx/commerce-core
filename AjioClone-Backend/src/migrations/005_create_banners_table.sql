-- Migration 005: Create banners table
-- Run: psql -U psspl -d commerce_core_db -f 005_create_banners_table.sql

CREATE TABLE IF NOT EXISTS banners (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title            VARCHAR(200) NOT NULL,
  subtitle         TEXT,
  image_url        TEXT NOT NULL,
  mobile_image_url TEXT,
  link_url         TEXT,
  banner_type      VARCHAR(50) DEFAULT 'hero',
  display_order    INTEGER DEFAULT 0,
  is_active        BOOLEAN DEFAULT TRUE,
  valid_from       TIMESTAMP,
  valid_to         TIMESTAMP,
  status           VARCHAR(50) DEFAULT 'active',
  created_by       UUID REFERENCES users(id),
  created_at       TIMESTAMP DEFAULT NOW(),
  updated_at       TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_banners_type   ON banners(banner_type);
CREATE INDEX IF NOT EXISTS idx_banners_active ON banners(is_active);

-- Seed: 3 hero banners + 2 strip banners (placeholder images from picsum)
INSERT INTO banners (title, subtitle, image_url, mobile_image_url, link_url, banner_type, display_order, is_active) VALUES
  (
    'New Season Arrivals',
    'Up to 60% off on top brands',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&q=80',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80',
    '/products?sort=newest',
    'hero', 1, TRUE
  ),
  (
    'Ethnic Wear Sale',
    'Kurtas, sarees & more — starting ₹499',
    'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1400&q=80',
    'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80',
    '/products?category=ethnic',
    'hero', 2, TRUE
  ),
  (
    'Sports & Active',
    'Gear up for your best performance',
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1400&q=80',
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
    '/products?category=sports',
    'hero', 3, TRUE
  ),
  (
    'Free Delivery on orders above ₹499',
    NULL,
    'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400&q=80',
    NULL,
    '/products',
    'strip', 1, TRUE
  ),
  (
    'Use code CC20 for extra 20% off',
    NULL,
    'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1400&q=80',
    NULL,
    '/products',
    'strip', 2, TRUE
  )
ON CONFLICT DO NOTHING;
