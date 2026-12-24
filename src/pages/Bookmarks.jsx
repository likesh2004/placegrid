import { useState } from 'react';
import { useBookmarks } from '../context/BookmarksContext';
import { renderText } from '../utils/renderText';
import './Bookmarks.css';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function Bookmarks() {
  const { bookmarks, loading, removeBookmark } = useBookmarks();
  const [filter, setFilter] = useState('All');
  const [shown, setShown] = useState(new Set());

  const sources = ['All', ...new Set(bookmarks.map((b) => b.source).filter(Boolean))];
  const visible = filter === 'All' ? bookmarks : bookmarks.filter((b) => b.source === filter);

  function toggleAnswer(key) {
    const next = new Set(shown);
    next.has(key) ? next.delete(key) : next.add(key);
    setShown(next);
  }

  return (
    <div className="container bm-page">
      <div>
        <h1>Saved Bookmarks</h1>
        <p className="muted">Questions and aptitude topics synced to your account in MongoDB.</p>
      </div>

      {sources.length > 1 && (
        <div className="bm-filters">
          {sources.map((src) => (
            <button key={src} className={`pill ${filter === src ? 'active' : ''}`} onClick={() => setFilter(src)}>
              {src} ({src === 'All' ? bookmarks.length : bookmarks.filter((b) => b.source === src).length})
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <p className="muted">Loading bookmarks...</p>
      ) : visible.length === 0 ? (
        <div className="card">
          <p className="muted">No bookmarks yet. Click &ldquo;Bookmark&rdquo; on any question or topic to save it here.</p>
        </div>
      ) : (
        <div className="bm-list">
          {visible.map((b) => {
            const open = shown.has(b.itemKey);
            return (
              <div key={b.itemKey} className="card bm-item">
                <div className="bm-top">
                  <div className="bm-tags">
                    {b.source && <span className="tag">{b.source}</span>}
                    {b.category && <span className="tag">{b.category}</span>}
                  </div>
                  <button className="btn btn-outline btn-sm" onClick={() => removeBookmark(b.itemKey)}>
                    Remove
                  </button>
                </div>

                <h3 className="bm-q">{renderText(b.question)}</h3>

                {b.statements && (
                  <ul className="bm-list-plain">
                    {b.statements.map((st, i) => <li key={i}>{st}</li>)}
                  </ul>
                )}

                {b.options && (
                  <ol type="A" className="bm-opts">
                    {b.options.map((opt, i) => <li key={i}>{renderText(opt)}</li>)}
                  </ol>
                )}

                {(b.answer !== null || b.explanation) && (
                  <>
                    <button className="btn btn-outline btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => toggleAnswer(b.itemKey)}>
                      {open ? 'Hide Answer' : 'Show Answer'}
                    </button>
                    {open && (
                      <div className="bm-ans">
                        {b.answer !== null && b.options && (
                          <p><strong>Answer: {LETTERS[b.answer]}.</strong> {renderText(b.options[b.answer])}</p>
                        )}
                        {b.explanation && <p className="muted">{renderText(b.explanation)}</p>}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
