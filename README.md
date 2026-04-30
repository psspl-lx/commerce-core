# CommerceCore

> **CommerceCore Platform** — A production-grade, full-stack e-commerce web portal.

## Project Identity

| Field               | Value                     |
|---------------------|---------------------------|
| Project Name        | CommerceCore              |
| Repository          | commerce-core             |
| System Name         | CommerceCore Platform     |
| Database            | commerce_core_db          |
| Backend Service     | commerce-core-api         |
| Frontend App        | commerce-core-web         |
| API Base URL        | /api/v1                   |
| Log Prefix          | CommerceCore              |

## Tech Stack

| Layer    | Service              | Technology                                     |
|----------|----------------------|------------------------------------------------|
| Frontend | `commerce-core-web`  | React 19, Vite, React Router v7, Axios, CSS    |
| Backend  | `commerce-core-api`  | Node.js, Express 5, JWT, bcrypt, Helmet, Morgan |
| Database | `commerce_core_db`   | PostgreSQL 14+                                 |

## Local Development Ports

| Service  | Port |
|----------|------|
| Frontend | 3000 (Vite default 5173 in dev, configure via vite.config.js) |
| Backend  | 5000 |
| Database | 5432 |

## Quick Start

### 1. Backend (`commerce-core-api`)
```bash
cd AjioClone-Backend
cp .env.example .env    # fill in your DB credentials
npm install
npm run dev             # http://localhost:5000
```

### 2. Frontend (`commerce-core-web`)
```bash
cd "AjioClone - Frontend"
cp .env.example .env    # VITE_API_URL=http://localhost:5000
npm install
npm run dev             # http://localhost:5173
```

## Branch Strategy

```
main                  → Production-ready releases only
develop               → Integration branch — all features merge here first
feature/<module>      → New features (e.g., feature/product-search)
bugfix/<issue>        → Bug fixes (e.g., bugfix/cart-quantity)
hotfix/<issue>        → Critical production fixes
release/<version>     → Release preparation (e.g., release/1.0.0)
```

## API Endpoints

| Method | Endpoint                | Auth | Description        |
|--------|-------------------------|------|--------------------|
| POST   | /api/v1/auth/register   | No   | Register user      |
| POST   | /api/v1/auth/login      | No   | Login → JWT        |
| GET    | /api/v1/products        | No   | List products      |
| GET    | /api/v1/products/:id    | No   | Product detail     |
| GET    | /api/v1/categories      | No   | List categories    |
| GET    | /api/v1/banners         | No   | Active banners     |
| POST   | /api/v1/cart/add        | Yes  | Add to cart        |
| GET    | /api/v1/cart            | Yes  | View cart          |
| DELETE | /api/v1/cart/:id        | Yes  | Remove cart item   |
| POST   | /api/v1/orders          | Yes  | Checkout           |
| GET    | /api/v1/orders          | Yes  | Order history      |
| GET    | /api/health             | No   | Health check       |

## Project Structure

```
CommerceCore/                          ← Project Root
├── AjioClone - Frontend/              ← commerce-core-web (React/Vite)
├── AjioClone-Backend/                 ← commerce-core-api (Node/Express)
├── docs/                              ← Project documentation
├── .claude/commands/                  ← Claude Code slash commands
├── CLAUDE.md                          ← Development governance (READ FIRST)
├── README.md                          ← This file
└── .env.example                       ← Root environment variable reference
```

## Documentation

- [CLAUDE.md](./CLAUDE.md) — Full development standards and governance
- [docs/](./docs/) — Architecture and API documentation

---

*CommerceCore Platform | commerce-core | Last Updated: 2026-04-30*
