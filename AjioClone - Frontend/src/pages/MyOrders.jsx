import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { fetchOrders } from '../services/api';
import './MyOrders.css';

const STATUS_COLORS = {
  confirmed:  { bg: '#e8f4fd', text: '#1565c0' },
  processing: { bg: '#fff8e1', text: '#f57f17' },
  shipped:    { bg: '#e8f5e9', text: '#2e7d32' },
  delivered:  { bg: '#e8f5e9', text: '#1b5e20' },
  cancelled:  { bg: '#fce4ec', text: '#b71c1c' },
};

function OrderStatusBadge({ status }) {
  const style = STATUS_COLORS[status] || { bg: '#f5f5f5', text: '#555' };
  return (
    <span className="order-status-badge" style={{ background: style.bg, color: style.text }}>
      {status.toUpperCase()}
    </span>
  );
}

function OrderCard({ order }) {
  const firstItem = order.items?.[0];
  return (
    <Link to={`/account/orders/${order.id}`} className="order-card">
      <div className="order-card-left">
        {firstItem?.image_url && (
          <img src={firstItem.image_url} alt={firstItem.product_name} className="order-card-img" />
        )}
        <div className="order-card-info">
          <p className="order-card-name">
            {firstItem?.brand && <span className="order-card-brand">{firstItem.brand} </span>}
            {firstItem?.product_name}
            {order.item_count > 1 && <span className="order-card-more"> +{order.item_count - 1} more</span>}
          </p>
          {firstItem?.size && <p className="order-card-meta">Size: {firstItem.size}</p>}
          <p className="order-card-date">
            Ordered {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
          </p>
        </div>
      </div>
      <div className="order-card-right">
        <OrderStatusBadge status={order.order_status} />
        <p className="order-card-total">₹{Number(order.total_amount).toLocaleString('en-IN')}</p>
      </div>
    </Link>
  );
}

function MyOrders() {
  const [orders, setOrders]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [pagination, setPagination] = useState(null);
  const [page, setPage]           = useState(1);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchOrders({ page, limit: 10 });
      setOrders(res.data.data || []);
      setPagination(res.data.pagination || null);
    } catch {
      setError('Failed to load orders. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { load(); }, [load]);

  return (
    <section className="my-orders">
      <h2 className="my-orders-title">My Orders</h2>

      {loading && (
        <div className="my-orders-skeleton">
          {[1, 2, 3].map((i) => <div key={i} className="order-card-skeleton" />)}
        </div>
      )}

      {!loading && error && <p className="my-orders-error">{error}</p>}

      {!loading && !error && !orders.length && (
        <div className="my-orders-empty">
          <p>You haven't placed any orders yet.</p>
          <Link to="/products" className="mo-btn">Start Shopping</Link>
        </div>
      )}

      {!loading && !error && orders.length > 0 && (
        <>
          <div className="orders-list">
            {orders.map((o) => <OrderCard key={o.id} order={o} />)}
          </div>

          {pagination && pagination.totalPages > 1 && (
            <div className="my-orders-pagination">
              <button
                className="mo-btn mo-btn-sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </button>
              <span>Page {pagination.page} of {pagination.totalPages}</span>
              <button
                className="mo-btn mo-btn-sm"
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default MyOrders;
