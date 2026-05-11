import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import './Sale.css';

function getSaleEnd() {
  const key = 'cc_sale_end';
  let end = parseInt(sessionStorage.getItem(key), 10);
  if (!end || end < Date.now()) {
    end = Date.now() + 3 * 24 * 60 * 60 * 1000;
    sessionStorage.setItem(key, String(end));
  }
  return end;
}

const SALE_END = getSaleEnd();

function pad(n) { return String(n).padStart(2, '0'); }

function useCountdown(target) {
  const [ms, setMs] = useState(() => Math.max(0, target - Date.now()));
  useEffect(() => {
    const id = setInterval(() => setMs(Math.max(0, target - Date.now())), 1000);
    return () => clearInterval(id);
  }, [target]);
  return ms;
}

function CountdownTimer({ ms }) {
  if (ms <= 0) return <span className="sale-countdown__ended">Sale Ended</span>;
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return (
    <div className="sale-countdown">
      {[['Days', pad(d)], ['Hrs', pad(h)], ['Min', pad(m)], ['Sec', pad(sec)]].map(([label, num], i) => (
        <span key={label} className="sale-countdown__segment">
          {i > 0 && <span className="sale-countdown__sep">:</span>}
          <span className="sale-countdown__unit">
            <span className="sale-countdown__num">{num}</span>
            <span className="sale-countdown__label">{label}</span>
          </span>
        </span>
      ))}
    </div>
  );
}

const TABS = [
  { label: 'All Sale', value: '10' },
  { label: '30%+ Off', value: '30' },
  { label: '50%+ Off', value: '50' },
  { label: '70%+ Off', value: '70' },
];

const Skeleton = () => (
  <div className="sale-skeleton">
    <div className="sale-skeleton__img" />
    <div className="sale-skeleton__line sale-skeleton__line--sm" />
    <div className="sale-skeleton__line" />
    <div className="sale-skeleton__line sale-skeleton__line--sm" />
  </div>
);

function Sale() {
  const timeLeft = useCountdown(SALE_END);
  const [discount, setDiscount] = useState('10');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchProducts({ discount, sort: 'price_asc', limit: 20, page });
      setProducts(res.data.data || []);
      const p = res.data.pagination || {};
      setTotalPages(p.totalPages || 1);
      setTotal(p.total || 0);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [discount, page]);

  useEffect(() => { load(); }, [load]);

  const handleTab = (val) => { setDiscount(val); setPage(1); };

  return (
    <main className="sale-page">
      <div className="sale-hero">
        <div className="sale-hero__content">
          <p className="sale-hero__eyebrow">Limited Time Offer</p>
          <h1 className="sale-hero__title">THE BIG SALE</h1>
          <p className="sale-hero__sub">Up to 70% off on top brands</p>
          <CountdownTimer ms={timeLeft} />
        </div>
      </div>

      <div className="sale-body">
        <div className="sale-tabs">
          {TABS.map(({ label, value }) => (
            <button
              key={value}
              className={`sale-tab${discount === value ? ' active' : ''}`}
              onClick={() => handleTab(value)}
            >
              {label}
            </button>
          ))}
          {!loading && <span className="sale-tabs__count">{total} products</span>}
        </div>

        {loading ? (
          <div className="sale-grid">
            {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} />)}
          </div>
        ) : products.length === 0 ? (
          <div className="sale-empty">
            <p>No sale products in this range right now.</p>
            <Link to="/products" className="sale-empty__cta">Shop All Products</Link>
          </div>
        ) : (
          <div className="sale-grid">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}

        {!loading && totalPages > 1 && (
          <div className="sale-pagination">
            <button className="sale-page-btn" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>‹ Prev</button>
            <span className="sale-page-info">Page {page} / {totalPages}</span>
            <button className="sale-page-btn" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>Next ›</button>
          </div>
        )}
      </div>
    </main>
  );
}

export default Sale;
