import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';
import './styles/global.css'; // Import global styles here

/**
 * Root Application Component
 *
 * Wraps the app with all necessary global context providers and routing.
 */
function App() {
  return (
    <BrowserRouter>
      {/* Providers are layered: Auth > Cart > Router */}
      <AuthProvider>
        <CartProvider>
          {/* Global UI Components */}
          <Navbar />
          
          {/* Main Routing Content */}
          <AppRoutes />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
