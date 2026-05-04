import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { ROUTES } from '../utils/constants';
import './Cart.css';

const QuantityStepper = ({ value, onDecrement, onIncrement, loading }) => (
  <div className="cart-item__qty-stepper">
    <button className="cart-item__qty-btn" onClick={onDecrement} disabled={loading || value <= 1} aria-label="Decrease quantity">−</button>
    <span className="cart-item__qty-value">{value}</span>
    <button className="cart-item__qty-btn" onClick={onIncrement} disabled={loading || value >= 10} aria-label="Increase quantity">+</button>
  </div>
);

function Cart() {
  const { items, totals, itemCount, loading: cartLoading, updateQuantity, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [updatingId, setUpdatingId] = useState(null);

  const handleQty = async (item, delta) => {
    const newQty = item.quantity + delta;
    if (newQty < 1 || newQty > 10) return;
    setUpdatingId(item.id);
    try { await updateQuantity(item.id, newQty); }
    catch { /* ignore */ }
    finally { setUpdatingId(null); }
  };

  const handleRemove = async (itemId) => {
    setUpdatingId(itemId);
    try { await removeFromCart(itemId); }
    catch { /* ignore */ }
    finally { setUpdatingId(null); }
  };

  if (cartLoading) {
    return (
      <main className="cart-page">
        <div className="cart-page__loading">Loading cart…</div>
      </main>
    );
  }

  if (!items.length) {
    return (
      <main className="cart-page">
        <div className="cart-page__empty">
          <p className="cart-page__empty-icon">🛍️</p>
          <h1 className="cart-page__empty-title">Looks like your bag is empty!</h1>
          <p className="cart-page__empty-sub">Add items to it now.</p>
          <Link to={ROUTES.PRODUCTS} className="cart-page__empty-cta">Shop Now</Link>
        </div>
      </main>
    );
  }

  const { subtotal = 0, savings = 0, delivery = 0, total = 0, freeDeliveryThreshold = 499 } = totals || {};

  return (
    <main className="cart-page">
      <div className="cart-page__inner">

        {/* ── Items Column ── */}
        <div className="cart-page__items">
          <h1 className="cart-page__title">My Bag <span className="cart-page__title-count">({itemCount} items)</span></h1>

          {items.map((item) => (
            <div key={item.id} className={`cart-item${updatingId === item.id ? ' cart-item--updating' : ''}`}>
              <div className="cart-item__img-wrap">
                {item.primary_image
                  ? <img src={item.primary_image} alt={item.name} className="cart-item__img" loading="lazy" />
                  : <div className="cart-item__img-placeholder" />}
              </div>
              <div className="cart-item__details">
                <p className="cart-item__brand">{item.brand?.toUpperCase()}</p>
                <p className="cart-item__name">{item.name}</p>
                <div className="cart-item__meta">
                  {item.size  && <span>Size: <strong>{item.size}</strong></span>}
                  {item.color && <span>Colour: <strong>{item.color}</strong></span>}
                </div>
                <div className="cart-item__price-row">
                  <span className="cart-item__offer-price">₹{Number(item.offer_price).toLocaleString('en-IN')}</span>
                  {item.base_price > item.offer_price && (
                    <span className="cart-item__base-price">₹{Number(item.base_price).toLocaleString('en-IN')}</span>
                  )}
                  {item.discount_percent > 0 && (
                    <span className="cart-item__discount">{Math.round(item.discount_percent)}% OFF</span>
                  )}
                </div>
                <div className="cart-item__actions">
                  <QuantityStepper
                    value={item.quantity}
                    onDecrement={() => handleQty(item, -1)}
                    onIncrement={() => handleQty(item, +1)}
                    loading={updatingId === item.id}
                  />
                  <button className="cart-item__remove-btn" onClick={() => handleRemove(item.id)}>
                    REMOVE
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Summary Column ── */}
        <div className="cart-page__summary">
          <h2 className="cart-summary__title">Price Details</h2>

          <div className="cart-summary__row">
            <span>Price ({itemCount} items)</span>
            <span>₹{Number(subtotal + savings).toLocaleString('en-IN')}</span>
          </div>
          {savings > 0 && (
            <div className="cart-summary__row cart-summary__row--discount">
              <span>Discount</span>
              <span>− ₹{Number(savings).toLocaleString('en-IN')}</span>
            </div>
          )}
          <div className="cart-summary__row">
            <span>Delivery Charges</span>
            <span className={delivery === 0 ? 'cart-summary__free' : ''}>
              {delivery === 0 ? 'FREE' : `₹${delivery}`}
            </span>
          </div>
          {delivery === 0 && (
            <p className="cart-summary__delivery-msg">
              🎉 You saved ₹49 on delivery!
            </p>
          )}
          {delivery > 0 && (
            <p className="cart-summary__delivery-msg">
              Add ₹{(freeDeliveryThreshold - subtotal).toFixed(0)} more for free delivery
            </p>
          )}

          <div className="cart-summary__divider" />

          <div className="cart-summary__total-row">
            <span>Total Amount</span>
            <span>₹{Number(total).toLocaleString('en-IN')}</span>
          </div>
          {savings > 0 && (
            <p className="cart-summary__savings">You will save ₹{Number(savings).toLocaleString('en-IN')} on this order</p>
          )}

          <button
            className="cart-summary__proceed-btn"
            onClick={() => navigate(ROUTES.CHECKOUT)}
          >
            PLACE ORDER
          </button>
        </div>

      </div>
    </main>
  );
}

export default Cart;
