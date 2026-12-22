import { useState, useMemo, useEffect } from 'react';
import { PYQ_DATA } from '../data/pyqData';
import { readSet, writeSet, readStorage, writeStorage } from '../utils/storage';
import { downloadPyqSheet } from '../utils/exportSheets';
import './Pyq.css';

const DIFFS = ['All', 'Easy', 'Medium', 'Hard'];
const CATS = [
  'All Categories',
  'Numerical Ability',
  'Verbal Ability',
  'Reasoning Ability',
  'Programming Logic MCQs',
  'Coding Round (Hands-on)',
];
const LETTERS = ['A', 'B', 'C', 'D'];
const BOOKMARK_KEY = 'placegrid_pyq_bookmarks';
const STATE_KEY = 'placegrid_pyq_state';

export default function Pyq() {
  const [search, setSearch] = useState('');
  const [diffFilter, setDiffFilter] = useState('All');
  const [catFilter, setCatFilter] = useState('All Categories');
  const [bookmarked, setBookmarked] = useState(() => readSet(BOOKMARK_KEY));
  const [bookmarkOnly, setBookmarkOnly] = useState(false);
  const [visible, setVisible] = useState(8);
  const [qState, setQState] = useState(() => readStorage(STATE_KEY, {}));
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    writeSet(BOOKMARK_KEY, bookmarked);
  }, [bookmarked]);

  useEffect(() => {
    writeStorage(STATE_KEY, qState);
  }, [qState]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return PYQ_DATA.filter((q) => {
      if (diffFilter !== 'All' && q.difficulty !== diffFilter) return false;
      if (catFilter !== 'All Categories' && q.category !== catFilter) return false;
      if (bookmarkOnly && !bookmarked.has(q.id)) return false;
      if (query && !`${q.question} ${q.category}`.toLowerCase().includes(query)) return false;
      return true;
    });
  }, [diffFilter, catFilter, bookmarkOnly, bookmarked, search]);

  const shown = filtered.slice(0, visible);

  const stats = useMemo(() => {
    let checked = 0;
    let correct = 0;
    PYQ_DATA.forEach((q) => {
      const st = qState[q.id];
      if (st?.checked && q.options) {
        checked++;
        if (st.selected === q.answer) correct++;
      }
    });
    return { checked, correct, acc: checked > 0 ? Math.round((correct / checked) * 100) : 0 };
  }, [qState]);

  const getQS = (id) => qState[id] || { selected: null, revealed: false, checked: false };
  const setQS = (id, patch) => setQState((p) => ({ ...p, [id]: { ...getQS(id), ...patch } }));

  const toggleBookmark = (id) => {
    setBookmarked((prev) => {
      const s = new Set(prev);
      if (s.has(id)) s.delete(id);
      else s.add(id);
      return s;
    });
  };

  const resetFilters = () => {
    setSearch('');
    setDiffFilter('All');
    setCatFilter('All Categories');
    setBookmarkOnly(false);
    setVisible(8);
  };

  const resetProgress = () => {
    setQState({});
  };

  return (
    <div className="pyq-page">
      <aside className={`pyq-sidebar ${filtersOpen ? 'open' : ''}`} aria-label="PYQ filters">
        <div className="pyq-sidebar-mobile-head">
          <span>Filters</span>
          <button type="button" onClick={() => setFiltersOpen(false)} aria-label="Close filters">×</button>
        </div>

        <div className="pyq-search-wrap">
          <input
            type="search"
            className="pyq-search"
            placeholder="Search questions..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisible(8);
            }}
          />
        </div>

        <div className="pyq-filter-group">
          <div className="pyq-filter-label">Difficulty</div>
          {DIFFS.map((d) => (
            <button
              type="button"
              key={d}
              className={`pyq-filter-item ${diffFilter === d ? 'active' : ''}`}
              onClick={() => {
                setDiffFilter(d);
                setVisible(8);
                setFiltersOpen(false);
              }}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="pyq-filter-group">
          <div className="pyq-filter-label">Category</div>
          {CATS.map((c) => (
            <button
              type="button"
              key={c}
              className={`pyq-filter-item ${catFilter === c ? 'active' : ''}`}
              onClick={() => {
                setCatFilter(c);
                setVisible(8);
                setFiltersOpen(false);
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`pyq-bookmark-toggle ${bookmarkOnly ? 'active' : ''}`}
          onClick={() => {
            setBookmarkOnly((prev) => !prev);
            setVisible(8);
            setFiltersOpen(false);
          }}
        >
          ★ Bookmarked Only ({bookmarked.size})
        </button>

        <button type="button" className="pyq-reset-btn" onClick={resetFilters}>
          Reset Filters
        </button>
      </aside>

      <main className="pyq-main">
        <div className="pyq-toolbar">
          <div>
            <h1 className="pyq-title">Previous Year Questions</h1>
            <p className="pyq-stats">
              Showing {filtered.length} of {PYQ_DATA.length} · {stats.checked} checked
              {stats.checked > 0 ? ` (${stats.acc}% accurate)` : ''}
            </p>
          </div>
          <div className="pyq-toolbar-actions">
            <button
              type="button"
              className="pyq-mobile-filter-btn"
              onClick={() => setFiltersOpen(true)}
            >
              Filters
            </button>
            {stats.checked > 0 && (
              <button type="button" className="pyq-action-btn" onClick={resetProgress}>
                Reset Attempts
              </button>
            )}
            <button
              type="button"
              className="pyq-export-btn"
              disabled={filtered.length === 0}
              onClick={() =>
                downloadPyqSheet(filtered, catFilter === 'All Categories' ? diffFilter : catFilter)
              }
            >
              Export Printable Set
            </button>
          </div>
        </div>

        {shown.map((q, idx) => (
          <QuestionCard
            key={q.id}
            q={q}
            idx={idx + 1}
            qs={getQS(q.id)}
            setQS={(p) => setQS(q.id, p)}
            isBookmarked={bookmarked.has(q.id)}
            toggleBookmark={() => toggleBookmark(q.id)}
          />
        ))}

        {visible < filtered.length && (
          <div className="pyq-load-more">
            <button type="button" className="pyq-load-btn" onClick={() => setVisible((v) => v + 8)}>
              Load More ({filtered.length - visible} remaining)
            </button>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="pyq-empty">
            <p>No questions match your current filters.</p>
            <button type="button" className="btn btn-outline" onClick={resetFilters}>
              Clear Filters
            </button>
          </div>
        )}

        <div className="pyq-papers">
          <div className="pyq-papers-header">
            <h2>Offline Practice Pack</h2>
            <button
              type="button"
              className="pyq-export-btn"
              onClick={() => downloadPyqSheet(PYQ_DATA, 'Complete Bank')}
            >
              Download All ({PYQ_DATA.length} Qs)
            </button>
          </div>
          <p className="pyq-papers-desc">
            Export the full question bank (or your currently filtered subset above) as a clean, printable HTML file with explanations. Open it in your browser and use Print → Save as PDF for offline revision.
          </p>
        </div>
      </main>
    </div>
  );
}

function QuestionCard({ q, idx, qs, setQS, isBookmarked, toggleBookmark }) {
  const isCoding = q.category === 'Coding Round (Hands-on)';
  const [showSolution, setShowSolution] = useState(false);

  const handleSelect = (i) => {
    if (qs.revealed || qs.checked) return;
    setQS({ selected: i });
  };

  const handleCheck = () => {
    if (qs.selected === null) return;
    setQS({ checked: true, revealed: true });
  };

  const handleShow = () => {
    setQS({ revealed: true });
  };

  const getOptClass = (i) => {
    let cls = 'pyq-option';
    if (qs.revealed || qs.checked) cls += ' disabled';
    if (qs.selected === i && !qs.revealed && !qs.checked) cls += ' selected';
    if ((qs.revealed || qs.checked) && i === q.answer) cls += ' correct';
    if (qs.checked && qs.selected === i && i !== q.answer) cls += ' wrong';
    return cls;
  };

  return (
    <div className="pyq-card">
      <div className="pyq-card-header">
        <div className="pyq-card-question">
          <span className="pyq-card-num">{idx}.</span> {q.question}
        </div>
        <div className="pyq-card-meta">
          <span className="pyq-card-badges">
            <span className={`diff ${q.difficulty}`}>{q.difficulty}</span> · {q.category}
          </span>
          <button
            type="button"
            className={`pyq-bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`}
            onClick={toggleBookmark}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
            aria-pressed={isBookmarked}
          >
            {isBookmarked ? '★' : '☆'}
          </button>
        </div>
      </div>

      {!isCoding && q.options && (
        <>
          <div className="pyq-options">
            {q.options.map((opt, i) => (
              <button
                type="button"
                key={i}
                className={getOptClass(i)}
                onClick={() => handleSelect(i)}
              >
                <span className="opt-letter">{LETTERS[i]}</span>
                <span>{opt}</span>
              </button>
            ))}
          </div>

          {qs.selected !== null && !qs.revealed && !qs.checked && (
            <div className="pyq-actions">
              <button type="button" className="pyq-check-btn" onClick={handleCheck}>
                Check Answer
              </button>
              <button type="button" className="pyq-show-btn" onClick={handleShow}>
                Show Answer
              </button>
            </div>
          )}

          {!qs.revealed && !qs.checked && qs.selected === null && (
            <div className="pyq-actions">
              <button type="button" className="pyq-show-btn" onClick={handleShow}>
                Show Answer
              </button>
            </div>
          )}

          {(qs.revealed || qs.checked) && q.explanation && (
            <div className="pyq-explanation">
              <div className="pyq-explanation-title">
                Correct Answer: {LETTERS[q.answer]}. {q.options[q.answer]}
              </div>
              <p>{q.explanation}</p>
            </div>
          )}
        </>
      )}

      {isCoding && (
        <>
          <p className="pyq-static-note">Static reference solution (no online compiler).</p>
          <div className="pyq-actions">
            <button
              type="button"
              className="pyq-show-btn"
              onClick={() => setShowSolution((prev) => !prev)}
            >
              {showSolution ? 'Hide Reference Solution' : 'Show Reference Solution'}
            </button>
          </div>
          {showSolution && q.solution && (
            <div className="pyq-solution">
              <pre>{q.solution}</pre>
            </div>
          )}
        </>
      )}
    </div>
  );
}
