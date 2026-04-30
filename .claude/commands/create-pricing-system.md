# Create Pricing System

Implement the dual-price discount pricing model for CommerceCore products.

## Pricing Specification
- `actual_price` — original/MRP price (shown struck-through)
- `offer_price` — current selling price (shown prominently)
- `discount_percentage` — calculated: `((actual_price - offer_price) / actual_price) * 100`
- Constraint: `offer_price` must be ≤ `actual_price`
- Both prices stored as `NUMERIC(10,2)` — never `FLOAT`
- Discount percentage is computed, never stored

## DB Columns (on products table)

```sql
ALTER TABLE products ADD COLUMN IF NOT EXISTS actual_price NUMERIC(10,2) NOT NULL DEFAULT 0;
ALTER TABLE products ADD COLUMN IF NOT EXISTS offer_price  NUMERIC(10,2) NOT NULL DEFAULT 0;

-- Constraint: offer price cannot exceed actual price
ALTER TABLE products ADD CONSTRAINT chk_offer_lte_actual
  CHECK (offer_price <= actual_price);
```

## Backend Validation in Service

```js
const validatePricing = (actualPrice, offerPrice) => {
  const actual = parseFloat(actualPrice);
  const offer  = parseFloat(offerPrice);
  if (isNaN(actual) || actual <= 0) throw new AppError('actual_price must be greater than 0', 400);
  if (isNaN(offer)  || offer  <= 0) throw new AppError('offer_price must be greater than 0', 400);
  if (offer > actual) throw new AppError('offer_price cannot exceed actual_price', 400);
};
```

## Backend — Discount Calculation in Model

```js
// Compute discount_percentage in SQL to avoid floating-point issues
const findAll = async (...) => {
  pool.query(`
    SELECT id, name, actual_price, offer_price,
           ROUND(((actual_price - offer_price) / actual_price) * 100) AS discount_percentage
    FROM products WHERE ...
  `);
};
```

## Frontend — PriceDisplay Component

```jsx
/**
 * PriceDisplay
 * @param {number} actualPrice  - Original MRP
 * @param {number} offerPrice   - Current selling price
 */
function PriceDisplay({ actualPrice, offerPrice }) {
  const discount = Math.round(((actualPrice - offerPrice) / actualPrice) * 100);

  return (
    <div className="price-display">
      <span className="price-display__offer">₹{offerPrice.toLocaleString('en-IN')}</span>
      {discount > 0 && (
        <>
          <span className="price-display__actual">₹{actualPrice.toLocaleString('en-IN')}</span>
          <span className="price-display__discount">{discount}% off</span>
        </>
      )}
    </div>
  );
}

export default PriceDisplay;
```

## CSS Pattern

```css
.price-display { display: flex; align-items: center; gap: 0.5rem; }
.price-display__offer  { font-size: 1.25rem; font-weight: 700; color: #1a1a1a; }
.price-display__actual { font-size: 0.875rem; color: #888; text-decoration: line-through; }
.price-display__discount { font-size: 0.875rem; font-weight: 600; color: #2d6a4f; }
```

## After Implementing
Confirm: DB columns exist with constraint, service validation added, discount calculated in SQL, PriceDisplay component created.

## Examples
- Implement the pricing system with actual and offer price
- Add discount percentage display to ProductCard
- Validate that offer_price cannot exceed actual_price
