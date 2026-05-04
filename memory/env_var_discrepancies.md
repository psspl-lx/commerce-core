---
name: Known Discrepancies Between CLAUDE.md and Actual Code
description: Inconsistencies between the governance document and the implemented code — trust the code, update CLAUDE.md
type: project
---

## 1. Frontend env var name
- **CLAUDE.md §22 says:** `VITE_API_URL=http://localhost:5000`
- **Actual code (constants.js):** `VITE_API_BASE_URL=http://localhost:5000/api`
- **Trust:** The code. Update CLAUDE.md §22 to use `VITE_API_BASE_URL`.

## 2. JWT payload
- **CLAUDE.md §13 says:** payload is `{ id, email, role }`
- **Actual code (authService.js):** payload is `{ id }` only
- **Trust:** The code. Middleware fetches fresh user from DB.

## 3. JWT default expiry
- **CLAUDE.md §13 says:** `JWT_EXPIRES_IN=1d`
- **Actual code (authService.js):** defaults to `'7d'` if env not set
- **Trust:** The code (7d is fine for MVP).

## 4. TIMESTAMP vs TIMESTAMPTZ
- **CLAUDE.md schema:** uses `TIMESTAMP`
- **create-database-table.md command:** uses `TIMESTAMPTZ`
- **Actual migrations:** use `TIMESTAMP`
- **Standard to use:** `TIMESTAMP` (consistent with migrations and CLAUDE.md)

## 5. create-authentication-system.md is OUTDATED
- Describes email/password `register` + `login` endpoints
- Project uses mobile OTP (`request-otp` + `verify-otp`)
- **Action needed:** Update this command to reflect OTP flow, or note it as legacy

## 6. Users table in CLAUDE.md missing columns
- **CLAUDE.md canonical schema (§6):** doesn't include `mobile_number` or `gender`
- **Actual DB (via migration 002):** has `mobile_number VARCHAR(20) UNIQUE` and `gender`
- **Action needed:** Update canonical users table in CLAUDE.md §6

**Why:** These were discovered during project takeover review on 2026-05-04.
**How to apply:** When writing code, follow the actual code patterns above. When updating CLAUDE.md, fix these gaps.
