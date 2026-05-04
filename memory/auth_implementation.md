---
name: Mobile OTP Auth Implementation
description: How the auth system actually works — mobile OTP, not email/password, with in-memory cache and dev bypass
type: project
---

Auth uses **Mobile OTP** (Ajio-style), NOT email/password. This diverges from the `create-authentication-system.md` command.

## Backend (authService.js)
- `otpCache` = in-memory `Map<mobileNumber, { otp, expiresAt }>` with 5-min TTL
- `requestOtp(mobileNumber)` → generates 4-digit OTP, stores in cache, returns `{ isNewUser, otp }`
- `verifyOtp(mobileNumber, otp, profile)` → validates OTP, creates/finds user, returns `{ user, token, isNewUser }`
- Dev bypass: OTP `'1234'` always passes regardless of cache
- JWT payload is `{ id }` only (not `{ id, email, role }` as CLAUDE.md §13 states)
- JWT expiry: `process.env.JWT_EXPIRES_IN` defaults to `'7d'` (CLAUDE.md says `'1d'` — code wins)

## Frontend (Login.jsx)
- Step 1: mobile → calls `POST /api/v1/auth/request-otp`
- Step 2 (new user only): setup screen (name, gender, email, terms checkbox)
- Step 3: OTP entry → calls `POST /api/v1/auth/verify-otp`
- Dev mode: OTP `'1234'` short-circuits BEFORE any API call — creates a `devUser` object and logs in locally

## Endpoints
- `POST /api/v1/auth/request-otp` — body: `{ mobile_number }`
- `POST /api/v1/auth/verify-otp` — body: `{ mobile_number, otp, name?, gender?, email? }`

**Why:** Matches Ajio's actual auth UX. No registration page — sign-in and sign-up are same flow.
**How to apply:** When extending auth, always work within the OTP pattern. Do not add email/password routes.
