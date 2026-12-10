// NAVBAR — owner: Melisa.
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle.jsx';
import './Navbar.css';

const links = [
  { to: '/', label: 'Home' },
  { to: '/lost', label: 'Lost Items' },
  { to: '/found', label: 'Found Items' },
  { to: '/report', label: 'Report Item' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/about', label: 'About Us' },
  { to: '/faq', label: 'FAQ' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <nav className="navbar-inner">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          FindIt
        </Link>

        <div className="navbar-right">
          <ThemeToggle />
          <button
            className="navbar-menu-button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        <ul className={menuOpen ? 'navbar-links open' : 'navbar-links'}>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.to === '/'} onClick={closeMenu}>
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink to="/login" onClick={closeMenu}>
              Log In
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}