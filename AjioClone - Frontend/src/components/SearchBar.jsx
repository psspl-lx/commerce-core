import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchProducts } from '../services/api';
import './SearchBar.css';

function SearchBar({ placeholder = 'Search CommerceCore' }) {
  const navigate = useNavigate();
  const [query, setQuery]           = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading]       = useState(false);
  const [open, setOpen]             = useState(false);
  const [activeIdx, setActiveIdx]   = useState(-1);
  const inputRef   = useRef(null);
  const containerRef = useRef(null);
  const debounceRef  = useRef(null);

  const fetchSuggestions = useCallback(async (term) => {
    if (!term || term.length < 2) { setSuggestions([]); setOpen(false); return; }
    setLoading(true);
    try {
      const res = await fetchProducts({ search: term, limit: 6, page: 1 });
      const products = res.data.data || [];
      setSuggestions(products);
      setOpen(products.length > 0);
    } catch {
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    clearTimeout(debounceRef.current);
    if (!query.trim()) { setSuggestions([]); setOpen(false); return; }
    debounceRef.current = setTimeout(() => fetchSuggestions(query.trim()), 280);
    return () => clearTimeout(debounceRef.current);
  }, [query, fetchSuggestions]);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
        setActiveIdx(-1);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setOpen(false);
    navigate(`/products?search=${encodeURIComponent(query.trim())}`);
  };

  const handleKeyDown = (e) => {
    if (!open || !suggestions.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, -1));
    } else if (e.key === 'Enter' && activeIdx >= 0) {
      e.preventDefault();
      const picked = suggestions[activeIdx];
      setOpen(false);
      navigate(`/products/${picked.slug}`);
    } else if (e.key === 'Escape') {
      setOpen(false);
      setActiveIdx(-1);
    }
  };

  const handleSuggestionClick = (slug) => {
    setOpen(false);
    setQuery('');
    navigate(`/products/${slug}`);
  };

  return (
    <div className="searchbar" ref={containerRef}>
      <form className="searchbar__form" onSubmit={handleSubmit} role="search">
        <input
          ref={inputRef}
          type="search"
          className="searchbar__input"
          placeholder={placeholder}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setActiveIdx(-1); }}
          onKeyDown={handleKeyDown}
          onFocus={() => suggestions.length && setOpen(true)}
          autoComplete="off"
          aria-label="Search products"
          aria-expanded={open}
          aria-autocomplete="list"
        />
        <button type="submit" className="searchbar__submit" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
      </form>

      {open && (
        <ul className="searchbar__dropdown" role="listbox">
          {loading && <li className="searchbar__hint">Searching…</li>}
          {!loading && suggestions.map((p, i) => (
            <li
              key={p.id}
              className={`searchbar__item ${i === activeIdx ? 'active' : ''}`}
              role="option"
              aria-selected={i === activeIdx}
              onMouseDown={() => handleSuggestionClick(p.slug)}
              onMouseEnter={() => setActiveIdx(i)}
            >
              {p.primary_image && (
                <img src={p.primary_image} alt="" className="searchbar__item-img" />
              )}
              <div className="searchbar__item-text">
                <span className="searchbar__item-brand">{p.brand}</span>
                <span className="searchbar__item-name">{p.name}</span>
              </div>
              <span className="searchbar__item-price">₹{Number(p.offer_price).toLocaleString('en-IN')}</span>
            </li>
          ))}
          {!loading && !suggestions.length && query.length >= 2 && (
            <li className="searchbar__hint">No results for "{query}"</li>
          )}
        </ul>
      )}
    </div>
  );
}

export default SearchBar;
