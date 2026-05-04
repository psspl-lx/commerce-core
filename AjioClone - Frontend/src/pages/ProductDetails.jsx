import { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';
import { fetchProductBySlug } from '../services/api';
import { ROUTES } from '../utils/constants';
import './ProductDetails.css';

function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart }   = useContext(CartContext);
  const wishlistCtx     = useContext(WishlistContext);

  const [product, setProduct]         = useState(null);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedColor, setSelectedColor]     = useState(null);
  const [activeImage, setActiveImage]         = useState(0);
  const [addingToBag, setAddingToBag]         = useState(false);
  const [bagMsg, setBagMsg]                   = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchProductBySlug(slug)
      .then((res) => {
        if (!cancelled) {
          const p = res.data.data;
          setProduct(p);
          if (p.variants?.length) {
            const firstVariant = p.variants[0];
            setSelectedVariant(firstVariant);
            setSelectedColor(firstVariant.color);
          }
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err?.response?.status === 404 ? 'Product not found.' : 'Failed to load product.');
        }
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [slug]);

  const getVariantsForColor = (color) =>
    product?.variants?.filter((v) => v.color === color) || [];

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
    const firstVariantOfColor = product.variants.find((v) => v.color === color);
    setSelectedVariant(firstVariantOfColor || null);
  };

  const handleSizeSelect = (variant) => {
    setSelectedVariant(variant);
  };

  const handleAddToBag = async () => {
    if (!selectedVariant) {
      setBagMsg('Please select a size.');
      return;
    }
    if (selectedVariant.stock_qty === 0) {
      setBagMsg('This variant is out of stock.');
      return;
    }
    setAddingToBag(true);
    setBagMsg('');
    try {
      await addToCart({ productVariantId: selectedVariant.id, quantity: 1 });
      setBagMsg('Added to bag!');
      setTimeout(() => setBagMsg(''), 3000);
    } catch (err) {
      setBagMsg(err?.message === 'Login required' ? 'Please sign in to add to bag.' : 'Failed to add to bag. Try again.');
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

  /* ── 404 / ERROR ── */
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
    : [{ image_url: null }];

  const uniqueColors = getUniqueColors();
  const sizesForCurrentColor = selectedColor ? getSizesForColor(selectedColor) : [];
  const isOOS = !product.variants?.some((v) => v.stock_qty > 0);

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
                  {img.image_url
                    ? <img src={img.image_url} alt={`${product.name} ${i + 1}`} loading="lazy" />
                    : <div className="pdp__thumb-placeholder" />}
                </button>
              ))}
            </div>
          )}
          <div className="pdp__main-img-wrap">
            {images[activeImage]?.image_url
              ? <img src={images[activeImage].image_url} alt={product.name} className="pdp__main-img" />
              : <div className="pdp__main-img-placeholder">NO IMAGE</div>}
          </div>
        </div>

        {/* ── Info Panel ── */}
        <div className="pdp__info">
          <p className="pdp__brand">{product.brand.toUpperCase()}</p>
          <h1 className="pdp__name">{product.name}</h1>

          {/* Rating */}
          {product.rating > 0 && (
            <div className="pdp__rating">
              <span className="pdp__rating-star">★</span>
              <strong>{Number(product.rating).toFixed(1)}</strong>
              <span className="pdp__rating-count">| {Number(product.rating_count).toLocaleString('en-IN')}</span>
            </div>
          )}

          {/* Price */}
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
                    className={`pdp__size-btn
                      ${selectedVariant?.id === v.id ? ' active' : ''}
                      ${v.stock_qty === 0 ? ' oos' : ''}
                    `}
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

          {/* Bag message */}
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
              id="add-to-bag-btn"
            >
              {isOOS ? 'OUT OF STOCK' : addingToBag ? 'ADDING...' : 'ADD TO BAG'}
            </button>
            <button
              className={`pdp__wishlist-btn${wishlistCtx?.isWishlisted(product.id) ? ' wishlisted' : ''}`}
              id="add-to-wishlist-btn"
              onClick={() => wishlistCtx?.toggleWishlist(product.id)}
            >
              {wishlistCtx?.isWishlisted(product.id) ? '♥' : '♡'} &nbsp; WISHLIST
            </button>
          </div>

          {/* Description Accordion */}
          {product.description && (
            <details className="pdp__accordion" open>
              <summary className="pdp__accordion-summary">Product Details</summary>
              <p className="pdp__description">{product.description}</p>
            </details>
          )}

        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
