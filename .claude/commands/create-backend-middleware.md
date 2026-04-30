# Create Backend Middleware

Create a production-ready Express middleware for the CommerceCore Backend.

## Target Path
`/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone-Backend/src/middleware/`

## Existing Middleware (review before adding new ones)
- `authMiddleware.js` — JWT verification → sets `req.user = { id, email, role }`
- `errorMiddleware.js` — Global error handler (registered last in app.js)
- `notFoundMiddleware.js` — 404 catch-all (registered before errorMiddleware)

## Strict Rules
1. Middleware signature: `(req, res, next)` — always call `next()` or `next(error)`.
2. Error middleware signature: `(err, req, res, next)` — 4 params required by Express.
3. NEVER throw in middleware — use `next(new AppError(...))`.
4. Auth middleware MUST verify JWT and attach `req.user` before calling next.
5. Register order in app.js: `helmet → cors → morgan → express.json → routes → notFound → error`.

## Auth Middleware Template

```js
const jwt    = require('jsonwebtoken');
const AppError = require('../utils/AppError');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new AppError('No token provided', 401));
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, email, role }
    next();
  } catch (err) {
    next(new AppError('Invalid or expired token', 401));
  }
};

module.exports = authMiddleware;
```

## Error Middleware Template

```js
const errorMiddleware = (err, req, res, next) => {
  const statusCode  = err.statusCode || 500;
  const isProduction = process.env.NODE_ENV === 'production';

  if (statusCode >= 500) console.error(`[ERROR] ${req.method} ${req.url}:`, err.message);

  res.status(statusCode).json({
    status: 'error',
    message: statusCode >= 500 && isProduction ? 'Internal server error' : err.message
  });
};

module.exports = errorMiddleware;
```

## After Creating
Confirm file path and how to register the middleware in app.js.

## Examples
- Create authMiddleware that verifies JWT and attaches req.user
- Create rateLimitMiddleware using express-rate-limit
- Create requestLogger middleware for development debugging
