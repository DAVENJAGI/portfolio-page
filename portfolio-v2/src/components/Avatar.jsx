import { useState } from 'react';
import { asset } from '../utils/assets';
import Lightbox from './Lightbox';

export default function Avatar({ name, photo, alt }) {
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);

  if (!photo || failed) {
    return <div className="avatar mono" aria-hidden="true">{name[0]}</div>;
  }

  return (
    <>
      <button
        type="button"
        className="avatar-btn"
        onClick={() => setOpen(true)}
        aria-label={`Open ${alt || name} photo`}
      >
        <img
          className="avatar"
          src={asset(photo)}
          alt={alt || name}
          onError={() => setFailed(true)}
        />
      </button>
      {open && (
        <Lightbox
          src={asset(photo)}
          alt={alt || name}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}