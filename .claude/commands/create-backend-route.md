# Create Backend Route

Create a production-ready Express router file for the CommerceCore Backend. Routes only attach middleware and map HTTP methods to controller functions.

## Target Paths
- Route: `/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone-Backend/src/routes/`
- Register in: `/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone-Backend/src/app.js`

## Strict Rules
1. Routes ONLY attach middleware and call controller functions — no logic.
2. No business logic, SQL, or response building in route files.
3. Protected routes MUST use `authMiddleware` before the controller.
4. All endpoints are prefixed `/api/v1/` (set in app.js — do not repeat in router).
5. Follow REST conventions: GET (read), POST (create), PUT/PATCH (update), DELETE (remove).
6. Named exports: `module.exports = router`.

## Template

```js
const express        = require('express');
const router         = express.Router();
const { getAll, getById, create, remove } = require('../controllers/moduleController');
const authMiddleware = require('../middleware/authMiddleware');

// Public routes
router.get('/',    getAll);
router.get('/:id', getById);

// Protected routes
router.post('/',    authMiddleware, create);
router.delete('/:id', authMiddleware, remove);

module.exports = router;
```

## Register in app.js

```js
const moduleRoutes = require('./routes/moduleRoutes');
app.use('/api/v1/module', moduleRoutes);
```

## After Creating
Confirm: route file created, registered in app.js, list all routes with method + path + auth status.

## Examples
- Create categoryRoutes with GET / and GET /:id (both public)
- Create cartRoutes with GET /, POST /add, DELETE /:id (all protected)
- Create orderRoutes with POST / and GET / (both protected)
