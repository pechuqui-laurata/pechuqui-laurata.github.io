import { useEffect, useMemo, useState } from 'react';
import { asset } from '../content.js';

function useColumnCount() {
  const get = () => (window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3);
  const [count, setCount] = useState(get);
  useEffect(() => {
    const onResize = () => setCount(get());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return count;
}

// Places each photo in the currently shortest column. Because every photo's
// size is known in advance, the columns stay balanced and the reading order
// stays close to left-to-right, following the file names.
export default function Masonry({ photos, onOpen }) {
  const count = useColumnCount();

  const columns = useMemo(() => {
    const cols = Array.from({ length: count }, () => ({ height: 0, items: [] }));
    photos.forEach((p, index) => {
      const shortest = cols.reduce((a, b) => (b.height < a.height ? b : a));
      shortest.items.push({ ...p, index });
      shortest.height += p.height / p.width;
    });
    return cols;
  }, [photos, count]);

  return (
    <div className="masonry">
      {columns.map((col, c) => (
        <div className="masonry__col" key={c}>
          {col.items.map((p) => (
            <button
              key={p.index}
              type="button"
              className="masonry__item"
              onClick={() => onOpen(p.index)}
              aria-label={`Open photo ${p.index + 1} of ${photos.length} full screen`}
            >
              <img
                src={asset(p.thumb)}
                width={p.width}
                height={p.height}
                loading={p.index < 6 ? 'eager' : 'lazy'}
                decoding="async"
                alt=""
              />
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
