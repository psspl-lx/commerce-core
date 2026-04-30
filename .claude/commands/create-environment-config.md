# Create Environment Config

Set up or audit environment variable configuration for both CommerceCore repositories.

## Rules
1. NEVER create or commit `.env` files with real values
2. ALWAYS create/update `.env.example` with placeholder values
3. ALWAYS ensure `.env` is in `.gitignore`
4. ALL secrets (JWT_SECRET, DB_PASSWORD) must come from environment variables
5. Frontend variables MUST be prefixed with `VITE_`
6. Backend: `require('dotenv').config()` must be the first line in `server.js`

## Backend .env.example
Path: `/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone-Backend/.env.example`

```
# Server
PORT=5000
NODE_ENV=development

# PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_postgres_username
DB_PASSWORD=your_postgres_password
DB_NAME=commerce_core_db

# Authentication
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters
JWT_EXPIRES_IN=1d

# Logging
LOG_LEVEL=debug
```

## Frontend .env.example
Path: `/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone - Frontend/.env.example`

```
# API Configuration
VITE_API_URL=http://localhost:5000
```

## Backend server.js — dotenv must be first

```js
require('dotenv').config(); // MUST be first line

const REQUIRED = ['PORT', 'DB_HOST', 'DB_USER', 'DB_PASSWORD', 'DB_NAME', 'JWT_SECRET'];
const missing  = REQUIRED.filter(k => !process.env[k]);
if (missing.length > 0) {
  console.error(`Missing required env vars: ${missing.join(', ')}`);
  process.exit(1);
}
```

## Frontend api.js — use VITE_ env variable

```js
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  ...
});
```

## Backend config/db.js

```js
const pool = new Pool({
  host:     process.env.DB_HOST,
  port:     parseInt(process.env.DB_PORT, 10) || 5432,
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  max: 10,
  idleTimeoutMillis:    30000,
  connectionTimeoutMillis: 2000
});
```

## After Setting Up
Confirm: backend .env.example complete, frontend .env.example complete, .gitignore excludes .env, server.js loads dotenv first.

## Examples
- Set up the environment configuration
- Verify .env.example files are complete
- Add a new environment variable to both projects
