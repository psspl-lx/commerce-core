# Create Category Module

Implement the complete product category module for CommerceCore end-to-end.

## Category Specification
- DB Table: `categories (id, name, description, created_at)`
- Endpoints:
  - `GET /api/v1/categories` — list all categories (PUBLIC)
  - `GET /api/v1/categories/:id` — get single category (PUBLIC)

## DB Schema

```sql
CREATE TABLE IF NOT EXISTS categories (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_categories_name ON categories(name);
```

## Backend Model — `src/models/categoryModel.js`

```js
const pool = require('../config/db');

const findAll = async () => {
  const { rows } = await pool.query(
    'SELECT id, name, description, created_at FROM categories ORDER BY name ASC'
  );
  return rows;
};

const findById = async (id) => {
  const { rows } = await pool.query(
    'SELECT id, name, description, created_at FROM categories WHERE id = $1',
    [id]
  );
  return rows[0] || null;
};

module.exports = { findAll, findById };
```

## Backend Service — `src/services/categoryService.js`

```js
const categoryModel = require('../models/categoryModel');
const AppError = require('../utils/AppError');

const getAll = async () => categoryModel.findAll();

const getById = async (id) => {
  const parsedId = parseInt(id, 10);
  if (!parsedId || parsedId < 1) throw new AppError('Invalid category ID', 400);
  const category = await categoryModel.findById(parsedId);
  if (!category) throw new AppError('Category not found', 404);
  return category;
};

module.exports = { getAll, getById };
```

## Register Route in app.js

```js
const categoryRoutes = require('./routes/categoryRoutes');
app.use('/api/v1/categories', categoryRoutes);
```

## Frontend API Service — add to `src/services/api.js`

```js
// ─── Categories ───────────────────────────────────────────────────────────────
export const getCategories  = () => api.get('/api/v1/categories');
export const getCategoryById = (id) => api.get(`/api/v1/categories/${id}`);
```

## After Implementing
Confirm: SQL schema, all 4 backend files, route registered, frontend api.js updated.

## Examples
- Implement the complete category module
- Add categories to the product filter sidebar
- Seed the categories table with initial data
