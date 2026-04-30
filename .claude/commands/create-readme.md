# Create README

Create or update README.md files for the CommerceCore project.

## Files to Create
- Root: `/Users/psspl/Documents/Psspl/FullStack/AjioClone/README.md`
- Frontend: `/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone - Frontend/README.md`
- Backend: `/Users/psspl/Documents/Psspl/FullStack/AjioClone/AjioClone-Backend/README.md`

## Root README Template

```markdown
# CommerceCore

A full-stack e-commerce platform built with React, Node.js, and PostgreSQL.

## Tech Stack
| Layer    | Technology                              |
|----------|-----------------------------------------|
| Frontend | React 19, Vite, React Router v7, Axios  |
| Backend  | Node.js, Express 5, JWT, bcrypt         |
| Database | PostgreSQL                              |

## Quick Start

### 1. Backend
cd AjioClone-Backend
cp .env.example .env    # then edit with your DB credentials
npm install
npm run dev

### 2. Frontend
cd "AjioClone - Frontend"
cp .env.example .env    # VITE_API_URL=http://localhost:5000
npm install
npm run dev

## API Endpoints

| Method | Endpoint                    | Auth | Description        |
|--------|-----------------------------|------|--------------------|
| POST   | /api/v1/auth/register       | No   | Register user      |
| POST   | /api/v1/auth/login          | No   | Login user         |
| GET    | /api/v1/products            | No   | List products      |
| GET    | /api/v1/products/:id        | No   | Product detail     |
| GET    | /api/v1/categories          | No   | List categories    |
| GET    | /api/v1/banners             | No   | Active banners     |
| POST   | /api/v1/cart/add            | Yes  | Add to cart        |
| GET    | /api/v1/cart                | Yes  | View cart          |
| DELETE | /api/v1/cart/:id            | Yes  | Remove cart item   |
| POST   | /api/v1/orders              | Yes  | Checkout           |
| GET    | /api/v1/orders              | Yes  | Order history      |
| GET    | /api/health                 | No   | Health check       |
```

## README Sections to Include

**Backend README:**
- Project description
- Prerequisites (Node.js 18+, PostgreSQL 14+)
- Installation (cp .env.example .env → npm install → npm run dev)
- All environment variables with descriptions
- API endpoint reference
- Error response format

**Frontend README:**
- Project description
- Prerequisites (Node.js 18+)
- Installation (cp .env.example .env → npm install → npm run dev)
- Environment variables (`VITE_API_URL`)
- Folder structure
- Available pages/routes

## Documentation Rules
- All commands in triple-backtick code blocks with language identifier
- NEVER commit `.env` — always copy from `.env.example`
- Link to CLAUDE.md for development standards

## After Creating
Confirm which README files were created/updated and summarize key sections included.

## Examples
- Create the README for the backend project
- Update the root README with the complete API endpoint table
- Generate all three README files
