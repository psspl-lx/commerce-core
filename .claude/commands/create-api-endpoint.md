# Create API Endpoint

Create a complete, production-ready API endpoint for the CommerceCore Backend across all 4 layers: **Route → Controller → Service → Model**.

## Backend Root
`/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone-Backend/src/`

## Strict Rules
1. **Route** — ONLY attach middleware and call controller. No logic.
2. **Controller** — ONLY parse req → call service → send response. Max 20 lines per function.
3. **Service** — ALL business logic, validation, data transformation.
4. **Model** — ONLY SQL query functions. Parameterized queries (`$1, $2`) only.
5. NEVER write SQL in controllers or services.
6. NEVER string-concatenate SQL.
7. Use `responseHandler.js` to build all responses.
8. Protected routes MUST use `authMiddleware`.
9. All routes prefixed with `/api/v1/`.
10. Controllers MUST use `try/catch` with `next(error)`.
11. Services MUST throw `AppError` with statusCode on failure.
12. NEVER return `password_hash` in any response.

## Layer Templates

**Route** — `src/routes/moduleRoutes.js`
```js
const express = require('express');
const router = express.Router();
const { controllerFn } = require('../controllers/moduleController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware, controllerFn); // protected
router.get('/public', controllerFn);           // public

module.exports = router;
```

**Controller** — `src/controllers/moduleController.js`
```js
const moduleService = require('../services/moduleService');
const responseHandler = require('../utils/responseHandler');

const controllerFn = async (req, res, next) => {
  try {
    const result = await moduleService.serviceMethod(req.params, req.body, req.user);
    res.status(200).json(responseHandler.success('Message', result));
  } catch (error) { next(error); }
};

module.exports = { controllerFn };
```

**Service** — `src/services/moduleService.js`
```js
const moduleModel = require('../models/moduleModel');
const AppError = require('../utils/AppError');

const serviceMethod = async (params, body, user) => {
  if (!body.requiredField) throw new AppError('requiredField is required', 400);
  const result = await moduleModel.queryFunction(params);
  if (!result) throw new AppError('Resource not found', 404);
  return result;
};

module.exports = { serviceMethod };
```

**Model** — `src/models/moduleModel.js`
```js
const pool = require('../config/db');

const queryFunction = async (param1) => {
  const { rows } = await pool.query(
    'SELECT id, name FROM table WHERE id = $1',
    [param1]
  );
  return rows[0];
};

module.exports = { queryFunction };
```

## After Creation
- Register route in `src/app.js`: `app.use('/api/v1/module', moduleRoutes);`
- Confirm all 4 files created/updated
- List the full endpoint: `METHOD /api/v1/path`

## Examples
- Create GET /api/v1/categories endpoint (public)
- Create DELETE /api/v1/cart/:id endpoint (protected)
- Create POST /api/v1/orders endpoint (protected, uses DB transaction)
