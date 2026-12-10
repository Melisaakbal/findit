// HOME — owner: Melisa.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const keyword = search.trim();
    if (keyword === '') {
      navigate('/lost');
    } else {
      navigate('/lost?q=' + encodeURIComponent(keyword));
    }
  }

  return (
    <div className="home">
      <section className="home-hero">
        <h1>Lost something? Found something?</h1>
        <p>
          FindIt brings all campus lost and found reports together in one place.
          Search the listings or report an item in a few steps.
        </p>

        <form className="home-search" onSubmit={handleSubmit}>
          <input
            type="search"
            placeholder="Search for an item, e.g. keys"
            aria-label="Search for an item"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button type="submit" className="btn">
            Search
          </button>
        </form>

        <div className="home-actions">
          <Link to="/report" className="btn">
            Report an Item
          </Link>
          <Link to="/lost" className="btn btn-outline">
            Browse Items
          </Link>
        </div>
      </section>
    </div>
  );
}