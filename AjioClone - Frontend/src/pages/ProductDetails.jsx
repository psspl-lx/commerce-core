import { useState, useContext, useEffect, useRef, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';
import { fetchProductBySlug, fetchProducts } from '../services/api';
import { ROUTES } from '../utils/constants';
import ProductCard from '../components/ProductCard';
import ReviewSection from '../components/ReviewSection';
import './ProductDetails.css';

const NO_IMG = 'http://localhost:5000/images/icons/no-image.svg';

function saveRecentlyViewed(product) {
  try {
    const item = {
      id: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      offer_price: product.offer_price,
      base_price: product.base_price,
      actual_price: product.base_price,
      discount_percent: product.discount_percent,
      image_url: product.primary_image || product.image_url || null,
    };
    const existing = JSON.parse(localStorage.getItem('cc_recently_viewed') || '[]');
    const updated = [item, ...existing.filter((x) => x.id !== product.id)].slice(0, 8);
    localStorage.setItem('cc_recently_viewed', JSON.stringify(updated));
  } catch (_) {}
}

function getRecentlyViewed(excludeId) {
  try {
    return JSON.parse(localStorage.getItem('cc_recently_viewed') || '[]')
      .filter((x) => x.id !== excludeId)
      .slice(0, 4);
  } catch (_) {
    return [];
  }
}

function ProductDetails() {
  const { slug } = useParams();
  const { addToCart }   = useContext(CartContext);
  const wishlistCtx     = useContext(WishlistContext);

  const [product, setProduct]                 = useState(null);
  const [loading, setLoading]                 = useState(true);
  const [error, setError]                     = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedColor, setSelectedColor]     = useState(null);
  const [activeImage, setActiveImage]         = useState(0);
  const [addingToBag, setAddingToBag]         = useState(false);
  const [bagMsg, setBagMsg]                   = useState('');
  const [shareMsg, setShareMsg]               = useState('');
  const [similarProducts, setSimilarProducts] = useState([]);
  const [recentProducts, setRecentProducts]   = useState([]);
  const [zoomPos, setZoomPos]                 = useState(null);

  const imgWrapRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setActiveImage(0);
    setSimilarProducts([]);
    setZoomPos(null);

    fetchProductBySlug(slug)
      .then((res) => {
        if (!cancelled) {
          const p = res.data.data;
          setProduct(p);
          saveRecentlyViewed(p);
          setRecentProducts(getRecentlyViewed(p.id));

          if (p.variants?.length) {
            setSelectedVariant(p.variants[0]);
            setSelectedColor(p.variants[0].color);
          }

          if (p.category_slug || p.category_id) {
            fetchProducts({
              ...(p.category_slug ? { category: p.category_slug } : {}),
              ...(p.category_id   ? { category_id: p.category_id } : {}),
              limit: 5,
              page: 1,
            })
              .then((r) => {
                if (!cancelled) {
                  setSimilarProducts(
                    (r.data.data || []).filter((x) => x.id !== p.id).slice(0, 4)
                  );
                }
              })
              .catch(() => {});
          }
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err?.response?.status === 404
              ? 'Product not found.'
              : 'Failed to load product.'
          );
        }
      })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [slug]);

  const handleMouseMove = useCallback((e) => {
    if (!imgWrapRef.current) return;
    const rect = imgWrapRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  }, []);

  const handleMouseLeave = useCallback(() => setZoomPos(null), []);

  const handleShare = useCallback(async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: product?.name, url }); } catch (_) {}
    } else {
      try {
        await navigator.clipboard.writeText(url);
        setShareMsg('Copied!');
        setTimeout(() => setShareMsg(''), 2000);
      } catch (_) {}
    }
  }, [product]);

  const getUniqueColors = () => {
    if (!product?.variants) return [];
    const seen = new Set();
    return product.variants.filter((v) => {
      if (!v.color || seen.has(v.color)) return false;
      seen.add(v.color);
      return true;
    });
  };

  const getSizesForColor = (color) =>
    product?.variants?.filter((v) => v.color === color) || [];

  const handleColorSelect = (color) => {
    setSelectedColor(color);
    const first = product.variants.find((v) => v.color === color);
    setSelectedVariant(first || null);
  };

  const handleSizeSelect = (variant) => setSelectedVariant(variant);

  const handleAddToBag = async () => {
    if (!selectedVariant) { setBagMsg('Please select a size.'); return; }
    if (selectedVariant.stock_qty === 0) { setBagMsg('This variant is out of stock.'); return; }
    setAddingToBag(true);
    setBagMsg('');
    try {
      await addToCart({ productVariantId: selectedVariant.id, quantity: 1 });
      setBagMsg('Added to bag!');
      setTimeout(() => setBagMsg(''), 3000);
    } catch (err) {
      setBagMsg(
        err?.message === 'Login required'
          ? 'Please sign in to add to bag.'
          : 'Failed to add to bag. Try again.'
      );
    } finally {
      setAddingToBag(false);
    }
  };

  /* ── LOADING ── */
  if (loading) {
    return (
      <main className="pdp pdp--loading">
        <div className="pdp__skeleton-img" />
        <div className="pdp__skeleton-info">
          <div className="pdp__skeleton-line pdp__skeleton-line--brand" />
          <div className="pdp__skeleton-line pdp__skeleton-line--name" />
          <div className="pdp__skeleton-line pdp__skeleton-line--price" />
        </div>
      </main>
    );
  }

  /* ── ERROR / 404 ── */
  if (error || !product) {
    return (
      <main className="pdp pdp--error">
        <p className="pdp__error-msg">{error || 'Product not found.'}</p>
        <Link to={ROUTES.PRODUCTS} className="pdp__back-link">← Back to Products</Link>
      </main>
    );
  }

  const images = product.images?.length
    ? product.images
    : product.image_url
      ? [{ image_url: product.image_url }]
      : [{ image_url: NO_IMG }];

  const uniqueColors         = getUniqueColors();
  const sizesForCurrentColor = selectedColor ? getSizesForColor(selectedColor) : [];
  const isOOS                = !product.variants?.some((v) => v.stock_qty > 0);

  const zoomImgStyle = zoomPos
    ? { transform: 'scale(1.85)', transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` }
    : {};

  return (
    <main className="pdp">
      {/* Breadcrumb */}
      <nav className="pdp__breadcrumb" aria-label="Breadcrumb">
        <Link to="/" className="pdp__breadcrumb-link">Home</Link>
        <span className="pdp__breadcrumb-sep">›</span>
        {product.category_slug && (
          <>
            <Link to={`/products?category=${product.category_slug}`} className="pdp__breadcrumb-link">
              {product.category_name}
            </Link>
            <span className="pdp__breadcrumb-sep">›</span>
          </>
        )}
        <Link to={`/products?brand=${encodeURIComponent(product.brand)}`} className="pdp__breadcrumb-link">
          {product.brand}
        </Link>
        <span className="pdp__breadcrumb-sep">›</span>
        <span className="pdp__breadcrumb-current">{product.name}</span>
      </nav>

      <div className="pdp__inner">
        {/* ── Image Gallery ── */}
        <div className="pdp__gallery">
          {images.length > 1 && (
            <div className="pdp__thumbs">
              {images.map((img, i) => (
                <button
                  key={img.id || i}
                  className={`pdp__thumb${i === activeImage ? ' active' : ''}`}
                  onClick={() => setActiveImage(i)}
                  aria-label={`View image ${i + 1}`}
                >
                  <img
                    src={img.image_url || NO_IMG}
                    alt={`${product.name} view ${i + 1}`}
                    loading="lazy"
                    onError={(e) => { e.target.src = NO_IMG; }}
                  />
                </button>
              ))}
            </div>
          )}

          <div
            className="pdp__main-img-wrap"
            ref={imgWrapRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img
              src={images[activeImage]?.image_url || NO_IMG}
              alt={product.name}
              className="pdp__main-img"
              style={zoomImgStyle}
              onError={(e) => { e.target.src = NO_IMG; }}
            />
          </div>
        </div>

        {/* ── Info Panel ── */}
        <div className="pdp__info">
          <div className="pdp__brand-share-row">
            <p className="pdp__brand">{product.brand.toUpperCase()}</p>
            <button className="pdp__share-btn" onClick={handleShare} aria-label="Share this product">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
              {shareMsg || 'Share'}
            </button>
          </div>

          <h1 className="pdp__name">{product.name}</h1>

          {product.rating > 0 && (
            <div className="pdp__rating">
              <span className="pdp__rating-star">★</span>
              <strong>{Number(product.rating).toFixed(1)}</strong>
              <span className="pdp__rating-count">| {Number(product.rating_count).toLocaleString('en-IN')}</span>
            </div>
          )}

          <div className="pdp__price-block">
            <span className="pdp__offer-price">₹{Number(product.offer_price).toLocaleString('en-IN')}</span>
            {product.base_price > product.offer_price && (
              <span className="pdp__base-price">₹{Number(product.base_price).toLocaleString('en-IN')}</span>
            )}
            {product.discount_percent > 0 && (
              <span className="pdp__discount">({Math.round(product.discount_percent)}% OFF)</span>
            )}
          </div>
          <p className="pdp__tax-note">inclusive of all taxes</p>

          <hr className="pdp__divider" />

          {/* Color Variants */}
          {uniqueColors.length > 0 && (
            <div className="pdp__section">
              <div className="pdp__section-label">
                Colour: <strong>{selectedColor}</strong>
              </div>
              <div className="pdp__color-swatches">
                {uniqueColors.map((v) => (
                  <button
                    key={v.color}
                    className={`pdp__color-swatch${selectedColor === v.color ? ' active' : ''}`}
                    style={{ background: v.color_hex || '#ccc' }}
                    onClick={() => handleColorSelect(v.color)}
                    title={v.color}
                    aria-label={`Select colour ${v.color}`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {sizesForCurrentColor.length > 0 && (
            <div className="pdp__section">
              <div className="pdp__section-label">Select Size</div>
              <div className="pdp__size-btns">
                {sizesForCurrentColor.map((v) => (
                  <button
                    key={v.id}
                    className={`pdp__size-btn${selectedVariant?.id === v.id ? ' active' : ''}${v.stock_qty === 0 ? ' oos' : ''}`}
                    disabled={v.stock_qty === 0}
                    onClick={() => handleSizeSelect(v)}
                    title={v.stock_qty === 0 ? 'Out of stock' : `Size ${v.size}`}
                  >
                    {v.size}
                    {v.stock_qty === 0 && <span className="pdp__oos-line" aria-hidden="true" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {bagMsg && (
            <p className={`pdp__bag-msg${bagMsg.includes('Added') ? ' pdp__bag-msg--success' : ' pdp__bag-msg--error'}`}>
              {bagMsg}
            </p>
          )}

          {/* CTAs */}
          <div className="pdp__ctas">
            <button
              className="pdp__add-to-bag-btn"
              onClick={handleAddToBag}
              disabled={addingToBag || isOOS}
            >
              {isOOS ? 'OUT OF STOCK' : addingToBag ? 'ADDING...' : 'ADD TO BAG'}
            </button>
            <button
              className={`pdp__wishlist-btn${wishlistCtx?.isWishlisted(product.id) ? ' wishlisted' : ''}`}
              onClick={() => wishlistCtx?.toggleWishlist(product.id)}
            >
              {wishlistCtx?.isWishlisted(product.id) ? '♥' : '♡'}&nbsp; WISHLIST
            </button>
          </div>

          {/* Return Policy Strip */}
          <div className="pdp__return-strip">
            <span className="pdp__return-icon" aria-hidden="true">↩</span>
            <div>
              <strong>Easy 30-Day Returns</strong>
              <span> · Free size exchanges on all apparel</span>
            </div>
          </div>

          {/* Product Details Accordion */}
          {product.description && (
            <details className="pdp__accordion" open>
              <summary className="pdp__accordion-summary">Product Details</summary>
              <p className="pdp__description">{product.description}</p>
            </details>
          )}

          {/* Delivery & Returns Accordion */}
          <details className="pdp__accordion">
            <summary className="pdp__accordion-summary">Delivery &amp; Returns</summary>
            <ul className="pdp__delivery-list">
              <li>Free delivery on orders above ₹999</li>
              <li>Easy 30-day returns from date of delivery</li>
              <li>Free size exchange on all apparel</li>
              <li>Estimated delivery in 3–7 business days</li>
            </ul>
          </details>
        </div>
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <section className="pdp__horizontal-section">
          <h2 className="pdp__section-heading">Similar Products</h2>
          <div className="pdp__horizontal-scroll">
            {similarProducts.map((p) => (
              <div key={p.id} className="pdp__horizontal-card">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <section className="pdp__horizontal-section">
          <h2 className="pdp__section-heading">Recently Viewed</h2>
          <div className="pdp__horizontal-scroll">
            {recentProducts.map((p) => (
              <div key={p.id} className="pdp__horizontal-card">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Reviews */}
      <ReviewSection
        productId={product.id}
        productRating={product.rating}
        productRatingCount={product.rating_count}
      />
    </main>
  );
}

export default ProductDetails;
