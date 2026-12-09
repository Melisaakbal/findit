import { useEffect, useState } from 'react';
import { getItems } from '../services/items.js';
import ItemCard from '../components/ItemCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import './FoundItems.css';

export default function FoundItems() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;

    getItems('found')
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

  // Derived state: filtered list is calculated from items + query, not stored
  const keyword = query.trim().toLowerCase();
  const filteredItems = items.filter((item) => {
    if (!keyword) return true;
    return [item.title, item.description, item.category, item.location]
      .some((field) => (field || '').toLowerCase().includes(keyword));
  });

  return (
    <section className="page">
      <h1 className="found-items-title">Found Items</h1>

      <SearchBar value={query} onChange={setQuery} />

      {status === 'loading' && <p className="found-items-message">Loading...</p>}

      {status === 'error' && (
        <p className="found-items-message found-items-error">
          Something went wrong: {error.message}
        </p>
      )}

      {status === 'success' && items.length === 0 && (
        <p className="found-items-message">No found items right now.</p>
      )}

      {status === 'success' && items.length > 0 && filteredItems.length === 0 && (
        <p className="found-items-message">No items match "{query}".</p>
      )}

      {status === 'success' && filteredItems.length > 0 && (
        <div className="found-items-grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.itemId} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}