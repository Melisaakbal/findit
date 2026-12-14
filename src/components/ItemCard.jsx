import { Link } from 'react-router-dom';
import './ItemCard.css';

export default function ItemCard({ item }) {
  return (
    <Link to={`/items/${item.itemId}`} className="item-card">
      <div className="item-card-image">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.title} />
        ) : (
          <span className="item-card-placeholder">No photo</span>
        )}
      </div>
      <div className="item-card-body">
        <h3 className="item-card-title">{item.title}</h3>
        <p className="item-card-meta">{item.category}</p>
        <p className="item-card-meta">{item.location}</p>
        <p className="item-card-meta">{item.date}</p>
      </div>
    </Link>
  );
}