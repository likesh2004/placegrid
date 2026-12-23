import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="brand-logo">
            <span className="brand-mark">P</span>
            <span className="brand-text">
              PLACE<span className="brand-slash">/Grid</span>
            </span>
          </Link>
          <p className="footer-desc">
            Independent placement preparation hub with aptitude guides,
            previous year questions, timed mock exams, printable formula sheets,
            and AI Literacy practice tests.
          </p>
        </div>

        <div className="footer-column">
          <h4>Modules</h4>
          <ul className="footer-links">
            <li><Link to="/aptitude">Aptitude Guide</Link></li>
            <li><Link to="/exam">Mock Exam</Link></li>
            <li><Link to="/pyq">PYQ Bank</Link></li>
            <li><Link to="/technical">Technical Assessment</Link></li>
            <li><Link to="/ai-literacy">AI Literacy</Link></li>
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
