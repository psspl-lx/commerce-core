import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchOrderById, apiCancelOrder, apiCreateReturn } from '../services/api';
import './OrderDetail.css';

const STATUS_STEPS = ['confirmed', 'processing', 'shipped', 'delivered'];

const RETURN_REASONS = [
  { value: 'wrong_item',       label: 'Wrong item received' },
  { value: 'damaged',          label: 'Item damaged / defective' },
  { value: 'not_as_described', label: 'Not as described' },
  { value: 'size_issue',       label: "Size doesn't fit" },
  { value: 'changed_mind',     label: 'Changed my mind' },
];

function StatusTracker({ status }) {
  const idx = STATUS_STEPS.indexOf(status);
  if (status === 'cancelled') {
    return <p className="od-cancelled-tag">Order Cancelled</p>;
  }
  return (
    <div className="od-tracker">
      {STATUS_STEPS.map((step, i) => (
        <div key={step} className={`od-tracker-step${i <= idx ? ' done' : ''}${i === idx ? ' current' : ''}`}>
          <div className="od-tracker-dot" />
          <span className="od-tracker-label">{step.charAt(0).toUpperCase() + step.slice(1)}</span>
          {i < STATUS_STEPS.length - 1 && <div className={`od-tracker-line${i < idx ? ' done' : ''}`} />}
        </div>
      ))}
    </div>
  );
}

function CancelSection({ orderId, orderStatus, onCancelled }) {
  const [confirm, setConfirm]   = useState(false);
  const [loading, setLoading]   = useState(false);
  const [msg, setMsg]           = useState('');

  if (!['confirmed', 'processing'].includes(orderStatus)) return null;

  const handleCancel = async () => {
    setLoading(true);
    try {
      await apiCancelOrder(orderId);
      onCancelled();
    } catch (err) {
      setMsg(err?.response?.data?.message || 'Failed to cancel. Try again.');
      setLoading(false);
    }
  };

  return (
    <div className="od-actions-box">
      {!confirm ? (
        <button className="od-action-btn od-action-btn--danger" onClick={() => setConfirm(true)}>
          Cancel Order
        </button>
      ) : (
        <div className="od-confirm-box">
          <p className="od-confirm-msg">Are you sure you want to cancel this order?</p>
          <div className="od-confirm-btns">
            <button className="od-action-btn od-action-btn--danger" onClick={handleCancel} disabled={loading}>
              {loading ? 'Cancelling…' : 'Yes, Cancel'}
            </button>
            <button className="od-action-btn" onClick={() => setConfirm(false)}>Keep Order</button>
          </div>
        </div>
      )}
      {msg && <p className="od-action-error">{msg}</p>}
    </div>
  );
}

