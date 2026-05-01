import { useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { ROUTES } from '../utils/constants';

/**
 * ProductDetails Page — Ajio-style single product view.
 */
function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const [selectedSize, setSelectedSize] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [quantity, setQuantity] = useState(1);

  // Placeholder product data
  const product = {
    id: id || 'unknown',
    brand: 'H&M',
    name: 'Premium Slim Fit Cotton T-Shirt',
    offer_price: 799,
    actual_price: 1999,
    discount_percentage: 60,
    description: 'A premium quality slim-fit t-shirt crafted from 100% combed cotton. Features a comfortable round neck and short sleeves. Perfect for everyday casual wear.',
    category: 'Men',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.2,
    rating_count: 1243,
    inStock: true,
    image_url: '/images/products/tshirt-white.jpg',
  };

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => {
      addToCart({ ...product, price: product.offer_price }, quantity);
      setIsAdding(false);
    }, 500);
  };

  return (
    <main className="page-wrapper" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="container" style={{ paddingTop: 'var(--space-6)', paddingBottom: 'var(--space-12)' }}>

        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" style={{
          marginBottom: 'var(--space-4)',
          fontSize: 'var(--font-size-sm)',
          color: 'var(--color-text-muted)',
        }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              background: 'none', border: 'none', color: 'var(--color-text-muted)',
              cursor: 'pointer', fontSize: 'var(--font-size-sm)', padding: 0,
            }}
          >
            ← Back
          </button>
          {' / '}
          <span style={{ color: 'var(--color-text-secondary)' }}>{product.category}</span>
          {' / '}
          <span style={{ color: 'var(--color-text-primary)' }}>{product.brand}</span>
        </nav>

        {/* Product Layout */}
        <div style={{ display: 'flex', gap: 'var(--space-10)', flexWrap: 'wrap', alignItems: 'flex-start' }}>

          {/* ── Image Panel ── */}
          <div style={{ flex: '1 1 400px', maxWidth: '480px' }}>
            <div style={{
              width: '100%',
              paddingBottom: '133%',
              position: 'relative',
              backgroundColor: 'var(--color-surface-raised)',
              border: '1px solid var(--color-border)',
            }}>
              {product.image_url ? (
                <img
                  src={product.image_url}
                  alt={product.name}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div style={{
                  position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--color-text-muted)', fontSize: 'var(--font-size-xs)', letterSpacing: '0.05em',
                }}>
                  NO IMAGE
                </div>
              )}
            </div>
          </div>

          {/* ── Info Panel ── */}
          <div style={{ flex: '1 1 360px' }}>

            {/* Brand + Name */}
            <p style={{
              fontSize: 'var(--font-size-lg)',
              fontWeight: 'var(--font-weight-bold)',
              color: 'var(--color-text-brand)',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginBottom: 'var(--space-2)',
            }}>
              {product.brand}
            </p>
            <h1 style={{
              fontSize: 'var(--font-size-2xl)',
              fontWeight: 'var(--font-weight-normal)',
              color: 'var(--color-text-secondary)',
              marginBottom: 'var(--space-4)',
              lineHeight: 1.3,
            }}>
              {product.name}
            </h1>

            {/* Rating */}
            {product.rating && (
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                marginBottom: 'var(--space-4)',
                padding: '4px 10px',
                border: '1px solid var(--color-border)',
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-text-secondary)',
              }}>
                <span style={{ color: '#F5A623', fontWeight: 700 }}>★</span>
                <strong>{product.rating.toFixed(1)}</strong>
                <span style={{ color: 'var(--color-text-muted)' }}>| {product.rating_count?.toLocaleString('en-IN')}</span>
              </div>
            )}

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
              <span style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)' }}>
                ₹{Number(product.offer_price).toLocaleString('en-IN')}
              </span>
              {product.actual_price > product.offer_price && (
                <>
                  <span style={{ fontSize: 'var(--font-size-lg)', color: 'var(--color-text-muted)', textDecoration: 'line-through' }}>
                    ₹{Number(product.actual_price).toLocaleString('en-IN')}
                  </span>
                  <span style={{ fontSize: 'var(--font-size-lg)', color: 'var(--color-success)', fontWeight: 'var(--font-weight-semibold)' }}>
                    ({product.discount_percentage}% OFF)
                  </span>
                </>
              )}
            </div>

            {/* Offer Price note */}
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-success)', marginBottom: 'var(--space-5)' }}>
              inclusive of all taxes
            </p>

            <hr className="divider" />

            {/* Size Selector */}
            {product.sizes?.length > 0 && (
              <div style={{ marginBottom: 'var(--space-6)' }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  marginBottom: 'var(--space-3)',
                }}>
                  <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-brand)' }}>
                    Select Size
                  </span>
                  <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-primary)', cursor: 'pointer', fontWeight: 'var(--font-weight-semibold)' }}>
                    Size Guide
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        width: '48px', height: '48px',
                        border: selectedSize === size ? '2px solid var(--color-text-primary)' : '1px solid var(--color-border-dark)',
                        background: 'transparent',
                        cursor: 'pointer',
                        fontSize: 'var(--font-size-sm)',
                        fontWeight: selectedSize === size ? 'var(--font-weight-bold)' : 'var(--font-weight-normal)',
                        color: 'var(--color-text-primary)',
                        transition: 'border-color var(--transition-fast)',
                      }}
                      id={`size-btn-${size}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div style={{ marginBottom: 'var(--space-6)', display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
              <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-brand)' }}>
                Qty
              </span>
              <select
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                style={{
                  border: '1px solid var(--color-border-dark)',
                  padding: '6px 12px',
                  fontSize: 'var(--font-size-base)',
                  background: 'transparent',
                  cursor: 'pointer',
                  outline: 'none',
                }}
                id="product-quantity"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: 'var(--space-3)', flexDirection: 'column' }}>
              <button
                className="btn btn-primary btn-block"
                onClick={handleAddToCart}
                disabled={!product.inStock || isAdding}
                id="add-to-bag-btn"
              >
                {isAdding ? 'ADDING...' : 'ADD TO BAG'}
              </button>
              <button className="btn btn-wishlist btn-block" id="add-to-wishlist-btn">
                ♡ &nbsp; WISHLIST
              </button>
            </div>

            {/* Description */}
            <div style={{ marginTop: 'var(--space-8)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-6)' }}>
              <h2 style={{
                fontSize: 'var(--font-size-base)',
                fontWeight: 'var(--font-weight-bold)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--color-text-brand)',
                marginBottom: 'var(--space-4)',
              }}>
                Product Details
              </h2>
              <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                {product.description}
              </p>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}

export default ProductDetails;
