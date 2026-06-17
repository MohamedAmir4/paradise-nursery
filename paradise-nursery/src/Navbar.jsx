import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const cartCount = useSelector(state =>
    state.cart.items.reduce((sum, i) => sum + i.quantity, 0)
  );
  const location = useLocation();

  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand">🌿 Paradise Nursery</Link>
      <nav className="navbar-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
        <Link to="/plants" className={location.pathname === '/plants' ? 'active' : ''}>Plants</Link>
        <Link to="/cart" className={`cart-link ${location.pathname === '/cart' ? 'active' : ''}`}>
          🛒 <span className="cart-badge">{cartCount}</span>
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
