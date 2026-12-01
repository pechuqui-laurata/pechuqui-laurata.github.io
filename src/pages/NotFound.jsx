import { Link } from 'react-router-dom';
import useTitle from '../useTitle.js';

export default function NotFound() {
  useTitle('Page not found');
  return (
    <main className="container notfound">
      <h1 className="display-title">Not found</h1>
      <p>
        This page does not exist. <Link to="/">Go to the home page</Link>.
      </p>
    </main>
  );
}
