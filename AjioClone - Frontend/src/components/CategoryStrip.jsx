import { useNavigate } from 'react-router-dom';
import useCategories from '../hooks/useCategories';
import './CategoryStrip.css';

const CATEGORY_FALLBACK_ICONS = {
  men: '👔', women: '👗', kids: '🧒', footwear: '👟',
  sports: '⚽', accessories: '👜', ethnic: '🥻', western: '👖', dresses: '💃', tops: '👕',
};

const CategoryStrip = () => {
  const { categories, loading, error } = useCategories();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="category-strip category-strip--loading" aria-label="Loading categories">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="category-strip__skeleton" />
        ))}
      </div>
    );
  }

  if (error || !categories.length) return null;

  return (
    <nav className="category-strip" aria-label="Product categories">
      <div className="category-strip__inner">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className="category-strip__item"
            onClick={() => navigate(`/products?category=${cat.slug}`)}
            aria-label={`Browse ${cat.name}`}
          >
            <div className="category-strip__img-wrap">
              {cat.image_url ? (
                <img
                  src={cat.image_url}
                  alt={cat.name}
                  className="category-strip__img"
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
              ) : null}
              <span
                className="category-strip__icon-fallback"
                aria-hidden="true"
                style={{ display: cat.image_url ? 'none' : 'flex' }}
              >
                {CATEGORY_FALLBACK_ICONS[cat.slug] || '🏷️'}
              </span>
            </div>
            <span className="category-strip__label">{cat.name}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default CategoryStrip;
