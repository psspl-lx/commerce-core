# Create Database Table

Create a PostgreSQL table definition with all constraints, indexes, and the corresponding model file for CommerceCore.

## Database
`commercecore` (PostgreSQL)

## Model Path
`/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone-Backend/src/models/`

## Strict Schema Rules
1. EVERY table MUST have these compulsory fields:
   - `id UUID PRIMARY KEY DEFAULT gen_random_uuid()`
   - `status VARCHAR(50) DEFAULT 'active'`
   - `created_by UUID REFERENCES users(id)` (nullable if self-registration)
   - `created_at TIMESTAMPTZ DEFAULT NOW()`
   - `updated_at TIMESTAMPTZ DEFAULT NOW()`
2. Foreign keys MUST have `ON DELETE CASCADE` or `ON DELETE SET NULL` as appropriate
3. NOT NULL on all required columns
4. Use `NUMERIC(10,2)` for prices — never `FLOAT`
5. Use `VARCHAR(n)` with appropriate limits — never unbounded `TEXT` for short fields
6. Create indexes on: all foreign keys, columns used in WHERE/ORDER BY/search
7. NEVER use `SELECT *` in model query functions — always list explicit columns

## SQL Template

```sql
-- Create table
CREATE TABLE IF NOT EXISTS table_name (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name        VARCHAR(255) NOT NULL,
  description TEXT,
  price       NUMERIC(10,2) NOT NULL,
  status      VARCHAR(50) DEFAULT 'active',
  created_by  UUID REFERENCES users(id),
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_table_name_user_id  ON table_name(user_id);
CREATE INDEX IF NOT EXISTS idx_table_name_status ON table_name(status);
```

## Model File Template

```js
const pool = require('../config/db');

const findAll = async ({ limit, offset }) => {
  const [countResult, dataResult] = await Promise.all([
    pool.query('SELECT COUNT(*) FROM table_name'),
    pool.query('SELECT id, name, price, created_at FROM table_name ORDER BY created_at DESC LIMIT $1 OFFSET $2', [limit, offset])
  ]);
  return { rows: dataResult.rows, total: parseInt(countResult.rows[0].count, 10) };
};

const findById = async (id) => {
  const { rows } = await pool.query(
    'SELECT id, name, price, created_at FROM table_name WHERE id = $1',
    [id]
  );
  return rows[0] || null;
};

const create = async ({ name, price, userId }) => {
  const { rows } = await pool.query(
    'INSERT INTO table_name (name, price, user_id) VALUES ($1, $2, $3) RETURNING id, name, price, created_at',
    [name, price, userId]
  );
  return rows[0];
};

const deleteById = async (id) => {
  await pool.query('DELETE FROM table_name WHERE id = $1', [id]);
};

module.exports = { findAll, findById, create, deleteById };
```

## After Creating
Provide: SQL CREATE TABLE statement, CREATE INDEX statements, and model file with all query functions.

## Examples
- Create the products table with name, brand, category, actual_price, offer_price, rating, image_url
- Create the cart table with user_id FK, product_id FK, quantity
- Create the orders table with user_id FK, total_amount, and order_items child table
