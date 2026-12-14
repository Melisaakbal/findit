import './SearchBar.css';

export default function SearchBar({ value, onChange, placeholder = 'Search by keyword' }) {
  return (
    <input
      type="search"
      className="search-bar"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label="Search items"
    />
  );
}