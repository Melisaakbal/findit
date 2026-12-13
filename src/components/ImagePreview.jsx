import { useEffect, useState } from 'react';
import './ImagePreview.css';

// Accepts either a File (before upload) or a url (already saved item).
export default function ImagePreview({ file, url }) {
  const [objectUrl, setObjectUrl] = useState(null);

  useEffect(() => {
    if (!file) {
      setObjectUrl(null);
      return;
    }
    const newUrl = URL.createObjectURL(file);
    setObjectUrl(newUrl);
    return () => URL.revokeObjectURL(newUrl);
  }, [file]);

  const src = file ? objectUrl : url;

  if (!src) {
    return <div className="image-preview image-preview-empty">No photo</div>;
  }

  return <img className="image-preview" src={src} alt="Preview" />;
}