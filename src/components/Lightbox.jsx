import { useEffect, useRef } from 'react';
import { asset } from '../content.js';
import { ChevronLeft, ChevronRight } from './Icons.jsx';

const pad = (n) => String(n).padStart(2, '0');

export default function Lightbox({ photos, index, title, onClose, onChange }) {
  const closeButton = useRef(null);
  const touchX = useRef(null);
  const n = photos.length;
  const prev = () => onChange((index - 1 + n) % n);
  const next = () => onChange((index + 1) % n);

  // Keyboard: arrows switch photos, Esc closes.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    document.body.classList.add('no-scroll');
    closeButton.current?.focus();
    return () => document.body.classList.remove('no-scroll');
  }, []);

  // Preload the neighbours so switching feels instant.
  useEffect(() => {
    [index - 1, index + 1].forEach((i) => {
      const p = photos[(i + n) % n];
      if (p) new Image().src = asset(p.full);
    });
  }, [index, photos, n]);

  // Swipe on touch screens.
  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
    touchX.current = null;
  };

  const photo = photos[index];

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${title}, photo ${index + 1} of ${n}`}>
      <div className="lightbox__head">
        <span className="lightbox__label">{title}</span>
        <button ref={closeButton} type="button" className="pill" onClick={onClose}>
          Close
        </button>
      </div>
      <div className="lightbox__stage">
        <button type="button" className="icon-btn" aria-label="Previous photo" onClick={prev}>
          <ChevronLeft />
        </button>
        <div className="lightbox__frame" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <img key={photo.full} src={asset(photo.full)} width={photo.width} height={photo.height} alt="" />
        </div>
        <button type="button" className="icon-btn" aria-label="Next photo" onClick={next}>
          <ChevronRight />
        </button>
      </div>
      <div className="lightbox__count meta" aria-live="polite">
        {pad(index + 1)} / {pad(n)}
      </div>
    </div>
  );
}
