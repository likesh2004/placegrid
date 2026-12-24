import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>PLACE/Grid</strong>
          <p className="muted">Free placement prep hub with aptitude, technical, CS core, AI literacy, bookmarks, and mock exams.</p>
        </div>
        <div className="footer-links">
          <Link to="/aptitude">Aptitude Guide</Link>
          <Link to="/technical">Technical Assessment</Link>
          <Link to="/cs-core">CS Core</Link>
          <Link to="/ai-literacy">AI Literacy</Link>
          <Link to="/bookmarks">Bookmarks</Link>
          <Link to="/exam">Mock Exam</Link>
          <Link to="/about">About</Link>
          <Link to="/feedback">Feedback</Link>
        </div>
      </div>
      <div className="container footer-copy">© {new Date().getFullYear()} PLACE/Grid.</div>
    </footer>
  );
}
