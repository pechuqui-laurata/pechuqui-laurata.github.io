import { videos, asset } from '../content.js';
import { Play } from '../components/Icons.jsx';
import useTitle from '../useTitle.js';

export default function Videos() {
  useTitle('Videos');
  return (
    <main className="container">
      <h1 className="display-title">Videos</h1>
      <div className="video-grid">
        {videos.map((v, i) => (
          <a className="video" key={i} href={v.url} target="_blank" rel="noopener noreferrer">
            <div className="video__still">
              {v.cover && <img src={asset(v.cover)} alt="" loading={i < 2 ? 'eager' : 'lazy'} />}
              <span className="video__play">
                <Play />
              </span>
            </div>
            <div className="video__head">
              <h2 className="video__title">{v.title}</h2>
              {v.length && <span className="meta">{v.length}</span>}
            </div>
            {v.summary && <p className="video__summary">{v.summary}</p>}
            {v.role && <p className="meta video__role">{v.role}</p>}
          </a>
        ))}
      </div>
    </main>
  );
}
