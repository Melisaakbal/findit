// FOOTER — owner: Melisa.
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>© 2026 FindIt · Campus Lost &amp; Found</p>
        <nav className="footer-links">
          <Link to="/about">About Us</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/faq">FAQ</Link>
        </nav>
      </div>
    </footer>
  );
}