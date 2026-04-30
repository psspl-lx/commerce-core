# Create Search Module

Implement product search for CommerceCore using PostgreSQL ILIKE on product name and brand fields.

## Search Specification
- Endpoint: `GET /api/v1/products?search=keyword`
- Uses `ILIKE '%keyword%'` on `name` and `brand` columns
- Case-insensitive, partial match
- Combined with pagination and filters (search is one query parameter)
- Index: `CREATE INDEX ON products USING gin(to_tsvector('english', name || ' ' || brand))` for performance

## SQL Pattern

```sql
-- Simple ILIKE (sufficient for MVP)
SELECT id, name, brand, offer_price, image_url, rating
FROM products
WHERE (name ILIKE $1 OR brand ILIKE $1)
  AND is_active = TRUE
ORDER BY created_at DESC
LIMIT $2 OFFSET $3;

-- Count for pagination
SELECT COUNT(*) FROM products
WHERE (name ILIKE $1 OR brand ILIKE $1)
  AND is_active = TRUE;
```

## Backend Model Pattern — in `src/models/productModel.js`

```js
const findAll = async ({ limit, offset, search, category, minPrice, maxPrice }) => {
  const params = [];
  const conditions = ['is_active = TRUE'];

  if (search) {
    params.push(`%${search}%`);
    conditions.push(`(name ILIKE $${params.length} OR brand ILIKE $${params.length})`);
  }

  if (category) {
    params.push(category);
    conditions.push(`category = $${params.length}`);
  }

  const whereClause = `WHERE ${conditions.join(' AND ')}`;

  const [countResult, dataResult] = await Promise.all([
    pool.query(`SELECT COUNT(*) FROM products ${whereClause}`, params),
    pool.query(
      `SELECT id, name, brand, category, actual_price, offer_price, rating, image_url
       FROM products ${whereClause}
       ORDER BY created_at DESC
       LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, limit, offset]
    )
  ]);

  return {
    rows: dataResult.rows,
    total: parseInt(countResult.rows[0].count, 10)
  };
};
```

## Frontend Integration

```jsx
const [search, setSearch] = useState('');
const [page, setPage]     = useState(1);

// Fetch products when search or page changes
useEffect(() => {
  getProducts({ search, page, limit: 20 })
    .then(res => {
      setProducts(res.data.data.items);
      setPagination(res.data.data.pagination);
    });
}, [search, page]);

// Search bar input handler
<input
  type="search"
  value={search}
  onChange={(e) => { setSearch(e.target.value); setPage(1); }}
  placeholder="Search products..."
/>
```

## After Implementing
Confirm: productModel.js updated with search support, frontend search input integrated, pagination resets to page 1 on new search.

## Examples
- Implement product search by name and brand
- Add search to the product listing page
- Optimize search with a PostgreSQL full-text index
