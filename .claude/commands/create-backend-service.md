# Create Backend Service

Create a production-ready service layer file for the CommerceCore Backend. Services contain ALL business logic. They are framework-agnostic — no req/res/next.

## Target Path
`/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone-Backend/src/services/`

## Strict Rules
1. ALL business logic here — none in controllers or routes.
2. Call model functions for DB access — no direct SQL in services.
3. NEVER import `req`, `res`, or `next`.
4. ALWAYS validate inputs at the start of each function.
5. Throw `AppError` with descriptive message and HTTP status on failure.
6. Use `async/await` — never `.then/.catch` chains.
7. NEVER return `password_hash`.
8. Use transactions (`pool.connect()`) for multi-step DB operations.
9. Named exports.
10. JSDoc comment on every function.

## Template

```js
const moduleModel = require('../models/moduleModel');
const AppError    = require('../utils/AppError');

/**
 * Get all items with pagination and optional filters.
 * @param {Object} options - { page, limit, search, ...filters }
 */
const getAll = async ({ page = 1, limit = 20, search, ...filters } = {}) => {
  const parsedPage  = Math.max(1, parseInt(page, 10));
  const parsedLimit = Math.min(100, Math.max(1, parseInt(limit, 10)));
  const offset = (parsedPage - 1) * parsedLimit;

  const { rows, total } = await moduleModel.findAll({ limit: parsedLimit, offset, search, ...filters });

  return {
    items: rows,
    pagination: { page: parsedPage, limit: parsedLimit, total, totalPages: Math.ceil(total / parsedLimit) }
  };
};

/**
 * Get single item by ID.
 * @throws {AppError} 404 if not found
 */
const getById = async (id) => {
  const parsedId = parseInt(id, 10);
  if (!parsedId || parsedId < 1) throw new AppError('Invalid ID', 400);
  const item = await moduleModel.findById(parsedId);
  if (!item) throw new AppError('Item not found', 404);
  return item;
};

/**
 * Create a new item.
 * @throws {AppError} 400 on validation failure
 */
const create = async (data, user) => {
  const { requiredField } = data;
  if (!requiredField) throw new AppError('requiredField is required', 400);
  return moduleModel.create({ requiredField, userId: user.id });
};

/**
 * Delete item by ID with ownership check.
 * @throws {AppError} 403 if not owner
 */
const remove = async (id, user) => {
  const parsedId = parseInt(id, 10);
  if (!parsedId) throw new AppError('Invalid ID', 400);
  const item = await moduleModel.findById(parsedId);
  if (!item) throw new AppError('Item not found', 404);
  if (item.user_id !== user.id) throw new AppError('Forbidden', 403);
  await moduleModel.deleteById(parsedId);
};

module.exports = { getAll, getById, create, remove };
```

## After Creating
Confirm file path and list all exported service functions with their parameters and purpose.

## Examples
- Create categoryService with getAll and getById
- Create cartService with getCartByUser, addToCart, removeFromCart
- Create orderService with createOrder (with transaction) and getUserOrders
