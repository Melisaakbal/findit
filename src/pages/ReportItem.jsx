
import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext.jsx';
import { addItem } from '../services/items.js';
import { CATEGORIES } from '../data/categories.js';
import './ReportItem.css';

export default function ReportItem() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    type: 'lost',
    title: '',
    description: '',
    category: '',
    location: '',
    date: new Date().toISOString().slice(0, 10),
    contactInfo: user?.email || '',
  });

  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleFileChange(event) {
    const selectedFile = event.target.files[0];

    setError('');

    if (!selectedFile) {
      setFile(null);
      setPreviewUrl('');
      return;
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError('Only JPG, PNG, and WebP images are allowed.');
      event.target.value = '';
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('Image size must not exceed 5 MB.');
      event.target.value = '';
      return;
    }

    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.category ||
      !form.location.trim() ||
      !form.date ||
      !form.contactInfo.trim()
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    try {
      setLoading(true);

      const itemData = {
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        location: form.location.trim(),
        contactInfo: form.contactInfo.trim(),
        userId: user.uid,
      };

      const itemId = await addItem(itemData, file);

      navigate(`/items/${itemId}`);
    } catch (err) {
      setError(err.message || 'Could not submit the item. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <section className="page">
      <h1>Report an Item</h1>
      <p>Share information about a lost or found item.</p>

      <form className="report-form" onSubmit={handleSubmit}>
        <label htmlFor="type">Report Type *</label>
        <select
          id="type"
          name="type"
          value={form.type}
          onChange={handleChange}
          required
        >
          <option value="lost">Lost Item</option>
          <option value="found">Found Item</option>
        </select>

        <label htmlFor="title">Item Title *</label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Black backpack"
          required
        />

        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Describe the item..."
          rows="4"
          required
        />

        <label htmlFor="category">Category *</label>
        <select
          id="category"
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        >
          <option value="">Select a category</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <label htmlFor="location">Location *</label>
        <input
          id="location"
          name="location"
          type="text"
          value={form.location}
          onChange={handleChange}
          placeholder="Where was it lost or found?"
          required
        />

        <label htmlFor="date">Date *</label>
        <input
          id="date"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <label htmlFor="contactInfo">Contact Email *</label>
        <input
          id="contactInfo"
          name="contactInfo"
          type="email"
          value={form.contactInfo}
          onChange={handleChange}
          required
        />

        <label htmlFor="image">Item Photo (Optional)</label>
        <input
          id="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
        />
        <small>JPG, PNG, or WebP. Maximum size: 5 MB.</small>

        {previewUrl && (
          <div className="image-preview">
            <img src={previewUrl} alt="Selected item preview" />
          </div>
        )}

        {error && <p className="form-error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Report'}
        </button>
      </form>
    </section>
  );
}
