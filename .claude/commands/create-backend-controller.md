# Create Backend Controller

Create a production-ready Express controller for the CommerceCore Backend. Controllers are the HTTP layer ONLY — parse request, call service, send response. No business logic. No SQL.

## Target Path
`/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone-Backend/src/controllers/`

## Strict Rules
1. HTTP layer ONLY — parse req, call service, send response.
2. ZERO business logic in controllers.
3. ZERO SQL in controllers.
4. Every function MUST use `async/await` with `try/catch`.
5. On error: call `next(error)` — never `res.status(500).json()` directly.
6. On success: use `responseHandler.success()`.
7. Data sources: `req.body`, `req.params`, `req.query`, `req.user` only.
8. Max ~20 lines per function.
9. Named exports.
10. NEVER return `password_hash`.

## Template

```js
const moduleService   = require('../services/moduleService');
const responseHandler = require('../utils/responseHandler');

const getAll = async (req, res, next) => {
  try {
    const result = await moduleService.getAll(req.query);
    res.status(200).json(responseHandler.success('Fetched successfully', result));
  } catch (error) { next(error); }
};

const getById = async (req, res, next) => {
  try {
    const result = await moduleService.getById(req.params.id);
    res.status(200).json(responseHandler.success('Fetched successfully', result));
  } catch (error) { next(error); }
};

const create = async (req, res, next) => {
  try {
    const result = await moduleService.create(req.body, req.user);
    res.status(201).json(responseHandler.success('Created successfully', result));
  } catch (error) { next(error); }
};

const remove = async (req, res, next) => {
  try {
    await moduleService.remove(req.params.id, req.user);
    res.status(200).json(responseHandler.success('Deleted successfully', null));
  } catch (error) { next(error); }
};

module.exports = { getAll, getById, create, remove };
```

## After Creating
Confirm file path and list all exported functions with the HTTP method each handles.

## Examples
- Create categoryController with getAll and getById
- Create cartController with getCart, addToCart, removeFromCart
- Create orderController with createOrder and getUserOrders
