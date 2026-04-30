# CommerceCore Backend

## Project Overview
This is the Node.js/Express backend for CommerceCore — a full-stack e-commerce platform. It is designed with clean architecture, security best practices, and a modular file structure to support a scalable e-commerce platform.

## Technology Stack
- **Runtime:** Node.js 18+
- **Framework:** Express.js 5
- **Database:** PostgreSQL (using `pg`)
- **Security:** Helmet, CORS, bcrypt, jsonwebtoken
- **Logging:** Morgan

## Folder Structure
```
src/
├── config/        # Configuration and DB setup (db.js)
├── controllers/   # HTTP layer — parse request, call service, send response
├── middleware/    # Custom Express middlewares (auth, error, notFound)
├── models/        # Database query functions (data access layer)
├── routes/        # API routing definitions (/api/v1/*)
├── services/      # Business logic layer
├── utils/         # Helper utilities (logger, responseHandler, AppError)
├── app.js         # Express app configuration
└── server.js      # Server entry point
```

## Installation Steps
1. Navigate to the backend directory (`commerce-core-api`):
   ```bash
   cd AjioClone-Backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Environment Setup
1. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Update the `.env` variables with your local PostgreSQL credentials and JWT secret.

## Run Instructions
- **Development Mode:** `npm run dev` (uses nodemon for hot-reload)
- **Production Mode:** `npm start` (runs node directly)

## Health Check
```bash
curl http://localhost:5000/api/health
```
Expected: `{ "status": "success", "message": "Server running" }`
