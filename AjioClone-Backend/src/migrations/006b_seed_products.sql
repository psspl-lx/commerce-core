-- Seed: 35 products across categories with variants and images
-- Using Unsplash fashion images (free, no auth required)

-- Get category IDs for reference (used inline via subquery)

-- ─── MEN'S T-SHIRTS / TOPS ───────────────────────────────────────────────

WITH p1 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Premium Slim Fit Cotton T-Shirt', 'hm-slim-fit-cotton-tshirt', 'H&M',
    'Classic slim fit crew-neck t-shirt in 100% organic cotton. Versatile wardrobe essential.',
    (SELECT id FROM categories WHERE slug='tops'), 1999, 799, 4.2, 1243)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80', TRUE, 1 FROM p1;

WITH p2 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Classic Polo T-Shirt', 'tommy-classic-polo', 'Tommy Hilfiger',
    'Signature polo with embroidered flag logo. Made from pique cotton for all-day comfort.',
    (SELECT id FROM categories WHERE slug='tops'), 6499, 3499, 4.6, 987)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=600&q=80', TRUE, 1 FROM p2;

WITH p3 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Classic Logo Hoodie', 'puma-classic-logo-hoodie', 'Puma',
    'Comfortable fleece hoodie with kangaroo pocket and adjustable drawstring hood.',
    (SELECT id FROM categories WHERE slug='tops'), 3999, 2199, 4.3, 2109)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80', TRUE, 1 FROM p3;

WITH p4 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Oxford Button-Down Shirt', 'levis-oxford-shirt', 'Levi''s',
    'Classic Oxford weave button-down shirt with chest pocket. Perfect for smart-casual looks.',
    (SELECT id FROM categories WHERE slug='men'), 4499, 2299, 4.4, 756)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80', TRUE, 1 FROM p4;

-- ─── BOTTOMS / JEANS ────────────────────────────────────────────────────────

WITH p5 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Slim Fit 511 Denim Jeans', 'levis-slim-511-jeans', 'Levi''s',
    'Iconic slim through seat and thigh, straight leg opening. Authentic denim in classic indigo.',
    (SELECT id FROM categories WHERE slug='men'), 5999, 2999, 4.5, 8762)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80', TRUE, 1 FROM p5;

WITH p6 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Slim Fit Chinos', 'zara-slim-chinos', 'Zara',
    'Tailored slim chinos in stretch cotton blend. Side-elastic waistband for extra comfort.',
    (SELECT id FROM categories WHERE slug='men'), 3999, 1799, 4.1, 432)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80', TRUE, 1 FROM p6;

-- ─── WOMEN'S DRESSES ────────────────────────────────────────────────────────

WITH p7 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Floral Midi Summer Dress', 'zara-floral-midi-dress', 'Zara',
    'Romantic floral print midi dress with puff sleeves and tie waist. Fully lined.',
    (SELECT id FROM categories WHERE slug='dresses'), 3499, 1499, 3.9, 512)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80', TRUE, 1 FROM p7;

WITH p8 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Wrap Tie-Waist Dress', 'hm-wrap-tie-dress', 'H&M',
    'Effortless wrap dress with adjustable tie waist. Flowy viscose fabric in solid colours.',
    (SELECT id FROM categories WHERE slug='dresses'), 2999, 1199, 4.3, 678)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80', TRUE, 1 FROM p8;

WITH p9 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Bodycon Evening Dress', 'zara-bodycon-evening', 'Zara',
    'Sleek bodycon silhouette with V-neckline. Perfect for evenings out.',
    (SELECT id FROM categories WHERE slug='dresses'), 4999, 2499, 4.0, 290)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80', TRUE, 1 FROM p9;

-- ─── ETHNIC WEAR ────────────────────────────────────────────────────────────

WITH p10 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Cotton A-Line Kurta', 'libas-cotton-kurta', 'Libas',
    'Pure cotton A-line kurta with intricate block print. Pair with leggings or palazzos.',
    (SELECT id FROM categories WHERE slug='ethnic'), 2499, 899, 4.4, 3210)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80', TRUE, 1 FROM p10;

WITH p11 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Embroidered Anarkali Suit', 'biba-anarkali-suit', 'BIBA',
    'Floor-length Anarkali with delicate thread embroidery and flared skirt.',
    (SELECT id FROM categories WHERE slug='ethnic'), 7999, 3999, 4.7, 1560)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80', TRUE, 1 FROM p11;

