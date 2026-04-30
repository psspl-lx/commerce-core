# Code Review Checklist

Use this command to perform a structured code review on CommerceCore changes before merging.

## Files to Review
(List the files changed in this PR / task)

---

## Backend Checklist

### Architecture
- [ ] Route file contains ONLY middleware attachment and controller calls (no logic)
- [ ] Controller file contains ONLY req parsing, service calls, and res.json() (max 20 lines/fn)
- [ ] Service file contains ALL business logic (no direct SQL, no req/res/next)
- [ ] Model file contains ONLY SQL query functions

### Security
- [ ] No `password_hash` returned in any response
- [ ] All protected routes have `authMiddleware` before the controller
- [ ] SQL uses parameterized queries only (`$1`, `$2`) — no string concatenation
- [ ] No secrets hardcoded — all from `process.env.*`
- [ ] JWT_SECRET not visible in any committed file

### Error Handling
- [ ] Every controller function has `try/catch` with `next(error)`
- [ ] Services throw `AppError` with a `statusCode` on validation / not-found failures
- [ ] `notFoundMiddleware` and `errorMiddleware` are last in app.js middleware chain

### Response Format
- [ ] All success responses use `responseHandler.success()`
- [ ] Pagination metadata included for all list endpoints: `{ page, limit, total, totalPages }`
- [ ] HTTP status codes are correct: 200 (OK), 201 (Created), 400, 401, 403, 404, 500

### Database
- [ ] `NUMERIC(10,2)` used for prices (not FLOAT)
- [ ] All tables have `id SERIAL PRIMARY KEY` and `created_at TIMESTAMPTZ DEFAULT NOW()`
- [ ] Foreign keys have `ON DELETE CASCADE` or `ON DELETE SET NULL`
- [ ] Indexes created on foreign key columns and commonly filtered columns

---

## Frontend Checklist

### Architecture
- [ ] No API calls outside `src/services/api.js`
- [ ] No `fetch()` or `axios` called directly in components
- [ ] No inline styles — companion `.css` file used
- [ ] Pages in `src/pages/`, reusable UI in `src/components/`

### State Management
- [ ] Loading state shown while data is being fetched
- [ ] Error state shown when fetch fails
- [ ] `document.title` set on page mount
- [ ] Protected pages wrapped with `<ProtectedRoute>` in AppRoutes.jsx

### Code Quality
- [ ] No `console.log` left in production code
- [ ] No hardcoded API URLs — uses `import.meta.env.VITE_API_URL`
- [ ] No hardcoded auth tokens — uses `commercecore_auth_token` localStorage key

---

## General Checklist
- [ ] `.env` not committed — only `.env.example`
- [ ] `node_modules/` in `.gitignore`
- [ ] No commented-out dead code left
- [ ] Commit message follows convention: `type(scope): description`
- [ ] No merge conflicts or leftover conflict markers

## Result
State whether this code: APPROVED / NEEDS CHANGES / and list specific issues found.
