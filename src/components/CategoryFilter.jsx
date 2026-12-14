import { CATEGORIES } from '../data/categories.js';
import './CategoryFilter.css';

export default function CategoryFilter({ value, onChange }) {
  return (
    <select
      className="category-filter"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Filter by category"
    >
      <option value="">All categories</option>
      {CATEGORIES.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  );
}