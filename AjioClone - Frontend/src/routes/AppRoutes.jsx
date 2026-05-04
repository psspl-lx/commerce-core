import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import { ROUTES } from '../utils/constants';

// Pages
import Login from '../pages/Login';
import ProductList from '../pages/ProductList';
import ProductDetails from '../pages/ProductDetails';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import NotFound from '../pages/NotFound';
import TermsAndConditions from '../pages/TermsAndConditions';
import PrivacyPolicy from '../pages/PrivacyPolicy';

/**
 * AppRoutes
 *
 * Defines the routing configuration for the entire application.
 */
function AppRoutes() {
  return (
    <Routes>
      {/* Redirect root to products page */}
      <Route path={ROUTES.HOME} element={<Navigate to={ROUTES.PRODUCTS} replace />} />

      {/* Public Routes */}
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.REGISTER} element={<Navigate to={ROUTES.LOGIN} replace />} />
      <Route path={ROUTES.PRODUCTS} element={<ProductList />} />
      <Route path={ROUTES.PRODUCT_DETAILS} element={<ProductDetails />} />

      {/* Static / Legal Pages */}
      <Route path={ROUTES.TERMS} element={<TermsAndConditions />} />
      <Route path={ROUTES.PRIVACY} element={<PrivacyPolicy />} />

      {/* Protected Routes (require authentication) */}
      <Route
        path={ROUTES.CART}
        element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.CHECKOUT}
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      />

      {/* 404 Catch-all */}
      <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
