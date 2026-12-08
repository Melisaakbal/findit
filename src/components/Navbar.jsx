// NAVBAR — owner: Melisa (9 Dec).
// Simple placeholder from the project skeleton so everyone can move between pages.
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', padding: '1rem' }}>
      <Link to="/">Home</Link>
      <Link to="/lost">Lost Items</Link>
      <Link to="/found">Found Items</Link>
      <Link to="/report">Report Item</Link>
      <Link to="/how-it-works">How It Works</Link>
      <Link to="/about">About Us</Link>
      <Link to="/faq">FAQ</Link>
      <Link to="/login">Log In</Link>
    </nav>
  );
}
