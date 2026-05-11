import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import AccountLayout from '../components/AccountLayout';
import { ROUTES } from '../utils/constants';

// Pages
import Home from '../pages/Home';
import Login from '../pages/Login';
import ProductList from '../pages/ProductList';
import ProductDetails from '../pages/ProductDetails';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import Profile from '../pages/Profile';
import AddressBook from '../pages/AddressBook';
import MyOrders from '../pages/MyOrders';
import OrderDetail from '../pages/OrderDetail';
import Wishlist from '../pages/Wishlist';
import Sale from '../pages/Sale';
import CategoryLanding from '../pages/CategoryLanding';
import Brands from '../pages/Brands';
import NotFound from '../pages/NotFound';
import TermsAndConditions from '../pages/TermsAndConditions';
import PrivacyPolicy from '../pages/PrivacyPolicy';

function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<Home />} />

      {/* Public Routes */}
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.REGISTER} element={<Navigate to={ROUTES.LOGIN} replace />} />
      <Route path={ROUTES.PRODUCTS} element={<ProductList />} />
      <Route path="/products/:slug" element={<ProductDetails />} />
      <Route path="/sale" element={<Sale />} />
      <Route path="/shop/:categorySlug" element={<CategoryLanding />} />
      <Route path="/brands" element={<Brands />} />

      {/* Static / Legal Pages */}
      <Route path={ROUTES.TERMS} element={<TermsAndConditions />} />
      <Route path={ROUTES.PRIVACY} element={<PrivacyPolicy />} />

      {/* Protected: Cart + Checkout */}
      <Route path={ROUTES.CART} element={<ProtectedRoute><Cart /></ProtectedRoute>} />
      <Route path={ROUTES.CHECKOUT} element={<ProtectedRoute><Checkout /></ProtectedRoute>} />

      {/* Protected: Account section (nested under AccountLayout) */}
      <Route
        path="/account"
        element={<ProtectedRoute><AccountLayout /></ProtectedRoute>}
      >
        <Route index element={<Navigate to="/account/profile" replace />} />
        <Route path="profile"   element={<Profile />} />
        <Route path="addresses" element={<AddressBook />} />
        <Route path="orders"    element={<MyOrders />} />
        <Route path="orders/:orderId" element={<OrderDetail />} />
        <Route path="wishlist"  element={<Wishlist />} />
      </Route>

      {/* 404 Catch-all */}
      <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
