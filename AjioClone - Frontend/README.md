# CommerceCore - Frontend

This project is a React-based frontend foundation for an e-commerce web portal (CommerceCore). It has been structured with production-grade architecture focusing on scalability, clean code, and maintainability.

## 🚀 Project Overview

The primary goal of this repository is to serve as the frontend foundation. It includes:
- **Clean Architecture:** Modular folder structure (components, pages, context, hooks, services, utils).
- **Routing:** Configured with `react-router-dom`, including public and protected routes.
- **State Management:** Uses React Context API (`AuthContext`, `CartContext`) with reducer patterns for predictable state updates.
- **API Readiness:** Pre-configured Axios instance with interceptors for authentication tokens and global error handling.
- **Modern Tooling:** Scaffolded using Vite for lightning-fast HMR and optimized builds.

*Note: This is the UI foundation only. Business logic and actual backend integrations are stubbed out with placeholders.*

## 🛠 Technology Stack

- **Framework:** React 19 (Functional Components & Hooks)
- **Routing:** React Router v7
- **HTTP Client:** Axios
- **State Management:** React Context API
- **Styling:** Vanilla CSS (Global variables, utility classes, and component-specific stylesheets)
- **Build Tool:** Vite

## 📁 Folder Structure

```
src/
├── components/       # Reusable UI components (Navbar, Loader, ProtectedRoute)
├── context/          # Global state management (AuthContext, CartContext)
├── hooks/            # Custom React hooks (useAuth)
├── pages/            # Route-level components (Login, Register, ProductList, etc.)
├── routes/           # Application routing configuration (AppRoutes)
├── services/         # API integration services (Axios configuration)
├── styles/           # Global stylesheets and design tokens (global.css)
├── utils/            # Utility functions and constants (constants.js, validators.js)
├── App.jsx           # Root application component
└── main.jsx          # Application entry point
```

## ⚙️ Installation Steps

1. **Navigate to the frontend directory (`commerce-core-web`):**
   ```bash
   cd "AjioClone - Frontend"
   ```

2. **Install dependencies:**
   Ensure you have Node.js 18+ installed, then run:
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Copy the example environment file and configure it:
   ```bash
   cp .env.example .env
   ```
   *(Ensure `VITE_API_URL` is set to your backend API URL, e.g., `http://localhost:5000`).*

## 🏃‍♂️ Run Instructions

**Start the Development Server:**
```bash
npm run dev
```
The application will be accessible at `http://localhost:5173/` by default.

**Build for Production:**
```bash
npm run build
```
This will generate optimized static files in the `dist` folder.

**Preview Production Build:**
```bash
npm run preview
```
