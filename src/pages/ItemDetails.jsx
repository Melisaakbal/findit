// ITEM DETAILS — owner: Ceren.
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getItemById } from '../services/items.js';
import ImagePreview from '../components/ImagePreview.jsx';
import './ItemDetails.css';

export default function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');

    getItemById(id)
      .then((data) => {
        if (cancelled) return;
        setItem(data);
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
  }, [id]);

  if (status === 'loading') {
    return (
      <section className="page">
        <p className="details-message">Loading...</p>
      </section>
    );
  }

  if (status === 'error') {
    return (
      <section className="page">
        <p className="details-message details-error">
          Something went wrong: {error.message}
        </p>
      </section>
    );
  }

  if (!item) {
    return (
      <section className="page">
        <h1 className="details-title">Item not found</h1>
        <p className="details-message">This item may have been removed.</p>
        <Link to="/lost" className="btn btn-outline">Back to Lost Items</Link>
      </section>
    );
  }

  const typeLabel = item.type === 'lost' ? 'Lost' : 'Found';

  return (
    <section className="page">
      <Link to={item.type === 'lost' ? '/lost' : '/found'} className="details-back">
        ← Back to {typeLabel} Items
      </Link>

      <div className="details-layout">
        <div className="details-image">
          <ImagePreview url={item.imageUrl} />
        </div>

        <div className="details-body">
          <span className={`details-badge details-badge-${item.type}`}>{typeLabel}</span>
          <h1 className="details-title">{item.title}</h1>

          <dl className="details-facts">
            <div>
              <dt>Category</dt>
              <dd>{item.category}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{item.location}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{item.date}</dd>
            </div>
          </dl>

          <h2 className="details-subtitle">Description</h2>
          <p className="details-text">{item.description}</p>

          <h2 className="details-subtitle">Contact</h2>
          <p className="details-text">
            <a href={`mailto:${item.contactInfo}`}>{item.contactInfo}</a>
          </p>
        </div>
      </div>
    </section>
  );
}