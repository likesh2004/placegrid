import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-nqt">PLACE</span>
            <span className="footer-logo-slash">/Grid</span>
          </Link>
          <p className="footer-desc">
            Independent TCS NQT preparation platform with aptitude method guides,
            previous year questions, downloadable formula sheets, and timed mock exams.
          </p>
        </div>

        <div className="footer-column">
          <h4>Practice</h4>
          <ul className="footer-links">
            <li><Link to="/aptitude">Aptitude Guide</Link></li>
            <li><Link to="/exam">Mock Exam</Link></li>
            <li><Link to="/pyq">PYQ Bank</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Info</h4>
          <ul className="footer-links">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/feedback">Feedback</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          © {new Date().getFullYear()} PLACE/Grid. Built by Likesh Kumar Sahu.
        </p>
      </div>
    </footer>
  );
}
