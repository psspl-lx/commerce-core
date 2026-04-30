import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import Loader from './Loader';
import { ROUTES } from '../utils/constants';

/**
 * ProtectedRoute
 *
 * Guards routes that require authentication.
 * - While auth state is being hydrated from localStorage, shows a full-page loader.
 * - If the user is not authenticated, redirects to /login and preserves
 *   the originally requested location so it can be restored after login.
 * - If the user is authenticated, renders the child component.
 *
 * @param {{ children: React.ReactNode }} props
 */
function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // Auth state is still being resolved from storage — show loader
  if (isLoading) {
    return <Loader fullPage message="Verifying session..." />;
  }

  // Not authenticated — redirect to login, preserving the intended URL
  if (!isAuthenticated) {
    return (
      <Navigate
        to={ROUTES.LOGIN}
        replace
        state={{ from: location }}
      />
    );
  }

  // Authenticated — render the protected content
  return children;
}

export default ProtectedRoute;
