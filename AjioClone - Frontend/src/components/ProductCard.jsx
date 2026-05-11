import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../utils/constants';
import { WishlistContext } from '../context/WishlistContext';
import './ProductCard.css';

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

function ProductCard({ product }) {
  const wishlistCtx = useContext(WishlistContext);
  const wishlisted  = wishlistCtx ? wishlistCtx.isWishlisted(product.id || product.product_id) : false;
  const {
    slug, id,
    name = 'Product Name',
    brand = 'BRAND',
    offer_price = 0,
    base_price      = null,
    actual_price    = null,
    discount_percent    = null,
    discount_percentage = null,
    rating = null,
    rating_count = null,
    primary_image = null,
    image_url     = null,
    stock_qty     = null,
    created_at    = null,
  } = product;

  const imgSrc       = primary_image || image_url || 'http://localhost:5000/images/icons/no-image.svg';
  const crossedPrice = base_price || actual_price;
  const discPct      = discount_percent ?? discount_percentage;
  const detailUrl    = ROUTES.PRODUCT_DETAILS.replace(':slug', slug || id);

  const isSoldOut = stock_qty !== null && Number(stock_qty) === 0;
  const isNew = created_at && (Date.now() - new Date(created_at).getTime()) < SEVEN_DAYS_MS;

  const handleWishlist = (e) => {
    e.preventDefault();
    if (wishlistCtx) wishlistCtx.toggleWishlist(product.id || product.product_id);
  };

  return (
    <Link to={detailUrl} className={`product-card${isSoldOut ? ' product-card--soldout' : ''}`}>
      {/* ── Image ── */}
      <div className="product-card__img-wrap">
        <img
          className="product-card__img"
          src={imgSrc}
          alt={name}
          loading="lazy"
          onError={(e) => { e.target.src = 'http://localhost:5000/images/icons/no-image.svg'; }}
        />

        {/* Sold out overlay */}
        {isSoldOut && (
          <div className="product-card__soldout-overlay" aria-label="Sold Out">
            <span>SOLD OUT</span>
          </div>
        )}

        {/* New badge */}
        {isNew && !isSoldOut && (
          <span className="product-card__badge product-card__badge--new">NEW</span>
        )}

        {/* Discount badge */}
        {discPct > 0 && !isNew && !isSoldOut && (
          <span className="product-card__badge product-card__badge--discount">{Math.round(discPct)}% OFF</span>
        )}

        {/* Wishlist icon */}
        <button
          className={`product-card__wishlist-btn${wishlisted ? ' wishlisted' : ''}`}
          onClick={handleWishlist}
          aria-label={wishlisted ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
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
            <span className="product-card__discount">({Math.round(discPct)}% OFF)</span>
          )}
        </div>

        {rating !== null && (
          <div className="product-card__rating">
            <span className="product-card__rating-star" aria-hidden="true">★</span>
            <span>{Number(rating).toFixed(1)}</span>
            {rating_count && (
              <span className="product-card__rating-count">| {Number(rating_count).toLocaleString('en-IN')}</span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}

export default ProductCard;
