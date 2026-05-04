import { useState, useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import useAuth from '../hooks/useAuth';
import { ROUTES, APP_NAME } from '../utils/constants';
import './Navbar.css';

/**
 * Navbar Component — Ajio-style two-row navigation.
 *
 * Row 1: Top announcement bar (dark navy) — sign-in, customer care, premium link
 * Row 2: Main nav — logo, category links, search, icons
 */
function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { itemCount } = useContext(CartContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate(ROUTES.HOME, { replace: true });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* ── Row 1: Top Announcement Bar ───────────────────────────────── */}
      <div className="navbar-topbar" role="complementary" aria-label="Site utilities">
        {isAuthenticated ? (
          /* ── Post-login topbar: Alex | My Account | Sign Out | Customer Care | Visit LUXE ── */
          <>
            <span className="navbar-topbar__link navbar-topbar__username">
              {user?.name?.split(' ')[0] || 'My Account'}
            </span>
            <span className="navbar-topbar__divider" aria-hidden="true" />
            <Link to={ROUTES.PRODUCTS} className="navbar-topbar__link" id="topbar-myaccount-link">
              My Account
            </Link>
            <span className="navbar-topbar__divider" aria-hidden="true" />
            <button
              className="navbar-topbar__link navbar-topbar__signout-btn"
              onClick={handleLogout}
              id="topbar-signout-btn"
            >
              Sign Out
            </button>
            <span className="navbar-topbar__divider" aria-hidden="true" />
            <span className="navbar-topbar__link">Customer Care</span>
            <span className="navbar-topbar__divider" aria-hidden="true" />
            <Link to={ROUTES.PRODUCTS} className="navbar-topbar__cta" id="topbar-premium-link">
              Visit {APP_NAME} Luxe
            </Link>
          </>
        ) : (
          /* ── Pre-login topbar ── */
          <>
            <Link to={ROUTES.LOGIN} className="navbar-topbar__link" id="topbar-signin-link">
              Sign In / Join {APP_NAME}
            </Link>
            <span className="navbar-topbar__divider" aria-hidden="true" />
            <span className="navbar-topbar__link">Customer Care</span>
            <span className="navbar-topbar__divider" aria-hidden="true" />
            <Link to={ROUTES.PRODUCTS} className="navbar-topbar__cta" id="topbar-premium-link">
              Visit {APP_NAME} Luxe
            </Link>
          </>
        )}
      </div>

      {/* ── Row 2: Main Navbar ─────────────────────────────────────────── */}
      <header className="navbar" role="banner">
        <div className="navbar__inner">
          {/* Brand */}
          <Link to={ROUTES.HOME} className="navbar__brand" aria-label={`${APP_NAME} Home`} id="navbar-brand">
            <span className="navbar__brand-name">{APP_NAME.toUpperCase()}</span>
          </Link>

          {/* Primary Nav */}
          <nav className="navbar__nav" aria-label="Primary navigation">
            <NavLink
              to={ROUTES.PRODUCTS}
              className={({ isActive }) => `navbar__nav-link${isActive ? ' active' : ''}`}
              onClick={closeMenu}
              id="navbar-products-link"
            >
              Products
            </NavLink>
          </nav>

          {/* Search */}
          <div className="navbar__search">
            <svg
              className="navbar__search-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              className="navbar__search-input"
              placeholder={`Search ${APP_NAME}`}
              aria-label="Search"
              id="navbar-search-input"
            />
          </div>

          {/* Actions */}
          <div className="navbar__actions">
            {/* Wishlist — heart outline, no label (Ajio style) */}
            <Link to={ROUTES.PRODUCTS} className="navbar__icon-btn" aria-label="Wishlist" id="navbar-wishlist-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </Link>

            {/* Cart / Bag — no label (Ajio style) */}
            <Link
              to={ROUTES.CART}
              className="navbar__icon-btn"
              aria-label={`Bag, ${itemCount} item${itemCount !== 1 ? 's' : ''}`}
              id="navbar-cart-btn"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {itemCount > 0 && (
                <span className="navbar__cart-badge" aria-hidden="true">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>

            {/* Auth — person SVG icon, no label (Ajio style) */}
            {isAuthenticated ? (
              <div className="navbar__user">
                <button className="navbar__user-btn" id="navbar-user-btn" aria-label="My Account" aria-haspopup="true">
                  <svg className="navbar__user-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </button>
                <div className="navbar__user-dropdown" role="menu">
                  <div className="navbar__user-info">
                    <span className="navbar__user-name">{user?.name || 'My Account'}</span>
                    <span className="navbar__user-mobile">{user?.mobile_number || user?.email}</span>
                  </div>
                  <hr className="navbar__divider" />
                  <Link
                    to={ROUTES.PRODUCTS}
                    className="navbar__dropdown-item"
                    role="menuitem"
                    id="navbar-myaccount-link"
                  >
                    My Account
                  </Link>
                  <hr className="navbar__divider" />
                  <button
                    className="navbar__dropdown-item navbar__dropdown-signout"
                    id="navbar-logout-btn"
                    onClick={handleLogout}
                    role="menuitem"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : null}

            {/* Hamburger */}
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
      </header>


      {/* ── Mobile Drawer ─────────────────────────────────────────── */}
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
            Bag {itemCount > 0 && <span className="navbar__mobile-badge">{itemCount}</span>}
          </NavLink>
          {!isAuthenticated ? (
            <Link to={ROUTES.LOGIN} className="navbar__mobile-link" onClick={closeMenu} id="navbar-mobile-signin">
              Sign In / Join
            </Link>
          ) : (
            <button className="navbar__mobile-link navbar__mobile-logout" onClick={handleLogout} id="navbar-mobile-logout">
              Sign Out
            </button>
          )}
        </nav>
      )}
    </>
  );
}

export default Navbar;
