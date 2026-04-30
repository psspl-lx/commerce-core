# Debug API Issue

Use this command when you need help debugging a backend API issue in CommerceCore.

## Problem Description
What is the problem? (Describe clearly)

## Endpoint Affected
- Method + Path: (e.g., POST /api/v1/cart/add)
- Auth Required: Yes / No
- Request body / query params being sent:

## Error Symptoms

### HTTP Status Code Received
(e.g., 500, 401, 404, 400)

### Error Response Body
```json
{
  "status": "error",
  "message": "..."
}
```

### Server Console Output
(Paste relevant error logs here)

## Debugging Steps Claude Should Take
1. Check the route → controller → service → model chain for this endpoint
2. Verify middleware order (auth before controller, error handler last)
3. Check if AppError is being thrown correctly with a statusCode
4. Check if `next(error)` is being called (not `res.status(500)` directly)
5. Verify SQL queries use parameterized inputs (`$1`, `$2`)
6. Confirm model function returns `rows[0]` not `rows` for single-item queries
7. Check that `password_hash` is not being returned in the response
8. Verify JWT token is being attached via Axios interceptor on the frontend

## Common Causes

| Symptom | Likely Cause |
|---------|--------------|
| 401 on protected route | JWT missing, expired, or not attached by Axios interceptor |
| 500 with no message | AppError not thrown, or `next(error)` not called in controller |
| 404 on valid route | Route not registered in app.js or typo in path |
| Empty response data | Model returning `rows` instead of `rows[0]`, or wrong column name |
| CORS error in browser | CORS middleware not configured or wrong `origin` setting |
| DB connection error | .env not loaded (dotenv not first in server.js) or wrong credentials |
