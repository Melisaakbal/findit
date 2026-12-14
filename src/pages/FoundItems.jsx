// FOUND ITEMS — owner: Ceren.
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getItems } from '../services/items.js';
import ItemCard from '../components/ItemCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import '../components/ListingPage.css';

export default function FoundItems() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [category, setCategory] = useState('');

  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [error, setError] = useState(null);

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

  function handleSearchChange(value) {
    if (value) {
      setSearchParams({ q: value });
    } else {
      setSearchParams({});
    }
  }

  // Derived state: calculated from items, query and category. Not stored.
  const keyword = query.trim().toLowerCase();
  const filteredItems = items.filter((item) => {
    if (category && item.category !== category) return false;
    if (!keyword) return true;
    return [item.title, item.description, item.category, item.location]
      .some((field) => (field || '').toLowerCase().includes(keyword));
  });

  return (
    <section className="page">
      <h1 className="listing-title">Found Items</h1>

      <div className="listing-controls">
        <SearchBar value={query} onChange={handleSearchChange} />
        <CategoryFilter value={category} onChange={setCategory} />
      </div>

      {status === 'loading' && <p className="listing-message">Loading...</p>}

      {status === 'error' && (
        <p className="listing-message listing-message-error">
          Something went wrong: {error.message}
        </p>
      )}

      {status === 'success' && items.length === 0 && (
        <p className="listing-message">No found items right now.</p>
      )}

      {status === 'success' && items.length > 0 && filteredItems.length === 0 && (
        <p className="listing-message">No items match your search or filter.</p>
      )}

      {status === 'success' && filteredItems.length > 0 && (
        <div className="listing-grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.itemId} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}