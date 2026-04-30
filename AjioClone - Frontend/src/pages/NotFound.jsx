import { Link } from 'react-router-dom';
import { ROUTES } from '../utils/constants';

/**
 * NotFound Page
 *
 * Fallback for unmatched routes.
 */
function NotFound() {
  return (
    <main className="page-wrapper container flex-col items-center justify-center text-center" style={{ minHeight: 'calc(100vh - var(--navbar-height))' }}>
      <h1 className="font-extrabold text-brand mb-2" style={{ fontSize: '6rem', lineHeight: 1 }}>404</h1>
      <h2 className="font-bold text-3xl mb-4">Page Not Found</h2>
      <p className="text-secondary mb-8 max-w-md mx-auto">
        Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link to={ROUTES.HOME} className="btn btn-primary btn-lg">
        Go Back Home
      </Link>
    </main>
  );
}

export default NotFound;
