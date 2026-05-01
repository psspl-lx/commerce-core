import ProductCard from '../components/ProductCard';

/**
 * ProductList Page — Ajio-style product grid.
 *
 * Uses the reusable ProductCard component.
 * Left sidebar: Filters | Right: Product grid
 */
function ProductList() {
  /**
   * IMAGE STRATEGY:
   * - Local dev:  /images/products/<filename>.jpg  (served from public/ by Vite)
   * - After git push: replace with raw.githubusercontent.com URLs:
   *   https://raw.githubusercontent.com/psspl-lx/commerce-core/main/AjioClone%20-%20Frontend/public/images/products/<filename>.jpg
   */
  const IMAGES_BASE = '/images/products';

  const dummyProducts = [
    {
      id: '1',
      brand: 'H&M',
      name: 'Premium Slim Fit Cotton T-Shirt',
      offer_price: 799,
      actual_price: 1999,
      discount_percentage: 60,
      rating: 4.2,
      rating_count: 1243,
      badge: 'bestseller',
      image_url: `${IMAGES_BASE}/tshirt-white.jpg`,
    },
    {
      id: '2',
      brand: "Levi's",
      name: 'Slim Fit 511 Denim Jeans',
      offer_price: 2999,
      actual_price: 5999,
      discount_percentage: 50,
      rating: 4.5,
      rating_count: 8762,
      badge: null,
      image_url: `${IMAGES_BASE}/jeans-blue.jpg`,
    },
    {
      id: '3',
      brand: 'Nike',
      name: 'Air Max 270 Running Sneakers',
      offer_price: 7999,
      actual_price: 11999,
      discount_percentage: 33,
      rating: 4.7,
      rating_count: 3241,
      badge: 'new',
      image_url: `${IMAGES_BASE}/sneaker-red.jpg`,
    },
    {
      id: '4',
      brand: 'Zara',
      name: 'Floral Midi Summer Dress',
      offer_price: 1499,
      actual_price: 3499,
      discount_percentage: 57,
      rating: 3.9,
      rating_count: 512,
      badge: 'sale',
      image_url: `${IMAGES_BASE}/dress-floral.jpg`,
    },
    {
      id: '5',
      brand: 'Puma',
      name: 'Classic Logo Hoodie',
      offer_price: 2199,
      actual_price: 3999,
      discount_percentage: 45,
      rating: 4.3,
      rating_count: 2109,
      badge: null,
      image_url: `${IMAGES_BASE}/hoodie-grey.jpg`,
    },
    {
      id: '6',
      brand: 'Tommy Hilfiger',
      name: 'Polo Ralph Regular Fit Shirt',
      offer_price: 3499,
      actual_price: 6499,
      discount_percentage: 46,
      rating: 4.6,
      rating_count: 987,
      badge: 'bestseller',
      image_url: `${IMAGES_BASE}/polo-shirt.jpg`,
    },
  ];

  const handleWishlist = (product) => {
    // TODO: wire up wishlist API
    console.log('[Wishlist] Added:', product.name);
  };

  return (
    <main className="page-wrapper" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="container" style={{ paddingTop: 'var(--space-6)', paddingBottom: 'var(--space-12)' }}>

        {/* ── Page Header ── */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 'var(--space-5)',
          borderBottom: '1px solid var(--color-border)',
          paddingBottom: 'var(--space-4)',
        }}>
          <h1 style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--font-size-2xl)',
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-text-brand)',
            letterSpacing: '0.01em',
          }}>
            All Products
          </h1>
          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
            {dummyProducts.length} Items Found
          </span>
        </div>

        {/* ── Layout: Sidebar + Grid ── */}
        <div style={{ display: 'flex', gap: 'var(--space-8)', alignItems: 'flex-start' }}>

          {/* ── Filter Sidebar ── */}
          <aside style={{
            width: 'var(--sidebar-width)',
            flexShrink: 0,
            backgroundColor: 'var(--color-bg-white)',
            border: '1px solid var(--color-border)',
            padding: 'var(--space-5)',
          }}
            aria-label="Product filters"
          >
            <h2 style={{
              fontSize: 'var(--font-size-base)',
              fontWeight: 'var(--font-weight-bold)',
              color: 'var(--color-text-brand)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              marginBottom: 'var(--space-4)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              Refine By
              <span style={{ fontSize: 'var(--font-size-xl)', fontWeight: 300, cursor: 'pointer' }}>−</span>
            </h2>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
              Filters coming soon...
            </p>
          </aside>

          {/* ── Product Grid ── */}
          <div style={{ flex: 1 }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '1px',
              backgroundColor: 'var(--color-border-light)',
            }}>
              {dummyProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onWishlist={handleWishlist}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}

export default ProductList;
