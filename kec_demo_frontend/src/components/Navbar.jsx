import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')); }
    catch { return null; }
  });

  useEffect(() => {
    const syncUser = () => {
      try { setUser(JSON.parse(localStorage.getItem('user'))); }
      catch { setUser(null); }
    };
    window.addEventListener('auth-change', syncUser);
    return () => window.removeEventListener('auth-change', syncUser);
  }, []);

  const logout = () => {
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('auth-change'));
    navigate('/login');
  };

  return (
    <header className="navbar">
      <Link className="brand" to="/" aria-label="Aswin's Essentials home">
        <span className="brand-mark">A</span>
        <span>Aswin's Essentials</span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/" end>Shop</NavLink>
        {user?.isAdmin && <NavLink to="/admin">Admin</NavLink>}
      </nav>
      <div className="nav-actions">
        <Link className="cart-link" to="/cart" aria-label="Shopping cart">
          <span>Cart</span>
          <span className="cart-dot" />
        </Link>
        {user ? (
          <button className="nav-button" type="button" onClick={logout}>Log out</button>
        ) : (
          <Link className="nav-button" to="/login">Sign in</Link>
        )}
      </div>
    </header>
  );
};

export default Navbar;