WITH p12 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Men''s Pathani Kurta Set', 'manyavar-pathani-set', 'Manyavar',
    'Classic Pathani kurta with matching pyjama in soft cotton. Perfect for festivals.',
    (SELECT id FROM categories WHERE slug='ethnic'), 4999, 2499, 4.5, 890)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80', TRUE, 1 FROM p12;

-- ─── FOOTWEAR ────────────────────────────────────────────────────────────────

WITH p13 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Air Max 270 Running Sneakers', 'nike-air-max-270', 'Nike',
    'Max Air unit in heel for all-day comfort. Breathable mesh upper for ventilation.',
    (SELECT id FROM categories WHERE slug='footwear'), 11999, 7999, 4.7, 3241)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', TRUE, 1 FROM p13;

WITH p14 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Classic Club Sneakers', 'adidas-classic-club', 'Adidas',
    'Timeless court style with leather upper. Three-stripe detailing on sides.',
    (SELECT id FROM categories WHERE slug='footwear'), 7999, 4499, 4.5, 2187)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=600&q=80', TRUE, 1 FROM p14;

WITH p15 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Chelsea Ankle Boots', 'clarks-chelsea-boots', 'Clarks',
    'Premium leather Chelsea boots with elastic side panels. Cushioned footbed for comfort.',
    (SELECT id FROM categories WHERE slug='footwear'), 9999, 5999, 4.3, 765)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80', TRUE, 1 FROM p15;

WITH p16 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Flip Flops & Slides', 'puma-flip-flop-slides', 'Puma',
    'Lightweight EVA outsole with contoured footbed. Perfect for casual wear.',
    (SELECT id FROM categories WHERE slug='footwear'), 1499, 699, 4.0, 1890)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80', TRUE, 1 FROM p16;

-- ─── SPORTS ──────────────────────────────────────────────────────────────────

WITH p17 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Dri-FIT Training T-Shirt', 'nike-dri-fit-training', 'Nike',
    'Sweat-wicking Dri-FIT fabric keeps you dry during intense workouts.',
    (SELECT id FROM categories WHERE slug='sports'), 2499, 1499, 4.6, 4321)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80', TRUE, 1 FROM p17;

WITH p18 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Training Track Pants', 'adidas-track-pants', 'Adidas',
    'Slim-fit track pants with moisture management. Two side zip pockets.',
    (SELECT id FROM categories WHERE slug='sports'), 3499, 1799, 4.4, 2100)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=600&q=80', TRUE, 1 FROM p18;

WITH p19 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Compression Leggings', 'puma-compression-leggings', 'Puma',
    '4-way stretch compression fabric with flat seams for chafe-free performance.',
    (SELECT id FROM categories WHERE slug='sports'), 2999, 1399, 4.5, 1876)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80', TRUE, 1 FROM p19;

-- ─── ACCESSORIES ─────────────────────────────────────────────────────────────

WITH p20 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Leather Tote Bag', 'fossil-leather-tote', 'Fossil',
    'Spacious tote in genuine leather with zip-top closure and interior organiser.',
    (SELECT id FROM categories WHERE slug='accessories'), 8999, 4999, 4.6, 543)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80', TRUE, 1 FROM p20;

WITH p21 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Aviator Sunglasses', 'rayban-aviator', 'Ray-Ban',
    'Classic metal aviator frame with crystal green lenses. UV protection.',
    (SELECT id FROM categories WHERE slug='accessories'), 9999, 6999, 4.8, 2340)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80', TRUE, 1 FROM p21;

WITH p22 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Leather Reversible Belt', 'peter-england-belt', 'Peter England',
    'Genuine leather reversible belt — black on one side, tan on the other.',
    (SELECT id FROM categories WHERE slug='accessories'), 1999, 999, 4.2, 1230)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80', TRUE, 1 FROM p22;

-- ─── WESTERN / WOMEN'S TOPS ──────────────────────────────────────────────────

WITH p23 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Ruffle Front Blouse', 'and-ruffle-blouse', 'AND',
    'Chiffon blouse with statement ruffle detail. Pair with wide-leg trousers.',
    (SELECT id FROM categories WHERE slug='western'), 2499, 999, 4.1, 432)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80', TRUE, 1 FROM p23;

WITH p24 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Crop Top with Knot Detail', 'forever21-crop-knot-top', 'Forever 21',
    'Stretch jersey crop top with front knot detail. Pairs perfectly with high-waist bottoms.',
    (SELECT id FROM categories WHERE slug='western'), 1499, 599, 3.8, 789)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&q=80', TRUE, 1 FROM p24;

-- ─── KIDS ────────────────────────────────────────────────────────────────────

