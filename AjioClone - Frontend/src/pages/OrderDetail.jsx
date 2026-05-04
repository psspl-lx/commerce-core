import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchOrderById } from '../services/api';
import './OrderDetail.css';

const STATUS_STEPS = ['confirmed', 'processing', 'shipped', 'delivered'];

function StatusTracker({ status }) {
  const idx = STATUS_STEPS.indexOf(status);
  if (status === 'cancelled') {
    return <p className="od-cancelled-tag">Order Cancelled</p>;
  }
  return (
    <div className="od-tracker">
      {STATUS_STEPS.map((step, i) => (
        <div key={step} className={`od-tracker-step ${i <= idx ? 'done' : ''} ${i === idx ? 'current' : ''}`}>
          <div className="od-tracker-dot" />
          <span className="od-tracker-label">{step.charAt(0).toUpperCase() + step.slice(1)}</span>
          {i < STATUS_STEPS.length - 1 && <div className={`od-tracker-line ${i < idx ? 'done' : ''}`} />}
        </div>
      ))}
    </div>
  );
}

function OrderDetail() {
  const { orderId } = useParams();
  const [order, setOrder]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchOrderById(orderId)
      .then((res) => { if (!cancelled) setOrder(res.data.data); })
      .catch(() => { if (!cancelled) setError('Order not found.'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [orderId]);

  if (loading) return <div className="od-loading">Loading order…</div>;
  if (error)   return <div className="od-error">{error} <Link to="/account/orders">Back to Orders</Link></div>;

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

      {/* Items */}
      <div className="od-section">
        <h3 className="od-section-title">Items Ordered</h3>
        <div className="od-items">
          {order.items?.map((item) => (
            <div key={item.id} className="od-item">
              {item.image_url && (
                <img src={item.image_url} alt={item.product_name} className="od-item-img" />
              )}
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
          <div className="od-price-row"><span>Subtotal</span><span>₹{Number(order.subtotal).toLocaleString('en-IN')}</span></div>
          <div className="od-price-row"><span>Delivery</span><span>{Number(order.delivery_charge) === 0 ? <span className="od-free">FREE</span> : `₹${order.delivery_charge}`}</span></div>
          <div className="od-price-row od-total"><span>Total Paid</span><span>₹{Number(order.total_amount).toLocaleString('en-IN')}</span></div>
        </div>
        <p className="od-payment-method">Payment: {order.payment_method?.toUpperCase()} · <span className={`od-pay-status ${order.payment_status}`}>{order.payment_status?.toUpperCase()}</span></p>
      </div>
    </section>
  );
}

export default OrderDetail;
