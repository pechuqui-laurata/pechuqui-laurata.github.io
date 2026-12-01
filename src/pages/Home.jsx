import { Link } from 'react-router-dom';
import { site } from '../content.js';
import useTitle from '../useTitle.js';

export default function Home() {
  useTitle('');
  return (
    <main className="home">
      <p className="home__small">I am</p>
      <h1 className="home__name">{site.name}.</h1>
      <p className="home__small home__school">
        I am a graduate journalism student from {site.school}.
      </p>
      <p className="home__roles">
        I am <Link className="kw" to="/stories">a writer</Link>,{' '}
        <Link className="kw" to="/videos">a documentary filmmaker</Link>, and{' '}
        <Link className="kw" to="/photos">a photographer</Link>.
      </p>
      <p className="home__more">
        <Link to="/about">More about me</Link>
      </p>
    </main>
  );
}
