# Create Rating System

Implement the product rating display and update system for CommerceCore.

## Rating Specification
- Products have: `rating NUMERIC(2,1)` and `rating_count INTEGER`
- `rating` is the average (0.0–5.0), `rating_count` is the total number of ratings
- Endpoint: `POST /api/v1/products/:id/rate` (PROTECTED) — submit a rating
- Frontend: StarRating component displays current rating with filled/empty stars

## DB Columns (on products table)

```sql
-- Add to products table if not present:
ALTER TABLE products ADD COLUMN IF NOT EXISTS rating       NUMERIC(2,1) NOT NULL DEFAULT 0;
ALTER TABLE products ADD COLUMN IF NOT EXISTS rating_count INTEGER NOT NULL DEFAULT 0;
```

## Backend — Update Rating Logic in productModel.js

```js
/**
 * Recalculate and update product rating using incremental average formula.
 * newAvg = (currentAvg * currentCount + newRating) / (currentCount + 1)
 */
const updateRating = async (productId, newRating) => {
  const r = parseFloat(newRating);
  if (isNaN(r) || r < 0 || r > 5) throw new Error('Rating must be between 0 and 5');

  const { rows } = await pool.query(
    `UPDATE products
     SET rating       = ROUND((rating * rating_count + $1) / (rating_count + 1), 1),
         rating_count = rating_count + 1
     WHERE id = $2
     RETURNING id, rating, rating_count`,
    [r, productId]
  );
  return rows[0];
};
```

## Frontend — StarRating Component

```jsx
/**
 * StarRating
 * @param {number} rating   - Current average rating (0–5)
 * @param {number} count    - Number of ratings
 * @param {boolean} interactive - Allow clicking to submit a new rating
 * @param {Function} onRate - Called with rating value when star clicked
 */
function StarRating({ rating = 0, count = 0, interactive = false, onRate }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="star-rating" aria-label={`Rating: ${rating} out of 5`}>
      {stars.map(star => (
        <span
          key={star}
          className={`star ${star <= Math.round(rating) ? 'star--filled' : 'star--empty'}`}
          onClick={() => interactive && onRate && onRate(star)}
          role={interactive ? 'button' : undefined}
          aria-label={interactive ? `Rate ${star} star${star > 1 ? 's' : ''}` : undefined}
        >
          ★
        </span>
      ))}
      {count > 0 && <span className="star-rating__count">({count})</span>}
    </div>
  );
}

export default StarRating;
```

## After Implementing
Confirm: rating columns exist on products, updateRating model function created, rate endpoint wired up, StarRating component created.

## Examples
- Implement the product rating system
- Add a star rating component to the ProductCard
- Allow users to submit ratings from the ProductDetail page
