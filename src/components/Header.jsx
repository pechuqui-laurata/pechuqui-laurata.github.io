import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { site } from '../content.js';

const LINKS = [
  { to: '/stories', label: 'Written Stories' },
  { to: '/videos', label: 'Videos' },
  { to: '/photos', label: 'Photographs' },
  { to: '/about', label: 'About' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const menuButton = useRef(null);
  const closeButton = useRef(null);

  // Close the menu whenever the page changes.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Lock page scroll, move focus, and let Esc close the menu.
  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('no-scroll');
    closeButton.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
      menuButton.current?.focus();
    };
  }, [open]);

  return (
    <>
      <header className="header">
        <Link to="/" className="header__name">{site.name}</Link>
        <button
          ref={menuButton}
          type="button"
          className="pill"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}
        >
          Menu
        </button>
      </header>

      {open && (
        <div className="menu" id="site-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="header">
            <Link to="/" className="header__name">{site.name}</Link>
            <button ref={closeButton} type="button" className="pill" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <nav className="menu__nav" aria-label="Main">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => 'menu__item' + (isActive ? ' is-active' : '')}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
