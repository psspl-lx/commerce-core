import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchCategoryBySlug, fetchProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import './CategoryLanding.css';

const Skeleton = () => (
  <div className="cl-skeleton">
    <div className="cl-skeleton__img" />
    <div className="cl-skeleton__line cl-skeleton__line--sm" />
    <div className="cl-skeleton__line" />
    <div className="cl-skeleton__line cl-skeleton__line--sm" />
  </div>
);

function CategoryLanding() {
  const { categorySlug } = useParams();
  const [category, setCategory]   = useState(null);
  const [products, setProducts]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [catError, setCatError]   = useState(false);
  const [total, setTotal]         = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    setCatError(false);
    try {
      const [catRes, prodRes] = await Promise.all([
        fetchCategoryBySlug(categorySlug),
        fetchProducts({ category: categorySlug, limit: 12, sort: 'popularity' }),
      ]);
      setCategory(catRes.data.data || null);
      setProducts(prodRes.data.data || []);
      setTotal(prodRes.data.pagination?.total || 0);
    } catch {
      setCatError(true);
    } finally {
      setLoading(false);
    }
  }, [categorySlug]);

  useEffect(() => { load(); }, [load]);

  if (!loading && catError) {
    return (
      <div className="cl-error">
        <p>Category not found.</p>
        <Link to="/products">Browse all products</Link>
      </div>
    );
  }

  const catName = category?.name
    || (categorySlug ? categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1) : 'Category');

  return (
    <main className="category-landing">
      {/* Hero */}
      <div
        className="cl-hero"
        style={category?.banner_url ? { backgroundImage: `url(${category.banner_url})` } : undefined}
      >
        <div className="cl-hero__overlay" />
        <div className="cl-hero__content">
          <p className="cl-hero__eyebrow">Shop</p>
          <h1 className="cl-hero__title">{catName}</h1>
          {category?.description && (
            <p className="cl-hero__desc">{category.description}</p>
          )}
          <Link to={`/products?category=${categorySlug}`} className="cl-hero__cta">
            View All {catName}
          </Link>
        </div>
      </div>

      {/* Product grid */}
      <div className="cl-body">
        <div className="cl-section-header">
          <h2 className="cl-section-title">Featured in {catName}</h2>
          {total > 12 && (
            <Link to={`/products?category=${categorySlug}`} className="cl-section-link">
              See all {total} items →
            </Link>
          )}
        </div>

        {loading ? (
          <div className="cl-grid">
            {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} />)}
          </div>
        ) : products.length === 0 ? (
          <div className="cl-empty">
            <p>No products found in this category yet.</p>
            <Link to="/products" className="cl-empty__cta">Browse All Products</Link>
          </div>
        ) : (
          <div className="cl-grid">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}

        {!loading && products.length > 0 && (
          <div className="cl-cta-row">
            <Link to={`/products?category=${categorySlug}`} className="cl-view-all-btn">
              VIEW ALL {catName.toUpperCase()}
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default CategoryLanding;
