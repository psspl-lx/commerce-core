import { Link } from 'react-router-dom';
import { ROUTES } from '../utils/constants';
import './ProductCard.css';

/**
 * ProductCard Component — Ajio-style product tile.
 *
 * Props:
 *  - product: { slug, name, brand, offer_price, base_price,
 *               discount_percent, rating, rating_count,
 *               primary_image | image_url, wishlisted }
 *  - onWishlist: function(product) — called when wishlist icon clicked
 *  - wishlisted: boolean — fill heart if true
 */
function ProductCard({ product, onWishlist, wishlisted = false }) {
  const {
    slug,
    id,
    name = 'Product Name',
    brand = 'BRAND',
    offer_price = 0,
    base_price    = null,
    actual_price  = null,         // legacy alias
    discount_percent    = null,
    discount_percentage = null,   // legacy alias
    rating = null,
    rating_count = null,
    primary_image = null,
    image_url     = null,         // legacy alias
  } = product;

  const imgSrc       = primary_image || image_url;
  const crossedPrice = base_price || actual_price;
  const discPct      = discount_percent ?? discount_percentage;
  const detailUrl    = ROUTES.PRODUCT_DETAILS.replace(':slug', slug || id);

  const handleWishlist = (e) => {
    e.preventDefault(); // Prevent navigating to product
    if (onWishlist) onWishlist(product);
  };

  return (
    <Link to={detailUrl} className="product-card" id={`product-card-${slug || id}`}>
      {/* ── Image ── */}
      <div className="product-card__img-wrap">
        {imgSrc ? (
          <img
            className="product-card__img"
            src={imgSrc}
            alt={name}
            loading="lazy"
          />
        ) : (
          <div className="product-card__img-placeholder" aria-hidden="true">
            NO IMAGE
          </div>
        )}

        {/* Wishlist icon */}
        <button
          className={`product-card__wishlist-btn${wishlisted ? ' wishlisted' : ''}`}
          onClick={handleWishlist}
          aria-label={wishlisted ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
          id={`wishlist-btn-${slug || id}`}
        >
          <svg
            className="product-card__wishlist-icon"
            viewBox="0 0 24 24"
            fill={wishlisted ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {/* ── Info ── */}
      <div className="product-card__info">
        <p className="product-card__brand">{brand.toUpperCase()}</p>
        <p className="product-card__name">{name}</p>

        <div className="product-card__price-row">
          <span className="product-card__offer-price">
            ₹{Number(offer_price).toLocaleString('en-IN')}
          </span>
          {crossedPrice && Number(crossedPrice) > Number(offer_price) && (
            <span className="product-card__actual-price">
              ₹{Number(crossedPrice).toLocaleString('en-IN')}
            </span>
          )}
          {discPct > 0 && (
            <span className="product-card__discount">
              ({Math.round(discPct)}% OFF)
            </span>
          )}
        </div>

        {rating !== null && (
          <div className="product-card__rating">
            <span className="product-card__rating-star" aria-hidden="true">★</span>
            <span>{Number(rating).toFixed(1)}</span>
            {rating_count && (
              <span className="product-card__rating-count">
                | {Number(rating_count).toLocaleString('en-IN')}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}

export default ProductCard;
