// LOST ITEMS — owner: Ceren (9 Dec).
import { useEffect, useState } from 'react';
import { getItems } from '../services/items.js';
import ItemCard from '../components/ItemCard.jsx';
import './LostItems.css';

export default function LostItems() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    getItems('lost')
      .then((data) => {
        if (cancelled) return;
        setItems(data);
        setStatus('success');
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err);
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="page">
      <h1 className="lost-items-title">Lost Items</h1>

      {status === 'loading' && <p className="page-message">Loading...</p>}

      {status === 'error' && (
        <p className="page-message page-message-error">
          Something went wrong: {error.message}
        </p>
      )}

      {status === 'success' && items.length === 0 && (
        <p className="page-message">No lost items right now.</p>
      )}

      {status === 'success' && items.length > 0 && (
        <div className="lost-items-grid">
          {items.map((item) => (
            <ItemCard key={item.itemId} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}