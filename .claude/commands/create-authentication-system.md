# Create Authentication System

> **NOTE: This command describes a legacy email/password pattern.**
> The project uses **Mobile OTP auth** — see `src/services/authService.js` and `src/controllers/authController.js` for the live implementation.
> Use this command only if extending or replacing the auth system entirely. For OTP-related changes, work directly from the existing auth files.

Implement the complete JWT authentication system for CommerceCore end-to-end: backend register/login endpoints, authMiddleware, frontend AuthContext, Login/Register pages, and ProtectedRoute.

## Auth Specification
- Register: hash password with bcrypt (salt rounds ≥ 10), store in `users.password_hash`
- Login: verify bcrypt hash → generate JWT with `{ id, email, role }` payload
- JWT expiry: from `JWT_EXPIRES_IN` env var (default: `1d`)
- Frontend: store JWT in localStorage, attach via Axios interceptor
- Protected routes: use `ProtectedRoute.jsx` + `authMiddleware.js`

## Backend Files to Create/Update
- `src/models/userModel.js` — `findByEmail`, `create`, `findById`
- `src/services/authService.js` — `register`, `login` with full validation
- `src/controllers/authController.js` — `register`, `login`
- `src/routes/authRoutes.js` — `POST /register`, `POST /login`

## Backend Model — `src/models/userModel.js`

```js
const pool = require('../config/db');

const findByEmail = async (email) => {
  const { rows } = await pool.query(
    'SELECT id, name, email, password_hash, role FROM users WHERE email = $1',
    [email]
  );
  return rows[0] || null;
};

const create = async ({ name, email, passwordHash }) => {
  const { rows } = await pool.query(
    'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email, created_at',
    [name, email, passwordHash]
  );
  return rows[0];
};

const findById = async (id) => {
  const { rows } = await pool.query('SELECT id, name, email FROM users WHERE id = $1', [id]);
  return rows[0] || null;
};

module.exports = { findByEmail, create, findById };
```

## Backend Service — `src/services/authService.js`

```js
const bcrypt    = require('bcrypt');
const jwt       = require('jsonwebtoken');
const userModel = require('../models/userModel');
const AppError  = require('../utils/AppError');

const EMAIL_REGEX   = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SALT_ROUNDS   = 12;

const register = async ({ name, email, password }) => {
  if (!name || name.trim().length < 2)     throw new AppError('Name must be at least 2 characters', 400);
  if (!email || !EMAIL_REGEX.test(email))   throw new AppError('Invalid email format', 400);
  if (!password || password.length < 8)     throw new AppError('Password must be at least 8 characters', 400);

  const existing = await userModel.findByEmail(email.toLowerCase());
  if (existing) throw new AppError('Email already registered', 409);

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  return userModel.create({ name, email: email.toLowerCase(), passwordHash });
};

const login = async ({ email, password }) => {
  if (!email || !password) throw new AppError('Email and password are required', 400);

  const user = await userModel.findByEmail(email.toLowerCase());
  if (!user) throw new AppError('Invalid credentials', 401);

  const isMatch = await bcrypt.compare(password, user.password_hash);
  if (!isMatch) throw new AppError('Invalid credentials', 401);

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role || 'user' },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );
  return { token, user: { id: user.id, name: user.name, email: user.email } };
};

module.exports = { register, login };
```

## Security Checklist
- [ ] bcrypt salt rounds ≥ 10 (12 recommended)
- [ ] JWT_SECRET from environment variable only — never hardcoded
- [ ] `password_hash` NEVER returned in any response
- [ ] Email normalized to lowercase before lookup/storage
- [ ] Invalid credentials return generic 401 (not "user not found" vs "wrong password")
- [ ] Frontend stores token in localStorage under `commercecore_auth_token` key

## Frontend Integration
- `AuthContext.jsx`: `login()` stores token + user, `logout()` removes them
- `ProtectedRoute.jsx`: redirects to `/login` if `!isAuthenticated`
- `api.js` interceptor: attaches `Authorization: Bearer <token>` to all requests

## After Implementing
Confirm: all 4 backend files created, JWT + bcrypt correctly used, frontend AuthContext integrated.

## Examples
- Implement the complete authentication system
- Fix the register endpoint to handle duplicate email correctly
- Update login to return the proper user data structure
