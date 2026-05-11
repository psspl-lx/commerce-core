import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchProductFilters } from '../services/api';
import './Brands.css';

function groupByLetter(brands) {
  const map = {};
  brands.forEach((b) => {
    if (!b) return;
    const letter = b[0].toUpperCase();
    if (!map[letter]) map[letter] = [];
    map[letter].push(b);
  });
  return map;
}

function Brands() {
  const [allBrands, setAllBrands] = useState([]);
  const [search, setSearch]       = useState('');
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    fetchProductFilters()
      .then((res) => setAllBrands((res.data.data?.brands || []).filter(Boolean)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = search
    ? allBrands.filter((b) => b.toLowerCase().includes(search.toLowerCase()))
    : allBrands;

  const grouped = groupByLetter(filtered);
  const letters = Object.keys(grouped).sort();

  return (
    <main className="brands-page">
      {/* Hero */}
      <div className="brands-hero">
        <h1 className="brands-hero__title">ALL BRANDS</h1>
        <p className="brands-hero__sub">
          {loading ? 'Loading…' : `${allBrands.length} brands available`}
        </p>
      </div>

      <div className="brands-body">
        {/* Search */}
        <div className="brands-search-wrap">
          <svg className="brands-search-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.6" />
            <line x1="13" y1="13" x2="18" y2="18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
          </svg>
          <input
            type="text"
            placeholder="Search brands…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="brands-search"
            aria-label="Search brands"
          />
          {search && (
            <button className="brands-search-clear" onClick={() => setSearch('')} aria-label="Clear search">×</button>
          )}
        </div>

        {/* Alpha quick-nav (hidden when searching) */}
        {!search && letters.length > 0 && (
          <div className="brands-alpha-nav">
            {letters.map((l) => (
              <a key={l} href={`#brand-${l}`} className="brands-alpha-link">{l}</a>
            ))}
          </div>
        )}

        {/* Brand groups */}
        {loading ? (
          <div className="brands-loading">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="brands-skeleton-group">
                <div className="brands-skeleton-letter" />
                <div className="brands-skeleton-items">
                  {Array.from({ length: 4 }).map((__, j) => <div key={j} className="brands-skeleton-item" />)}
                </div>
              </div>
            ))}
          </div>
        ) : letters.length === 0 ? (
          <div className="brands-empty">
            No brands found{search ? ` for "${search}"` : ''}.
          </div>
        ) : (
          <div className="brands-groups">
            {letters.map((letter) => (
              <div key={letter} className="brands-group" id={`brand-${letter}`}>
                <h2 className="brands-group__letter">{letter}</h2>
                <div className="brands-group__list">
                  {grouped[letter].map((brand) => (
                    <Link
                      key={brand}
                      to={`/products?brand=${encodeURIComponent(brand)}`}
                      className="brands-item"
                    >
                      {brand}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Brands;
