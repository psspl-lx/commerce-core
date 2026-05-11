import './FilterPanel.css';

const SORT_OPTIONS = [
  { value: 'relevance',  label: 'Recommended' },
  { value: 'newest',     label: "What's New" },
  { value: 'popularity', label: 'Popularity' },
  { value: 'price_asc',  label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Customer Rating' },
];

const DISCOUNT_OPTIONS = [
  { value: '70', label: '70% and above' },
  { value: '50', label: '50% and above' },
  { value: '30', label: '30% and above' },
  { value: '10', label: '10% and above' },
];

const FilterPanel = ({ filterOptions = {}, activeFilters = {}, onFilter, onSort, onClear }) => {
  const { brands = [], sizes = [], colors = [], priceRange = { min: 0, max: 10000 } } = filterOptions;
  const hasActiveFilters = !!(
    activeFilters.brand || activeFilters.min_price || activeFilters.max_price ||
    activeFilters.in_stock || activeFilters.discount || activeFilters.color
  );

  return (
    <aside className="filter-panel" aria-label="Product filters">
      {/* Sort (mobile-only section header) */}
      <div className="filter-panel__section">
        <h3 className="filter-panel__heading">Sort By</h3>
        <div className="filter-panel__sort-options">
          {SORT_OPTIONS.map((opt) => (
            <label key={opt.value} className="filter-panel__radio-label">
              <input
                type="radio"
                name="sort"
                value={opt.value}
                checked={(activeFilters.sort || 'relevance') === opt.value}
                onChange={() => onSort(opt.value)}
                className="filter-panel__radio"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      {/* Clear all */}
      {hasActiveFilters && (
        <button className="filter-panel__clear-btn" onClick={onClear}>
          Clear All Filters ×
        </button>
      )}

      {/* In-Stock */}
      <div className="filter-panel__section">
        <h3 className="filter-panel__heading">Availability</h3>
        <label className="filter-panel__checkbox-label">
          <input
            type="checkbox"
            checked={activeFilters.in_stock === 'true'}
            onChange={(e) => onFilter('in_stock', e.target.checked ? 'true' : '')}
            className="filter-panel__checkbox"
          />
          In Stock Only
        </label>
      </div>

      {/* Brands */}
      {brands.length > 0 && (
        <div className="filter-panel__section">
          <h3 className="filter-panel__heading">Brand</h3>
          <div className="filter-panel__list">
            {brands.map((brand) => (
              <label key={brand} className="filter-panel__checkbox-label">
                <input
                  type="checkbox"
                  checked={(activeFilters.brand || '') === brand}
                  onChange={(e) => onFilter('brand', e.target.checked ? brand : '')}
                  className="filter-panel__checkbox"
                />
                {brand}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Price Range */}
      <div className="filter-panel__section">
        <h3 className="filter-panel__heading">Price</h3>
        <div className="filter-panel__price-inputs">
          <input
            type="number"
            placeholder={`Min ₹${Math.floor(priceRange.min)}`}
            value={activeFilters.min_price || ''}
            min={Math.floor(priceRange.min)}
            max={Math.ceil(priceRange.max)}
            onChange={(e) => onFilter('min_price', e.target.value)}
            className="filter-panel__price-input"
            aria-label="Minimum price"
          />
          <span className="filter-panel__price-sep">–</span>
          <input
            type="number"
            placeholder={`Max ₹${Math.ceil(priceRange.max)}`}
            value={activeFilters.max_price || ''}
            min={Math.floor(priceRange.min)}
            max={Math.ceil(priceRange.max)}
            onChange={(e) => onFilter('max_price', e.target.value)}
            className="filter-panel__price-input"
            aria-label="Maximum price"
          />
        </div>
      </div>

      {/* Sizes */}
      {sizes.length > 0 && (
        <div className="filter-panel__section">
          <h3 className="filter-panel__heading">Size</h3>
          <div className="filter-panel__size-grid">
            {sizes.map((size) => (
              <button
                key={size}
                className={`filter-panel__size-btn${activeFilters.size === size ? ' active' : ''}`}
                onClick={() => onFilter('size', activeFilters.size === size ? '' : size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Colors */}
      {colors.length > 0 && (
        <div className="filter-panel__section">
          <h3 className="filter-panel__heading">Color</h3>
          <div className="filter-panel__color-grid">
            {colors.map(({ color, hex }) => (
              <button
                key={color}
                className={`filter-panel__color-swatch${activeFilters.color === color ? ' active' : ''}`}
                style={{ background: hex || color }}
                onClick={() => onFilter('color', activeFilters.color === color ? '' : color)}
                title={color}
                aria-label={color}
                aria-pressed={activeFilters.color === color}
              />
            ))}
          </div>
          {activeFilters.color && (
            <p className="filter-panel__color-label">{activeFilters.color}</p>
          )}
        </div>
      )}

      {/* Discount */}
      <div className="filter-panel__section">
        <h3 className="filter-panel__heading">Discount</h3>
        <div className="filter-panel__list">
          {DISCOUNT_OPTIONS.map(({ value, label }) => (
            <label key={value} className="filter-panel__radio-label">
              <input
                type="radio"
                name="discount"
                value={value}
                checked={activeFilters.discount === value}
                onChange={() => onFilter('discount', activeFilters.discount === value ? '' : value)}
                className="filter-panel__radio"
              />
              {label}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default FilterPanel;