WITH p25 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Kids Graphic Print T-Shirt', 'hm-kids-graphic-tee', 'H&M',
    'Fun graphic print t-shirt in soft jersey. Easy-care fabric machine washable.',
    (SELECT id FROM categories WHERE slug='kids'), 899, 399, 4.3, 876)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80', TRUE, 1 FROM p25;

WITH p26 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Kids Denim Dungaree', 'mothercare-denim-dungaree', 'Mothercare',
    'Classic denim dungaree with adjustable straps and front bib pocket.',
    (SELECT id FROM categories WHERE slug='kids'), 1999, 899, 4.5, 654)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=600&q=80', TRUE, 1 FROM p26;

-- ─── MORE MEN'S ────────────────────────────────────────────────────────────

WITH p27 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Formal Slim Fit Trousers', 'van-heusen-formal-trousers', 'Van Heusen',
    'Wrinkle-resistant slim fit formal trousers with flat front. Office-ready.',
    (SELECT id FROM categories WHERE slug='men'), 3499, 1699, 4.3, 1100)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=600&q=80', TRUE, 1 FROM p27;

WITH p28 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Casual Jogger Pants', 'nike-casual-joggers', 'Nike',
    'French terry joggers with elasticated waist and tapered leg. Essential streetwear.',
    (SELECT id FROM categories WHERE slug='men'), 4499, 2499, 4.4, 987)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80', TRUE, 1 FROM p28;

WITH p29 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Linen Casual Shirt', 'marks-spencer-linen-shirt', 'Marks & Spencer',
    'Pure linen casual shirt with classic collar. Breathable and easy to wear.',
    (SELECT id FROM categories WHERE slug='men'), 3999, 1999, 4.2, 654)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=600&q=80', TRUE, 1 FROM p29;

-- ─── MORE WOMEN'S ──────────────────────────────────────────────────────────

WITH p30 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('High-Rise Skinny Jeans', 'levis-highrise-skinny', 'Levi''s',
    '720 High Rise Super Skinny jeans. Sculpting fit in stretch denim.',
    (SELECT id FROM categories WHERE slug='women'), 5999, 2999, 4.6, 4321)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80', TRUE, 1 FROM p30;

WITH p31 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Palazzos with Printed Border', 'w-palazzo-pants', 'W',
    'Flared palazzo pants in light georgette fabric with printed border hem.',
    (SELECT id FROM categories WHERE slug='women'), 2499, 1199, 4.4, 1780)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80', TRUE, 1 FROM p31;

WITH p32 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Off-Shoulder Top', 'forever21-off-shoulder', 'Forever 21',
    'Trendy off-shoulder top in ribbed jersey. Elastic neckline for easy wear.',
    (SELECT id FROM categories WHERE slug='western'), 1299, 499, 3.9, 543)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80', TRUE, 1 FROM p32;

WITH p33 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Printed Maxi Skirt', 'global-desi-maxi-skirt', 'Global Desi',
    'Bohemian printed maxi skirt with elasticated waist and layered hem.',
    (SELECT id FROM categories WHERE slug='western'), 2999, 1299, 4.3, 876)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80', TRUE, 1 FROM p33;

WITH p34 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Minimalist Analog Watch', 'fossil-minimalist-watch', 'Fossil',
    'Slim stainless steel case with leather strap. Three-hand movement with date.',
    (SELECT id FROM categories WHERE slug='accessories'), 12999, 7999, 4.7, 2100)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1523170335258-f4b3f9dfdb15?w=600&q=80', TRUE, 1 FROM p34;

WITH p35 AS (INSERT INTO products (name, slug, brand, description, category_id, base_price, offer_price, rating, rating_count)
  VALUES ('Sports Running Shoes', 'asics-running-shoes', 'ASICS',
    'GEL cushioning system absorbs shock at heel. Lightweight mesh upper.',
    (SELECT id FROM categories WHERE slug='footwear'), 8999, 5499, 4.6, 1876)
  RETURNING id)
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
  SELECT id, 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=600&q=80', TRUE, 1 FROM p35;

-- ─── Add variants for first 5 products (representative sample) ──────────────

