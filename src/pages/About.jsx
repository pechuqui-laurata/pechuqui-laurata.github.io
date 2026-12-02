import { site, asset } from '../content.js';
import { Instagram, LinkedIn, Download } from '../components/Icons.jsx';
import useTitle from '../useTitle.js';

export default function About() {
  useTitle('About');
  const [first, ...rest] = site.name.split(' ');
  const tel = (site.phone || '').replace(/[^\d+]/g, '');

  return (
    <main className="container" style={{ paddingTop: 40, paddingBottom: 96 }}>
      <div className="about-head">
        <h1 className="about-name">
          {first}
          <br />
          {rest.join(' ')}
        </h1>
        <figure className="about-photo">
          {site.headshot ? (
            <img src={asset(site.headshot)} alt={`Portrait of ${site.name}`} />
          ) : (
            <div className="about-photo__placeholder" aria-hidden="true">Headshot</div>
          )}
        </figure>
        {site.bio && <p className="about-bio">{site.bio}</p>}
      </div>

      {(site.email || site.phone || site.instagram || site.linkedin || site.resume) && (
      <div className="contact">
        {site.email && (
          <div className="contact__row">
            <a className="contact__big" href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        )}
        {site.phone && (
          <div className="contact__row">
            <a className="contact__big" href={`tel:${tel}`}>{site.phone}</a>
          </div>
        )}
        {(site.instagram || site.linkedin || site.resume) && (
        <div className="contact__row">
          {site.instagram && (
            <a className="icon-btn" href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram />
            </a>
          )}
          {site.linkedin && (
            <a className="icon-btn" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedIn />
            </a>
          )}
          {site.resume && (
            <a className="btn btn--lg" href={asset(site.resume)} download={`${site.name.replace(/\s+/g, '-')}-Resume.pdf`}>
              Download Resume
              <Download />
            </a>
          )}
        </div>
        )}
      </div>
      )}
    </main>
  );
}
