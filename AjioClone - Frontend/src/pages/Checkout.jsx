import { useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { ROUTES } from '../utils/constants';
import {
  fetchAddresses, apiAddAddress, apiPlaceOrder,
} from '../services/api';
import './Checkout.css';

const STEPS = ['Address', 'Order Summary', 'Payment'];

const EMPTY_ADDR = {
  fullName: '', mobile: '', addressLine1: '', addressLine2: '',
  city: '', state: '', pincode: '', addressType: 'home', isDefault: false,
};

function Checkout() {
  const { totals, items, itemCount } = useContext(CartContext);
  const navigate  = useNavigate();
  const location  = useLocation();
  const couponCode = location.state?.couponCode || null;

  const [step, setStep]               = useState(0);
  const [addresses, setAddresses]     = useState([]);
  const [addrLoading, setAddrLoading] = useState(true);
  const [selectedAddr, setSelectedAddr] = useState(null);
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrForm, setAddrForm]       = useState(EMPTY_ADDR);
  const [addrSaving, setAddrSaving]   = useState(false);
  const [addrError, setAddrError]     = useState('');

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [placing, setPlacing]           = useState(false);
  const [placeError, setPlaceError]     = useState('');
  const [placedOrder, setPlacedOrder]   = useState(null);

  const loadAddresses = useCallback(async () => {
    setAddrLoading(true);
    try {
      const res = await fetchAddresses();
      const list = res.data.data || [];
      setAddresses(list);
      const def = list.find((a) => a.is_default) || list[0] || null;
      setSelectedAddr(def?.id || null);
      if (!list.length) setShowAddrForm(true);
    } catch {
      setAddrError('Failed to load addresses.');
    } finally {
      setAddrLoading(false);
    }
  }, []);

  useEffect(() => { loadAddresses(); }, [loadAddresses]);

  if (!itemCount && !placedOrder) {
    return (
      <main className="checkout-empty">
        <p>Your cart is empty.</p>
        <Link to={ROUTES.PRODUCTS} className="co-btn co-btn-primary">Shop Now</Link>
      </main>
    );
  }

  // ── Address step helpers ────────────────────────────────────────────────────

  const handleAddrChange = (e) => {
    const { name, value, type, checked } = e.target;
    setAddrForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSaveAddr = async (e) => {
    e.preventDefault();
    setAddrSaving(true);
    setAddrError('');
    try {
      const res = await apiAddAddress(addrForm);
      const saved = res.data.data;
      setAddresses((prev) => [saved, ...prev]);
      setSelectedAddr(saved.id);
      setShowAddrForm(false);
      setAddrForm(EMPTY_ADDR);
    } catch (err) {
      setAddrError(err.response?.data?.message || 'Failed to save address.');
    } finally {
      setAddrSaving(false);
    }
  };

  const handleNextFromAddress = () => {
    if (!selectedAddr) { setAddrError('Please select or add a delivery address.'); return; }
    setAddrError('');
    setStep(1);
  };

  // ── Place order ─────────────────────────────────────────────────────────────

  const handlePlaceOrder = async () => {
    setPlacing(true);
    setPlaceError('');
    try {
      const res = await apiPlaceOrder({
        addressId: selectedAddr,
        paymentMethod,
        ...(couponCode ? { couponCode } : {}),
      });
      setPlacedOrder(res.data.data);
    } catch (err) {
      setPlaceError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setPlacing(false);
    }
  };

  // ── Order confirmed screen ──────────────────────────────────────────────────

  if (placedOrder) {
    return (
      <main className="checkout-confirmed">
        <div className="confirmed-icon">✓</div>
        <h1>Order Confirmed!</h1>
        <p className="confirmed-sub">Order ID: <strong>{placedOrder.id?.slice(0, 8).toUpperCase()}</strong></p>
        <p className="confirmed-amount">Total Paid: <strong>₹{placedOrder.total_amount}</strong></p>
        <div className="confirmed-actions">
          <Link to="/account/orders" className="co-btn co-btn-primary">View My Orders</Link>
          <Link to={ROUTES.PRODUCTS} className="co-btn co-btn-outline">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  const selectedAddrObj = addresses.find((a) => a.id === selectedAddr);

  return (
    <main className="checkout-page">
      {/* Stepper */}
      <div className="co-stepper">
        {STEPS.map((label, i) => (
          <div key={label} className={`co-step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
            <span className="co-step-num">{i < step ? '✓' : i + 1}</span>
            <span className="co-step-label">{label}</span>
            {i < STEPS.length - 1 && <span className="co-step-line" />}
          </div>
        ))}
      </div>

      <div className="checkout-body">
        {/* ── Left panel ──────────────────────────────────────────────── */}
        <div className="checkout-main">

          {/* STEP 0 — Address */}
          {step === 0 && (
            <div className="co-panel">
              <h2 className="co-panel-title">Delivery Address</h2>
              {addrLoading ? (
                <p className="co-loading">Loading addresses…</p>
              ) : (
                <>
                  {addresses.map((addr) => (
                    <label key={addr.id} className={`addr-card ${selectedAddr === addr.id ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="address"
                        value={addr.id}
                        checked={selectedAddr === addr.id}
                        onChange={() => setSelectedAddr(addr.id)}
                      />
                      <div className="addr-info">
                        <span className="addr-name">{addr.full_name}</span>
                        <span className="addr-type">{addr.address_type}</span>
                        <p>{addr.address_line1}{addr.address_line2 ? `, ${addr.address_line2}` : ''}</p>
                        <p>{addr.city}, {addr.state} — {addr.pincode}</p>
                        <p>{addr.mobile}</p>
                      </div>
                    </label>
                  ))}

                  {!showAddrForm ? (
                    <button className="co-btn co-btn-ghost" onClick={() => setShowAddrForm(true)}>
                      + Add New Address
                    </button>
                  ) : (
                    <form className="addr-form" onSubmit={handleSaveAddr}>
                      <h3>New Address</h3>
                      <div className="addr-form-row">
                        <div className="addr-form-field">
                          <label>Full Name *</label>
                          <input name="fullName" value={addrForm.fullName} onChange={handleAddrChange} required placeholder="Name on address" />
                        </div>
                        <div className="addr-form-field">
                          <label>Mobile *</label>
                          <input name="mobile" value={addrForm.mobile} onChange={handleAddrChange} required placeholder="10-digit number" />
                        </div>
                      </div>
                      <div className="addr-form-field">
                        <label>Address Line 1 *</label>
                        <input name="addressLine1" value={addrForm.addressLine1} onChange={handleAddrChange} required placeholder="House / Flat / Block No." />
                      </div>
                      <div className="addr-form-field">
                        <label>Address Line 2</label>
                        <input name="addressLine2" value={addrForm.addressLine2} onChange={handleAddrChange} placeholder="Colony / Street / Landmark" />
                      </div>
                      <div className="addr-form-row">
                        <div className="addr-form-field">
                          <label>City *</label>
                          <input name="city" value={addrForm.city} onChange={handleAddrChange} required />
                        </div>
                        <div className="addr-form-field">
                          <label>State *</label>
                          <input name="state" value={addrForm.state} onChange={handleAddrChange} required />
                        </div>
                        <div className="addr-form-field">
                          <label>Pincode *</label>
                          <input name="pincode" value={addrForm.pincode} onChange={handleAddrChange} required placeholder="6 digits" maxLength={6} />
                        </div>
                      </div>
                      <div className="addr-form-row">
                        <div className="addr-form-field">
                          <label>Type</label>
                          <select name="addressType" value={addrForm.addressType} onChange={handleAddrChange}>
                            <option value="home">Home</option>
                            <option value="work">Work</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        <label className="addr-default-check">
                          <input type="checkbox" name="isDefault" checked={addrForm.isDefault} onChange={handleAddrChange} />
                          Set as default
                        </label>
                      </div>
                      {addrError && <p className="co-error">{addrError}</p>}
                      <div className="addr-form-actions">
                        <button type="submit" className="co-btn co-btn-primary" disabled={addrSaving}>
                          {addrSaving ? 'Saving…' : 'Save Address'}
                        </button>
                        {addresses.length > 0 && (
                          <button type="button" className="co-btn co-btn-ghost" onClick={() => { setShowAddrForm(false); setAddrError(''); }}>
                            Cancel
                          </button>
                        )}
                      </div>
                    </form>
                  )}

                  {!showAddrForm && (
                    <>
                      {addrError && <p className="co-error">{addrError}</p>}
                      <button className="co-btn co-btn-primary co-btn-full" onClick={handleNextFromAddress}>
                        Deliver Here
                      </button>
                    </>
                  )}
                </>
              )}
            </div>
          )}

          {/* STEP 1 — Order Summary */}
          {step === 1 && (
            <div className="co-panel">
              <h2 className="co-panel-title">Order Summary</h2>
              <div className="summary-addr-preview">
                <strong>Delivering to:</strong>
                <p>{selectedAddrObj?.full_name} · {selectedAddrObj?.mobile}</p>
                <p>{selectedAddrObj?.address_line1}, {selectedAddrObj?.city}, {selectedAddrObj?.state} — {selectedAddrObj?.pincode}</p>
              </div>
              <div className="summary-items">
                {items.map((item) => (
                  <div key={item.id} className="summary-item">
                    {item.primary_image && (
                      <img src={item.primary_image} alt={item.name} className="summary-item-img" />
                    )}
                    <div className="summary-item-info">
                      <p className="summary-item-brand">{item.brand}</p>
                      <p className="summary-item-name">{item.name}</p>
                      {item.size && <p className="summary-item-meta">Size: {item.size}</p>}
                      {item.color && <p className="summary-item-meta">Color: {item.color}</p>}
                      <p className="summary-item-meta">Qty: {item.quantity}</p>
                    </div>
                    <p className="summary-item-price">₹{(Number(item.offer_price) * item.quantity).toLocaleString('en-IN')}</p>
                  </div>
                ))}
              </div>
              <div className="co-step-actions">
                <button className="co-btn co-btn-outline" onClick={() => setStep(0)}>← Back</button>
                <button className="co-btn co-btn-primary" onClick={() => setStep(2)}>Proceed to Payment</button>
              </div>
            </div>
          )}

          {/* STEP 2 — Payment */}
          {step === 2 && (
            <div className="co-panel">
              <h2 className="co-panel-title">Payment Method</h2>
              <div className="payment-options">
                {[
                  { value: 'cod', label: 'Cash on Delivery' },
                  { value: 'upi', label: 'UPI' },
                  { value: 'card', label: 'Credit / Debit Card' },
                  { value: 'wallet', label: 'Wallet' },
                ].map((opt) => (
                  <label key={opt.value} className={`payment-option ${paymentMethod === opt.value ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={opt.value}
                      checked={paymentMethod === opt.value}
                      onChange={() => setPaymentMethod(opt.value)}
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
              {paymentMethod !== 'cod' && (
                <p className="payment-note">Online payment integration is not active in this demo. Only Cash on Delivery processes.</p>
              )}
              {placeError && <p className="co-error">{placeError}</p>}
              <div className="co-step-actions">
                <button className="co-btn co-btn-outline" onClick={() => setStep(1)}>← Back</button>
                <button
                  className="co-btn co-btn-primary"
                  onClick={handlePlaceOrder}
                  disabled={placing}
                >
                  {placing ? 'Placing Order…' : `Place Order · ₹${Number(totals?.total || 0).toLocaleString('en-IN')}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ── Right panel — price summary ─────────────────────────────── */}
        <aside className="checkout-aside">
          <div className="co-price-box">
            <h3>Price Details</h3>
            <div className="price-row"><span>Items ({itemCount})</span><span>₹{Number(totals?.subtotal || 0).toLocaleString('en-IN')}</span></div>
            {totals?.savings > 0 && <div className="price-row savings"><span>Discount</span><span>−₹{Number(totals.savings).toLocaleString('en-IN')}</span></div>}
            <div className="price-row"><span>Delivery</span><span>{totals?.delivery === 0 ? <span className="free">FREE</span> : `₹${totals?.delivery}`}</span></div>
            <div className="price-row total"><span>Total</span><span>₹{Number(totals?.total || 0).toLocaleString('en-IN')}</span></div>
            {totals?.savings > 0 && <p className="savings-msg">You save ₹{Number(totals.savings).toLocaleString('en-IN')} on this order!</p>}
          </div>
        </aside>
      </div>
    </main>
  );
}

export default Checkout;