-- Variants for p1 (H&M T-Shirt)
WITH prod AS (SELECT id FROM products WHERE slug = 'hm-slim-fit-cotton-tshirt')
INSERT INTO product_variants (product_id, size, color, color_hex, sku, stock_qty)
SELECT prod.id, v.size, v.color, v.color_hex, v.sku, v.stock_qty FROM prod,
(VALUES
  ('S',  'White', '#FFFFFF', 'HM-TSHIRT-WHT-S',  50),
  ('M',  'White', '#FFFFFF', 'HM-TSHIRT-WHT-M',  80),
  ('L',  'White', '#FFFFFF', 'HM-TSHIRT-WHT-L',  60),
  ('XL', 'White', '#FFFFFF', 'HM-TSHIRT-WHT-XL', 30),
  ('S',  'Black', '#000000', 'HM-TSHIRT-BLK-S',  45),
  ('M',  'Black', '#000000', 'HM-TSHIRT-BLK-M',  70),
  ('L',  'Black', '#000000', 'HM-TSHIRT-BLK-L',  55),
  ('XL', 'Black', '#000000', 'HM-TSHIRT-BLK-XL',  0)
) AS v(size, color, color_hex, sku, stock_qty);

-- Variants for Levi's Jeans
WITH prod AS (SELECT id FROM products WHERE slug = 'levis-slim-511-jeans')
INSERT INTO product_variants (product_id, size, color, color_hex, sku, stock_qty)
SELECT prod.id, v.size, v.color, v.color_hex, v.sku, v.stock_qty FROM prod,
(VALUES
  ('28', 'Indigo', '#3B4C70', 'LEV-511-IND-28', 40),
  ('30', 'Indigo', '#3B4C70', 'LEV-511-IND-30', 60),
  ('32', 'Indigo', '#3B4C70', 'LEV-511-IND-32', 50),
  ('34', 'Indigo', '#3B4C70', 'LEV-511-IND-34', 25),
  ('32', 'Black',  '#1A1A1A', 'LEV-511-BLK-32', 35),
  ('34', 'Black',  '#1A1A1A', 'LEV-511-BLK-34', 20)
) AS v(size, color, color_hex, sku, stock_qty);

-- Variants for Nike Sneakers
WITH prod AS (SELECT id FROM products WHERE slug = 'nike-air-max-270')
INSERT INTO product_variants (product_id, size, color, color_hex, sku, stock_qty)
SELECT prod.id, v.size, v.color, v.color_hex, v.sku, v.stock_qty FROM prod,
(VALUES
  ('7',  'Black/White', '#222222', 'NIKE-AM270-BW-7',  15),
  ('8',  'Black/White', '#222222', 'NIKE-AM270-BW-8',  20),
  ('9',  'Black/White', '#222222', 'NIKE-AM270-BW-9',  18),
  ('10', 'Black/White', '#222222', 'NIKE-AM270-BW-10', 12),
  ('8',  'Red/Black',   '#E31837', 'NIKE-AM270-RB-8',   8),
  ('9',  'Red/Black',   '#E31837', 'NIKE-AM270-RB-9',   0)
) AS v(size, color, color_hex, sku, stock_qty);

-- Variants for Zara Midi Dress
WITH prod AS (SELECT id FROM products WHERE slug = 'zara-floral-midi-dress')
INSERT INTO product_variants (product_id, size, color, color_hex, sku, stock_qty)
SELECT prod.id, v.size, v.color, v.color_hex, v.sku, v.stock_qty FROM prod,
(VALUES
  ('XS', 'Floral Blue', '#4A90D9', 'ZAR-MIDI-FB-XS', 20),
  ('S',  'Floral Blue', '#4A90D9', 'ZAR-MIDI-FB-S',  35),
  ('M',  'Floral Blue', '#4A90D9', 'ZAR-MIDI-FB-M',  30),
  ('L',  'Floral Blue', '#4A90D9', 'ZAR-MIDI-FB-L',  15)
) AS v(size, color, color_hex, sku, stock_qty);

-- Variants for Libas Cotton Kurta
WITH prod AS (SELECT id FROM products WHERE slug = 'libas-cotton-kurta')
INSERT INTO product_variants (product_id, size, color, color_hex, sku, stock_qty)
SELECT prod.id, v.size, v.color, v.color_hex, v.sku, v.stock_qty FROM prod,
(VALUES
  ('S',  'Teal',   '#008080', 'LIB-KURTA-TEA-S',  40),
  ('M',  'Teal',   '#008080', 'LIB-KURTA-TEA-M',  60),
  ('L',  'Teal',   '#008080', 'LIB-KURTA-TEA-L',  50),
  ('XL', 'Teal',   '#008080', 'LIB-KURTA-TEA-XL', 25),
  ('M',  'Maroon', '#800000', 'LIB-KURTA-MAR-M',  45),
  ('L',  'Maroon', '#800000', 'LIB-KURTA-MAR-L',  35)
) AS v(size, color, color_hex, sku, stock_qty);
