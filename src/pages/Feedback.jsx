import { useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage';
import './Feedback.css';

const KEY = 'placegrid_feedback_notes';
const CATS = ['General Feedback', 'Bug Report', 'Feature Request'];

export default function Feedback() {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(CATS[0]);
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState('');
  const [notes, setNotes] = useState(() => readStorage(KEY, []));

  function submit(e) {
    e.preventDefault();
    if (!message.trim()) return;
    const entry = {
      id: Date.now(),
      name: name.trim() || 'Anonymous',
      category,
      rating,
      message: message.trim(),
      date: new Date().toLocaleString(),
    };
    const next = [entry, ...notes].slice(0, 20);
    setNotes(next);
    writeStorage(KEY, next);
    setName('');
    setRating(0);
    setMessage('');
  }

  function clearAll() {
    setNotes([]);
    writeStorage(KEY, []);
  }

  return (
    <div className="container fb-page">
      <div>
        <h1>Feedback</h1>
        <p className="muted">Notes are saved locally in your browser (localStorage).</p>
      </div>

      <form className="card fb-form" onSubmit={submit}>
        <label>
          <span>Name (optional)</span>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        </label>

        <label>
          <span>Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>

        <div>
          <span className="fb-label">Rating</span>
          <div className="fb-stars">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                type="button"
                key={n}
                className={`pill ${rating >= n ? 'active' : ''}`}
                onClick={() => setRating(n)}
              >
                {n}★
              </button>
            ))}
          </div>
        </div>

        <label>
          <span>Message</span>
          <textarea rows="4" required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write feedback or report an issue..." />
        </label>

        <button type="submit" className="btn btn-primary">Save Note</button>
      </form>

      {notes.length > 0 && (
        <div className="card fb-notes">
          <div className="fb-notes-head">
            <h3>Saved Notes ({notes.length})</h3>
            <button className="btn btn-ghost btn-sm" onClick={clearAll}>Clear</button>
          </div>
          {notes.map((n) => (
            <div className="fb-note" key={n.id}>
              <div className="fb-note-meta">
                <strong>{n.name}</strong> · {n.category}{n.rating ? ` · ${n.rating}★` : ''} · {n.date}
              </div>
              <p className="muted">{n.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
