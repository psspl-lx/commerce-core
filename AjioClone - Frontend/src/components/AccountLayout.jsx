import { useContext } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './AccountLayout.css';

const NAV_LINKS = [
  { to: '/account/profile',   label: 'My Profile' },
  { to: '/account/orders',    label: 'My Orders' },
  { to: '/account/addresses', label: 'Saved Addresses' },
  { to: '/account/wishlist',  label: 'Wishlist' },
];

function AccountLayout() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="account-layout">
      <aside className="account-sidebar">
        <div className="account-user">
          <div className="account-avatar">{(user?.name || user?.mobile_number || 'U')[0].toUpperCase()}</div>
          <div>
            <p className="account-name">{user?.name || 'Hello!'}</p>
            <p className="account-mobile">{user?.mobile_number || user?.email || ''}</p>
          </div>
        </div>

        <nav className="account-nav">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `account-nav-link ${isActive ? 'active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <button className="account-logout" onClick={logout}>Sign Out</button>
      </aside>

      <main className="account-content">
        <Outlet />
      </main>
    </div>
  );
}

export default AccountLayout;
