import { Link, useParams, useSearchParams } from 'react-router-dom';
import { findProject } from '../content.js';
import { ArrowLeft } from '../components/Icons.jsx';
import Masonry from '../components/Masonry.jsx';
import Lightbox from '../components/Lightbox.jsx';
import NotFound from './NotFound.jsx';
import useTitle from '../useTitle.js';

export default function PhotoProject() {
  const { category, slug } = useParams();
  const project = findProject(category, slug);
  useTitle(project ? project.title : 'Not found');
  const [params, setParams] = useSearchParams();

  if (!project) return <NotFound />;

  // The open photo is kept in the URL (?photo=3), so a shared link opens it
  // and the browser back button closes it.
  const raw = Number(params.get('photo'));
  const open = Number.isInteger(raw) && raw >= 1 && raw <= project.photos.length ? raw - 1 : null;
  const openPhoto = (i) => setParams({ photo: String(i + 1) }, { replace: open !== null });
  const closePhoto = () => setParams({}, { replace: true });

  const backTo = `/photos?category=${category}`;
  const placeYear = [project.place, project.year].filter(Boolean).join(', ');

  return (
    <main className="container">
      <Link className="back" to={backTo}>
        <ArrowLeft />
        Photographs
      </Link>
      <h1 className="project-title">{project.title}</h1>
      {(project.description || placeYear) && (
        <div className="project-intro">
          <p>{project.description}</p>
          {placeYear && <span>{placeYear}</span>}
        </div>
      )}

      <Masonry photos={project.photos} onOpen={openPhoto} />

      {open !== null && (
        <Lightbox
          photos={project.photos}
          index={open}
          title={project.title}
          onClose={closePhoto}
          onChange={openPhoto}
        />
      )}
    </main>
  );
}
