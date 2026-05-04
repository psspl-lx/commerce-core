import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import FilterPanel from '../components/FilterPanel';
import useProducts from '../hooks/useProducts';
import './ProductList.css';

const SORT_OPTIONS = [
  { value: 'relevance',  label: 'Recommended' },
  { value: 'newest',     label: "What's New" },
  { value: 'popularity', label: 'Popularity' },
  { value: 'price_asc',  label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Customer Rating' },
];

const SkeletonCard = () => (
  <div className="product-list__skeleton-card">
    <div className="product-list__skeleton-img" />
    <div className="product-list__skeleton-line product-list__skeleton-line--brand" />
    <div className="product-list__skeleton-line product-list__skeleton-line--name" />
    <div className="product-list__skeleton-line product-list__skeleton-line--price" />
  </div>
);

function ProductList() {
  const [searchParams] = useSearchParams();
  const {
    products, filterOptions, pagination, loading, error,
    activeFilters, setFilter, setPage, setSort, clearFilters,
  } = useProducts();

  const searchQuery = searchParams.get('search') || '';
  const categoryLabel = searchParams.get('category') || '';

  const pageTitle = searchQuery
    ? `Results for "${searchQuery}"`
    : categoryLabel
      ? categoryLabel.charAt(0).toUpperCase() + categoryLabel.slice(1)
      : 'All Products';

  return (
    <main className="product-list-page">
      <div className="product-list-page__layout">

        {/* ── Filter Sidebar ── */}
        <FilterPanel
          filterOptions={filterOptions}
          activeFilters={activeFilters}
          onFilter={setFilter}
          onSort={setSort}
          onClear={clearFilters}
        />

        {/* ── Main Content ── */}
        <section className="product-list-page__main">

          {/* Header */}
          <div className="product-list-page__header">
            <div className="product-list-page__title-row">
              <h1 className="product-list-page__title">{pageTitle}</h1>
              {!loading && (
                <span className="product-list-page__count">
                  {pagination.total} Items
                </span>
              )}
            </div>

            {/* Sort (desktop) */}
            <div className="product-list-page__sort-row">
              <span className="product-list-page__sort-label">Sort:</span>
              <select
                className="product-list-page__sort-select"
                value={activeFilters.sort || 'relevance'}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort products"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="product-list-page__error">
              <p>{error}</p>
              <button onClick={() => window.location.reload()}>Retry</button>
            </div>
          )}

          {/* Grid */}
          {loading ? (
            <div className="product-list-page__grid">
              {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : products.length === 0 ? (
            <div className="product-list-page__empty">
              <p className="product-list-page__empty-title">No results found</p>
              <p className="product-list-page__empty-sub">Try adjusting your filters or search term.</p>
              <button className="product-list-page__empty-cta" onClick={clearFilters}>
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="product-list-page__grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {!loading && pagination.totalPages > 1 && (
            <div className="product-list-page__pagination">
              <button
                className="product-list-page__page-btn"
                disabled={pagination.page <= 1}
                onClick={() => setPage(pagination.page - 1)}
                aria-label="Previous page"
              >
                ‹ Prev
              </button>
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                .filter((p) => Math.abs(p - pagination.page) <= 2 || p === 1 || p === pagination.totalPages)
                .map((p, idx, arr) => (
                  <span key={p}>
                    {idx > 0 && arr[idx - 1] !== p - 1 && <span className="product-list-page__page-ellipsis">…</span>}
                    <button
                      className={`product-list-page__page-btn${p === pagination.page ? ' active' : ''}`}
                      onClick={() => setPage(p)}
                      aria-current={p === pagination.page ? 'page' : undefined}
                    >
                      {p}
                    </button>
                  </span>
                ))}
              <button
                className="product-list-page__page-btn"
                disabled={pagination.page >= pagination.totalPages}
                onClick={() => setPage(pagination.page + 1)}
                aria-label="Next page"
              >
                Next ›
              </button>
            </div>
          )}

        </section>
      </div>
    </main>
  );
}

export default ProductList;
