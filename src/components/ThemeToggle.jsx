// THEME TOGGLE — owner: Melisa.
import { useTheme } from '../context/ThemeContext.jsx';
import './ThemeToggle.css';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === 'light' ? 'dark' : 'light';

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={'Switch to ' + nextTheme + ' mode'}
      title={'Switch to ' + nextTheme + ' mode'}
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
}