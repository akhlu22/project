import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setMenuOpen(false);
    navigate('/');
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Campus HP home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><span /></span>
          <span>campus<span className="brand-hp">hp</span></span>
        </Link>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
          <NavLink to="/colleges" onClick={() => setMenuOpen(false)}>Explore colleges</NavLink>
          <a href="/#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          {user ? (
            <div className="nav-account">
              <span className="user-greeting">Hi, {user.name.split(' ')[0]}</span>
              <button className="button button-outline button-small" onClick={handleLogout}>Log out</button>
            </div>
          ) : (
            <>
              <Link className="nav-login" to="/login" onClick={() => setMenuOpen(false)}>Log in</Link>
              <Link className="button button-primary button-small" to="/register" onClick={() => setMenuOpen(false)}>
                Create account <ArrowUpRight size={15} />
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
