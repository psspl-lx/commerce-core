import { useState, useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import useAuth from '../hooks/useAuth';
import { ROUTES, APP_NAME } from '../utils/constants';
import './Navbar.css';

/**
 * Navbar Component
 *
 * Top-level navigation bar featuring:
 * - Brand logo
 * - Primary navigation links
 * - Cart icon with item count badge
 * - Auth actions (login / user menu)
 * - Mobile hamburger menu
 */
function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { itemCount } = useContext(CartContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate(ROUTES.LOGIN);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar" role="banner">
      <div className="navbar__inner container">
        {/* ── Brand ─────────────────────────────────────────── */}
        <Link to={ROUTES.HOME} className="navbar__brand" aria-label={`${APP_NAME} Home`}>
          <span className="navbar__brand-logo" aria-hidden="true">A</span>
          <span className="navbar__brand-name">{APP_NAME}</span>
        </Link>

        {/* ── Primary Nav (desktop) ──────────────────────────── */}
        <nav className="navbar__nav" aria-label="Primary navigation">
          <NavLink
            to={ROUTES.PRODUCTS}
            className={({ isActive }) => `navbar__nav-link${isActive ? ' active' : ''}`}
            onClick={closeMenu}
          >
            Products
          </NavLink>
          {isAuthenticated && (
            <NavLink
              to={ROUTES.CART}
              className={({ isActive }) => `navbar__nav-link${isActive ? ' active' : ''}`}
              onClick={closeMenu}
            >
              Cart
            </NavLink>
          )}
        </nav>

        {/* ── Actions ───────────────────────────────────────── */}
        <div className="navbar__actions">
          {/* Cart Icon */}
          <Link
            to={ROUTES.CART}
            className="navbar__cart-btn"
            aria-label={`Cart, ${itemCount} item${itemCount !== 1 ? 's' : ''}`}
            id="navbar-cart-link"
          >
            <svg className="navbar__cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {itemCount > 0 && (
              <span className="navbar__cart-badge" aria-hidden="true">
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </Link>

          {/* Auth */}
          {isAuthenticated ? (
            <div className="navbar__user">
              <button
                className="navbar__user-btn"
                id="navbar-user-menu-btn"
                aria-label="User menu"
                aria-expanded={menuOpen}
              >
                <span className="navbar__user-avatar" aria-hidden="true">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </span>
              </button>
              <div className="navbar__user-dropdown">
                <div className="navbar__user-info">
                  <span className="navbar__user-name">{user?.name || 'User'}</span>
                  <span className="navbar__user-email">{user?.email}</span>
                </div>
                <hr className="navbar__divider" />
                <button
                  className="navbar__dropdown-item"
                  id="navbar-logout-btn"
                  onClick={handleLogout}
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <div className="navbar__auth-btns">
              <Link to={ROUTES.LOGIN} className="btn btn-ghost btn-sm" id="navbar-login-link">
                Login
              </Link>
              <Link to={ROUTES.REGISTER} className="btn btn-primary btn-sm" id="navbar-register-link">
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile Hamburger */}
          <button
            className={`navbar__hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            id="navbar-hamburger-btn"
          >
            <span className="navbar__hamburger-bar" />
            <span className="navbar__hamburger-bar" />
            <span className="navbar__hamburger-bar" />
          </button>
        </div>
      </div>

      {/* ── Mobile Drawer ──────────────────────────────────── */}
      {menuOpen && (
        <nav className="navbar__mobile-menu" aria-label="Mobile navigation">
          <NavLink
            to={ROUTES.PRODUCTS}
            className={({ isActive }) => `navbar__mobile-link${isActive ? ' active' : ''}`}
            onClick={closeMenu}
          >
            Products
          </NavLink>
          <NavLink
            to={ROUTES.CART}
            className={({ isActive }) => `navbar__mobile-link${isActive ? ' active' : ''}`}
            onClick={closeMenu}
          >
            Cart {itemCount > 0 && <span className="navbar__mobile-badge">{itemCount}</span>}
          </NavLink>
          {!isAuthenticated ? (
            <>
              <Link to={ROUTES.LOGIN} className="navbar__mobile-link" onClick={closeMenu} id="navbar-mobile-login-link">
                Login
              </Link>
              <Link to={ROUTES.REGISTER} className="navbar__mobile-link" onClick={closeMenu} id="navbar-mobile-register-link">
                Sign Up
              </Link>
            </>
          ) : (
            <button className="navbar__mobile-link navbar__mobile-logout" onClick={handleLogout} id="navbar-mobile-logout-btn">
              Sign Out
            </button>
          )}
        </nav>
      )}
    </header>
  );
}

export default Navbar;
