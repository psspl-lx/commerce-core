import { useState, useContext, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import useAuth from '../hooks/useAuth';
import { ROUTES, APP_NAME } from '../utils/constants';
import SearchBar from './SearchBar';
import './Navbar.css';

const NAV_CATEGORIES = [
  {
    label: 'Men',
    slug: 'men',
    sub: ['T-Shirts & Polos', 'Shirts', 'Jeans & Trousers', 'Ethnic Wear', 'Sportswear', 'Footwear'],
    image: 'http://localhost:5000/images/categories/men.jpg',
  },
  {
    label: 'Women',
    slug: 'women',
    sub: ['Dresses', 'Tops & Blouses', 'Jeans & Palazzos', 'Ethnic & Kurtas', 'Sportswear', 'Footwear'],
    image: 'http://localhost:5000/images/categories/women.jpg',
  },
  {
    label: 'Kids',
    slug: 'kids',
    sub: ['Boys Clothing', 'Girls Clothing', 'Footwear', 'School Wear', 'Sportswear', 'Accessories'],
    image: 'http://localhost:5000/images/categories/kids.jpg',
  },
  {
    label: 'Footwear',
    slug: 'footwear',
    sub: ['Sneakers', 'Casual Shoes', 'Boots', 'Sandals & Flip Flops', 'Formal Shoes', 'Sports Shoes'],
    image: 'http://localhost:5000/images/categories/footwear.jpg',
  },
  {
    label: 'Sports',
    slug: 'sports',
    sub: ['Training Tees', 'Track Pants', 'Compression Wear', 'Running Shoes', 'Gym Accessories', 'Yoga Wear'],
    image: 'http://localhost:5000/images/categories/sports.jpg',
  },
  {
    label: 'Accessories',
    slug: 'accessories',
    sub: ['Bags & Wallets', 'Sunglasses', 'Belts', 'Watches', 'Jewellery', 'Caps & Hats'],
    image: 'http://localhost:5000/images/categories/accessories.jpg',
  },
];

function MegaMenu({ category, onClose }) {
  return (
    <div className="mega-menu" onMouseLeave={onClose}>
      <div className="mega-menu__inner">
        <div className="mega-menu__links">
          <p className="mega-menu__heading">{category.label}</p>
          <ul>
            {category.sub.map((s) => (
              <li key={s}>
                <Link
                  to={`/products?category=${category.slug}&sub=${encodeURIComponent(s)}`}
                  className="mega-menu__link"
                  onClick={onClose}
                >
                  {s}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to={`/products?category=${category.slug}`}
                className="mega-menu__link mega-menu__link--all"
                onClick={onClose}
              >
                View All {category.label} →
              </Link>
            </li>
          </ul>
        </div>
        <div className="mega-menu__image-wrap">
          <img src={category.image} alt={category.label} className="mega-menu__image" loading="lazy" />
          <Link
            to={`/products?category=${category.slug}`}
            className="mega-menu__shop-btn"
            onClick={onClose}
          >
            SHOP {category.label.toUpperCase()}
          </Link>
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { itemCount } = useContext(CartContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const menuTimer = useRef(null);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate(ROUTES.HOME, { replace: true });
  };

  const closeMenu = () => setMenuOpen(false);

  const openMega = (slug) => {
    clearTimeout(menuTimer.current);
    setActiveMenu(slug);
  };

  const closeMega = () => {
    menuTimer.current = setTimeout(() => setActiveMenu(null), 120);
  };

  useEffect(() => () => clearTimeout(menuTimer.current), []);

  return (
    <>
      {/* ── Row 1: Top Announcement Bar ─────────────────────────────── */}
      <div className="navbar-topbar" role="complementary" aria-label="Site utilities">
        {isAuthenticated ? (
          <>
            <span className="navbar-topbar__link navbar-topbar__username">
              {user?.name?.split(' ')[0] || 'My Account'}
            </span>
            <span className="navbar-topbar__divider" aria-hidden="true" />
            <Link to="/account/profile" className="navbar-topbar__link">My Account</Link>
            <span className="navbar-topbar__divider" aria-hidden="true" />
            <button className="navbar-topbar__link navbar-topbar__signout-btn" onClick={handleLogout}>
              Sign Out
            </button>
            <span className="navbar-topbar__divider" aria-hidden="true" />
            <span className="navbar-topbar__link">Customer Care</span>
            <span className="navbar-topbar__divider" aria-hidden="true" />
            <Link to="/sale" className="navbar-topbar__cta">SALE — UP TO 90% OFF</Link>
          </>
        ) : (
          <>
            <Link to={ROUTES.LOGIN} className="navbar-topbar__link">Sign In / Join {APP_NAME}</Link>
            <span className="navbar-topbar__divider" aria-hidden="true" />
            <span className="navbar-topbar__link">Customer Care</span>
            <span className="navbar-topbar__divider" aria-hidden="true" />
            <Link to="/sale" className="navbar-topbar__cta">SALE — UP TO 90% OFF</Link>
          </>
        )}
      </div>

      {/* ── Row 2: Main Navbar ───────────────────────────────────────── */}
      <header className="navbar" role="banner">
        <div className="navbar__inner">

          {/* Brand */}
          <Link to={ROUTES.HOME} className="navbar__brand" aria-label={`${APP_NAME} Home`}>
            <span className="navbar__brand-name">{APP_NAME.toUpperCase()}</span>
          </Link>

          {/* Primary Nav — with mega menus */}
          <nav className="navbar__nav" aria-label="Primary navigation">
            {NAV_CATEGORIES.map((cat) => (
              <div
                key={cat.slug}
                className="navbar__nav-item"
                onMouseEnter={() => openMega(cat.slug)}
                onMouseLeave={closeMega}
              >
                <NavLink
                  to={`/products?category=${cat.slug}`}
                  className={({ isActive }) => `navbar__nav-link${isActive ? ' active' : ''}`}
                  onClick={closeMenu}
                >
                  {cat.label}
                </NavLink>
                {activeMenu === cat.slug && (
                  <MegaMenu category={cat} onClose={() => setActiveMenu(null)} />
                )}
              </div>
            ))}

            <NavLink
              to="/sale"
              className={({ isActive }) => `navbar__nav-link navbar__nav-link--sale${isActive ? ' active' : ''}`}
            >
              SALE
            </NavLink>

            <NavLink
              to="/products?sort=newest"
              className={({ isActive }) => `navbar__nav-link${isActive ? ' active' : ''}`}
            >
              New Arrivals
            </NavLink>

            <NavLink
              to="/brands"
              className={({ isActive }) => `navbar__nav-link${isActive ? ' active' : ''}`}
            >
              Brands
            </NavLink>
          </nav>

          {/* Search */}
          <div className="navbar__search">
            <SearchBar placeholder={`Search ${APP_NAME}`} />
          </div>

          {/* Actions */}
          <div className="navbar__actions">

            {/* Wishlist */}
            <Link to="/account/wishlist" className="navbar__icon-btn" aria-label="Wishlist">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </Link>

            {/* Cart */}
            <Link
              to={ROUTES.CART}
              className="navbar__icon-btn"
              aria-label={`Bag, ${itemCount} item${itemCount !== 1 ? 's' : ''}`}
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

            {/* User account */}
            {isAuthenticated ? (
              <div className="navbar__user">
                <button className="navbar__user-btn" aria-label="My Account" aria-haspopup="true">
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
                  <Link to="/account/profile" className="navbar__dropdown-item" role="menuitem">My Account</Link>
                  <Link to="/account/orders" className="navbar__dropdown-item" role="menuitem">My Orders</Link>
                  <Link to="/account/wishlist" className="navbar__dropdown-item" role="menuitem">Wishlist</Link>
                  <hr className="navbar__divider" />
                  <button className="navbar__dropdown-item navbar__dropdown-signout" onClick={handleLogout} role="menuitem">
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <Link to={ROUTES.LOGIN} className="navbar__icon-btn navbar__signin-btn" aria-label="Sign In">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </Link>
            )}

            {/* Hamburger */}
            <button
              className={`navbar__hamburger${menuOpen ? ' open' : ''}`}
              onClick={() => setMenuOpen((p) => !p)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              <span className="navbar__hamburger-bar" />
              <span className="navbar__hamburger-bar" />
              <span className="navbar__hamburger-bar" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Drawer ──────────────────────────────────────────── */}
      {menuOpen && (
        <nav className="navbar__mobile-menu" aria-label="Mobile navigation">
          {NAV_CATEGORIES.map((cat) => (
            <NavLink
              key={cat.slug}
              to={`/products?category=${cat.slug}`}
              className={({ isActive }) => `navbar__mobile-link${isActive ? ' active' : ''}`}
              onClick={closeMenu}
            >
              {cat.label}
            </NavLink>
          ))}
          <NavLink to="/sale" className="navbar__mobile-link navbar__mobile-link--sale" onClick={closeMenu}>
            SALE 🔥
          </NavLink>
          <NavLink to="/products?sort=newest" className={({ isActive }) => `navbar__mobile-link${isActive ? ' active' : ''}`} onClick={closeMenu}>
            New Arrivals
          </NavLink>
          <NavLink to="/brands" className={({ isActive }) => `navbar__mobile-link${isActive ? ' active' : ''}`} onClick={closeMenu}>
            Brands
          </NavLink>
          <NavLink to={ROUTES.CART} className={({ isActive }) => `navbar__mobile-link${isActive ? ' active' : ''}`} onClick={closeMenu}>
            Bag {itemCount > 0 && <span className="navbar__mobile-badge">{itemCount}</span>}
          </NavLink>
          {!isAuthenticated ? (
            <Link to={ROUTES.LOGIN} className="navbar__mobile-link" onClick={closeMenu}>Sign In / Join</Link>
          ) : (
            <>
              <Link to="/account/profile" className="navbar__mobile-link" onClick={closeMenu}>My Account</Link>
              <button className="navbar__mobile-link navbar__mobile-logout" onClick={handleLogout}>Sign Out</button>
            </>
          )}
        </nav>
      )}
    </>
  );
}

export default Navbar;
