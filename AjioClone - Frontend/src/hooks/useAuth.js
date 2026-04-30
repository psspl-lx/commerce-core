import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * useAuth — Custom hook for consuming the AuthContext.
 *
 * Usage:
 *   const { user, isAuthenticated, isLoading, login, logout } = useAuth();
 *
 * @throws {Error} if used outside of <AuthProvider>
 * @returns {import('../context/AuthContext').AuthContextValue}
 */
function useAuth() {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error(
      'useAuth must be used within an <AuthProvider>. ' +
      'Ensure your component is wrapped with <AuthProvider> in the component tree.',
    );
  }

  return context;
}

export default useAuth;
