import { stories, asset, formatDate } from '../content.js';
import useTitle from '../useTitle.js';

const external = { target: '_blank', rel: 'noopener noreferrer' };

export default function Stories() {
  useTitle('Written Stories');
  return (
    <main className="container">
      <h1 className="display-title">Written Stories</h1>
      <div className="list">
        {stories.map((s, i) => (
          <article className="story" key={i}>
            <figure className="story__media">
              <a className="story__cover" href={s.url} {...external} tabIndex={-1} aria-hidden="true">
                {s.cover ? (
                  <img src={asset(s.cover)} alt="" loading={i < 2 ? 'eager' : 'lazy'} />
                ) : (
                  // No cover image: show the outlet name instead.
                  <div className="story__tile">{s.outlet}</div>
                )}
              </a>
              {s.cover && s.coverCredit && <figcaption className="story__credit">{s.coverCredit}</figcaption>}
            </figure>
            <div className="story__body">
              <div>
                <h2 className="story__title">
                  <a href={s.url} {...external}>{s.title}</a>
                </h2>
                {s.summary && <p className="story__summary">{s.summary}</p>}
              </div>
              <div className="story__foot">
                <div className="meta">
                  {s.outlet && <div>{s.outlet}</div>}
                  {s.date && <div>{formatDate(s.date)}</div>}
                  {s.with && <div className="meta__extra">With {s.with}</div>}
                  {s.also && <div className="meta__extra">{s.also}</div>}
                </div>
                <a className="btn" href={s.url} {...external}>
                  Read<span className="sr-only">: {s.title}</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
