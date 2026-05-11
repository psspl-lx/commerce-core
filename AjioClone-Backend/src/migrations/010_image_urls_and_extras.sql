-- Migration 010: Populate all image URLs from git-committed assets
-- Images served at http://localhost:5000/images/...
-- Run: psql -U psspl -d commerce_core_db -f 010_image_urls_and_extras.sql

-- ─── 1. Category image_url (all 10 categories) ───────────────────────────────

UPDATE categories SET image_url = 'http://localhost:5000/images/categories/men.jpg'         WHERE slug = 'men';
UPDATE categories SET image_url = 'http://localhost:5000/images/categories/women.jpg'       WHERE slug = 'women';
UPDATE categories SET image_url = 'http://localhost:5000/images/categories/kids.jpg'        WHERE slug = 'kids';
UPDATE categories SET image_url = 'http://localhost:5000/images/categories/footwear.jpg'    WHERE slug = 'footwear';
UPDATE categories SET image_url = 'http://localhost:5000/images/categories/sports.jpg'      WHERE slug = 'sports';
UPDATE categories SET image_url = 'http://localhost:5000/images/categories/accessories.jpg' WHERE slug = 'accessories';
UPDATE categories SET image_url = 'http://localhost:5000/images/categories/ethnic.jpg'      WHERE slug = 'ethnic';
UPDATE categories SET image_url = 'http://localhost:5000/images/categories/western.jpg'     WHERE slug = 'western';
UPDATE categories SET image_url = 'http://localhost:5000/images/categories/dresses.jpg'     WHERE slug = 'dresses';
UPDATE categories SET image_url = 'http://localhost:5000/images/categories/tops.jpg'        WHERE slug = 'tops';

-- ─── 2. Banner mobile_image_url ──────────────────────────────────────────────

UPDATE banners SET mobile_image_url = 'http://localhost:5000/images/banners/mobile/banner-1-mobile.jpg'
  WHERE title = 'New Season Arrivals';
UPDATE banners SET mobile_image_url = 'http://localhost:5000/images/banners/mobile/banner-2-mobile.jpg'
  WHERE title = 'Ethnic Wear Sale';
UPDATE banners SET mobile_image_url = 'http://localhost:5000/images/banners/mobile/banner-3-mobile.jpg'
  WHERE title = 'Sports & Active';

-- Sale banner (new hero banner)
INSERT INTO banners (title, subtitle, image_url, mobile_image_url, link_url, banner_type, display_order, is_active) VALUES
  (
    'Big Bold Sale — Up to 90% Off',
    'Thousands of styles. Prices you won''t believe.',
    'http://localhost:5000/images/editorial/trending-banner.jpg',
    'http://localhost:5000/images/banners/mobile/banner-sale-hero.jpg',
    '/sale',
    'hero', 4, TRUE
  )
ON CONFLICT DO NOTHING;

-- ─── 3. Extra product images (3 additional angles per product) ───────────────
-- Using Unsplash CDN (vary ?w= / crop for angle simulation)

-- H&M T-Shirt extra views
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80&sat=-30', FALSE, 2 FROM products WHERE slug='hm-slim-fit-cotton-tshirt';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&q=80', FALSE, 3 FROM products WHERE slug='hm-slim-fit-cotton-tshirt';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80', FALSE, 4 FROM products WHERE slug='hm-slim-fit-cotton-tshirt';

-- Tommy Polo extra views
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=600&q=80&sat=-20', FALSE, 2 FROM products WHERE slug='tommy-classic-polo';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80', FALSE, 3 FROM products WHERE slug='tommy-classic-polo';

-- Puma Hoodie extra views
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80&sat=-15', FALSE, 2 FROM products WHERE slug='puma-classic-logo-hoodie';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=600&q=80', FALSE, 3 FROM products WHERE slug='puma-classic-logo-hoodie';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80', FALSE, 4 FROM products WHERE slug='puma-classic-logo-hoodie';

-- Levi's Oxford Shirt
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=600&q=80', FALSE, 2 FROM products WHERE slug='levis-oxford-shirt';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80', FALSE, 3 FROM products WHERE slug='levis-oxford-shirt';

-- Levi's 511 Jeans
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80&sat=-20', FALSE, 2 FROM products WHERE slug='levis-slim-511-jeans';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&q=80', FALSE, 3 FROM products WHERE slug='levis-slim-511-jeans';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80', FALSE, 4 FROM products WHERE slug='levis-slim-511-jeans';

-- Zara Chinos
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=600&q=80', FALSE, 2 FROM products WHERE slug='zara-slim-chinos';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80', FALSE, 3 FROM products WHERE slug='zara-slim-chinos';

-- Zara Midi Dress
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80&sat=-10', FALSE, 2 FROM products WHERE slug='zara-floral-midi-dress';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80', FALSE, 3 FROM products WHERE slug='zara-floral-midi-dress';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&q=80', FALSE, 4 FROM products WHERE slug='zara-floral-midi-dress';

-- H&M Wrap Dress
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80', FALSE, 2 FROM products WHERE slug='hm-wrap-tie-dress';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1583316174775-bd6dc0e9f298?w=600&q=80', FALSE, 3 FROM products WHERE slug='hm-wrap-tie-dress';

