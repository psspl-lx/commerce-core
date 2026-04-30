# Create Logging System

Implement the application logging system for the CommerceCore backend using a lightweight logger utility.

## Backend Path
`/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone-Backend/src/`

## Logger Utility — `src/utils/logger.js`

```js
const LOG_LEVELS     = { error: 0, warn: 1, info: 2, debug: 3 };
const CURRENT_LEVEL  = process.env.LOG_LEVEL || (process.env.NODE_ENV === 'production' ? 'info' : 'debug');
const CURRENT_VALUE  = LOG_LEVELS[CURRENT_LEVEL] ?? 3;

const fmt = (level, msg, meta = {}) => {
  const ts      = new Date().toISOString();
  const metaStr = Object.keys(meta).length > 0 ? ` | ${JSON.stringify(meta)}` : '';
  return `[${ts}] [${level.toUpperCase()}] ${msg}${metaStr}`;
};

const logger = {
  error: (msg, meta = {}) => { if (CURRENT_VALUE >= 0) console.error(fmt('error', msg, meta)); },
  warn:  (msg, meta = {}) => { if (CURRENT_VALUE >= 1) console.warn(fmt('warn',  msg, meta)); },
  info:  (msg, meta = {}) => { if (CURRENT_VALUE >= 2) console.info(fmt('info',  msg, meta)); },
  debug: (msg, meta = {}) => { if (CURRENT_VALUE >= 3) console.debug(fmt('debug', msg, meta)); }
};

module.exports = logger;
```

## Usage in server.js

```js
const logger = require('./utils/logger');

app.listen(PORT, () => {
  logger.info('Server started', { port: PORT, env: process.env.NODE_ENV });
});

process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled Promise Rejection', { reason: reason?.message });
  process.exit(1);
});

process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception', { message: err.message });
  process.exit(1);
});
```

## Usage in config/db.js

```js
const logger = require('../utils/logger');
pool.on('connect', () => logger.info('PostgreSQL pool connected'));
pool.on('error',   (err) => logger.error('PostgreSQL pool error', { message: err.message }));
```

## Usage in errorMiddleware.js

```js
const logger = require('../utils/logger');

const errorMiddleware = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  if (statusCode >= 500) {
    logger.error('Server error', { method: req.method, url: req.url, message: err.message });
  }
  // ... rest of handler
};
```

## Morgan Configuration (HTTP request logging) in app.js

```js
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
```

## NEVER Log These
- `req.body.password` or any password field
- JWT tokens from Authorization header
- Database connection credentials
- Credit card or payment information

## ENV Variable (add to .env.example)
```
LOG_LEVEL=debug   # error | warn | info | debug
```

## After Implementing
Confirm: logger.js created, server.js uses logger, config/db.js uses logger, errorMiddleware uses logger, morgan configured.

## Examples
- Implement the logging system
- Add startup logging to server.js
- Configure morgan for production
