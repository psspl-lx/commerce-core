import { useNavigate } from 'react-router-dom';
import useCategories from '../hooks/useCategories';
import './CategoryStrip.css';

const CATEGORY_ICONS = {
  men:        '👔',
  women:      '👗',
  kids:       '🧒',
  footwear:   '👟',
  sports:     '⚽',
  accessories:'👜',
  ethnic:     '🥻',
  western:    '👖',
  dresses:    '💃',
  tops:       '👕',
};

const CategoryStrip = () => {
  const { categories, loading, error } = useCategories();
  const navigate = useNavigate();

  const handleClick = (slug) => {
    navigate(`/products?category=${slug}`);
  };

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
            onClick={() => handleClick(cat.slug)}
            aria-label={`Browse ${cat.name}`}
          >
            <span className="category-strip__icon" aria-hidden="true">
              {CATEGORY_ICONS[cat.slug] || '🏷️'}
            </span>
            <span className="category-strip__label">{cat.name}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default CategoryStrip;
