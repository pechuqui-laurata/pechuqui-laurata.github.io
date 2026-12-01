import { Link, useSearchParams } from 'react-router-dom';
import { photos, CATEGORIES, asset } from '../content.js';
import useTitle from '../useTitle.js';

export default function Photos() {
  useTitle('Photographs');
  const [params, setParams] = useSearchParams();
  // Only categories that have at least one project get a tab.
  const available = CATEGORIES.filter((c) => (photos[c.id] || []).length > 0);
  const fallback = available[0]?.id || 'documentary';
  const current = available.some((c) => c.id === params.get('category'))
    ? params.get('category')
    : fallback;
  const projects = photos[current] || [];

  // The category lives in the URL, so the back button returns to the same tab.
  const pick = (id) => setParams(id === fallback ? {} : { category: id }, { replace: true });

  return (
    <main className="container">
      <h1 className="display-title" style={{ marginBottom: 56 }}>Photographs</h1>

      {available.length > 1 && (
      <div className="tabs" role="tablist" aria-label="Category">
        {available.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            className="tab"
            aria-selected={c.id === current}
            onClick={() => pick(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
      )}

      {projects.length === 0 ? (
        <p className="empty">No projects here yet.</p>
      ) : (
        <div className="project-grid">
          {projects.map((p, i) => (
            <Link className="project" key={p.slug} to={`/photos/${p.category}/${p.slug}`}>
              <div className="project__cover">
                <img src={asset(p.cover)} alt="" loading={i < 4 ? 'eager' : 'lazy'} />
              </div>
              <div className="project__foot">
                <h2 className="project__title">{p.title}</h2>
                {p.year && <span className="meta">{p.year}</span>}
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
