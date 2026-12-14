// STAT CARD — owner: Melisa. Props: { label, count }
import './StatCard.css';

export default function StatCard({ label, count }) {
  return (
    <div className="stat-card">
      <span className="stat-card-count">{count}</span>
      <span className="stat-card-label">{label}</span>
    </div>
  );
}