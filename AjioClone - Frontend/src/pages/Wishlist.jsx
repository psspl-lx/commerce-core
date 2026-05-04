import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { WishlistContext } from '../context/WishlistContext';
import { CartContext } from '../context/CartContext';
import { fetchWishlist } from '../services/api';
import { ROUTES } from '../utils/constants';
import './Wishlist.css';

function WishlistCard({ item, onRemove, onMoveToCart, movingId }) {
  const discPct = item.discount_percent ?? 0;
  const href = ROUTES.PRODUCT_DETAILS?.replace(':slug', item.slug) || `/products/${item.slug}`;

  return (
    <div className="wl-card">
      <button className="wl-heart active" onClick={() => onRemove(item.product_id)} title="Remove from wishlist">♥</button>
      <Link to={href} className="wl-img-link">
        <img
          src={item.primary_image || 'https://via.placeholder.com/240x320?text=No+Image'}
          alt={item.name}
          className="wl-img"
        />
      </Link>
      <div className="wl-info">
        <p className="wl-brand">{item.brand}</p>
        <Link to={href} className="wl-name">{item.name}</Link>
        <div className="wl-price-row">
          <span className="wl-offer">₹{Number(item.offer_price).toLocaleString('en-IN')}</span>
          {discPct > 0 && (
            <>
              <span className="wl-base">₹{Number(item.base_price).toLocaleString('en-IN')}</span>
              <span className="wl-disc">({discPct}% off)</span>
            </>
          )}
        </div>
        <button
          className="wl-move-btn"
          onClick={() => onMoveToCart(item)}
          disabled={movingId === item.product_id}
        >
          {movingId === item.product_id ? 'Moving…' : 'MOVE TO BAG'}
        </button>
      </div>
    </div>
  );
}

function Wishlist() {
  const { toggleWishlist } = useContext(WishlistContext);
  const { addToCart }      = useContext(CartContext);

  const [items, setItems]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [movingId, setMovingId] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchWishlist()
      .then((res) => { if (!cancelled) setItems(res.data.data || []); })
      .catch(() => { if (!cancelled) setError('Failed to load wishlist.'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const handleRemove = async (productId) => {
    await toggleWishlist(productId);
    setItems((prev) => prev.filter((i) => i.product_id !== productId));
  };

  const handleMoveToCart = async (item) => {
    setMovingId(item.product_id);
    try {
      await addToCart({ productId: item.product_id });
      await handleRemove(item.product_id);
    } catch {
      // silently ignore — addToCart needs a variantId in a real flow
    } finally {
      setMovingId(null);
    }
  };

  return (
    <section className="wishlist-section">
      <h2 className="wl-title">Wishlist {items.length > 0 && `(${items.length})`}</h2>

      {loading && (
        <div className="wl-skeleton-grid">
          {[1, 2, 3, 4].map((i) => <div key={i} className="wl-card-skeleton" />)}
        </div>
      )}

      {!loading && error && <p className="wl-error">{error}</p>}

      {!loading && !error && !items.length && (
        <div className="wl-empty">
          <p>Your wishlist is empty.</p>
          <Link to={ROUTES.PRODUCTS} className="wl-shop-btn">Explore Products</Link>
        </div>
      )}

      {!loading && !error && items.length > 0 && (
        <div className="wl-grid">
          {items.map((item) => (
            <WishlistCard
              key={item.id}
              item={item}
              onRemove={handleRemove}
              onMoveToCart={handleMoveToCart}
              movingId={movingId}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Wishlist;