-- Zara Bodycon
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80', FALSE, 2 FROM products WHERE slug='zara-bodycon-evening';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=600&q=80', FALSE, 3 FROM products WHERE slug='zara-bodycon-evening';

-- Libas Kurta
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80', FALSE, 2 FROM products WHERE slug='libas-cotton-kurta';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80', FALSE, 3 FROM products WHERE slug='libas-cotton-kurta';

-- BIBA Anarkali
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80&hue=30', FALSE, 2 FROM products WHERE slug='biba-anarkali-suit';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=600&q=80', FALSE, 3 FROM products WHERE slug='biba-anarkali-suit';

-- Manyavar Pathani
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80&sat=-10', FALSE, 2 FROM products WHERE slug='manyavar-pathani-set';

-- Nike Air Max 270
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80&sat=-20', FALSE, 2 FROM products WHERE slug='nike-air-max-270';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&q=80', FALSE, 3 FROM products WHERE slug='nike-air-max-270';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=600&q=80', FALSE, 4 FROM products WHERE slug='nike-air-max-270';

-- Adidas Club Sneakers
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=600&q=80&sat=-15', FALSE, 2 FROM products WHERE slug='adidas-classic-club';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=600&q=80', FALSE, 3 FROM products WHERE slug='adidas-classic-club';

-- Clarks Chelsea Boots
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80&sat=-10', FALSE, 2 FROM products WHERE slug='clarks-chelsea-boots';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80', FALSE, 3 FROM products WHERE slug='clarks-chelsea-boots';

-- Puma Flip Flops
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80&sat=-10', FALSE, 2 FROM products WHERE slug='puma-flip-flop-slides';

-- Nike Dri-FIT
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80&sat=-15', FALSE, 2 FROM products WHERE slug='nike-dri-fit-training';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=80', FALSE, 3 FROM products WHERE slug='nike-dri-fit-training';

-- Adidas Track Pants
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=600&q=80&sat=-10', FALSE, 2 FROM products WHERE slug='adidas-track-pants';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80', FALSE, 3 FROM products WHERE slug='adidas-track-pants';

-- Puma Compression Leggings
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80&sat=-10', FALSE, 2 FROM products WHERE slug='puma-compression-leggings';

-- Fossil Leather Tote
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80&sat=-10', FALSE, 2 FROM products WHERE slug='fossil-leather-tote';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80', FALSE, 3 FROM products WHERE slug='fossil-leather-tote';

-- Ray-Ban Aviators
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80&sat=-10', FALSE, 2 FROM products WHERE slug='rayban-aviator';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80', FALSE, 3 FROM products WHERE slug='rayban-aviator';

-- Peter England Belt
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80&sat=-10', FALSE, 2 FROM products WHERE slug='peter-england-belt';

-- AND Ruffle Blouse
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&q=80', FALSE, 2 FROM products WHERE slug='and-ruffle-blouse';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80', FALSE, 3 FROM products WHERE slug='and-ruffle-blouse';

-- Forever21 Crop Top
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80', FALSE, 2 FROM products WHERE slug='forever21-crop-knot-top';

-- H&M Kids Tee
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=600&q=80', FALSE, 2 FROM products WHERE slug='hm-kids-graphic-tee';

-- Mothercare Dungaree
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80&hue=-10', FALSE, 2 FROM products WHERE slug='mothercare-denim-dungaree';

-- Van Heusen Trousers
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80', FALSE, 2 FROM products WHERE slug='van-heusen-formal-trousers';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80&sat=-5', FALSE, 3 FROM products WHERE slug='van-heusen-formal-trousers';

-- Nike Joggers
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80', FALSE, 2 FROM products WHERE slug='nike-casual-joggers';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1556906781-9a412961a28c?w=600&q=80', FALSE, 3 FROM products WHERE slug='nike-casual-joggers';

-- M&S Linen Shirt
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80', FALSE, 2 FROM products WHERE slug='marks-spencer-linen-shirt';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80&sat=-5', FALSE, 3 FROM products WHERE slug='marks-spencer-linen-shirt';

-- Levi's High Rise Skinny
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80&sat=-15', FALSE, 2 FROM products WHERE slug='levis-highrise-skinny';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&q=80', FALSE, 3 FROM products WHERE slug='levis-highrise-skinny';

-- W Palazzos
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80', FALSE, 2 FROM products WHERE slug='w-palazzo-pants';

-- Forever21 Off-Shoulder
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80&sat=-5', FALSE, 2 FROM products WHERE slug='forever21-off-shoulder';

-- Global Desi Maxi Skirt
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80&sat=-5', FALSE, 2 FROM products WHERE slug='global-desi-maxi-skirt';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&q=80', FALSE, 3 FROM products WHERE slug='global-desi-maxi-skirt';

-- Fossil Watch
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1523170335258-f4b3f9dfdb15?w=600&q=80&sat=-10', FALSE, 2 FROM products WHERE slug='fossil-minimalist-watch';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=80', FALSE, 3 FROM products WHERE slug='fossil-minimalist-watch';

-- ASICS Running
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80&hue=30', FALSE, 2 FROM products WHERE slug='asics-running-shoes';
INSERT INTO product_images (product_id, image_url, is_primary, display_order)
SELECT id, 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80', FALSE, 3 FROM products WHERE slug='asics-running-shoes';
