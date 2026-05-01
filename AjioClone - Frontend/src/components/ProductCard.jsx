import { Link } from 'react-router-dom';
import { ROUTES } from '../utils/constants';
import './ProductCard.css';

/**
 * ProductCard Component — Ajio-style product tile.
 *
 * Props:
 *  - product: { id, name, brand, offer_price, actual_price,
 *               discount_percentage, rating, rating_count,
 *               image_url, badge }
 *  - onWishlist: function(product) — called when wishlist icon clicked
 */
function ProductCard({ product, onWishlist }) {
  const {
    id,
    name = 'Product Name',
    brand = 'BRAND',
    offer_price = 0,
    actual_price = null,
    discount_percentage = null,
    rating = null,
    rating_count = null,
    image_url = null,
    badge = null, // 'bestseller' | 'new' | 'sale' | null
  } = product;

  const detailUrl = ROUTES.PRODUCT_DETAILS.replace(':id', id);

  const handleWishlist = (e) => {
    e.preventDefault(); // Prevent navigating to product
    if (onWishlist) onWishlist(product);
  };

  return (
    <Link to={detailUrl} className="product-card" id={`product-card-${id}`}>
      {/* ── Image ── */}
      <div className="product-card__img-wrap">
        {image_url ? (
          <img
            className="product-card__img"
            src={image_url}
            alt={name}
            loading="lazy"
          />
        ) : (
          <div className="product-card__img-placeholder" aria-hidden="true">
            NO IMAGE
          </div>
        )}

        {/* Badge */}
        {badge && (
          <span className={`product-card__badge product-card__badge--${badge}`}>
            {badge === 'bestseller' ? 'Bestseller' : badge === 'new' ? 'New' : 'Sale'}
          </span>
        )}

        {/* Wishlist icon */}
        <button
          className="product-card__wishlist-btn"
          onClick={handleWishlist}
          aria-label={`Add ${name} to wishlist`}
          id={`wishlist-btn-${id}`}
        >
          <svg
            className="product-card__wishlist-icon"
            viewBox="0 0 24 24"
            fill="none"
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
        <p className="product-card__brand">{brand}</p>
        <p className="product-card__name">{name}</p>

        <div className="product-card__price-row">
          <span className="product-card__offer-price">
            ₹{Number(offer_price).toLocaleString('en-IN')}
          </span>
          {actual_price && Number(actual_price) > Number(offer_price) && (
            <span className="product-card__actual-price">
              ₹{Number(actual_price).toLocaleString('en-IN')}
            </span>
          )}
          {discount_percentage > 0 && (
            <span className="product-card__discount">
              ({discount_percentage}% OFF)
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
