import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { readStorage, writeStorage } from '../utils/storage';
import './Navbar.css';

const NAV_ITEMS = [
  { to: '/aptitude', label: 'Aptitude' },
  { to: '/technical', label: 'Technical' },
  { to: '/cs-core', label: 'CS Core' },
  { to: '/ai-literacy', label: 'AI Literacy' },
  { to: '/exam', label: 'Mock Exam' },
  { to: '/about', label: 'About' },
  { to: '/feedback', label: 'Feedback' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => readStorage('placegrid_theme', 'dark'));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    writeStorage('placegrid_theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#000000' : '#f5f7fb');
    }
  }, [theme]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);
  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <nav className="navbar" id="main-navbar" aria-label="Main navigation">
      <div className="navbar-inner">
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <span className="brand-mark">P</span>
          <span className="brand-text">
            PLACE<span className="brand-slash">/Grid</span>
          </span>
        </Link>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="navbar-right">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <Link to="/exam" className="btn btn-sm btn-primary navbar-cta" onClick={closeMenu}>
            Take Exam
          </Link>

          <button
            type="button"
            className={`navbar-hamburger ${menuOpen ? 'open' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
}
