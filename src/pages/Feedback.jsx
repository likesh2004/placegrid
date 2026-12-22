import { useState } from 'react';
import { Link } from 'react-router-dom';
import { readStorage, writeStorage } from '../utils/storage';
import './Feedback.css';

const CATEGORIES = ['General Feedback', 'Bug Report', 'Feature Request'];
const STORAGE_KEY = 'placegrid_feedback_notes';

export default function Feedback() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('General Feedback');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [notes, setNotes] = useState(() => readStorage(STORAGE_KEY, []));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const entry = {
      id: Date.now(),
      name: name.trim() || 'Anonymous',
      email: email.trim(),
      category,
      rating,
      message: message.trim(),
      createdAt: new Date().toLocaleString(),
    };

    const updated = [entry, ...notes].slice(0, 20);
    setNotes(updated);
    writeStorage(STORAGE_KEY, updated);
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setCategory('General Feedback');
    setRating(0);
    setMessage('');
    setSubmitted(false);
  };

  const clearNotes = () => {
    setNotes([]);
    writeStorage(STORAGE_KEY, []);
  };

  if (submitted) {
    return (
      <div className="feedback-page" id="feedback-page">
        <div className="feedback-inner">
          <div className="feedback-success">
            <div className="feedback-success-icon" aria-hidden="true">✅</div>
            <h3>Feedback Saved</h3>
            <p>
              Your note has been saved locally in this browser. Connect a backend or GitHub Issues link to receive submissions online.
            </p>
            <div className="feedback-success-actions">
              <button type="button" className="btn btn-primary" onClick={resetForm}>
                Write Another
              </button>
              <Link to="/" className="btn btn-outline">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="feedback-page" id="feedback-page">
      <div className="feedback-inner">
        <header className="feedback-header">
          <h1 className="feedback-title">Share Your Feedback</h1>
          <p className="feedback-subtitle">
            Spot an incorrect answer, UI glitch, or topic idea? Log it here to keep track of improvements.
          </p>
        </header>

        <div className="feedback-notice">
          <strong>Heads up:</strong> This static site currently stores feedback locally in your browser (<code>localStorage</code>) — no messages are sent to a remote server yet.
        </div>

        <div className="feedback-card">
          <div className="feedback-card-header">
            <span className="feedback-card-icon" aria-hidden="true">💬</span>
            <div>
              <h3 className="feedback-card-title">Feedback Form</h3>
              <p className="feedback-card-subtitle">All fields except message are optional</p>
            </div>
          </div>

          <form className="feedback-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="fb-name">Name</label>
                <input
                  id="fb-name"
                  className="form-input"
                  type="text"
                  placeholder="Your name (optional)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="fb-email">Email</label>
                <input
                  id="fb-email"
                  className="form-input"
                  type="email"
                  placeholder="you@example.com (optional)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="fb-category">Category</label>
                <select
                  id="fb-category"
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <span className="form-label">Rating</span>
                <div className="star-rating" role="group" aria-label="Rating out of 5 stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={`star-btn ${star <= (hoverRating || rating) ? 'active' : ''}`}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                      aria-pressed={rating === star}
                    >
                      {star <= (hoverRating || rating) ? '★' : '☆'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="fb-message">
                Message <span className="required-star">*</span>
              </label>
              <textarea
                id="fb-message"
                className="form-textarea"
                placeholder="Tell us what's on your mind — bug reports, question corrections, or feature ideas..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary feedback-submit"
              disabled={!message.trim()}
            >
              Save Feedback
            </button>
          </form>
        </div>

        {notes.length > 0 && (
          <section className="feedback-history" aria-label="Saved feedback notes">
            <div className="feedback-history-header">
              <h2>Saved Notes ({notes.length})</h2>
              <button type="button" className="btn btn-ghost" onClick={clearNotes}>
                Clear All
              </button>
            </div>
            <div className="feedback-notes-list">
              {notes.map((n) => (
                <div className="feedback-note-card" key={n.id}>
                  <div className="feedback-note-meta">
                    <span className="badge badge-tag">{n.category}</span>
                    {n.rating > 0 && <span className="feedback-note-stars">{'★'.repeat(n.rating)}</span>}
                    <span className="feedback-note-date">{n.createdAt}</span>
                  </div>
                  <p className="feedback-note-text">{n.message}</p>
                  <div className="feedback-note-author">— {n.name}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
