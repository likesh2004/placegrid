import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { authClient } from '../utils/authClient';
import { readStorage, writeStorage } from '../utils/storage';
import './Navbar.css';

const LINKS = [
  { to: '/aptitude', label: 'Aptitude' },
  { to: '/technical', label: 'Technical' },
  { to: '/cs-core', label: 'CS Core' },
  { to: '/ai-literacy', label: 'AI Literacy' },
  { to: '/bookmarks', label: 'Bookmarks' },
  { to: '/exam', label: 'Mock Exam' },
  { to: '/about', label: 'About' },
  { to: '/feedback', label: 'Feedback' },
];

export default function Navbar() {
  const { data: session } = authClient.useSession();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => readStorage('placegrid_theme', 'dark'));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    writeStorage('placegrid_theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#000000' : '#f5f7fb');
  }, [theme]);

  async function signOut() {
    await authClient.signOut();
    setOpen(false);
    navigate('/login', { replace: true });
  }

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">P</span>
          <span>PLACE/Grid</span>
        </Link>

        {session?.user && (
          <div className={`nav-links ${open ? 'open' : ''}`}>
            {LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}

        <div className="nav-right">
          <button
            className="btn btn-outline btn-sm"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          {session?.user && (
            <>
              <button className="btn btn-outline btn-sm" onClick={signOut} title={session.user.email}>
                Sign Out
              </button>
              <button className="btn btn-outline btn-sm nav-toggle" onClick={() => setOpen(!open)}>
                {open ? 'Close' : 'Menu'}
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
