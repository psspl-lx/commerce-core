# Create Error Handler

Implement the centralized error handling system for CommerceCore: AppError class, errorMiddleware, notFoundMiddleware, and responseHandler utility.

## Files to Create/Update
- `src/utils/AppError.js`
- `src/utils/responseHandler.js`
- `src/middleware/errorMiddleware.js`
- `src/middleware/notFoundMiddleware.js`

## AppError — `src/utils/AppError.js`

```js
/**
 * AppError — Custom operational error with HTTP status code.
 * Usage: throw new AppError('message', 400)
 */
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode    = statusCode;
    this.isOperational = true;
    this.name          = 'AppError';
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
```

## responseHandler — `src/utils/responseHandler.js`

```js
/**
 * Builds standardized API responses.
 * All controllers MUST use these — never construct raw JSON manually.
 */
const responseHandler = {
  success: (message, data, pagination = null) => {
    const response = { status: 'success', message, data };
    if (pagination) response.pagination = pagination;
    return response;
  },
  error: (message, errors = []) => {
    const response = { status: 'error', message };
    if (errors.length > 0) response.errors = errors;
    return response;
  }
};

module.exports = responseHandler;
```

## errorMiddleware — `src/middleware/errorMiddleware.js`

```js
const errorMiddleware = (err, req, res, next) => {
  const statusCode   = err.statusCode || 500;
  const isProduction = process.env.NODE_ENV === 'production';

  if (statusCode >= 500) {
    console.error(`[ERROR] ${req.method} ${req.url} →`, err.message);
  }

  res.status(statusCode).json({
    status: 'error',
    message: statusCode >= 500 && isProduction
      ? 'Internal server error'
      : err.message || 'Something went wrong'
  });
};

module.exports = errorMiddleware;
```

## notFoundMiddleware — `src/middleware/notFoundMiddleware.js`

```js
const notFoundMiddleware = (req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Route ${req.method} ${req.url} not found`
  });
};

module.exports = notFoundMiddleware;
```

## Correct Middleware Order in app.js

```js
// Security & parsing middleware first
app.use(helmet());
app.use(cors());
app.use(morgan(...));
app.use(express.json());

// Health check before routes
app.get('/api/health', (req, res) => res.json({ status: 'success' }));

// API Routes
app.use('/api/v1/auth',       authRoutes);
app.use('/api/v1/products',   productRoutes);
app.use('/api/v1/cart',       cartRoutes);
app.use('/api/v1/orders',     orderRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/banners',    bannerRoutes);

// MUST be last — in this exact order:
app.use(notFoundMiddleware);
app.use(errorMiddleware);
```

## After Implementing
Confirm: all 4 files created, middleware order correct in app.js, all controllers use `next(error)` pattern.

## Examples
- Implement the centralized error handling system
- Fix error responses not returning a consistent format
- Add the responseHandler utility to the project
