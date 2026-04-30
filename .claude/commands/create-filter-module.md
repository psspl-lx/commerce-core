# Create Filter Module

Implement the product filter module for CommerceCore: category, price range, brand, and rating filters on GET /api/v1/products.

## Filter Specification
- Endpoint: `GET /api/v1/products?category=Men&minPrice=500&maxPrice=2000&brand=Nike&minRating=4`
- All filters are optional query parameters
- Filters combine with AND logic
- Compatible with search (`?search=shirt&category=Men`)
- Requires pagination (always include `page` and `limit`)

## Available Filter Parameters

| Parameter | Type | Example | Description |
|-----------|------|---------|-------------|
| `category` | string | `Men` | Exact match on category column |
| `minPrice` | number | `500` | offer_price >= minPrice |
| `maxPrice` | number | `2000` | offer_price <= maxPrice |
| `brand` | string | `Nike` | Exact match on brand column |
| `minRating` | number | `4` | rating >= minRating |
| `search` | string | `shirt` | ILIKE on name and brand |
| `page` | number | `1` | Pagination page |
| `limit` | number | `20` | Items per page |

## Backend Model Pattern — Dynamic WHERE Clause

```js
const findAll = async ({ limit, offset, search, category, minPrice, maxPrice, brand, minRating }) => {
  const params     = [];
  const conditions = ['is_active = TRUE'];

  if (search) {
    params.push(`%${search}%`);
    conditions.push(`(name ILIKE $${params.length} OR brand ILIKE $${params.length})`);
  }
  if (category) {
    params.push(category);
    conditions.push(`category = $${params.length}`);
  }
  if (brand) {
    params.push(brand);
    conditions.push(`brand = $${params.length}`);
  }
  if (minPrice) {
    params.push(parseFloat(minPrice));
    conditions.push(`offer_price >= $${params.length}`);
  }
  if (maxPrice) {
    params.push(parseFloat(maxPrice));
    conditions.push(`offer_price <= $${params.length}`);
  }
  if (minRating) {
    params.push(parseFloat(minRating));
    conditions.push(`rating >= $${params.length}`);
  }

  const whereClause = `WHERE ${conditions.join(' AND ')}`;

  const [countResult, dataResult] = await Promise.all([
    pool.query(`SELECT COUNT(*) FROM products ${whereClause}`, params),
    pool.query(
      `SELECT id, name, brand, category, actual_price, offer_price, rating, rating_count, image_url
       FROM products ${whereClause}
       ORDER BY created_at DESC
       LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, limit, offset]
    )
  ]);

  return { rows: dataResult.rows, total: parseInt(countResult.rows[0].count, 10) };
};
```

## Frontend Filter State Pattern

```jsx
const [filters, setFilters] = useState({
  category: '', brand: '', minPrice: '', maxPrice: '', minRating: '', page: 1, limit: 20
});

// Apply filter
const applyFilter = (key, value) => setFilters(prev => ({ ...prev, [key]: value, page: 1 }));

// Fetch on any filter change
useEffect(() => {
  getProducts(filters).then(res => {
    setProducts(res.data.data.items);
    setPagination(res.data.data.pagination);
  });
}, [filters]);
```

## Required Indexes

```sql
CREATE INDEX IF NOT EXISTS idx_products_category   ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_brand      ON products(brand);
CREATE INDEX IF NOT EXISTS idx_products_offer_price ON products(offer_price);
CREATE INDEX IF NOT EXISTS idx_products_rating     ON products(rating);
```

## After Implementing
Confirm: productModel.js updated with dynamic filter support, all indexes created, frontend filter sidebar integrated.

## Examples
- Implement product filters for category, price range, brand, and rating
- Add a price range slider to the filter sidebar
- Fix filters not resetting pagination to page 1
