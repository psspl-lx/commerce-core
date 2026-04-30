# Create Health Check

Implement or verify the health check endpoint for the CommerceCore backend with DB connectivity verification.

## Specification
- Endpoint: `GET /api/health` (no auth, no `/v1` prefix)
- Returns `200` when server is running AND DB is connected
- Returns `503` when DB connection fails
- Used by deployment platforms, load balancers, and monitoring tools

## Implementation in src/app.js

```js
const pool = require('./config/db');

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({
      status: 'success',
      message: 'Server running',
      data: {
        server:      'ok',
        database:    'ok',
        environment: process.env.NODE_ENV || 'development',
        timestamp:   new Date().toISOString(),
        uptime:      `${Math.floor(process.uptime())}s`
      }
    });
  } catch (dbError) {
    res.status(503).json({
      status: 'error',
      message: 'Service unavailable',
      data: { server: 'ok', database: 'error', timestamp: new Date().toISOString() }
    });
  }
});
```

## Expected Responses

**Healthy (200):**
```json
{ "status": "success", "message": "Server running",
  "data": { "server": "ok", "database": "ok", "environment": "production",
            "timestamp": "2026-04-30T10:00:00Z", "uptime": "3600s" } }
```

**DB Down (503):**
```json
{ "status": "error", "message": "Service unavailable",
  "data": { "server": "ok", "database": "error", "timestamp": "2026-04-30T10:00:00Z" } }
```

## Testing

```bash
curl http://localhost:5000/api/health
```

## Deployment Checklist
1. Deploy backend
2. Wait for server start log
3. Call `GET /api/health`
4. HTTP 200 → deployment successful
5. HTTP 503 → check DB connectivity and env vars
6. Connection refused → server failed to start (check logs)

## After Implementing
Confirm: `/api/health` endpoint exists, tests DB with `SELECT 1`, returns correct status codes, requires NO authentication.

## Examples
- Implement the health check endpoint
- Upgrade health check to include DB connectivity test
- What should the health check return when DB is down?
