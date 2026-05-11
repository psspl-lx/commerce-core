import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { apiValidateCoupon } from '../services/api';
import { ROUTES } from '../utils/constants';
import './Cart.css';

const NO_IMG     = 'http://localhost:5000/images/icons/no-image.svg';
const EMPTY_CART = 'http://localhost:5000/images/icons/empty-cart.svg';

const TRUST_ITEMS = [
  { icon: '🔒', label: '100% Secure Payments' },
  { icon: '✅', label: 'Genuine Products' },
  { icon: '↩',  label: 'Easy 30-Day Returns' },
];

const QuantityStepper = ({ value, onDecrement, onIncrement, loading }) => (
  <div className="cart-item__qty-stepper">
    <button
      className="cart-item__qty-btn"
      onClick={onDecrement}
      disabled={loading || value <= 1}
      aria-label="Decrease quantity"
    >−</button>
    <span className="cart-item__qty-value">{value}</span>
    <button
      className="cart-item__qty-btn"
      onClick={onIncrement}
      disabled={loading || value >= 10}
      aria-label="Increase quantity"
    >+</button>
  </div>
);

function Cart() {
  const { items, totals, itemCount, loading: cartLoading, updateQuantity, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [updatingId, setUpdatingId]       = useState(null);
  const [couponInput, setCouponInput]     = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError]     = useState('');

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

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    setCouponLoading(true);
    setCouponError('');
    try {
      const res = await apiValidateCoupon(code, subtotal);
      setAppliedCoupon(res.data.data);
      setCouponInput('');
    } catch (err) {
      setCouponError(err?.response?.data?.message || 'Invalid or expired coupon code.');
      setAppliedCoupon(null);
    } finally {
      setCouponLoading(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponError('');
  };

  const handleProceed = () => {
    navigate(ROUTES.CHECKOUT, {
      state: appliedCoupon ? { couponCode: appliedCoupon.code } : undefined,
    });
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
          <img src={EMPTY_CART} alt="Empty cart" className="cart-page__empty-img"
            onError={(e) => { e.target.style.display = 'none'; }} />
          <h1 className="cart-page__empty-title">Looks like your bag is empty!</h1>
          <p className="cart-page__empty-sub">Add items to it now.</p>
          <Link to={ROUTES.PRODUCTS} className="cart-page__empty-cta">Shop Now</Link>
        </div>
      </main>
    );
  }

  const { subtotal = 0, savings = 0, delivery = 0, total = 0, freeDeliveryThreshold = 499 } = totals || {};
  const couponDiscount = appliedCoupon?.discount_amount || 0;
  const finalTotal     = Math.max(0, total - couponDiscount);

  return (
    <main className="cart-page">
      <div className="cart-page__inner">

        {/* ── Items Column ── */}
        <div className="cart-page__items">
          <h1 className="cart-page__title">
            My Bag <span className="cart-page__title-count">({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
          </h1>

          {items.map((item) => (
            <div key={item.id} className={`cart-item${updatingId === item.id ? ' cart-item--updating' : ''}`}>
              <div className="cart-item__img-wrap">
                <img
                  src={item.primary_image || NO_IMG}
                  alt={item.name}
                  className="cart-item__img"
                  loading="lazy"
                  onError={(e) => { e.target.src = NO_IMG; }}
                />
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

          {/* Coupon Section */}
          <div className="cart-coupon">
            <p className="cart-coupon__label">Have a promo code?</p>
            {appliedCoupon ? (
              <div className="cart-coupon__applied">
                <span className="cart-coupon__applied-tag">
                  <span className="cart-coupon__check">✓</span>
                  <strong>{appliedCoupon.code}</strong> applied
                  <span className="cart-coupon__saved"> · −₹{appliedCoupon.discount_amount.toLocaleString('en-IN')}</span>
                </span>
                <button className="cart-coupon__remove-btn" onClick={handleRemoveCoupon} aria-label="Remove coupon">✕</button>
              </div>
            ) : (
              <form className="cart-coupon__form" onSubmit={handleApplyCoupon}>
                <input
                  className="cart-coupon__input"
                  type="text"
                  placeholder="Enter coupon code"
                  value={couponInput}
                  onChange={(e) => { setCouponInput(e.target.value.toUpperCase()); setCouponError(''); }}
                  aria-label="Coupon code"
                  autoComplete="off"
                />
                <button
                  className="cart-coupon__apply-btn"
                  type="submit"
                  disabled={couponLoading || !couponInput.trim()}
                >
                  {couponLoading ? '…' : 'APPLY'}
                </button>
              </form>
            )}
            {couponError && <p className="cart-coupon__error">{couponError}</p>}
          </div>

          <h2 className="cart-summary__title">Price Details</h2>

          <div className="cart-summary__row">
            <span>Price ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
            <span>₹{Number(subtotal + savings).toLocaleString('en-IN')}</span>
          </div>
          {savings > 0 && (
            <div className="cart-summary__row cart-summary__row--discount">
              <span>Discount</span>
              <span>− ₹{Number(savings).toLocaleString('en-IN')}</span>
            </div>
          )}
          {couponDiscount > 0 && (
            <div className="cart-summary__row cart-summary__row--coupon">
              <span>Coupon ({appliedCoupon.code})</span>
              <span>− ₹{couponDiscount.toLocaleString('en-IN')}</span>
            </div>
          )}
          <div className="cart-summary__row">
            <span>Delivery Charges</span>
            <span className={delivery === 0 ? 'cart-summary__free' : ''}>
              {delivery === 0 ? 'FREE' : `₹${delivery}`}
            </span>
          </div>
          {delivery === 0 && (
            <p className="cart-summary__delivery-msg">🎉 You saved ₹49 on delivery!</p>
          )}
          {delivery > 0 && subtotal < freeDeliveryThreshold && (
            <p className="cart-summary__delivery-msg">
              Add ₹{Math.ceil(freeDeliveryThreshold - subtotal)} more for free delivery
            </p>
          )}

          <div className="cart-summary__divider" />

          <div className="cart-summary__total-row">
            <span>Total Amount</span>
            <span>₹{Number(finalTotal).toLocaleString('en-IN')}</span>
          </div>
          {(savings > 0 || couponDiscount > 0) && (
            <p className="cart-summary__savings">
              You will save ₹{Number(savings + couponDiscount).toLocaleString('en-IN')} on this order
            </p>
          )}

          <button className="cart-summary__proceed-btn" onClick={handleProceed}>
            PLACE ORDER
          </button>

          {/* Trust Badges */}
          <div className="cart-trust">
            {TRUST_ITEMS.map((t) => (
              <div key={t.label} className="cart-trust__item">
                <span className="cart-trust__icon" aria-hidden="true">{t.icon}</span>
                <span className="cart-trust__label">{t.label}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </main>
  );
}

export default Cart;