function ReturnSection({ orderId, existingReturn, onSubmitted }) {
  const [showForm, setShowForm] = useState(false);
  const [reason, setReason]     = useState('');
  const [comment, setComment]   = useState('');
  const [returnType, setType]   = useState('return');
  const [loading, setLoading]   = useState(false);
  const [msg, setMsg]           = useState('');

  if (existingReturn) {
    return (
      <div className="od-return-status">
        <span className="od-return-status__badge">Return Request {existingReturn.status.toUpperCase()}</span>
        <span className="od-return-status__type">
          {existingReturn.return_type === 'exchange' ? 'Exchange' : 'Return'} ·{' '}
          {RETURN_REASONS.find((r) => r.value === existingReturn.reason)?.label || existingReturn.reason}
        </span>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!reason) return;
    setLoading(true);
    setMsg('');
    try {
      await apiCreateReturn(orderId, { reason, comment, returnType });
      setMsg('Return request submitted successfully!');
      onSubmitted();
    } catch (err) {
      setMsg(err?.response?.data?.message || 'Failed to submit. Try again.');
      setLoading(false);
    }
  };

  return (
    <div className="od-actions-box">
      {!showForm ? (
        <button className="od-action-btn" onClick={() => setShowForm(true)}>
          Return / Exchange
        </button>
      ) : (
        <form className="od-return-form" onSubmit={handleSubmit}>
          <p className="od-return-form__title">Request a Return or Exchange</p>

          <div className="od-return-form__row">
            <label className="od-return-form__label">Type</label>
            <div className="od-return-type-btns">
              {['return', 'exchange'].map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`od-type-btn${returnType === t ? ' active' : ''}`}
                  onClick={() => setType(t)}
                >
                  {t === 'return' ? '↩ Return' : '⇄ Exchange'}
                </button>
              ))}
            </div>
          </div>

          <div className="od-return-form__row">
            <label className="od-return-form__label">Reason *</label>
            <select
              className="od-return-form__select"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
            >
              <option value="">Select a reason</option>
              {RETURN_REASONS.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
          </div>

          <div className="od-return-form__row">
            <label className="od-return-form__label">Additional comments</label>
            <textarea
              className="od-return-form__textarea"
              rows={3}
              placeholder="Optional — describe the issue in more detail"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>

          {msg && <p className={`od-action-msg${msg.includes('success') ? ' success' : ' error'}`}>{msg}</p>}

          <div className="od-return-form__actions">
            <button className="od-action-btn od-action-btn--primary" type="submit" disabled={loading || !reason}>
              {loading ? 'Submitting…' : 'Submit Request'}
            </button>
            <button className="od-action-btn" type="button" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function OrderDetail() {
  const { orderId } = useParams();
  const [order, setOrder]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  const load = () => {
    setLoading(true);
    fetchOrderById(orderId)
      .then((res) => setOrder(res.data.data))
      .catch(() => setError('Order not found.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [orderId]);

  if (loading) return <div className="od-loading">Loading order…</div>;
  if (error)   return <div className="od-error">{error} <Link to="/account/orders">Back to Orders</Link></div>;

  const NO_IMG = 'http://localhost:5000/images/icons/no-image.svg';

  return (
    <section className="order-detail">
      <div className="od-header">
        <div>
          <h2 className="od-title">Order Details</h2>
          <p className="od-id">Order #{order.id.slice(0, 8).toUpperCase()}</p>
          <p className="od-date">
            Placed on {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <Link to="/account/orders" className="od-back">← My Orders</Link>
      </div>

      {/* Status tracker */}
      <div className="od-section">
        <h3 className="od-section-title">Order Status</h3>
        <StatusTracker status={order.order_status} />
      </div>

      {/* Action buttons */}
      <CancelSection orderId={order.id} orderStatus={order.order_status} onCancelled={load} />
      {order.order_status === 'delivered' && (
        <ReturnSection orderId={order.id} existingReturn={order.return_request} onSubmitted={load} />
      )}

      {/* Items */}
      <div className="od-section">
        <h3 className="od-section-title">Items Ordered</h3>
        <div className="od-items">
          {order.items?.map((item) => (
            <div key={item.id} className="od-item">
              <img
                src={item.image_url || NO_IMG}
                alt={item.product_name}
                className="od-item-img"
                onError={(e) => { e.target.src = NO_IMG; }}
              />
              <div className="od-item-info">
                {item.brand && <p className="od-item-brand">{item.brand}</p>}
                <p className="od-item-name">{item.product_name}</p>
                {item.size  && <p className="od-item-meta">Size: {item.size}</p>}
                {item.color && <p className="od-item-meta">Color: {item.color}</p>}
                <p className="od-item-meta">Qty: {item.quantity}</p>
              </div>
              <div className="od-item-price">
                <p className="od-item-unit">₹{Number(item.unit_price).toLocaleString('en-IN')} each</p>
                <p className="od-item-total">₹{Number(item.total_price).toLocaleString('en-IN')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Address */}
      {order.full_name && (
        <div className="od-section">
          <h3 className="od-section-title">Delivery Address</h3>
          <div className="od-address">
            <p><strong>{order.full_name}</strong> · {order.mobile}</p>
            <p>{order.address_line1}{order.address_line2 ? `, ${order.address_line2}` : ''}</p>
            <p>{order.city}, {order.state} — {order.pincode}</p>
          </div>
        </div>
      )}

      {/* Price breakdown */}
      <div className="od-section">
        <h3 className="od-section-title">Price Breakdown</h3>
        <div className="od-price-rows">
          <div className="od-price-row">
            <span>Subtotal</span>
            <span>₹{Number(order.subtotal).toLocaleString('en-IN')}</span>
          </div>
          {Number(order.coupon_discount) > 0 && (
            <div className="od-price-row od-price-row--discount">
              <span>Coupon {order.coupon_code ? `(${order.coupon_code})` : ''}</span>
              <span>− ₹{Number(order.coupon_discount).toLocaleString('en-IN')}</span>
            </div>
          )}
          <div className="od-price-row">
            <span>Delivery</span>
            <span>{Number(order.delivery_charge) === 0 ? <span className="od-free">FREE</span> : `₹${order.delivery_charge}`}</span>
          </div>
          <div className="od-price-row od-total">
            <span>Total Paid</span>
            <span>₹{Number(order.total_amount).toLocaleString('en-IN')}</span>
          </div>
        </div>
        <p className="od-payment-method">
          Payment: {order.payment_method?.toUpperCase()} ·{' '}
          <span className={`od-pay-status ${order.payment_status}`}>{order.payment_status?.toUpperCase()}</span>
        </p>
      </div>
    </section>
  );
}

export default OrderDetail;
