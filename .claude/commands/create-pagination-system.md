# Create Pagination System

Implement the standardized pagination system for CommerceCore: backend utility functions and frontend Pagination component.

## Pagination Specification
- Default: `page=1`, `limit=20`
- Maximum limit: `100`
- Query params: `?page=2&limit=10`
- Response includes: `{ page, limit, total, totalPages }`

## Backend Utility — `src/utils/paginationUtils.js`

```js
/**
 * Parse and validate pagination query parameters.
 * @param {Object} query - req.query
 * @returns {{ page, limit, offset }}
 */
const parsePagination = (query) => {
  const page   = Math.max(1, parseInt(query.page, 10) || 1);
  const limit  = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 20));
  const offset = (page - 1) * limit;
  return { page, limit, offset };
};

/**
 * Build pagination metadata for API response.
 * @param {number} page
 * @param {number} limit
 * @param {number} total - Total count from DB COUNT(*)
 * @returns {{ page, limit, total, totalPages }}
 */
const buildPaginationMeta = (page, limit, total) => ({
  page, limit, total, totalPages: Math.ceil(total / limit)
});

module.exports = { parsePagination, buildPaginationMeta };
```

## Usage in Service

```js
const { parsePagination, buildPaginationMeta } = require('../utils/paginationUtils');

const getAll = async (query) => {
  const { page, limit, offset } = parsePagination(query);
  const { rows, total } = await model.findAll({ limit, offset });
  return { items: rows, pagination: buildPaginationMeta(page, limit, total) };
};
```

## Response Format (mandatory for all list endpoints)

```json
{
  "status": "success",
  "message": "Products fetched",
  "data": {
    "items": [...],
    "pagination": { "page": 1, "limit": 20, "total": 150, "totalPages": 8 }
  }
}
```

## Frontend Component — `src/components/Pagination.jsx`

```jsx
function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.totalPages <= 1) return null;

  const { page, totalPages, total } = pagination;

  return (
    <nav className="pagination" aria-label="Page navigation">
      <button onClick={() => onPageChange(page - 1)} disabled={page === 1}>‹ Prev</button>

      {Array.from({ length: totalPages }, (_, i) => i + 1)
        .filter(p => Math.abs(p - page) <= 2)
        .map(p => (
          <button
            key={p}
            className={p === page ? 'active' : ''}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        ))}

      <button onClick={() => onPageChange(page + 1)} disabled={page === totalPages}>Next ›</button>
      <span>{page} of {totalPages} ({total} items)</span>
    </nav>
  );
}

export default Pagination;
```

## After Implementing
Confirm: paginationUtils.js created, all list endpoints use it, Pagination component created and integrated in ProductList.

## Examples
- Implement pagination for the products listing
- Add pagination to the order history page
- Create the reusable Pagination component
